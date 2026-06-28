import { useEffect, useState } from 'react'
import { Crown, Check, Sparkles, Zap } from 'lucide-react'
import api from '../../services/api'
import { useAuth } from '../../auth/AuthContext'
import { Card } from '../../ui/Card'
import { Badge } from '../../ui/Badge'
import { Button } from '../../ui/Button'
import { Input } from '../../ui/Input'
import { CenterSpinner } from '../../ui/Spinner'
import { toast } from '../../ui/Toaster'
import { cn } from '../../lib/cn'

export default function SubscriptionScreen() {
  const { user } = useAuth()
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [coupon, setCoupon] = useState('')
  const [billing, setBilling] = useState('monthly')
  const [paying, setPaying] = useState(false)

  useEffect(() => {
    api.subscription.getPlans()
      .then((r) => setPlans(r?.data || []))
      .finally(() => setLoading(false))
  }, [])

  async function pay(plan) {
    if (!user?.id) { toast.error('Please sign in first'); return }
    setPaying(true)
    try {
      const r = await api.subscription.createPayment({
        userId: user.id, planId: plan.id, coupon, amount: plan.amount, gateway: 'razorpay',
      })
      const order = r?.data || r
      if (window.Razorpay && order?.orderId) {
        const rzp = new window.Razorpay({
          key: order.key || 'rzp_test_UBTNSKFSEi3qL0',
          amount: order.amount, currency: order.currency || 'INR',
          order_id: order.orderId, name: 'BrandPilot', description: plan.title,
          handler: () => toast.success('Payment success!'),
          prefill: { email: user.email, contact: user.phone || '' },
        })
        rzp.open()
      } else {
        toast.success('Order created, complete on next step')
      }
    } catch (e) { toast.error(e?.message || 'Payment failed') }
    finally { setPaying(false) }
  }

  if (loading) return <CenterSpinner label="Loading plans…" />

  return (
    <div className="flex flex-col gap-8">
      <div className="text-center max-w-2xl mx-auto">
        <Badge variant="brand" className="mb-3 mx-auto"><Crown size={10} /> Premium</Badge>
        <h1 className="text-3xl md:text-5xl font-black tracking-tight">Design without limits</h1>
        <p className="text-fg-muted mt-3 text-base md:text-lg">
          Unlock the entire template library, premium tools, no watermarks, and AI features.
        </p>

        <div className="inline-flex mt-6 rounded-full border border-border-soft bg-surface p-1">
          {['monthly', 'yearly'].map((b) => (
            <button key={b} onClick={() => setBilling(b)}
              className={cn(
                'px-4 py-1.5 rounded-full text-sm font-semibold capitalize transition-colors',
                billing === b ? 'bg-brand text-brand-fg shadow' : 'text-fg-muted hover:text-fg',
              )}>
              {b} {b === 'yearly' && <Badge variant="success" className="ml-1.5 align-middle">Save 30%</Badge>}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto w-full">
        {(plans.length > 0 ? plans : DEFAULT_PLANS).map((p, i) => {
          const popular = p.is_popular || i === 1
          const features = (p.features || DEFAULT_FEATURES[i] || '').split(',').filter(Boolean)
          return (
            <Card key={p.id || i}
              className={cn(
                'relative p-6 flex flex-col gap-4',
                popular && 'border-2 border-brand shadow-[0_30px_80px_rgba(249,115,22,0.18)]',
              )}>
              {popular && (
                <Badge variant="premium" className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Sparkles size={10} /> Most popular
                </Badge>
              )}
              <h3 className="text-lg font-black">{p.title || p.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black">₹{p.amount}</span>
                <span className="text-sm text-fg-muted">/{p.duration || 'mo'}</span>
              </div>
              <ul className="flex flex-col gap-2 text-sm">
                {features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-brand/15 text-brand shrink-0 mt-0.5">
                      <Check size={12} />
                    </span>
                    <span>{f.trim()}</span>
                  </li>
                ))}
              </ul>
              <Button variant={popular ? 'gradient' : 'soft'} size="lg" className="mt-auto"
                onClick={() => pay(p)} loading={paying}>
                <Zap size={14} /> Subscribe
              </Button>
            </Card>
          )
        })}
      </div>

      <Card className="p-5 max-w-md mx-auto w-full">
        <h3 className="text-sm font-bold mb-2">Got a coupon?</h3>
        <div className="flex gap-2">
          <Input placeholder="Coupon code" value={coupon} onChange={(e) => setCoupon(e.target.value)} />
          <Button variant="soft" onClick={async () => {
            try {
              const r = await api.subscription.validateCoupon(user?.id, coupon)
              toast.success(r?.message || 'Coupon applied')
            } catch (e) { toast.error(e?.message || 'Invalid coupon') }
          }}>Apply</Button>
        </div>
      </Card>
    </div>
  )
}

const DEFAULT_PLANS = [
  { id: 'free', title: 'Free', amount: 0, duration: 'mo' },
  { id: 'pro', title: 'Pro', amount: 299, duration: 'mo', is_popular: true },
  { id: 'team', title: 'Team', amount: 999, duration: 'mo' },
]
const DEFAULT_FEATURES = [
  'Basic templates,3 brand kits,720p exports,Watermark on exports',
  'All templates,Unlimited brand kits,4K exports,No watermark,AI tools beta,Priority support',
  'Everything in Pro,Multi-user workspace,Admin controls,SSO,Dedicated success manager',
]

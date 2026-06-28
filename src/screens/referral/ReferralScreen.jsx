import { useEffect, useState } from 'react'
import { Gift, Share2, Copy, Wallet, Users, TrendingUp } from 'lucide-react'
import api from '../../services/api'
import { useAuth } from '../../auth/AuthContext'
import { Card } from '../../ui/Card'
import { Button } from '../../ui/Button'
import { Field, Input, Textarea } from '../../ui/Input'
import { CenterSpinner } from '../../ui/Spinner'
import { toast } from '../../ui/Toaster'

export default function ReferralScreen() {
  const { user } = useAuth()
  const [detail, setDetail] = useState(null)
  const [loading, setLoading] = useState(true)
  const [withdraw, setWithdraw] = useState({ amount: '', upi: '', bank: '' })

  useEffect(() => {
    if (!user?.id) { setLoading(false); return }
    api.referral.getReferralDetails(user.id)
      .then((r) => setDetail(r?.data || r))
      .finally(() => setLoading(false))
  }, [user?.id])

  const code = detail?.referralCode || user?.referralCode || 'BP-XXXX'
  const link = `${window.location.origin}/?ref=${code}`

  function copy() {
    navigator.clipboard?.writeText(link).then(() => toast.success('Link copied'))
  }
  function share() {
    if (navigator.share) navigator.share({ title: 'Join BrandPilot', url: link })
    else copy()
  }

  if (loading) return <CenterSpinner />

  return (
    <div className="flex flex-col gap-6">
      <Card className="overflow-hidden p-0 bg-gradient-to-br from-fuchsia-500 via-pink-500 to-rose-500 text-white border-0">
        <div className="p-6 md:p-8 flex items-start justify-between gap-4 flex-wrap">
          <div>
            <Gift size={28} />
            <h1 className="text-3xl font-black mt-2">Refer & earn</h1>
            <p className="text-white/90 mt-1 max-w-md">Invite friends to BrandPilot — earn ₹100 credit for each subscriber.</p>
          </div>
          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 min-w-[220px]">
            <div className="text-xs uppercase tracking-wider opacity-80">Your referral code</div>
            <div className="text-2xl font-black mt-1 mb-3">{code}</div>
            <div className="flex gap-2">
              <Button variant="primary" className="bg-white text-rose-600 hover:bg-white/90" size="sm" onClick={share}>
                <Share2 size={14} /> Share
              </Button>
              <Button variant="ghost" className="text-white" size="icon-sm" onClick={copy}>
                <Copy size={14} />
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Stat icon={Wallet} label="Wallet balance" value={`₹${detail?.wallet || 0}`} />
        <Stat icon={TrendingUp} label="Total earned" value={`₹${detail?.earnings || 0}`} />
        <Stat icon={Users} label="Referrals" value={detail?.referralCount || 0} />
      </div>

      <Card className="p-5">
        <h2 className="text-base font-bold mb-3">Withdraw request</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Amount">
            <Input type="number" value={withdraw.amount} onChange={(e) => setWithdraw({ ...withdraw, amount: e.target.value })} />
          </Field>
          <Field label="UPI">
            <Input value={withdraw.upi} onChange={(e) => setWithdraw({ ...withdraw, upi: e.target.value })}
              placeholder="yourname@upi" />
          </Field>
          <Field label="Bank (optional)" className="sm:col-span-2">
            <Textarea value={withdraw.bank} onChange={(e) => setWithdraw({ ...withdraw, bank: e.target.value })} />
          </Field>
        </div>
        <Button variant="gradient" className="mt-4" onClick={async () => {
          try {
            await api.referral.sendWithdrawRequest({ userId: user.id, ...withdraw })
            toast.success('Withdraw request submitted')
            setWithdraw({ amount: '', upi: '', bank: '' })
          } catch (e) { toast.error(e?.message || 'Failed') }
        }}>Request withdraw</Button>
      </Card>
    </div>
  )
}

function Stat({ icon: Icon, label, value }) {
  return (
    <Card className="p-5">
      <div className="flex items-center gap-3 mb-2">
        <div className="grid h-10 w-10 place-items-center rounded-xl gradient-card text-brand">
          <Icon size={18} />
        </div>
        <div className="text-xs uppercase tracking-wider text-fg-muted font-semibold">{label}</div>
      </div>
      <div className="text-3xl font-black">{value}</div>
    </Card>
  )
}

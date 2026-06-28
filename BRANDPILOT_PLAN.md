# BrandPilot App Plan

## 1. Product Vision

BrandPilot ek cross-platform poster, branding, and business growth app hoga jo Android, iOS, aur Web par chalega. App ka main goal hai ki local businesses, creators, shops, political/social teams, and individual users quickly professional festival posters, promotional creatives, product posts, stories, vCards, and branded social media content bana sakein.

## 2. Brand Direction

- App name: BrandPilot
- Tagline options:
  - Your daily brand co-pilot
  - Posters, promos, and branding made simple
  - Create. Brand. Share.
  - Business creatives in minutes
- Tone: professional, simple, local-business friendly
- Primary users: small businesses, shops, service providers, creators, social media managers, festival/political/event poster users

## 3. Existing App Feature Inventory To Carry Forward

Current SG Digital Poster app se ye features BrandPilot mein hone chahiye:

- User onboarding and intro screens
- Login, forgot password, profile, profile edit
- Home dashboard with poster/festival content
- Festival poster categories
- Business poster categories and subcategories
- Custom category browsing
- Search for templates/posts
- Poster detail screen
- Full poster editor
- Text editing and auto text
- Image add/replace tools
- Sticker support
- Frames and dynamic frames
- Background remover and manual eraser
- Business profile creation and management
- VCard creation and listing
- Downloads/saved creatives
- News/detail content section
- Product/marketplace screens
- Subscription plans
- Payment flow
- Referral and earning flow
- Language selection
- Settings, contact us, about us, privacy policy
- Ads support if required
- Push notifications
- App version/update handling

### Rechecked Android Feature Coverage

The Android app was rechecked from the manifest, layouts, models, and API service surface. BrandPilot must preserve these feature groups across React Web, Android, and iOS:

- Authentication: login, registration, phone login, Google login, account verification, forgot/change password, profile and account deletion.
- Home/content: banners, stories, festival feeds, categories, custom categories, business categories, news and search.
- Poster editor: poster JSON frames, dynamic frames, stickers, sticker search, fonts, gradients, colors, text, images, crop, undo, export image/video and sharing.
- Business: add/edit/delete business, set default business, business category/subcategory, default brand details and logo.
- Creative utilities: background remover, manual eraser, UCrop-style crop flow and profile-card image upload.
- VCard/profile card: profile card creation, image upload, PDF/profile-card download and business-card list.
- Commerce: product list, product details, enquiry form, product categories and marketplace loading states.
- Monetization: subscription plans, coupon validation, payment creation/order flows and Razorpay, Stripe, Cashfree, PhonePe-ready records.
- Growth: referral details, earnings, withdraw request, notifications and share flows.
- Account/support: downloads, settings, language, contact subject/message, about, privacy, app info and app version handling.

## 4. Recommended Technology Stack

### Frontend Apps

Use React as the shared product layer across:

- Web: React + Vite as the primary web app and admin/editor surface.
- Android: React app packaged with Capacitor, or React Native if native-heavy editor performance requires it.
- iOS: same shared React modules packaged with Capacitor, with native bridges for photo library, camera, share sheet, notifications and subscriptions.

Why React:

- Matches the requested stack.
- Fast web iteration for the poster editor, dashboard and marketplace.
- Shared TypeScript/JavaScript business logic for auth, templates, subscriptions, referrals, products and downloads.
- Capacitor can add Android/iOS shells later without throwing away the web code.

- One UI/codebase for all target platforms
- Good canvas/editor support
- Better fit for poster editor, drag/resize/rotate, image export
- Faster than maintaining separate Android, iOS, and Web apps at the start

### Backend

Recommended backend options:

Option A: Firebase-first MVP

- Firebase Auth
- Firestore
- Firebase Storage
- Cloud Functions
- Firebase Cloud Messaging
- Remote Config
- Analytics

Option B: Custom scalable backend

- Node.js/NestJS API
- PostgreSQL
- Redis for cache/jobs
- S3-compatible storage
- Admin panel/API for templates, users, payments, categories

Recommended start: Firebase-first MVP, then move heavy modules to custom backend if scale grows.

### Admin Panel

Build web admin panel for:

- Template upload/manage
- Categories and festivals
- Business categories
- Subscription plans
- Coupons/offers
- Users
- Payments
- News/content
- Notifications
- App settings

Recommended stack: Next.js or Flutter Web admin. If using same team and Flutter skills, Flutter Web admin is acceptable. If admin needs tables/forms and SEO is not needed, either works.

## 5. Core App Modules

### 5.1 Authentication

- Mobile number/email login
- OTP or password-based login
- Forgot password
- User profile
- Profile image
- Language preference
- Subscription status

### 5.2 Home

- Trending templates
- Upcoming festivals
- Business categories
- Latest posts
- Promotional banners
- Search entry
- Quick actions: Create Poster, Add Business, Downloads, Subscription

### 5.3 Template Library

- Festival templates
- Business templates
- Product templates
- Story templates
- Custom categories
- Search and filters
- Premium/free badge
- Favorite/save template

### 5.4 Poster Editor

MVP editor features:

- Open selected template
- Add text
- Edit text, font, color, size, alignment
- Move, scale, rotate text/image/sticker layers
- Add user/business logo
- Add business details automatically
- Add stickers
- Replace background/image
- Basic frames
- Export image
- Share to WhatsApp/Instagram/Facebook
- Save to downloads

Phase 2 editor features:

- Video poster export
- Multi-page carousel
- Advanced masking/crop
- Auto brand kit apply
- AI caption suggestions
- AI background/remover improvement

### 5.5 Business Profile

- Add multiple businesses
- Business name
- Logo
- Owner/person name
- Phone, email, website
- Address
- Social links
- Category
- Brand colors
- Default footer/header style
- Auto-fill business data into poster templates

### 5.6 VCard

- Create digital visiting card
- Share public VCard link
- QR code
- Contact save action
- Business details and social links

### 5.7 Downloads

- Saved posters
- Export history
- Re-edit poster if project data exists
- Share/download/delete

### 5.8 Subscription And Payments

- Free plan
- Monthly plan
- Yearly plan
- Lifetime plan if needed
- Premium templates lock/unlock
- Watermark control
- Payment providers: Razorpay for India, optionally Stripe for international
- Payment receipt/status

### 5.9 Referral

- Referral code
- Referral link/share
- Earning/credit tracking
- Coupon/subscription credit rules

### 5.10 Notifications

- Festival reminders
- New template alerts
- Offer/subscription alerts
- App update messages

### 5.11 Admin Content System

- Upload template preview and editable template JSON
- Manage assets: fonts, stickers, frames, backgrounds
- Set category, language, premium/free
- Schedule festival content
- Send notifications

## 6. Data Model Draft

### users

- id
- name
- phone
- email
- photoUrl
- language
- activeBusinessId
- subscriptionStatus
- referralCode
- createdAt
- updatedAt

### businesses

- id
- userId
- name
- logoUrl
- categoryId
- phone
- email
- website
- address
- socialLinks
- brandColors
- createdAt
- updatedAt

### categories

- id
- title
- type: festival/business/custom/product/story
- imageUrl
- sortOrder
- isActive

### templates

- id
- title
- categoryId
- previewUrl
- templateJsonUrl or templateJson
- ratio: square/portrait/landscape/story
- isPremium
- language
- tags
- createdAt
- updatedAt

### projects

- id
- userId
- templateId
- businessId
- projectJson
- previewUrl
- exportUrl
- createdAt
- updatedAt

### subscriptions

- id
- userId
- planId
- provider
- paymentId
- status
- startsAt
- endsAt

### referrals

- id
- referrerUserId
- referredUserId
- status
- rewardAmount
- createdAt

## 7. Suggested Project Structure

```text
BrandPilot/
  BRANDPILOT_PLAN.md
  app/
    lib/
      main.dart
      app/
      core/
      features/
        auth/
        home/
        templates/
        editor/
        business/
        vcard/
        downloads/
        subscription/
        referral/
        profile/
        settings/
      shared/
  admin/
  backend/
  assets/
    fonts/
    stickers/
    frames/
    sample_templates/
  docs/
    api.md
    editor-format.md
    release-checklist.md
```

## 8. MVP Scope

MVP mein ye complete hona chahiye:

1. Cross-platform Flutter app setup
2. BrandPilot splash/onboarding
3. Auth/login
4. Home dashboard
5. Template categories
6. Template listing and detail
7. Basic poster editor
8. Business profile add/edit
9. Auto business branding on poster
10. Export/share poster
11. Downloads
12. Subscription plan UI
13. Razorpay payment integration for Android/Web where applicable
14. Privacy policy, contact, settings
15. Admin-side template upload process, even if first version manual JSON upload ho

## 9. Development Phases

### Phase 0: Planning And Setup

- Lock app name, package/bundle IDs, logo direction
- Decide backend: Firebase MVP or custom backend
- Setup Flutter project
- Setup Git repo structure
- Setup environments: dev/staging/prod
- Prepare first sample templates

### Phase 1: App Foundation

- App theme and navigation
- Auth screens
- Home dashboard
- Category and template listing
- API/data abstraction
- Local cache and loading states

### Phase 2: Editor MVP

- Canvas/layer model
- Text/image/sticker layers
- Move/scale/rotate
- Business auto-fill placeholders
- Export image
- Save project

### Phase 3: Business And Content

- Business profile CRUD
- VCard module
- Downloads
- Search
- Language support

### Phase 4: Monetization

- Subscription plans
- Razorpay integration
- Premium template gating
- Referral system
- Offers/coupons

### Phase 5: Admin And Scale

- Admin panel
- Template publishing workflow
- Notification campaigns
- Analytics
- Performance optimization

### Phase 6: Launch

- Android Play Store release
- iOS App Store release
- Web deployment
- Privacy policy and terms
- Crash reporting and analytics

## 10. Immediate Next Steps

1. Install Flutter SDK if not installed.
2. Create Flutter project in `BrandPilot/app`.
3. Set package names:
   - Android: `com.brandpilot.app`
   - iOS bundle ID: `com.brandpilot.app`
   - Web app name: `BrandPilot`
4. Create first app theme and navigation shell.
5. Build first screens:
   - Splash
   - Login
   - Home
   - Templates
   - Editor placeholder
   - Business profile placeholder
6. Prepare sample template JSON format.
7. Decide backend option before implementing auth/storage.

## 11. Open Questions For Later

- App logo and final color palette kya hoga?
- Login mobile OTP se hoga ya email/password se?
- Backend Firebase use karna hai ya custom API?
- Existing SG Digital Poster data/templates migrate karne hain ya fresh start?
- Subscription plans ka pricing kya hoga?
- Watermark free users ke liye rahega ya nahi?
- Web version public users ke liye hoga ya logged-in users ke liye only?
- Admin panel same phase mein banana hai ya app MVP ke baad?

## 12. Start Decision

Current machine par Flutter command usable output nahi de raha, isliye Flutter SDK install/verify karna first technical blocker hai. Plan ready hai; next practical step Flutter install karke app scaffold generate karna hai.

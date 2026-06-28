# BrandPilot API Draft

This draft assumes a Firebase-first MVP. If a custom backend is selected later, these resources can become REST/GraphQL models.

## Collections

- `users`
- `businesses`
- `categories`
- `templates`
- `projects`
- `downloads`
- `subscriptions`
- `referrals`
- `news`
- `app_config`

## MVP Operations

### Auth

- Sign in
- Sign out
- Fetch current user
- Update profile

### Business

- Create business
- Update business
- List user businesses
- Set active business

### Templates

- List categories
- List templates by category
- Search templates
- Fetch template detail

### Editor Projects

- Save project JSON
- Fetch project
- Export poster
- List downloads

### Subscription

- List plans
- Start payment
- Verify payment
- Update subscription status

### Notifications

- Register FCM token
- Send campaign from admin

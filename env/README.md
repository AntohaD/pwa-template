# Environment Configuration

This directory contains environment templates for different deployment stages.

## 📁 Files

- `local.env.template` - Local development environment
- `development.env.template` - Development/staging environment
- `production.env.template` - Production environment

## 🚀 Setup Instructions

### For Local Development:

```bash
# Copy the local template
cp env/local.env.template .env.local

# Edit with your local settings
nano .env.local
```

### For Development Deployment:

```bash
# Copy the development template
cp env/development.env.template .env.development

# Edit with your dev environment settings
nano .env.development
```

### For Production Deployment:

```bash
# Copy the production template
cp env/production.env.template .env.production

# Edit with your production settings
nano .env.production
```

## 📋 Environment Variables Explained

### App Configuration

- `NEXT_PUBLIC_APP_NAME` - Application name shown in PWA manifest
- `NEXT_PUBLIC_APP_DESCRIPTION` - App description for SEO and manifest
- `NEXT_PUBLIC_APP_URL` - Base URL of your application

### PWA Configuration

- `NEXT_PUBLIC_PWA_THEME_COLOR` - Theme color for PWA (hex color)
- `NEXT_PUBLIC_PWA_BACKGROUND_COLOR` - Background color for PWA

### Analytics

- `NEXT_PUBLIC_GA_ID` - Google Analytics tracking ID
- `NEXT_PUBLIC_GTM_ID` - Google Tag Manager container ID

### Feature Flags

- `NEXT_PUBLIC_ENABLE_ANALYTICS` - Enable/disable analytics tracking
- `NEXT_PUBLIC_ENABLE_PWA_INSTALL_PROMPT` - Show PWA install prompt
- `NEXT_PUBLIC_ENABLE_OFFLINE_MODE` - Enable offline functionality
- `NEXT_PUBLIC_DEBUG_MODE` - Enable debug logging
- `NEXT_PUBLIC_SW_ENABLED` - Enable service worker

### Security & Authentication

- `NEXTAUTH_SECRET` - NextAuth.js secret key
- `NEXTAUTH_URL` - NextAuth.js callback URL

### External Services

- `STRIPE_PUBLIC_KEY` / `STRIPE_SECRET_KEY` - Stripe payment processing
- `NEXT_PUBLIC_SENTRY_DSN` - Sentry error tracking

## 🔒 Security Notes

1. **Never commit actual .env files** - they are gitignored
2. **Use different secrets** for each environment
3. **Rotate secrets regularly** in production
4. **Use environment-specific API keys**

## 🛠️ Usage in Code

### Client-side (NEXT*PUBLIC* variables):

```typescript
const appName = process.env.NEXT_PUBLIC_APP_NAME;
const isDebug = process.env.NEXT_PUBLIC_DEBUG_MODE === "true";
```

### Server-side:

```typescript
const databaseUrl = process.env.DATABASE_URL;
const apiKey = process.env.API_SECRET_KEY;
```

## 📱 PWA Considerations

- `local` - Service worker disabled for faster development
- `development` - Service worker enabled for testing
- `production` - Full PWA features enabled

## 🚀 Deployment

### Vercel:

Set environment variables in Vercel dashboard or use:

```bash
vercel env add NEXT_PUBLIC_APP_NAME
```

### Other Platforms:

Follow your platform's environment variable configuration process.

# 🚀 Next.js PWA Template

A **production-ready** Progressive Web App (PWA) template built with the latest technologies:

- **Next.js 15.4.5** - Latest React framework with App Router
- **React 19.1.0** - Latest React with concurrent features
- **Tailwind CSS 4.1.0** - Latest utility-first CSS framework
- **TypeScript 5.7.0** - Full type safety
- **Serwist** - Modern service worker library for PWA functionality

## Features

- ⚡ **Fast**: Optimized with Next.js 15.4.5 and modern build tools
- 📱 **PWA Ready**: Installable with offline capabilities
- 🎨 **Beautiful**: Modern UI with Tailwind CSS 4
- 🔒 **Type Safe**: Full TypeScript support
- 🌍 **Internationalized**: Support for English, Ukrainian, and Polish
- 📊 **SEO Optimized**: Built-in SEO and meta tags
- 🌙 **PWA Features**: Background sync, push notifications, install prompts
- 🎯 **Modern Standards**: Follows latest web standards and best practices

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. **Clone and install dependencies:**

```bash
# Clone this template
git clone <your-repo-url>
cd next-pwa-template

# Install dependencies
npm install
# or
yarn install
# or
pnpm install
```

2. **Start the development server:**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev

The app will be available at:
- English: http://localhost:3000/en
- Ukrainian: http://localhost:3000/uk
- Polish: http://localhost:3000/pl
```

3. **Open [http://localhost:3000](http://localhost:3000) in your browser**

## PWA Setup

### Icons

Replace the placeholder icon files in the `public` directory with your own:

- `icon.svg` - Scalable vector icon (any size)
- `icon-192x192.png` - Standard PWA icon
- `icon-512x512.png` - Large PWA icon
- `apple-touch-icon.png` - Apple touch icon (180x180)
- `favicon.ico` - Browser favicon

You can generate these using tools like [favicon.io](https://favicon.io/) or [PWA Asset Generator](https://github.com/onderceylan/pwa-asset-generator).

### Manifest Configuration

Update `public/manifest.json` with your app details:

- App name and description
- Theme colors
- Start URL
- Icons paths

### Service Worker

The service worker is automatically configured with Serwist. It includes:

- **Caching strategies** for different asset types
- **Offline support** with fallback pages
- **Background sync** capabilities
- **Push notification** support
- **Install prompt** handling

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with zero configuration

### Other Platforms

The app can be deployed to any platform that supports Next.js:

- Netlify
- Railway
- AWS Amplify
- Google Cloud Platform
- Self-hosted

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks

## Project Structure

```
├── app/                    # Next.js 15.4.5 App Router
│   ├── [lang]/            # Internationalized routes
│   │   ├── dictionaries/  # Translation files
│   │   │   ├── en.json    # English translations
│   │   │   ├── uk.json    # Ukrainian translations
│   │   │   └── pl.json    # Polish translations
│   │   ├── dictionaries.ts # Dictionary loader
│   │   ├── layout.tsx     # Localized layout
│   │   └── page.tsx       # Localized homepage
│   ├── globals.css        # Global styles with Tailwind
│   └── sw.ts              # Service worker configuration
├── components/            # Reusable React components
│   ├── ui/               # UI components (buttons, language switcher)
│   └── pwa/              # PWA-specific components
├── lib/                  # Utility functions and configurations
├── public/               # Static assets and PWA icons
│   ├── manifest.json     # PWA manifest
│   └── *.png             # PWA icons (various sizes)
├── middleware.ts         # Next.js middleware for locale routing
├── next.config.ts        # Next.js configuration with PWA
├── tailwind.config.ts    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## Internationalization

This template uses Next.js official internationalization approach for optimal performance:

### Supported Languages

- 🇺🇸 **English** (`en`) - Default language
- 🇺🇦 **Ukrainian** (`uk`) - Українська
- 🇵🇱 **Polish** (`pl`) - Polski

### Adding New Languages

1. **Add the locale to the dictionaries configuration:**

```typescript
// app/[lang]/dictionaries.ts
const dictionaries = {
  en: () => import("./dictionaries/en.json").then((module) => module.default),
  uk: () => import("./dictionaries/uk.json").then((module) => module.default),
  pl: () => import("./dictionaries/pl.json").then((module) => module.default),
  fr: () => import("./dictionaries/fr.json").then((module) => module.default), // Add French
};
```

2. **Create translation file:**

```bash
# Copy English translations as a starting point
cp app/[lang]/dictionaries/en.json app/[lang]/dictionaries/fr.json
```

3. **Update translations in the new file:**

```json
{
  "home": {
    "hero": {
      "title": "Next.js PWA",
      "subtitle": "Modèle",
      "description": "Une application web progressive moderne..."
    }
  }
}
```

4. **Update middleware:**

```typescript
// middleware.ts
let locales = ["en", "uk", "pl", "fr"]; // Add 'fr'
```

### Translation Management

- **Translation files**: Located in `app/[lang]/dictionaries/` directory
- **Server-side loading**: Uses `server-only` for secure, optimized loading
- **Nested structure**: Organized by feature/page for better maintainability
- **Type safety**: Full TypeScript support for translation keys
- **Static optimization**: Translations are statically optimized at build time
- **Automatic fallback**: Invalid locales automatically fallback to English

## Customization

### Styling

This template uses Tailwind CSS 4. Customize your design system in:

- `tailwind.config.ts` - Theme configuration
- `app/globals.css` - Global styles and CSS variables

### PWA Configuration

Customize PWA behavior in:

- `next.config.ts` - Serwist configuration
- `app/sw.ts` - Service worker logic
- `public/manifest.json` - App manifest

### Components

Add your components in a `components/` directory:

```bash
mkdir components
```

## Best Practices

- **Performance**: The template is optimized for Core Web Vitals
- **Accessibility**: Uses semantic HTML and ARIA attributes
- **SEO**: Includes proper meta tags and structured data
- **Security**: Follows Next.js security best practices
- **PWA**: Implements PWA patterns for optimal user experience

## Browser Support

- Chrome/Edge 88+
- Firefox 78+
- Safari 14+
- Mobile browsers with service worker support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - feel free to use this template for your projects!

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React 19 Documentation](https://react.dev)
- [Tailwind CSS v4 Documentation](https://tailwindcss.com)
- [Serwist Documentation](https://serwist.pages.dev)
- [PWA Best Practices](https://web.dev/progressive-web-apps/)

# Next.js Frontend Template

A modern, production-ready Next.js frontend scaffolding with TypeScript, Tailwind CSS, and essential configurations.

## 🚀 Features

- ⚡ **Next.js 16** - Latest version with App Router
- 🎨 **Tailwind CSS v4** - Modern utility-first CSS framework
- 📘 **TypeScript** - Type safety and better DX
- 🌗 **Dark Mode** - Built-in theme switching with next-themes
- ♿ **Accessibility** - WCAG compliant structure and best practices
- 🎭 **Framer Motion** - Smooth animations and transitions
- 🎯 **SEO Ready** - Metadata API and Open Graph support
- 📦 **Component Library Ready** - Radix UI primitives included
- 🔧 **ESLint** - Code quality and consistency
- 🎨 **Google Fonts** - Optimized font loading

## 📋 Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts, theme provider
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles and Tailwind imports
│   └── example/            # Example page with metadata
├── components/
│   ├── layout/             # Header, Footer components
│   ├── theme-toggle.tsx    # Theme switcher component
│   └── skip-to-content.tsx # Accessibility helper
├── lib/
│   └── utils.ts            # Utility functions (cn helper)
├── public/                 # Static assets
├── eslint.config.mjs       # ESLint configuration
├── next.config.ts          # Next.js configuration
├── package.json            # Dependencies and scripts
├── postcss.config.mjs      # PostCSS configuration for Tailwind
└── tsconfig.json           # TypeScript configuration
```

## 🎨 Adding UI Components

This template includes Radix UI primitives. To add shadcn/ui components:

```bash
# Example: Add a button component
npx shadcn@latest add button

# Add a card component
npx shadcn@latest add card
```

Or create your own components in `components/ui/`.

## 🌗 Theme Configuration

The template uses `next-themes` for theme management:

- Supports system, light, and dark modes
- Persists user preference in localStorage
- No flash on page load
- Theme toggle component included

## ♿ Accessibility Features

- Semantic HTML elements
- ARIA labels and attributes
- Skip-to-content link
- Keyboard navigation support
- Focus visible styles
- Reduced motion support
- Screen reader-only utilities (`.sr-only`)

## 🎯 SEO Configuration

Update metadata in `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: {
    template: "%s | Your App Name",
    default: "Your App Name",
  },
  description: "Your app description",
  keywords: ["your", "keywords"],
  // ... more metadata
};
```

## 📝 Environment Variables

Create a `.env.local` file:

```env
# Add your environment variables here
NEXT_PUBLIC_API_URL=https://api.example.com
```

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms

```bash
# Build the project
npm run build

# The output will be in the .next folder
# Deploy the entire project directory
```

## 📦 Included Dependencies

### Core
- `next` - React framework
- `react` & `react-dom` - React library
- `typescript` - Type safety

### UI & Styling
- `tailwindcss` - Utility-first CSS
- `framer-motion` - Animation library
- `lucide-react` - Icon library
- `next-themes` - Theme management

### Component Primitives
- `@radix-ui/react-*` - Unstyled, accessible components
- `class-variance-authority` - Component variants
- `clsx` & `tailwind-merge` - Class name utilities

### Forms (Optional)
- `react-hook-form` - Form validation
- `sonner` - Toast notifications

## 🎨 Customization

### Colors

Edit color variables in `app/globals.css`:

```css
:root {
  --primary: oklch(...);
  --secondary: oklch(...);
  /* ... more colors */
}
```

### Fonts

Update fonts in `app/layout.tsx`:

```typescript
import { Your_Font } from "next/font/google";

const yourFont = Your_Font({
  subsets: ["latin"],
  variable: "--font-your-font",
});
```

## 📚 Best Practices Included

✅ TypeScript strict mode  
✅ CSS variables for theming  
✅ Responsive design utilities  
✅ Performance optimizations  
✅ Accessibility standards  
✅ SEO meta tags  
✅ Code splitting ready  
✅ Image optimization with next/image  

## 🤝 Contributing

Feel free to customize this template for your needs. Key areas to update:

1. **Metadata** - Update in `app/layout.tsx`
2. **Footer** - Update social links in `components/layout/Footer.tsx`
3. **Navigation** - Update menu items in `components/layout/Header.tsx`
4. **Colors** - Customize theme in `app/globals.css`
5. **Content** - Update pages in `app/` directory

## 📄 License

MIT License - feel free to use this template for any project.

## 🔗 Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Radix UI Documentation](https://www.radix-ui.com/primitives/docs/overview/introduction)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

---

**Happy coding! 🚀**


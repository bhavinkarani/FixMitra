# FixMitra - Professional Repair Store Platform

A modern web application for managing device repair services, built with Next.js 14, React Server Components, Tailwind CSS, and shadcn/ui components.

## Features

- **Modern UI/UX**: Built with Tailwind CSS and shadcn/ui components
- **Type-Safe**: Full TypeScript support for better developer experience
- **Server Components**: Leverages Next.js 14 App Router and React Server Components
- **Responsive Design**: Mobile-first responsive design approach
- **Component Library**: Pre-configured shadcn/ui for rapid development
- **ESLint Configuration**: Code quality and consistency checks

## Project Structure

```
FixMitra/
├── app/                    # App Router pages and layouts
│   ├── components/        # Reusable React components
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── lib/
│   └── utils.ts           # Utility functions
├── types/
│   └── index.ts           # TypeScript type definitions
├── public/                # Static assets
├── components.json        # shadcn/ui configuration
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Project dependencies
```

## Getting Started

### Prerequisites
- Node.js 18.17 or later
- npm (or yarn/pnpm)

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd FixMitra
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the application for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint to check code quality

## Technologies Used

- **[Next.js 16](https://nextjs.org/)** - React framework for production
- **[React 19](https://react.dev/)** - JavaScript library for building UIs
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS 4](https://tailwindcss.com/)** - Utility-first CSS framework
- **[shadcn/ui](https://ui.shadcn.com/)** - High-quality React components
- **[ESLint](https://eslint.org/)** - JavaScript linting tool

## Development

### Creating Components

To add a new shadcn/ui component, use:
```bash
npx shadcn@latest add <component-name>
```

For example:
```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
```

### Adding New Pages

Create new files in the `app/` directory following Next.js App Router conventions:
```bash
app/services/page.tsx    # Creates /services route
app/about/page.tsx       # Creates /about route
```

## Project Configuration

### Tailwind CSS
Configured with custom color scheme and responsive design breakpoints. See `tailwind.config.ts`.

### shadcn/ui
Component library configured in `components.json` with TypeScript and Tailwind CSS support.

### TypeScript
Strict mode enabled for type safety. Configuration in `tsconfig.json`.

## Deployment

### Deploy on Vercel

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import the repository on Vercel
3. Vercel will automatically detect Next.js and configure build settings
4. Your application will be live

For more details, see [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Support

For issues and questions, please open an issue in the repository or contact the development team.


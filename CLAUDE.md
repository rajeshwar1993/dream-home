# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Dream Home is a modern property listings web application built with Next.js, Tailwind CSS, Shadcn UI, and Supabase. The project follows a phased development approach with strict architectural and design principles to ensure maintainability, scalability, and consistency.

## Current Structure

- **Repository**: Git repository on the `docs` branch (main branch: `main`)
- **Documentation**: PROJECT_OVERVIEW.md, PRD.md, and phase-specific documentation
- **Development Status**: Project initialization phase - ready for Next.js setup and development

## Technology Stack Requirements

- **Framework**: Next.js 14+ with App Router
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Documentation**: Storybook for component library
- **Deployment**: Vercel (recommended)

## Development Rules & Guidelines

### 1. Component Architecture (MANDATORY)
- **ALWAYS** use Atomic Design methodology: Atoms → Molecules → Organisms → Templates → Pages
- **NEVER** create components outside this structure
- **ALWAYS** create Storybook stories for every reusable component
- **ALWAYS** make components configurable with proper props and variants

### 2. Theming & Design System (CRITICAL)
- **NEVER** use hardcoded colors - ALWAYS source from theme configuration
- **ALWAYS** maintain both light and dark theme support
- **NEVER** hardcode spacing, margins, padding - ALWAYS use Tailwind spacing scale or config values
- **NEVER** hardcode border-radius - ALWAYS use theme configuration values
- **ALWAYS** use CSS custom properties for theme values

### 3. File Organization (REQUIRED)
```
src/
├── app/                    # Next.js App Router pages
├── components/            # Component library
│   ├── atoms/            # Basic building blocks (Button, Input, etc.)
│   ├── molecules/        # Simple combinations (SearchBox, Card, etc.)
│   └── organisms/        # Complex components (Header, PropertyGrid, etc.)
├── lib/                  # Utility functions and configurations
├── hooks/               # Custom React hooks
├── types/               # TypeScript type definitions
├── styles/              # Global styles and theme configurations
└── stories/             # Storybook stories
```

### 4. Code Quality Standards (ENFORCED)
- **ALWAYS** use TypeScript with strict mode enabled
- **ALWAYS** implement proper error handling and loading states
- **ALWAYS** add proper TypeScript types for all props and data
- **NEVER** use `any` type - use proper typing or `unknown`
- **ALWAYS** implement proper form validation using React Hook Form + Zod
- **ALWAYS** optimize for Core Web Vitals and performance

### 5. Accessibility Requirements (NON-NEGOTIABLE)
- **ALWAYS** implement WCAG 2.1 AA compliance
- **ALWAYS** add proper ARIA labels and roles
- **ALWAYS** ensure keyboard navigation works
- **ALWAYS** test with screen readers
- **ALWAYS** maintain proper color contrast ratios

### 6. State Management (GUIDELINES)
- **PREFER** React Context for global state over external libraries initially
- **ALWAYS** co-locate state as close to components as possible
- **ALWAYS** use React Query/TanStack Query for server state management
- **CONSIDER** Zustand for complex client state if Context becomes insufficient

### 7. Database & API Patterns (REQUIRED)
- **ALWAYS** use Supabase Row Level Security (RLS) policies
- **ALWAYS** implement proper data validation on both client and server
- **ALWAYS** use TypeScript types generated from Supabase schema
- **ALWAYS** implement proper error handling for database operations
- **NEVER** expose sensitive data in client-side code

### 8. Performance Guidelines (MANDATORY)
- **ALWAYS** implement code splitting and lazy loading
- **ALWAYS** optimize images using Next.js Image component
- **ALWAYS** implement proper caching strategies
- **ALWAYS** minimize bundle size and eliminate unused code
- **ALWAYS** implement proper loading states and skeleton screens

### 9. Security Requirements (CRITICAL)
- **NEVER** expose API keys or secrets in client-side code
- **ALWAYS** validate and sanitize user inputs
- **ALWAYS** implement proper authentication and authorization
- **ALWAYS** use HTTPS and secure headers
- **ALWAYS** implement rate limiting for API endpoints

### 10. Testing Strategy (REQUIRED)
- **ALWAYS** write unit tests for utility functions
- **ALWAYS** test component behavior with React Testing Library
- **ALWAYS** create visual regression tests with Storybook
- **CONSIDER** E2E testing with Playwright for critical user journeys
- **ALWAYS** maintain minimum 80% code coverage

## Development Workflow

### Phase Implementation Process
1. **ALWAYS** read the relevant Phase#.md file before starting work
2. **ALWAYS** create detailed task breakdown using TodoWrite tool
3. **ALWAYS** implement components following atomic design principles
4. **ALWAYS** create corresponding Storybook stories
5. **ALWAYS** test thoroughly before marking tasks complete
6. **ALWAYS** update documentation as needed

### Branch Management
- **ALWAYS** create feature branches from `main` for development
- **ALWAYS** use conventional commit messages
- **ALWAYS** create pull requests for code review
- **NEVER** commit directly to `main` branch

### Code Review Checklist
- [ ] Follows atomic design principles
- [ ] Uses theme values (no hardcoded colors/spacing)
- [ ] Has proper TypeScript types
- [ ] Includes Storybook story
- [ ] Meets accessibility standards
- [ ] Has proper error handling
- [ ] Optimized for performance
- [ ] Includes proper tests

## Current Commands

During development, these commands will be available:
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run lint         # Run ESLint
npm run typecheck    # Run TypeScript compiler
npm run test         # Run tests
npm run storybook    # Start Storybook server
```

## Common Patterns & Examples

### Component Creation Template
```typescript
// components/atoms/Button/Button.tsx
import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        className={cn(
          'button-base', // theme-based classes
          {
            'button-primary': variant === 'primary',
            'button-secondary': variant === 'secondary',
            'button-ghost': variant === 'ghost',
            'button-sm': size === 'sm',
            'button-md': size === 'md',
            'button-lg': size === 'lg',
          },
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)

Button.displayName = 'Button'
export default Button
```

### Storybook Story Template
```typescript
// stories/Button.stories.ts
import type { Meta, StoryObj } from '@storybook/react'
import Button from '@/components/atoms/Button/Button'

const meta: Meta<typeof Button> = {
  title: 'Atoms/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'ghost'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    children: 'Button',
    variant: 'primary',
  },
}
```

## Error Prevention

### Common Mistakes to Avoid
- **DON'T** create components without Storybook stories
- **DON'T** use hardcoded values for colors, spacing, or typography
- **DON'T** forget to implement dark theme support
- **DON'T** skip TypeScript typing
- **DON'T** ignore accessibility requirements
- **DON'T** implement features without proper error handling
- **DON'T** forget to optimize for performance

## Project Phases

The project follows a structured phase approach. Each phase has specific deliverables and should be completed before moving to the next:

1. **Phase 1**: Foundation & Core Setup
2. **Phase 2**: Basic Property Management
3. **Phase 3**: Enhanced User Experience
4. **Phase 4**: Advanced Features & Optimization

Refer to `docs/phases/Phase#.md` files for detailed requirements and task breakdowns for each phase.
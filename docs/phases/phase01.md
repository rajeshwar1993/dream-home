# Phase 1: Foundation & Project Setup

## Objective
Create a robust Next.js 15 foundation with Tailwind CSS, Shadcn UI, and Storybook, following atomic design principles and establishing a comprehensive theme system. This phase establishes the development environment and project structure that will support all future development phases.

## Refined Requirements

### Core Setup
- **Next.js 15 Application**: Initialize with App Router and TypeScript in strict mode
- **Tailwind CSS**: Complete setup with custom theme configuration (no hardcoded values)
- **Shadcn UI**: Install and configure component library with proper theming
- **Storybook**: Setup for component documentation and testing
- **Development Tooling**: ESLint, Prettier, and TypeScript configuration

### Architecture Requirements
- **Atomic Design Structure**: Implement atoms → molecules → organisms folder structure
- **Theme System**: Light/dark mode support with CSS custom properties
- **Type Safety**: Strict TypeScript configuration with proper typing
- **Component Standards**: Every component must have corresponding Storybook story
- **Accessibility**: Basic WCAG 2.1 AA compliance setup

### Success Criteria
- [ ] Next.js 15 application builds without errors
- [ ] Development server runs on localhost:3000
- [ ] Storybook server runs on localhost:6006
- [ ] Light/dark theme toggle works
- [ ] Sample atomic components render correctly
- [ ] All Storybook stories load without errors
- [ ] TypeScript compilation passes with no errors
- [ ] ESLint and Prettier run without issues

## Detailed Task Breakdown

### 1. Project Initialization (30 minutes)
#### 1.1 Create Next.js 15 Project
- [ ] Run `npx create-next-app@15` with TypeScript and App Router
- [ ] Initialize Git repository if not already done
- [ ] Verify project structure follows Next.js 15 conventions
- [ ] Test initial build and dev server

#### 1.2 TypeScript Configuration
- [ ] Configure strict TypeScript settings in `tsconfig.json`
- [ ] Set up path aliases for clean imports (@/components, @/lib, etc.)
- [ ] Add necessary TypeScript types and configurations

### 2. Styling & Design System Setup (45 minutes)
#### 2.1 Tailwind CSS Installation
- [ ] Install Tailwind CSS and dependencies
- [ ] Configure `tailwind.config.ts` with custom theme values
- [ ] Set up CSS custom properties for theming
- [ ] Create base styles and theme variables

#### 2.2 Theme System Implementation
- [ ] Create theme configuration file with light/dark mode values
- [ ] Implement CSS custom properties for colors, spacing, typography
- [ ] Set up theme context and provider
- [ ] Create theme toggle functionality

### 3. Shadcn UI Integration (30 minutes)
#### 3.1 Shadcn UI Setup
- [ ] Install Shadcn UI CLI and initialize
- [ ] Configure `components.json` with proper settings
- [ ] Install essential components (Button, Input, Card)
- [ ] Verify components work with theme system

#### 3.2 Component Library Foundation
- [ ] Set up utils library (`cn` function for class merging)
- [ ] Create component export structure
- [ ] Test sample Shadcn components

### 4. Development Tooling (30 minutes)
#### 4.1 Code Quality Tools
- [ ] Configure ESLint with strict rules
- [ ] Set up Prettier with project formatting standards
- [ ] Add pre-commit hooks (optional but recommended)
- [ ] Configure VS Code settings for consistent development

#### 4.2 Additional Development Dependencies
- [ ] Install necessary development dependencies
- [ ] Configure package.json scripts
- [ ] Set up any additional tooling as needed

### 5. Storybook Setup (45 minutes)
#### 5.1 Storybook Installation
- [ ] Install Storybook for Next.js
- [ ] Configure Storybook to work with Tailwind CSS
- [ ] Set up theme decorator for light/dark mode stories
- [ ] Configure Storybook main.js and preview.js

#### 5.2 Sample Stories Creation
- [ ] Create sample stories for basic components
- [ ] Test theme switching in Storybook
- [ ] Verify all stories load correctly

### 6. Atomic Design Structure (30 minutes)
#### 6.1 Folder Structure Creation
- [ ] Create atomic design folder structure:
  ```
  src/
  ├── components/
  │   ├── atoms/
  │   ├── molecules/
  │   └── organisms/
  ├── lib/
  ├── hooks/
  ├── types/
  └── styles/
  ```
- [ ] Set up proper export/import patterns
- [ ] Create index files for clean imports

#### 6.2 Sample Components
- [ ] Create sample Button atom with variants
- [ ] Create sample Input atom
- [ ] Create sample Card molecule
- [ ] Ensure all components follow naming conventions

### 7. Basic Components & Stories (45 minutes)
#### 7.1 Essential Atom Components
- [ ] Button component with variants (primary, secondary, ghost)
- [ ] Input component with proper typing
- [ ] Typography components (H1, H2, P, etc.)
- [ ] Icon component wrapper

#### 7.2 Storybook Stories
- [ ] Create comprehensive Button stories
- [ ] Create Input component stories
- [ ] Create Typography stories
- [ ] Test all stories with theme variants

### 8. Verification & Testing (30 minutes)
#### 8.1 Build Verification
- [ ] Run `npm run build` successfully
- [ ] Run `npm run dev` and verify localhost:3000 works
- [ ] Run `npm run storybook` and verify localhost:6006 works
- [ ] Test theme switching functionality

#### 8.2 Code Quality Verification
- [ ] Run `npm run lint` with no errors
- [ ] Run TypeScript compiler check
- [ ] Verify all imports resolve correctly
- [ ] Test component rendering and functionality

#### 8.3 Final Checklist
- [ ] All sample components render correctly
- [ ] Theme system works (light/dark mode toggle)
- [ ] Storybook displays all components properly
- [ ] No TypeScript errors
- [ ] No ESLint errors
- [ ] Build process completes successfully
- [ ] Development server runs without issues

## Expected Timeline
**Total Estimated Time**: 4-5 hours

## Files to be Created/Modified
- `package.json` - Dependencies and scripts
- `tailwind.config.ts` - Tailwind configuration
- `tsconfig.json` - TypeScript configuration
- `.eslintrc.json` - ESLint configuration
- `components.json` - Shadcn UI configuration
- `.storybook/` - Storybook configuration files
- `src/components/` - Component library structure
- `src/lib/` - Utility functions
- `src/styles/` - Global styles and theme variables

## Dependencies to Install
```json
{
  "dependencies": {
    "next": "^15.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "tailwindcss": "^3.4.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.0.0",
    "@types/react-dom": "^18.0.0",
    "typescript": "^5.0.0",
    "eslint": "^8.0.0",
    "eslint-config-next": "^15.0.0",
    "prettier": "^3.0.0",
    "@storybook/nextjs": "^7.6.0",
    "@storybook/react": "^7.6.0"
  }
}
```

## Notes
- Follow all development rules specified in CLAUDE.md
- Ensure no hardcoded colors or spacing values
- All components must be accessible and follow semantic HTML
- Use TypeScript strict mode throughout
- Every component requires a corresponding Storybook story
- Maintain consistent naming conventions and file structure
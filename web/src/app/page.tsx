import { ThemeToggle } from "@/components/atoms/theme-toggle";

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <header className="border-border border-b">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <h1 className="text-primary text-2xl font-bold">Dream Home</h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-4xl space-y-8 text-center">
          <div className="space-y-4">
            <h2 className="text-foreground text-4xl font-bold tracking-tight">
              Welcome to Dream Home
            </h2>
            <p className="text-muted-foreground text-xl">
              Property listings web application built with Next.js 15, Tailwind CSS, and Shadcn UI
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="border-border bg-card text-card-foreground rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Next.js 15</h3>
              <p className="text-muted-foreground">
                Latest Next.js with App Router and React Server Components
              </p>
            </div>

            <div className="border-border bg-card text-card-foreground rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Tailwind CSS</h3>
              <p className="text-muted-foreground">
                Utility-first CSS framework with custom theme configuration
              </p>
            </div>

            <div className="border-border bg-card text-card-foreground rounded-lg border p-6">
              <h3 className="mb-2 text-lg font-semibold">Theme System</h3>
              <p className="text-muted-foreground">
                Light and dark mode support with system preference detection
              </p>
            </div>
          </div>

          <div className="bg-muted mt-12 rounded-lg p-6">
            <h3 className="mb-4 text-lg font-semibold">Phase 1 Complete</h3>
            <div className="grid gap-4 text-sm md:grid-cols-2">
              <div className="space-y-2">
                <p>✅ Next.js 15 project setup</p>
                <p>✅ TypeScript configuration</p>
                <p>✅ Tailwind CSS with custom theme</p>
                <p>✅ Theme system with toggle</p>
              </div>
              <div className="space-y-2">
                <p>🎯 Atomic design structure</p>
                <p>🎯 Shadcn UI integration</p>
                <p>🎯 Storybook setup</p>
                <p>🎯 Component library</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

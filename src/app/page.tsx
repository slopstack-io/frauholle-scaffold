import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-14 max-w-screen-xl items-center px-4 sm:px-6 lg:px-8">
          <span className="text-lg font-bold tracking-tight">Frau Holle</span>
          <nav className="ml-auto flex items-center gap-4">
            <Badge variant="secondary">Scaffold v1.0</Badge>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <section className="container mx-auto max-w-screen-xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Frau Holle Scaffold
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Production-ready Next.js scaffold with shadcn/ui, design tokens,
              and PWA support. Ready for the Frau Holle pipeline.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button size="lg">Get Started</Button>
              <Button size="lg" variant="outline">
                View Docs
              </Button>
            </div>
          </div>
        </section>

        <Separator className="mx-auto max-w-screen-xl" />

        {/* Component Showcase */}
        <section className="container mx-auto max-w-screen-xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Components
          </h2>
          <p className="mt-2 text-muted-foreground">
            All shadcn/ui components are pre-installed and ready to use.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Cards</CardTitle>
                <CardDescription>
                  Flexible container components for content grouping.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Badge>Badge</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="destructive">Destructive</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Buttons</CardTitle>
                <CardDescription>
                  Multiple variants and sizes available.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm">Primary</Button>
                  <Button size="sm" variant="secondary">
                    Secondary
                  </Button>
                  <Button size="sm" variant="outline">
                    Outline
                  </Button>
                  <Button size="sm" variant="destructive">
                    Danger
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Design Tokens</CardTitle>
                <CardDescription>
                  4 template variants via data-theme attribute.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge>base</Badge>
                  <Badge variant="secondary">bento</Badge>
                  <Badge variant="outline">editorial</Badge>
                  <Badge variant="destructive">premium</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 py-6">
        <div className="container mx-auto max-w-screen-xl px-4 text-center text-sm text-muted-foreground sm:px-6 lg:px-8">
          Built with Frau Holle Pipeline &middot; Next.js + shadcn/ui
        </div>
      </footer>
    </div>
  );
}

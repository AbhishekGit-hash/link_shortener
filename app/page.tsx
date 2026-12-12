import { SignUpButton } from '@clerk/nextjs'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Link2,
  MousePointer2,
  Sparkles,
} from 'lucide-react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'

const features = [
  {
    icon: Link2,
    title: 'Short links, zero fuss',
    description:
      'Turn a long URL into a clean, compact link that feels right wherever you share it.',
  },
  {
    icon: Sparkles,
    title: 'Make it memorable',
    description:
      'Create links that are easy to recognize, easy to trust, and unmistakably yours.',
  },
  {
    icon: BarChart3,
    title: 'See what resonates',
    description:
      'Get a clearer picture of how your shared links are reaching people.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Drop in your URL',
    description: 'Start with any long link you want to make easier to share.',
  },
  {
    number: '02',
    title: 'Make it yours',
    description: 'Give your short link a name that makes sense to you.',
  },
  {
    number: '03',
    title: 'Share it everywhere',
    description: 'Copy your link and send it wherever your people are.',
  },
]

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-32 size-[34rem] rounded-full bg-primary/5 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1fr_0.92fr] lg:gap-16 lg:pb-32 lg:pt-28">
          <div className="flex flex-col items-start">
            <Badge variant="secondary" className="mb-7 gap-1.5 px-3 py-1.5">
              <Sparkles aria-hidden="true" data-icon="inline-start" />
              A better way to share
            </Badge>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-7xl">
              The little link that goes{' '}
              <span className="text-primary">a long way.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl">
              Turn long URLs into clean links that are easy to share and simple
              to manage.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <SignUpButton mode="modal">
                <Button size="lg" className="rounded-full px-6">
                  Get started for free
                  <ArrowRight aria-hidden="true" data-icon="inline-end" />
                </Button>
              </SignUpButton>
              <a
                href="#how-it-works"
                className={buttonVariants({
                  variant: 'outline',
                  size: 'lg',
                  className: 'rounded-full px-5',
                })}
              >
                See how it works
                <ArrowDown aria-hidden="true" data-icon="inline-end" />
              </a>
            </div>
            <div className="mt-10 flex items-center gap-2 text-sm text-muted-foreground">
              <Check aria-hidden="true" className="size-4 text-primary" />
              <span>A simpler home for the links you share</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
            <div
              aria-hidden="true"
              className="absolute -left-7 top-16 size-20 rounded-3xl border border-primary/10 bg-card/80 rotate-[-12deg]"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-8 -right-6 size-28 rounded-full bg-primary/10 blur-2xl"
            />
            <Card className="relative rounded-3xl p-1 shadow-xl shadow-foreground/5">
              <CardHeader className="grid-cols-[1fr_auto] items-center gap-4 px-6 pb-5 pt-6 sm:px-7 sm:pt-7">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Link2 aria-hidden="true" className="size-5" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <CardTitle className="text-base font-semibold">
                      Your links
                    </CardTitle>
                    <CardDescription>One tidy place to start</CardDescription>
                  </div>
                </div>
                <CardAction className="col-start-2 row-span-1 row-start-1">
                  <Badge variant="outline" className="px-2.5 py-1">
                    Sample view
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 px-4 pb-5 sm:px-5 sm:pb-6">
                <div className="rounded-2xl bg-muted/60 p-4 sm:p-5">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium text-foreground">
                        Your link at a glance
                      </span>
                      <span className="text-xs text-muted-foreground">
                        A sample of what you can keep organized
                      </span>
                    </div>
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-card text-primary shadow-sm">
                      <MousePointer2 aria-hidden="true" className="size-4" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 rounded-xl bg-card px-3.5 py-3 shadow-sm sm:px-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Link2 aria-hidden="true" className="size-4" />
                      </div>
                      <div className="flex min-w-0 flex-col gap-1">
                        <span className="truncate text-sm font-medium text-foreground">
                          linknest.co/spring
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                          yoursite.com/collections/spring-edit
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-muted-foreground"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-border/70 p-4">
                    <p className="text-xs text-muted-foreground">Link status</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="size-2 rounded-full bg-primary" />
                      <span className="text-sm font-medium text-foreground">
                        Ready to share
                      </span>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-border/70 p-4">
                    <p className="text-xs text-muted-foreground">Made for</p>
                    <p className="mt-2 text-sm font-medium text-foreground">
                      Everywhere you post
                    </p>
                  </div>
                </div>
              </CardContent>
              <div className="flex items-center justify-between border-t border-border/70 px-6 py-4 text-xs text-muted-foreground sm:px-7">
                <span>Small links. More room to share.</span>
                <Link2 aria-hidden="true" className="size-4 text-primary" />
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="border-y border-border/70 bg-card/60 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              The good stuff
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
              Less link clutter.
              <br className="hidden sm:block" /> More room for what matters.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Keep your links neat, recognizable, and ready for wherever the
              conversation takes you.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <Card
                  key={feature.title}
                  className="rounded-2xl border-0 shadow-sm ring-1 ring-border/70"
                >
                  <CardHeader className="gap-5 px-6 pt-6">
                    <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon aria-hidden="true" className="size-5" />
                    </div>
                    <CardTitle>
                      <h3 className="text-lg font-semibold tracking-tight text-foreground">
                        {feature.title}
                      </h3>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-6 pb-6">
                    <CardDescription className="text-sm leading-6">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-24"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              Three easy steps
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
              From long to lovely.
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-muted-foreground">
            A smooth little workflow for links you want to put out into the
            world.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <Card
              key={step.number}
              className="rounded-2xl border-0 bg-muted/50 shadow-none ring-1 ring-border/70"
            >
              <CardHeader className="px-6 pt-6">
                <Badge variant="outline" className="mb-2 w-fit px-2.5 py-1">
                  {step.number}
                </Badge>
                <CardTitle>
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-6">
                <CardDescription className="text-sm leading-6">
                  {step.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="px-6 pb-20 sm:px-8 sm:pb-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 overflow-hidden rounded-3xl bg-primary px-7 py-10 text-primary-foreground sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:px-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary-foreground/75">
              Your next great share starts here
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              Ready to make links a little lighter?
            </h2>
          </div>
          <SignUpButton mode="modal">
            <Button
              size="lg"
              variant="secondary"
              className="shrink-0 rounded-full px-6"
            >
              Create your account
              <ArrowRight aria-hidden="true" data-icon="inline-end" />
            </Button>
          </SignUpButton>
        </div>
      </section>

      <footer className="border-t border-border/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-7 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>Linknest — small links, more room to share.</span>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-primary"
          >
            Back to top
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </footer>
    </main>
  )
}

import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="container z-40 bg-background">
        <div className="flex h-20 items-center justify-between py-6">
          <Link href="/" className="text-2xl font-bold">
            SocialBlast
          </Link>
          <nav className="flex items-center space-x-4">
            <Link href="/auth/login" className="rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-muted">
              Login
            </Link>
            <Link
              href="/auth/register"
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Sign Up
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <section className="space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32">
          <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center">
            <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl lg:text-7xl">
              Your All-in-One Digital Services Hub
            </h1>
            <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
              From temporary phone numbers to SMM services, SocialBlast is the
              only platform you need for your digital life.
            </p>
            <div className="space-x-4">
              <Link
                href="/auth/register"
                className="rounded-md bg-primary px-8 py-3 text-lg font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Get Started
              </Link>
              <Link
                href="#features"
                className="rounded-md border px-8 py-3 text-lg font-medium transition-colors hover:bg-accent"
              >
                Learn More
              </Link>
            </div>
          </div>
        </section>

        <section id="features" className="container space-y-6 bg-slate-50 py-8 dark:bg-transparent md:py-12 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="text-3xl font-bold leading-[1.1] sm:text-3xl md:text-5xl">
              Features
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              Explore the wide range of services we offer to supercharge your online presence.
            </p>
          </div>
          <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
            {/* Feature cards will be dynamically rendered here in a future step */}
            <div className="rounded-lg border bg-card p-6 text-card-foreground">
              <h3 className="mb-2 text-xl font-bold">Temporary Phone Numbers</h3>
              <p className="text-muted-foreground">Get SMS verifications from any country.</p>
            </div>
            <div className="rounded-lg border bg-card p-6 text-card-foreground">
              <h3 className="mb-2 text-xl font-bold">eSIM Marketplace</h3>
              <p className="text-muted-foreground">Buy and activate eSIMs instantly.</p>
            </div>
            <div className="rounded-lg border bg-card p-6 text-card-foreground">
              <h3 className="mb-2 text-xl font-bold">Gift Card Zone</h3>
              <p className="text-muted-foreground">Securely buy and sell gift cards.</p>
            </div>
            <div className="rounded-lg border bg-card p-6 text-card-foreground">
              <h3 className="mb-2 text-xl font-bold">SMM Services</h3>
              <p className="text-muted-foreground">Boost your social media engagement.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
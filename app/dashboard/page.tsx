import Link from 'next/link';

const publicMetrics = [
  { label: 'Trees Tracked', value: '24,902', delta: '+3.4% this week' },
  { label: 'Avg Survival', value: '92.1%', delta: '+1.2% this month' },
  { label: 'Live Sites', value: '126', delta: '18 active today' },
  { label: 'CO2 Offset', value: '182.4T', delta: '+7.1T this quarter' },
];

const liveFeed = [
  {
    title: 'Satellite health scan completed',
    location: 'Bannerghatta Buffer Zone',
    time: '8 minutes ago',
    badge: '98% confidence',
  },
  {
    title: 'Watering intervention closed',
    location: 'Hebbal Green Belt',
    time: '31 minutes ago',
    badge: '2.4k litres routed',
  },
  {
    title: 'AI survival forecast updated',
    location: 'Nandi Foothills',
    time: '1 hour ago',
    badge: 'Low-risk this week',
  },
];

export default function DashboardPage() {
  return (
    <section className="min-h-screen px-5 pb-12 pt-8 md:px-10 md:pt-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="relative overflow-hidden rounded-[2rem] border border-[#cfe0c6] bg-gradient-to-br from-[#143728] via-[#1f4d34] to-[#7fa656] p-8 text-white shadow-2xl md:p-12">
          <div className="absolute -left-12 -top-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(214,255,185,0.46),rgba(214,255,185,0))]" />
          <div className="absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,223,159,0.28),rgba(255,223,159,0))]" />

          <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
            <div className="animate-[fadeUp_0.8s_var(--ease-out)_both]">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm font-semibold">
                <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
                Live Public Dashboard
              </p>
              <h1 className="mb-4 font-[var(--font-display)] text-4xl leading-tight md:text-6xl">
                EcoTree live impact for every visitor
              </h1>
              <p className="max-w-2xl text-base text-white/90 md:text-lg">
                This common dashboard is open to everyone. Donors can log in for
                personalized insights, donation milestones, and tree-wise tracking.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/login?next=/dashboard/donor"
                  className="rounded-full bg-[#f0f7e8] px-5 py-2.5 text-sm font-semibold text-[#214226] transition hover:bg-white"
                >
                  Login for Donor Dashboard
                </Link>
                <Link
                  href="/login?next=/dashboard/trees"
                  className="rounded-full border border-white/35 px-5 py-2.5 text-sm font-semibold text-white/95 transition hover:bg-white/10"
                >
                  View Tree Intelligence
                </Link>
              </div>
            </div>

            <div className="animate-[cardUp_0.7s_var(--ease-out)_both] rounded-2xl border border-white/25 bg-white/10 p-5 backdrop-blur-md">
              <p className="mb-3 text-sm font-semibold text-white/90">
                Public Snapshot
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-black/20 p-3">
                  <p className="text-xs uppercase tracking-wider text-white/70">Checks Today</p>
                  <p className="mt-1 text-2xl font-semibold">184</p>
                </div>
                <div className="rounded-xl bg-black/20 p-3">
                  <p className="text-xs uppercase tracking-wider text-white/70">Sites Live</p>
                  <p className="mt-1 text-2xl font-semibold">126</p>
                </div>
                <div className="rounded-xl bg-black/20 p-3">
                  <p className="text-xs uppercase tracking-wider text-white/70">Verified</p>
                  <p className="mt-1 text-2xl font-semibold">99.2%</p>
                </div>
                <div className="rounded-xl bg-black/20 p-3">
                  <p className="text-xs uppercase tracking-wider text-white/70">CO2 Offset</p>
                  <p className="mt-1 text-2xl font-semibold">182.4T</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {publicMetrics.map((metric, index) => (
            <article
              key={metric.label}
              className="animate-[cardUp_0.55s_var(--ease-out)_both] rounded-2xl border border-[#3f6d52] bg-gradient-to-br from-[#214a35] to-[#183828] p-5 shadow-[0_10px_30px_rgba(0,0,0,0.28)]"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <p className="text-sm font-medium text-[#b8d4be]">{metric.label}</p>
              <p className="mt-2 font-[var(--font-display)] text-4xl text-[#f0f8e8]">
                {metric.value}
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-[#97bc62]">
                {metric.delta}
              </p>
            </article>
          ))}
        </section>

        <section className="rounded-3xl border border-[#3c6c50] bg-gradient-to-br from-[#1f4733] to-[#173626] p-6 shadow-[0_12px_35px_rgba(0,0,0,0.26)] md:p-7">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="font-[var(--font-display)] text-3xl text-[#eff8e5]">Live Activity</h2>
            <span className="rounded-full bg-[#365f43] px-3 py-1 text-xs font-semibold text-[#cdeac7]">
              Updated every 15 minutes
            </span>
          </div>

          <div className="space-y-3">
            {liveFeed.map((item) => (
              <div key={item.title} className="rounded-xl border border-[#4a775b] bg-[#234838] p-4">
                <p className="text-sm font-semibold text-[#edf9e9]">{item.title}</p>
                <p className="mt-1 text-xs text-[#bdd4c0]">{item.location}</p>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="rounded-full bg-[#3c6946] px-2.5 py-1 font-semibold text-[#d9f0d0]">
                    {item.badge}
                  </span>
                  <span className="text-[#9fb4a1]">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

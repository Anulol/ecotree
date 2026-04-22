import Link from 'next/link';

type DonorMetric = {
  label: string;
  value: string;
  trend: string;
};

type Contribution = {
  title: string;
  amount: string;
  when: string;
  status: string;
};

type Milestone = {
  title: string;
  detail: string;
};

const donorMetrics: DonorMetric[] = [
  { label: 'Trees Sponsored', value: '128', trend: '+12 this month' },
  { label: 'CO2 Offset', value: '9.4T', trend: '+0.8T in 30 days' },
  { label: 'Survival Avg', value: '94.6%', trend: '+1.1% quality lift' },
  { label: 'Campaigns Joined', value: '7', trend: '2 active now' },
];

const recentContributions: Contribution[] = [
  {
    title: 'Earth Day Rewilding Drive',
    amount: 'INR 12,000',
    when: 'Apr 19, 2026',
    status: 'Verified',
  },
  {
    title: 'Lake Belt Restoration Batch',
    amount: 'INR 8,500',
    when: 'Apr 05, 2026',
    status: 'In Progress',
  },
  {
    title: 'Community Miyawaki Pocket',
    amount: 'INR 15,000',
    when: 'Mar 21, 2026',
    status: 'Verified',
  },
];

const milestones: Milestone[] = [
  {
    title: '100 Trees Mark Achieved',
    detail: 'Reached on Mar 18, 2026 with 3 partner campaigns.',
  },
  {
    title: 'First Geo-Verified Cluster Completed',
    detail: 'All saplings in Nandi cluster mapped and verified.',
  },
  {
    title: 'Impact Story Published',
    detail: 'Your donor profile now includes one public impact timeline.',
  },
];

function contributionStatusClass(status: Contribution['status']) {
  if (status === 'Verified') {
    return 'bg-emerald-900/60 text-emerald-200 border border-emerald-700/50';
  }

  return 'bg-amber-900/60 text-amber-200 border border-amber-700/50';
}

export default function DonorDashboardPage() {
  return (
    <section className="min-h-screen px-5 pb-12 pt-8 md:px-10 md:pt-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="relative overflow-hidden rounded-[2rem] border border-[#cfe0c6] bg-gradient-to-br from-[#163a2a] via-[#214f37] to-[#7fa656] p-8 text-white shadow-2xl md:p-12">
          <div className="absolute -left-10 -top-14 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(223,255,188,0.45),rgba(223,255,188,0))]" />
          <div className="absolute -right-8 bottom-0 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(255,223,159,0.28),rgba(255,223,159,0))]" />

          <div className="relative z-10 grid items-center gap-7 md:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm font-semibold">
                <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
                Donor Impact Workspace
              </p>
              <h1 className="mb-4 font-[var(--font-display)] text-4xl leading-tight md:text-6xl">
                Welcome to your donor dashboard
              </h1>
              <p className="max-w-2xl text-base text-white/90 md:text-lg">
                This view is personalized for donors with contribution history,
                milestones, and next best impact actions.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/dashboard/trees"
                  className="rounded-full bg-[#f0f7e8] px-5 py-2.5 text-sm font-semibold text-[#214226] transition hover:bg-white"
                >
                  Track My Trees
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-white/25 bg-white/10 p-5 backdrop-blur-md">
              <p className="mb-3 text-sm font-semibold text-white/90">
                Personalized Snapshot
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-black/20 p-3">
                  <p className="text-xs uppercase tracking-wider text-white/70">
                    Active Donations
                  </p>
                  <p className="mt-1 text-2xl font-semibold">3</p>
                </div>
                <div className="rounded-xl bg-black/20 p-3">
                  <p className="text-xs uppercase tracking-wider text-white/70">
                    Next Milestone
                  </p>
                  <p className="mt-1 text-2xl font-semibold">150</p>
                </div>
                <div className="rounded-xl bg-black/20 p-3">
                  <p className="text-xs uppercase tracking-wider text-white/70">
                    Updates Pending
                  </p>
                  <p className="mt-1 text-2xl font-semibold">5</p>
                </div>
                <div className="rounded-xl bg-black/20 p-3">
                  <p className="text-xs uppercase tracking-wider text-white/70">
                    Profile Score
                  </p>
                  <p className="mt-1 text-2xl font-semibold">98%</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {donorMetrics.map((metric, index) => (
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
                {metric.trend}
              </p>
            </article>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-3xl border border-[#3c6c50] bg-gradient-to-br from-[#1f4733] to-[#173626] p-6 shadow-[0_12px_35px_rgba(0,0,0,0.26)] md:p-7">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="font-[var(--font-display)] text-3xl text-[#eff8e5]">
                Recent Contributions
              </h2>
              <span className="rounded-full bg-[#365f43] px-3 py-1 text-xs font-semibold text-[#cdeac7]">
                Donor View
              </span>
            </div>

            <div className="space-y-3">
              {recentContributions.map((contribution) => (
                <div
                  key={contribution.title}
                  className="rounded-xl border border-[#4a775b] bg-[#234838] p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-[#edf9e9]">
                      {contribution.title}
                    </p>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${contributionStatusClass(contribution.status)}`}
                    >
                      {contribution.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#bdd4c0]">{contribution.when}</p>
                  <p className="mt-3 text-base font-semibold text-[#dff2d9]">
                    {contribution.amount}
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-3xl border border-[#3c6c50] bg-gradient-to-br from-[#1f4733] to-[#173626] p-6 shadow-[0_12px_35px_rgba(0,0,0,0.26)] md:p-7">
            <h2 className="font-[var(--font-display)] text-3xl text-[#eff8e5]">
              Milestones
            </h2>
            <p className="mt-2 text-sm text-[#b5cfbb]">
              Your verified donor journey and key achievements.
            </p>

            <div className="mt-5 space-y-3">
              {milestones.map((milestone) => (
                <div
                  key={milestone.title}
                  className="rounded-xl border border-[#4a775b] bg-[#234838] p-4"
                >
                  <p className="text-sm font-semibold text-[#edf9e9]">
                    {milestone.title}
                  </p>
                  <p className="mt-1 text-xs text-[#bdd4c0]">{milestone.detail}</p>
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>
    </section>
  );
}

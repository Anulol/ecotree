type TreeRecord = {
  id: string;
  species: string;
  plantedOn: string;
  image: string;
  locationName: string;
  coordinates: string;
  survivalRate: number;
  health: 'Excellent' | 'Good' | 'Needs Attention';
  verifier: string;
};

const treeRecords: TreeRecord[] = [
  {
    id: 'ET-24091',
    species: 'Neem',
    plantedOn: 'Jan 14, 2026',
    image:
      'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1200&q=80',
    locationName: 'Bannerghatta Buffer Zone, Bengaluru',
    coordinates: '12.8058, 77.5773',
    survivalRate: 96,
    health: 'Excellent',
    verifier: 'AI + Field Ranger',
  },
  {
    id: 'ET-24092',
    species: 'Peepal',
    plantedOn: 'Feb 02, 2026',
    image:
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
    locationName: 'Nandi Foothills, Chikkaballapur',
    coordinates: '13.3906, 77.6838',
    survivalRate: 91,
    health: 'Good',
    verifier: 'Satellite + Volunteer',
  },
  {
    id: 'ET-24103',
    species: 'Indian Badam',
    plantedOn: 'Mar 10, 2026',
    image:
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=80',
    locationName: 'Yelahanka Urban Forest Patch',
    coordinates: '13.0941, 77.5970',
    survivalRate: 88,
    health: 'Good',
    verifier: 'AI + IoT Moisture Sensor',
  },
  {
    id: 'ET-24121',
    species: 'Pongamia',
    plantedOn: 'Mar 28, 2026',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    locationName: 'Hebbal Lake Green Belt',
    coordinates: '13.0358, 77.5970',
    survivalRate: 83,
    health: 'Needs Attention',
    verifier: 'Field Ranger Follow-up',
  },
];

function healthPillColor(health: TreeRecord['health']) {
  if (health === 'Excellent') {
    return 'bg-emerald-900/70 text-emerald-200 border border-emerald-700/60';
  }
  if (health === 'Good') {
    return 'bg-lime-900/70 text-lime-200 border border-lime-700/60';
  }
  return 'bg-amber-900/70 text-amber-200 border border-amber-700/60';
}

export default function TreesPage() {
  return (
    <section className="min-h-screen px-5 pb-12 pt-8 md:px-10 md:pt-10">
      <div className="mx-auto max-w-7xl">
        <div className="animate-[fadeUp_0.8s_var(--ease-out)_both] relative overflow-hidden rounded-[2rem] border border-[#d5dfc7] bg-gradient-to-br from-[#1c3f2f] via-[#295c3b] to-[#8aa95a] p-8 text-white shadow-2xl md:p-12">
          <div className="absolute -left-10 -top-16 h-56 w-56 animate-pulse rounded-full bg-[radial-gradient(circle,rgba(232,255,201,0.55),rgba(232,255,201,0))]" />
          <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1 text-sm font-semibold backdrop-blur">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-300" />
                Live Tree Intelligence
              </p>
              <h1 className="mb-4 font-[var(--font-display)] text-4xl leading-tight md:text-6xl">
                Every tree has a story you can track in real time
              </h1>
              <p className="max-w-xl text-base text-white/90 md:text-lg">
                Verified images, GPS-tagged locations, and survival insights from
                field teams and AI monitoring, all in one place.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-white/25 bg-white/10 p-4 backdrop-blur-md animate-[sway1_4.2s_ease-in-out_infinite]">
              <img
                src="https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?auto=format&fit=crop&w=1200&q=80"
                alt="Young tree growing with sunlight"
                className="h-56 w-full rounded-xl object-cover md:h-64"
              />
              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-lg bg-black/20 p-3">
                  <p className="text-xs uppercase tracking-wider text-white/70">
                    Tracked
                  </p>
                  <p className="text-lg font-semibold">24,902</p>
                </div>
                <div className="rounded-lg bg-black/20 p-3">
                  <p className="text-xs uppercase tracking-wider text-white/70">
                    Live
                  </p>
                  <p className="text-lg font-semibold">98.1%</p>
                </div>
                <div className="rounded-lg bg-black/20 p-3">
                  <p className="text-xs uppercase tracking-wider text-white/70">
                    Alerts
                  </p>
                  <p className="text-lg font-semibold">37</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-2">
          {treeRecords.map((tree, idx) => (
            <article
              key={tree.id}
              className="animate-[cardUp_0.55s_var(--ease-out)_both] overflow-hidden rounded-2xl border border-[#426f54] bg-gradient-to-br from-[#214a35] to-[#193728] shadow-[0_12px_30px_rgba(0,0,0,0.28)]"
              style={{ animationDelay: `${idx * 120}ms` }}
            >
              <img
                src={tree.image}
                alt={`${tree.species} tree`}
                className="h-52 w-full object-cover"
              />

              <div className="p-5 md:p-6">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h2 className="font-[var(--font-display)] text-2xl text-[#f0f8e8]">
                    {tree.species}
                  </h2>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${healthPillColor(tree.health)}`}
                  >
                    {tree.health}
                  </span>
                </div>

                <p className="mb-4 text-sm text-[#bfd4c1]">
                  Tree ID:{' '}
                  <span className="font-semibold text-[#e7f7de]">{tree.id}</span>{' '}
                  | Planted on {tree.plantedOn}
                </p>

                <div className="space-y-3 text-sm text-[#dbe9dd]">
                  <p>
                    <strong>Live Location:</strong> {tree.locationName}
                    <br />
                    <span className="text-[#a9bdaa]">{tree.coordinates}</span>
                  </p>
                  <p>
                    <strong>Survival Rate:</strong> {tree.survivalRate}%
                  </p>
                  <p>
                    <strong>Verified By:</strong> {tree.verifier}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

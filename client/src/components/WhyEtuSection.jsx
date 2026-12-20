import { ShieldCheck, Gauge, Sparkles, PaintBucket } from 'lucide-react';

const ADVANTAGES = [
  {
    badge: 'Best-in-Class PPF Rolls',
    title: 'Zero Glue Marks. Zero Yellowing.',
    description:
      'Cheap PVC and TPH films bake adhesive residue into your factory clearcoat and peel at the edges. ETU installs genuine 200μm aliphatic TPU rolls in a dust-controlled bay with tucked edges-leaving zero glue marks even years later upon removal.',
    points: ['Genuine self-healing aliphatic TPU', 'Cleanroom edge-wrapped seams', 'Safe, residue-free future removal'],
    icon: ShieldCheck,
    accent: 'text-emerald-400',
  },
  {
    badge: 'Verified Performance Tuning',
    title: 'Data-Logged Performance',
    description:
      'From daily German sedans to Stage 3 Fortuner and Porsche builds, every ECU & TCU remap is paired with supporting cooling, intake, and valvetronic exhaust hardware-verified with live OBD & dyno telemetry.',
    points: ['Custom ECU & TCU calibration', 'Turbo, intercooler & exhaust builds', 'Preventive mechanical diagnostics'],
    icon: Gauge,
    accent: 'text-rose-400',
  },
  {
    badge: 'Downdraft Paint Booth',
    title: 'Factory-Grade Paint & Restoration',
    description:
      'We strip away poor prior bodywork, level panels to bare metal, match OEM or bespoke shades by spectrophotometer, and cure every coat in a heated downdraft booth.',
    points: ['Spectrophotometer color accuracy', 'Heated downdraft bake curing', 'Multi-stage wet-sand mirror finish'],
    icon: PaintBucket,
    accent: 'text-amber-400',
  },
  {
    badge: 'Red Carpet & Audison Audio',
    title: 'Ultrasonic Precision & Studio Sound',
    description:
      'Before any machine polisher touches your paint, we map clearcoat microns ultrasonically. Inside the cabin, we pair dry-steam sanitization with zero-wire-cut Audison DSP audio and acoustic damping.',
    points: ['Ultrasonic paint-depth mapping', 'pH-neutral leather & Alcantara care', 'OEM-harness DSP audio integration'],
    icon: Sparkles,
    accent: 'text-rose-400',
  },
];

export default function WhyEtuSection() {
  return (
    <section id="why-etu" className="border-b border-zinc-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-[90rem] px-3 sm:px-5 lg:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-rose-400">
            THE ETU ADVANTAGE
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Why Enthusiasts Trust ETU Studios
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            No cheap film shortcuts, no canned tunes-just verified engineering, genuine TPU rolls,
            and cleanroom craftsmanship under one roof.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {ADVANTAGES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition hover:border-zinc-700"
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${item.accent}`}>
                    {item.badge}
                  </span>
                  <Icon className={`h-5 w-5 ${item.accent}`} />
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {item.description}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-zinc-800/80 pt-4 text-xs text-zinc-400">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { Heart, Shield, Swords } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-border/60 bg-card p-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight">Everlast Candy War Room</h1>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Tactical dashboard for the guild war — track deaths, PvP activity and team readiness
          in one place.
        </p>
      </section>
      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: Swords, title: 'War score', desc: 'Live kills and losses across both sides.' },
          { icon: Shield, title: 'Candy Awards', desc: 'Last hits and participation rankings.' },
          { icon: Heart, title: 'Team rally', desc: 'Alliance online and war calls.' },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-lg border border-border/60 bg-card p-6">
            <Icon className="h-6 w-6 text-primary" />
            <h2 className="mt-3 font-semibold">{title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

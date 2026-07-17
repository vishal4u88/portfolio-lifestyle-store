import Link from "next/link";
import { Leaf, Hammer, Heart } from "lucide-react";

export const metadata = { title: "About — Lumora" };

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-20">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">
        Our story
      </p>
      <h1 className="mt-2 text-4xl font-bold text-stone-900">
        Objects made to be kept.
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-stone-600">
        Lumora began with a simple frustration: too much stuff, too little that
        lasts. We design and curate a small, considered collection of home,
        wellness and fashion essentials — made by people who care, from
        materials that endure.
      </p>
      <p className="mt-4 leading-relaxed text-stone-600">
        No endless aisles, no planned obsolescence. Just fewer, better things
        for a calmer, more beautiful everyday.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        {[
          { i: Leaf, t: "Considered materials", d: "Natural, recycled and responsibly sourced wherever possible." },
          { i: Hammer, t: "Made to last", d: "Built and finished to survive years of daily use." },
          { i: Heart, t: "Loved daily", d: "A community of people who actually use what they buy." },
        ].map((v) => (
          <div key={v.t} className="rounded-2xl border border-stone-200 bg-white p-6">
            <v.i className="h-8 w-8 text-brand-500" />
            <h3 className="mt-4 font-semibold text-stone-900">{v.t}</h3>
            <p className="mt-2 text-sm text-stone-500">{v.d}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link href="/shop" className="inline-flex rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white hover:bg-stone-800">
          Explore the collection
        </Link>
      </div>
    </section>
  );
}

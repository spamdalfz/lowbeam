export default function Features({ heading, items }) {
  return (
    <section className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]">
      <h2>{heading}</h2>
      <dl className="border-t border-mist">
        {items.map((feature) => (
          <div key={feature._key} className="grid gap-x-8 gap-y-1 border-b border-mist py-6 sm:grid-cols-[1fr_1.6fr]">
            <dt className="text-xl leading-snug font-bold">{feature.title}</dt>
            <dd className="text-slate">{feature.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function Steps({ heading, items }) {
  return (
    <section className="wrap section">
      <h2>{heading}</h2>
      <ol className="mt-10 grid gap-x-12 gap-y-9 md:grid-flow-col md:auto-cols-fr">
        {items.map((step, index) => (
          <li key={step._key} className="grid grid-cols-[2.25rem_1fr] gap-x-3 md:block">
            <span aria-hidden="true" className="block text-3xl leading-none font-extrabold text-dusk md:mb-4 md:text-5xl">
              {index + 1}
            </span>
            <div>
              <h3>{step.title}</h3>
              <p className="mt-2 max-w-md text-slate">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

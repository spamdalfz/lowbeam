export default function Integrations({ heading, items }) {
  return (
    <section className="wrap section">
      <h2>{heading}</h2>
      <ul className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item._key}>
            <h3>{item.name}</h3>
            <p className="mt-1 text-slate">{item.use}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
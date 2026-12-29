export default function Faq({ heading, items }) {
  return (
    <section className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]">
      <h2>{heading}</h2>
      <div className="border-t border-mist">
        {items.map((item) => (
          <details key={item._key} className="group border-b border-mist">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl leading-snug font-bold [&::-webkit-details-marker]:hidden">
              {item.question}
              <svg
                viewBox="0 0 20 20"
                aria-hidden="true"
                className="size-5 shrink-0 transition-transform group-open:rotate-180"
              >
                <path d="m3 6.5 7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2.5" />
              </svg>
            </summary>
            <p className="max-w-2xl pb-6 text-slate">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

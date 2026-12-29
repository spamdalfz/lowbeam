import CtaLink from '../CtaLink';

export default function Pricing({ heading, plans }) {
  return (
    <section className="wrap section">
      <h2>{heading}</h2>
      <ul className="mt-10 grid gap-10 md:grid-flow-col md:auto-cols-fr">
        {plans.map((plan) => (
          <li key={plan._key} className="border-t-2 border-night pt-6">
            <h3>{plan.name}</h3>
            <p className="mt-1 text-3xl font-extrabold">{plan.price}</p>
            <p className="mt-2 text-slate">{plan.summary}</p>
            <ul className="mt-5 list-disc space-y-1 pl-5">
              {plan.includes?.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            {plan.button && (
              <CtaLink intent={plan.button.intent} location="pricing" className="button button-main mt-6">
                {plan.button.label}
              </CtaLink>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
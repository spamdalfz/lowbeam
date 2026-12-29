import Buttons from '../Buttons';

export default function CtaBand({ heading, body, buttons }) {
  return (
    <section className="bg-dawn">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-16 gap-y-7 py-16 lg:py-20">
        <div>
          <h2>{heading}</h2>
          {body && <p className="mt-3 max-w-xl">{body}</p>}
        </div>
        <Buttons buttons={buttons} location="closing" />
      </div>
    </section>
  );
}

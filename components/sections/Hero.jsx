import Buttons from '../Buttons';
import NightStrip from '../NightStrip';

export default function Hero({ headline, intro, buttons, nightTitle, alerts }) {
  return (
    <section>
      <div className="wrap grid gap-x-16 gap-y-7 pt-10 pb-14 md:pt-16 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:pb-20">
        <h1>{headline}</h1>
        <div className="lg:pb-2">
          <p className="max-w-xl text-xl leading-normal">{intro}</p>
          <div className="mt-7">
            <Buttons buttons={buttons} location="hero" />
          </div>
        </div>
      </div>
      {alerts?.length > 0 && <NightStrip title={nightTitle} alerts={alerts} />}
    </section>
  );
}

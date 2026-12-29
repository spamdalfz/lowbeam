import CtaLink from './CtaLink';

export default function Buttons({ buttons, location }) {
  return (
    <div className="flex flex-wrap gap-3">
      {buttons.map((button, index) => (
        <CtaLink
          key={button._key}
          intent={button.intent}
          location={location}
          className={`button ${index === 0 ? 'button-main' : 'button-plain'}`}
        >
          {button.label}
        </CtaLink>
      ))}
    </div>
  );
}

import Comparison from './Comparison';
import CtaBand from './CtaBand';
import Faq from './Faq';
import Features from './Features';
import Hero from './Hero';
import Steps from './Steps';
import Integrations from './Integrations';

// Matches each section type in Sanity to the component that draws it.
// To add a section: write its schema in /sanity/sections, write its component here,
// then add one line to this list.
const components = {
  hero: Hero,
  steps: Steps,
  features: Features,
  comparison: Comparison,
  faq: Faq,
  ctaBand: CtaBand,
  integrations: Integrations,
};

export default function Sections({ sections }) {
  return sections.map((section) => {
    const Section = components[section._type];
    return Section ? <Section key={section._key} {...section} /> : null;
  });
}

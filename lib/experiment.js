export const VARIANTS = ['a', 'b'];
export const VARIANT_COOKIE = 'lowbeam_variant';
export const PREVIEW_COOKIE = 'lowbeam_preview';

export const isVariant = (value) => VARIANTS.includes(value);

// Picks a version from a piece of text. The same text always gets the same version,
// and across many visitors it comes out close to 50/50.
export function pickVariant(text) {
  let hash = 2166136261;
  for (const character of text) {
    hash = Math.imul(hash ^ character.codePointAt(0), 16777619);
  }
  return VARIANTS[((hash >>> 16) ^ (hash >>> 8)) % 2 === 0 ? 0 : 1];
}

// Version B swaps the headline in the page's first section. Nothing else changes,
// so any difference in clicks can be put down to the headline.
export function applyExperiment(page, variant) {
  const { experiment } = page;
  if (!experiment?.enabled || !experiment.headlineB || variant !== 'b') return page;

  const [first, ...rest] = page.sections;
  return { ...page, sections: [{ ...first, headline: experiment.headlineB }, ...rest] };
}

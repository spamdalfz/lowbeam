# Lowbeam

A marketing site for a made-up product, built to show how I'd run a B2B website: marketing can publish without waiting on a developer, every trial and demo click is tracked, and changes are tested instead of guessed at.

**[See it live](https://lowbeam-zeta.vercel.app/)**

Built with Next.js, Sanity and Tailwind CSS. Lowbeam isn't real, and the forms don't save anything.

![The Lowbeam home page](app/opengraph-image.png)

## What it does

**Marketing builds the pages.** Landing pages are made in Sanity from a set of sections that can be added, removed and reordered. New pages go live about a minute after they're published, with no deploy. The Studio warns about long page titles, missing headings and addresses already in use.

**Headlines can be A/B tested from the Studio.** An editor writes a second headline and what they expect to happen, then switches the test on. Visitors are split about 50/50 and keep the same version when they come back. Both versions are built ahead of time and served at one address, so there's no flicker and nothing extra for search engines to index.

**Tracking covers the whole path.** A click on the home page and a form sent on another page both carry the test version, so leads can be compared as well as clicks. Google Tag Manager only loads after the visitor agrees.

**Short links and redirects don't need a developer.** Editors add them in Sanity, with UTM tags if they need them. If someone points a redirect at another redirect, the Studio asks for the final page instead, which keeps chains from building up.

## Run it

You need Node 22.21 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. With no setup, the site runs on the content in `content/starter.js`.

To edit it in Sanity:

1. Copy `.env.example` to `.env.local` and add a Sanity project ID.
2. Run `npm run seed` to copy the starter content into Sanity.
3. Run `npx sanity cors add http://localhost:3000 --credentials` so the Studio can sign in.
4. Restart the site and open http://localhost:3000/studio.

## Where things are

| Folder | What's in it |
| --- | --- |
| `sanity/` | What editors can fill in: pages, sections and redirects |
| `components/sections/` | How each section looks, one file per section |
| `proxy.js` | Puts visitors in version A or B before the page loads |
| `lib/track.js` | The one function every tracked event goes through |
| `app/(site)/v/` | The route that builds every landing page |

## Add a section

1. Describe its fields in `sanity/sections/`.
2. Add it to `sanity/schema.js` and to the `sections` list in `sanity/landingPage.js`.
3. Write its component in `components/sections/`.
4. Add one line to `components/sections/index.jsx`.

## Events

These are pushed to the `dataLayer` for Google Tag Manager. Events from visitors in a test also include `experiment_id` and `experiment_variant`.

| Event | When it fires | Details |
| --- | --- | --- |
| `experiment_view` | Someone sees a page with a test running | |
| `cta_click` | Someone clicks a trial or demo button | `cta_intent`, `cta_location` |
| `generate_lead` | A form is sent | `lead_type` |
| `form_error` | A form is sent with something missing | `lead_type`, `fields` |

## Read a test

Add `?version=a` or `?version=b` to any address to see that version. Those visits aren't counted.

When the test is done, get the visitors and clicks for each version from GA4 and run:

```bash
npm run ab -- 1200 48 1180 71
```

It prints the difference between the versions and how likely it is to be luck.

## What I'd add next

- Draft previews, so editors can see a page before publishing it
- Sending form leads to HubSpot
- Tests on sections other than the headline

## How it was built

I built this with Claude as a coding assistant. Claude wrote the base of the site and the Pricing component. I built the Integrations section, set up Sanity and Vercel, and shipped the changes through pull requests.

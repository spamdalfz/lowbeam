import { notFound } from 'next/navigation';
import { intents } from '@/lib/site';
import LeadForm from './LeadForm';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(intents).map((intent) => ({ intent }));
}

export async function generateMetadata({ params }) {
  const { intent } = await params;
  return {
    title: `${intents[intent]?.heading ?? 'Get started'} | Lowbeam`,
    // Form pages don't need to show up in search results.
    robots: { index: false, follow: true },
  };
}

export default async function StartPage({ params }) {
  const { intent } = await params;
  if (!intents[intent]) notFound();

  return (
    <main id="main" className="wrap grid gap-x-16 gap-y-8 pt-10 pb-24 md:pt-16 lg:grid-cols-2">
      <div>
        <h1>{intents[intent].heading}</h1>
        <p className="mt-5 max-w-md">
          This form works, but Lowbeam isn’t real. Nothing you type is saved or passed on to anyone.
        </p>
      </div>
      <LeadForm intent={intent} button={intents[intent].button} />
    </main>
  );
}

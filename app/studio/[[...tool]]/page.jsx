import { projectId } from '@/lib/sanity';
import Studio from './Studio';

export { metadata, viewport } from 'next-sanity/studio';
export const dynamic = 'force-static';

export default function StudioPage() {
  if (!projectId) {
    return (
      <main style={{ maxWidth: '40rem', margin: '4rem auto', padding: '0 1.5rem', fontFamily: 'system-ui' }}>
        <h1>Connect Sanity to open the Studio</h1>
        <p>
          Add your project ID to <code>.env.local</code> as <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code>, then
          restart the site.
        </p>
      </main>
    );
  }
  return <Studio />;
}

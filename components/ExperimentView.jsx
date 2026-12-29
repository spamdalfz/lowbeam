'use client';

import { useEffect } from 'react';
import { PREVIEW_COOKIE } from '@/lib/experiment';
import { rememberExperiment, track } from '@/lib/track';

// Records that this visitor saw a version of the test.
export default function ExperimentView({ id, variant }) {
  useEffect(() => {
    // Someone checking a version by hand isn't a real visitor.
    if (document.cookie.includes(`${PREVIEW_COOKIE}=`)) return;

    rememberExperiment({ experiment_id: id, experiment_variant: variant });
    track('experiment_view');
  }, [id, variant]);

  return null;
}

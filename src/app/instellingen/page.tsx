

'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function InstellingenRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/instellingen/profiel');
  }, [router]);

  return null;
}

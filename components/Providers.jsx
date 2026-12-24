'use client';

import { FingerprintProvider } from '@fingerprint/react';

// Fingerprint public API key (safe to expose in the browser) and workspace region.
const PUBLIC_API_KEY = 'WCk9H50Srp0utba03WLQ';
const REGION = 'eu';

export default function Providers({ children }) {
  return (
    <FingerprintProvider apiKey={PUBLIC_API_KEY} region={REGION}>
      {children}
    </FingerprintProvider>
  );
}

// FIX AUD-024 (P1): SSR the CTA so the phone number + eitaa link are in
// initial HTML. The previous version used dynamic(() => import('./cta'),
// { ssr: false }) which prevented the CTA content from being in initial HTML.
//
// The CTA component itself is still a client component (it has interactivity),
// but it is now server-imported (no ssr:false) so Next.js will render it
// server-side first, then hydrate the client-side event handlers.
import CTAFloat from './cta';

export default function ClientCtaWrapper() {
  return <CTAFloat />;
}

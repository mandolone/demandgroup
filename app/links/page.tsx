import type { Metadata } from 'next';
import Script from 'next/script';
import { bioHtml } from './content';
export const metadata: Metadata = { title: 'Demand Group — Find Your Watch Face', description: 'Original Wear OS watch faces, designed in Italy. Watch previews and find your favourite on Google Play.', alternates: { canonical: '/links/' }, openGraph: { title: 'Demand Group — Find Your Watch Face', url: '/links/', images: ['/products/lavaorange-verified.webp'] } };
export default function BioPage(){return <><div dangerouslySetInnerHTML={{__html:bioHtml}}/><Script type="module" src="/bio.js" strategy="afterInteractive"/></>;}

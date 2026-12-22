import Callsign from '../../components/Callsign.jsx'
import { profile } from '../../content.js'
import { callsign } from '../../callsign.js'

const title = `${callsign.title} | ${profile.name}`

// The preview image is opengraph-image.png in this folder, which X cards use
// too. twitter is set here so the card doesn't keep the home page's words.
export const metadata = {
  title,
  description: callsign.description,
  alternates: { canonical: callsign.path },
  openGraph: { title, description: callsign.description, type: 'article', url: callsign.path },
  twitter: { card: 'summary_large_image', title, description: callsign.description },
}

export default function Page() {
  return (
    <>
      {/* Without script the demos would wait on their first frame forever. */}
      <noscript><style>{'.demo [data-step],.demo .was,.demo .replay{animation:none!important}.demo .cur{display:none}'}</style></noscript>
      <Callsign />
    </>
  )
}

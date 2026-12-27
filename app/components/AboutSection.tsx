import { site } from '@/lib/site'
import BioText from './BioText'

// Visible bio: search engines and AI answers quote page text, so this stays open (no "read more")
export default function AboutSection() {
  const { description, highlights } = site.about
  return (
    <section aria-labelledby="about-heading">
      <h2 id="about-heading" className="font-mono text-[24px] font-semibold leading-none tracking-[-0.03em] text-zinc-50">
        About
      </h2>
      <p className="mt-3 text-[12px] leading-[1.55] tracking-[-0.01em] text-zinc-400"><BioText>{description}</BioText></p>
      <ul className="mt-2.5 list-disc space-y-1 pl-4 text-[12px] leading-[1.55] tracking-[-0.01em] text-zinc-400 marker:text-zinc-600">
        {highlights.map((item) => (
          <li key={item}><BioText>{item}</BioText></li>
        ))}
      </ul>
    </section>
  )
}

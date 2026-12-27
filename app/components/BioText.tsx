// Keeps hyphenated words ("co-founder") on one line. Done in CSS rather than with a special hyphen
// character, so the text stays plain for search engines and copy-paste.
export default function BioText({ children }: { children: string }) {
  return children.split(/(\S+-\S+)/).map((part, i) =>
    // split() puts the captured hyphenated words at the odd positions
    i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part
  )
}

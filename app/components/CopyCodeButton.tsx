'use client'

import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { copyText } from '@/lib/copy-text'
import { focusRing } from './booking/styles'

// Discount code chip: copies the code so visitors still have it after the site opens.
// relative z-10 keeps it above the card's stretched link.
export default function CopyCodeButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)

  // "Copied" confirmation disappears after 2s
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  return (
    <>
      <button
        type="button"
        onClick={async () => setCopied(await copyText(code))}
        aria-label={`Copy discount code ${code}`}
        className={`relative z-10 inline-flex items-center gap-2.5 rounded-lg border border-dashed border-white/15 py-1 pl-2.5 pr-2 transition-colors hover:border-white/30 ${focusRing}`}
      >
        <span className="font-mono text-[13px] text-zinc-50">{code}</span>
        {/* Fixed width so swapping Copy/Copied doesn't shift the chip */}
        <span className="flex w-[62px] items-center justify-end gap-1 text-[12px] text-zinc-400">
          {copied ? <Check className="size-3.5 text-phthalo-300" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
          {copied ? 'Copied' : 'Copy'}
        </span>
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? 'Discount code copied' : ''}
      </span>
    </>
  )
}

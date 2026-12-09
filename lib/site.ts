// Single source of truth for the link-in-bio page content and booking rules (shared by page and server).
// Values marked PLACEHOLDER need confirming before going live.

export type SocialIcon = 'instagram' | 'tiktok' | 'linkedin' | 'github'

export const site = {
  name: 'Antonije Mirkovic',
  url: 'https://mirkovic.dev',
  handle: '@mirkovicdev',
  avatar: {
    src: '/avatar.webp',
    zoom: 1.4, // 1 = whole photo; zoom is done in CSS so the file stays untouched
    focus: '50% 45%', // point that stays fixed while zooming (roughly the face)
  },
  contactEmail: 'contact@mirkovic.dev',

  // go.quantframe.io links open the real site directly instead of Instagram's in-app browser
  socials: [
    { label: 'Instagram', href: 'https://go.quantframe.io/instagram', icon: 'instagram' },
    { label: 'TikTok', href: 'https://tiktok.com/@mirkovicdev', icon: 'tiktok' },
    { label: 'LinkedIn', href: 'https://go.quantframe.io/linkedin', icon: 'linkedin' },
    { label: 'GitHub', href: 'https://go.quantframe.io/github', icon: 'github' },
  ] satisfies { label: string; href: string; icon: SocialIcon }[],

  // First link: the home page of frontierhack.com is the waitlist (UTM tags mark sign-ups that came from this page)
  frontierhack: {
    href: 'https://frontierhack.com/?utm_source=mirkovic.dev&utm_medium=social&utm_campaign=link-in-bio',
    description: 'Compete for cash prizes, introductions to the firms and interviews. Join the waitlist.',
    image: '/frontierhack-card.webp', // 1200×630 social preview, shown whole
    logo: '/frontierhack-logo.png', // 512×512, same file as frontierhack.com/icon.png
  },

  quantframe: {
    href: 'https://go.quantframe.io/home',
    description: 'Want to work in quant? Start here: real projects, 1,000+ problems and a roadmap built around you.',
  },

  discord: {
    href: 'https://go.quantframe.io/discord',
    title: 'Discord community',
    description: 'Ask questions, share progress and meet people on the same path.',
  },

  // Affiliate link, below Discord. The code gives visitors the discount and credits me
  lse: {
    href: 'https://londonstrategicedge.com/',
    title: 'London Strategic Edge',
    description: 'The largest free archive of market data, plus backtesting and live charts.',
    discount: '10% off',
    code: 'MIRKOV',
    logo: '/lse-logo.jpg', // 744×744, same file as londonstrategicedge.com/lse-logo-square.jpeg, untouched
    // Part of the logo shown in the icon tile (the two candles), in % of the image: framed in CSS, the file stays whole
    logoMark: { x: 16.8, y: 32.1, w: 18.7, h: 32.3 },
  },

  booking: {
    durationMin: 45,
    bufferMin: 15, // kept free between calls
    currency: 'USD',
    hostTimeZone: 'Europe/Oslo', // opened hours (admin page) are in this time zone
    daysAhead: 56, // booking window; keep it whole weeks (the copy says "next N weeks"). The admin calendar dims days past it
    minNoticeHours: 24,
    holdMinutes: 15, // how long a time stays reserved while someone is paying
    reminderMinutesBefore: 60, // one reminder email to the client, this long before the call

    // Price is per tier; each topic belongs to one tier. The server charges from this, never from the browser.
    tiers: [
      { id: 'career', label: 'Career & study', price: 500 },
      { id: 'technical', label: 'Technical session', price: 750 },
    ] satisfies { id: TierId; label: string; price: number }[],
    topics: [
      { id: 'study-plan', label: 'Study plan', tier: 'career' },
      { id: 'career-advice', label: 'Career advice', tier: 'career' },
      { id: 'general-chat', label: 'General chat', tier: 'career' },
      { id: 'project-consulting', label: 'Project consulting', tier: 'technical' },
      { id: 'lesson', label: '1:1 lesson on a topic', tier: 'technical' },
    ] satisfies { id: string; label: string; tier: TierId }[],
    backgrounds: [
      { id: 'student', label: 'Student' },
      { id: 'working', label: 'Working' },
      { id: 'switching', label: 'Switching into quant' },
    ],
    custom: {
      label: 'Long-term help or collaboration',
      description: 'Email me the scope and we take it from there.',
    },
    cancellationPolicy:
      'Free cancellation or rescheduling until 24 hours before the call: just email contact@mirkovic.dev. No refunds after that.',

    // Free calls through personal one-time links (created on /admin), same open hours as paid calls
    invite: {
      path: '/meet', // links look like mirkovic.dev/meet/<token>
      title: 'Call with Antonije', // page heading, client emails and reminders
      policy: "Can't make it? Email contact@mirkovic.dev and we find another time.",
    },
  },
}

export type TierId = 'career' | 'technical'

// "$60" style price label
export function formatPrice(amount: number, currency: string) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

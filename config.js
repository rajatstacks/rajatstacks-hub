/**
 * Feature Flags & Growth Config for @rajatstacks Hub.
 * Phase 1: Keep all monetization & waitlist flags FALSE for Days 1–20 (100% free utility).
 * Flip flags to true from Day 21–30+ without editing layout or app code.
 */
const HUB_CONFIG = {
  PAGE_SIZE: 10,
  DM_QUICK_CHIPS_LIMIT: 5,
  NEXT_UP_LABEL: 'Next: Day 07 — 125. Valid Palindrome (Two Pointers)',
  SUGGEST_TOPIC_URL: '', // Optional: paste Tally / Google Form URL anytime

  // Phase 2 Analytics: Paste your Cloudflare Web Analytics token when ready (free)
  CLOUDFLARE_ANALYTICS_TOKEN: '',

  // Phase 2 Monetization Slot (OFF for Days 1–29)
  ENABLE_VAULT_OFFER: false,
  VAULT_OFFER: {
    badge: 'OPTIONAL BUNDLE • SAVE HOURS',
    title: '60-Day DSA Visual Vault (PDF + Notion Tracker)',
    subtitle: 'All 60 HD cheat sheets, multi-language templates, and printable revision maps in one offline pack.',
    ctaText: 'Get the Vault →',
    url: '',
  },

  // Phase 2 Email / Waitlist Capture (OFF for Days 1–20)
  ENABLE_WAITLIST: false,
  WAITLIST: {
    badge: 'FREE UPDATES',
    title: 'Get Notified When Series 2 (System Design) Drops',
    subtitle: 'Receive the free 18-Pattern Printable Roadmap PDF + launch alerts.',
    ctaText: 'Join Free Waitlist →',
    url: '',
  },

  // Phase 2 Footer Inquiry Link (OFF for Days 1–29)
  ENABLE_SPONSORS: false,
  SPONSORS: {
    label: 'Sponsorships, Collaborations & 1:1 Guidance:',
    ctaText: 'Reach Out / Book →',
    url: '',
  },
};

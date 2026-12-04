/**
 * Site-wide content and links. Edit this file first: everything marked
 * TODO is a placeholder that shows up on the live page.
 */
export const site = {
  name: 'Your Name', // TODO: your name
  initials: 'YN', // TODO: shown in the nav logo
  title: 'Your Name — Software & Markets', // TODO: browser tab / SEO title
  description:
    'Computer science student building software for financial markets. Currently working on MercuryATS, an algorithmic trading system.',
  url: 'https://lalolel.github.io',
  locale: 'en',

  hero: {
    eyebrow: 'Computer Science · Fintech',
    headline: ['Building software', 'for the markets.'],
    intro:
      'I study computer science and spend the rest of my time on finance — designing trading systems, reading market microstructure papers, and turning ideas into code.',
  },

  about: {
    statement: 'Engineering is how I think. Markets are what I think about.',
    paragraphs: [
      // TODO: rewrite in your own voice. Keep it short and human.
      "I'm a computer science student with a long-running obsession with financial markets. What started as curiosity about how prices move became a goal: building the systems that move them.",
      "Right now that means MercuryATS, an algorithmic trading system I'm designing from the ground up. I'm aiming for a career in fintech, where careful engineering and financial thinking meet.",
    ],
    focus: ['Algorithmic trading', 'Market data', 'Quantitative methods', 'Backend systems'],
    // TODO: only list what you can talk about confidently in an interview.
    skills: {
      Languages: ['Python', 'TypeScript', 'SQL'],
      Tools: ['Git', 'Linux', 'Docker'],
      Finance: ['Backtesting', 'Portfolio theory', 'Options basics'],
    },
  },

  contact: {
    email: null as string | null, // TODO: 'you@example.com'
    resumeUrl: null as string | null, // TODO: put resume.pdf in /public and set '/resume.pdf'
    links: [
      { label: 'GitHub', href: 'https://github.com/lalolel' },
      // TODO: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
    ],
  },
} as const;

export const nav = [
  { label: 'About', href: '/#about' },
  { label: 'Work', href: '/#work' },
  { label: 'Contact', href: '/#contact' },
] as const;

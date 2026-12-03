// ─────────────────────────────────────────────────────────────
//  CURRENT EVENT — edit this one file when the next run opens.
//  Everything on the Home and Events pages reads from here.
// ─────────────────────────────────────────────────────────────

export const currentEvent = {
  name: 'Heart & Sole 2027',
  // The run's own page lives at /events/<slug>/
  slug: 'heart-and-sole-2027',
  // How the name breaks across lines in the big headings
  headingLines: ['Heart', '& Sole', '2027'],
  tagline: 'Our Valentine\'s run is back.',
  // One or two sentences under the big heading on the Events page and the run's page
  heroLede: 'Run 1 km or 5 km at PIER 88, Liloan on February 14 at 6:00 PM. ₱150 gets you a race bib, an acrylic medal, post-run snacks, event photos and a raffle entry.',
  // For search results and social shares (keep under ~160 characters)
  description:
    "Heart & Sole 2027: Outbound Society's Valentine's run on Feb 14, 6 PM at PIER 88, Liloan, Cebu. 1 km or 5 km for ₱150, with a medal and raffle. Register online.",
  // A few short paragraphs for the run's page
  story: [
    "Heart & Sole is our Valentine's run, and it's back on February 14, 2027 at 6:00 PM at PIER 88 in Liloan, Cebu. Bring your partner, your friends or just yourself.",
    'Pick the 1 km or the 5 km. Entry is ₱150 for either distance and gets you a race bib, an acrylic medal, post-run snacks, event photos and a raffle entry.',
    "The first 30 registrants get a Valentine's gift from Chen's Creations. Walk, jog or run: every finisher counts.",
  ],
  // Photos from a past run, shown on this run's page until race day
  galleryFrom: 'heart-and-sole-2026',
  // Race day (Philippine time, UTC+8). Used for the countdown and search engines' event listings.
  date: '2027-02-14',
  startsAt: '2027-02-14T18:00:00+08:00',
  registrationOpens: '2026-12-01T09:00:00+08:00',
  // Leave both empty while there is no announced deadline
  registrationClosesAt: '',
  registrationCloses: '',
  dateLabel: 'February 14, 2027',
  venue: 'PIER 88',
  address: 'Liloan, Cebu',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=PIER+88+Liloan+Cebu',
  fee: '₱150',
  price: '150', // lowest entry fee in pesos, for search engines
  feeNote: '1 km or 5 km · ₱150',
  distances: '1 km · 5 km',
  registerUrl: 'https://forms.gle/RVUe3YHv4brLHLoH7',
  registerNote: "Register online. The first 30 registrants get a Valentine's gift from Chen's Creations.",
  // Set to false once registration closes to swap the button for "Registration closed".
  registrationOpen: true,
  poster: 'hs27-poster', // file name in src/assets/photos (without .jpg)
  posterAlt: 'Heart and Sole 2027 poster: February 14, 2027, 6:00 PM at PIER 88, Liloan, Cebu. ₱150 registration fee.',
  heroPhoto: 'hs26-group-hero', // wide photo behind the Events page header
  featurePhoto: 'hs27-cupid', // portrait (4:5) photo or poster beside the event on the Home page
  featurePhotoAlt: "Heart and Sole 2027 registration is now open: Duster King as Cupid with a bow and arrow. The first 30 registrants receive a special Valentine's gift.",
  // Scroll drift on the Home page photo. Turn off for posters so their text isn't cropped.
  featureParallax: false,
  // Small label over the Home page photo. Leave empty to hide it (best for posters).
  featureTag: '',
  // Race-day program. Leave empty until it's announced (the block is hidden when empty).
  schedule: [{ time: '6:00 PM', label: 'Race start at PIER 88' }] as { time: string; label: string }[],
  categories: [
    { name: '1 km', detail: '₱150. A short run for families and first-timers.' },
    { name: '5 km', detail: '₱150. Same entry fee, longer route.' },
  ],
  included: ['Race bib', 'Acrylic medal', 'Post-run snacks', 'Event photos', 'Raffle entry'],
  notes: 'Race-day updates are posted on our Facebook page.',
  // Kids' candy stations (Haunted Night Run only). Hidden when empty.
  candyStations: [] as string[],
  sponsors: ["Chen's Creations"],
  // The sponsor poster, shown on the run page. Leave empty to hide it.
  sponsorPoster: '',
  sponsorPosterAlt: '',
};

// The runs after this one, soonest first. Shown under "Coming up" on the Events page.
// When the current run's registration closes, the general Register buttons (menu, footer,
// home hero) sign people up for the first of these whose registration is open.
export const comingUp = [
  {
    name: 'Virtual Santa Run 2026',
    shortName: 'Santa Run', // for button labels
    headingLines: ['Virtual', 'Santa Run'],
    registerUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdNTUAXUxrBEoS4sI8DBLIofu4OeJSLXhO81ltvKalyxWe65Q/viewform',
    registrationOpen: true,
    // Signed-up runners get their bib by email and can download it again at /e-bib/
    ebib: true,
    dateLabel: 'December 25, 2026',
    date: '2026-12-25',
    virtual: true,
    place: 'Anywhere in the world · 10 km · Free',
    blurb:
      'A free 10 km Christmas run. Runners in different countries run on the same day and wear an official virtual race bib. Sign up and your bib is emailed to you right away.',
    poster: 'santa-run-poster',
    posterAlt: 'Virtual Santa Run poster: a running Santa Claus with race bib 1225, the Outbound Society and Strava logos, and Register Now',
    link: 'https://strava.app.link/9qbX0VCni8b',
    linkLabel: 'Join the Strava group',
    soonNote: 'Registration and race-bib details are posted in our Strava group.',
  },
];

export type UpcomingRun = (typeof comingUp)[number];

// Past events, newest first. Photos are file names in src/assets/photos (without .jpg).
// Each run gets its own page at /events/<slug>/ built from these fields.
export const pastEvents = [
  {
    slug: 'haunted-night-run-2026',
    date: '2026-11-07',
    name: 'Haunted Night Run',
    fullName: 'Haunted Night Run 2026',
    headingLines: ['Haunted', 'Night Run', '2026'],
    when: 'November 2026',
    where: 'Bakeria Box, Liloan',
    summary:
      'Year two, and a record: 548 runners, a kids’ Trick-or-Treat Run past candy stations, and a Duster King who ran with an LPG tank.',
    description:
      'Haunted Night Run 2026: a record 548 runners at Bakeria Box, Liloan, Cebu. Kids 3 km Trick-or-Treat Run, adults 5 km, costumes and raffle prizes. Photos inside.',
    story: [
      'The Haunted Night Run came back on November 7, 2026, and Liloan turned up in force. 548 runners lined up at Bakeria Box in Bajac, the biggest turnout the run has had, and local news called it record-breaking.',
      'Kids ran a 3 km Trick-or-Treat Run past candy stations hosted by Liloan businesses and went home with treats and loot bags. Adults took the 5 km night route. The costumes were wilder than ever: witches, ghosts, a Catrina, fairies, a nun or two, and the Duster King, who ran the route carrying an LPG tank and went viral for it.',
      'Every finisher got a medal and a meal from The Bakeria, and 34 sponsors filled a raffle so long it took days to post all the winners. Thank you to everyone who ran, volunteered, sponsored and cheered. Photos by Iskwad.',
    ],
    cover: 'haunted-night-run-2026-liloan-cebu',
    // Keep the LPG tank in frame when the card crops the tall photo
    coverPosition: 'center top',
    photos: ['hnr26-catrina', 'hnr26-joy', 'hnr26-fairy', 'hnr26-thumbs', 'hnr26-witch', 'hnr26-kids', 'hnr26-nun', 'hnr26-bakeria'],
    gallery: [
      'hnr26-warmup',
      'hnr26-catrina',
      'hnr26-crew',
      'hnr26-fairy',
      'hnr26-scream',
      'hnr26-joy',
      'hnr26-bakeria',
      'hnr26-witch',
      'hnr26-zombie',
      'hnr26-ghost',
      'hnr26-kids',
      'hnr26-thumbs',
      'hnr26-hat',
      'hnr26-duo',
      'hnr26-pumpkin',
      'hnr26-costumes',
      'hnr26-kid',
      'hnr26-team',
      'hnr26-trick-or-treat',
      'hnr26-medals',
      'hnr26-catrina-pair',
      'hnr26-finishers',
      'hnr26-nun',
      'hnr26-tinkerbell',
    ],
    // Short silent clips in public/video, shown as "Highlights" on the run page
    clips: [
      {
        video: 'hnr26-best-costume-kids',
        tag: 'Best in Costume · Kids',
        title: 'Our littlest Catrina',
        text: 'In full Catrina face paint for Día de los Muertos, she won Best in Costume in the kids’ category.',
        link: 'https://www.facebook.com/reel/1482743460372390/',
      },
    ],
  },
  {
    slug: 'cielos-happy-pace-2026',
    date: '2026-08-29', // from the event posters
    name: "Cielo's Happy Pace",
    fullName: "Cielo's Happy Pace 2026", // name with the year, for page titles
    headingLines: ["Cielo's", 'Happy Pace', '2026'],
    when: 'August 2026',
    where: 'BIG APPLE by the bay, Liloan',
    summary:
      'A birthday night run under the stars: 5.35 km, a Zumba warm-up, a foam party and a lechon feast at the finish.',
    description:
      "Cielo's Happy Pace 2026: a 5.35 km birthday night run at BIG APPLE by the bay, Liloan, Cebu, with a Zumba warm-up, foam party and lechon. Photos inside.",
    story: [
      "Birthday. Night run. Lechon. That was the whole pitch for Cielo's Happy Pace, and Liloan showed up for it. Runners gathered at BIG APPLE by the bay in August 2026 for a 5.35 km run under the stars.",
      'The night started with a Zumba warm-up, so nobody hit the start line cold. Families, friends and whole running crews took on the route together, at whatever pace made them happy.',
      'At the finish the party kept going: a foam party, a lechon feast, and a lot of photos with friends old and new.',
    ],
    cover: 'cielos-happy-pace-2026-liloan-cebu',
    // Archive preview on the Events page
    photos: ['cielo26-runners-2', 'cielo26-family', 'cielo26-friends', 'cielo26-squad', 'foam-party', 'cielo26-dad', 'cielo26-bibs', 'zumba-night'],
    // Full gallery on the run's page
    gallery: [
      'cielo26-runners-1',
      'cielo26-family',
      'cielo26-runners-2',
      'cielo26-friends',
      'zumba-night',
      'cielo26-squad',
      'cielo26-runners-3',
      'cielo26-dad',
      'foam-party',
      'cielo26-duo',
      'cielo26-runners-4',
      'cielo26-smile',
      'cielo26-crew',
      'cielo26-bibs',
      'cielo26-night',
      'cielo26-shirts',
      'cielo26-group-1',
      'cielo26-group-2',
      'cielo26-gallery-01',
      'cielo26-gallery-02',
      'cielo26-gallery-03',
      'cielo26-gallery-04',
      'cielo26-gallery-05',
      'cielo26-gallery-06',
      'cielo26-gallery-07',
      'cielo26-gallery-08',
      'cielo26-gallery-09',
      'cielo26-poster',
    ],
  },
  {
    slug: 'roes-birthday-run-2026',
    date: '2026-05-23', // from the event posters
    name: "Roe's Birthday Run",
    fullName: "Roe's Birthday Run 2026",
    headingLines: ["Roe's", 'Birthday Run', '2026'],
    when: 'May 2026',
    where: 'Catarman, Liloan',
    summary:
      'Our summer run. The Liloan slots sold out, so we opened a virtual run for everyone else. Free post-run meals for the first 100 finishers.',
    description:
      "Roe's Birthday Run 2026: our May summer run in Catarman, Liloan, Cebu. Liloan slots sold out, so a virtual run opened too. Free meals for 100 finishers.",
    story: [
      "Roe's Birthday Run was our summer run, held in Catarman, Liloan in May 2026.",
      'The Liloan slots sold out, so we opened a virtual run for everyone who still wanted in. Runners near and far logged their kilometers, and a Strava challenge kept everyone moving.',
      'Back in Catarman, the first 100 finishers got a free post-run meal, and the top 5 finishers were recognized at the finish line.',
    ],
    cover: 'roes-birthday-run-2026-liloan-cebu',
    photos: ['roe26-medal', 'runner-lights', 'night-runner'],
    gallery: ['roes-birthday-run-2026-liloan-cebu', 'roe26-medal', 'runner-lights', 'night-runner'],
  },
  {
    slug: 'heart-and-sole-2026',
    date: '2026-02-14', // from the event posters
    name: 'Heart & Sole',
    fullName: 'Heart & Sole 2026',
    headingLines: ['Heart', '& Sole', '2026'],
    when: 'February 2026',
    where: 'Liloan Bridge to Bagacay Point Lighthouse',
    summary:
      'A Valentine’s night run across the bridge to the lighthouse and back. Awards for the fastest couple, the most senior runner, and a barefoot “Cinderella Man”.',
    description:
      'Heart & Sole 2026: a Valentine’s night run from Liloan Bridge to Bagacay Point Lighthouse in Liloan, Cebu, with awards for the fastest couple. Photos inside.',
    story: [
      'Heart & Sole was our Valentine’s run on February 14, 2026: a night run from Liloan Bridge to Bagacay Point Lighthouse and back.',
      'Couples ran it together, friends ran it for fun, and everyone who finished took home the Heart & Sole medal.',
      'The awards were as much fun as the run: the fastest couple, the most senior runner on the route, and a barefoot “Cinderella Man” who ran the whole way without shoes.',
    ],
    cover: 'hs26-medals',
    photos: ['hs26-medals', 'hs26-poster', 'night-group'],
    gallery: ['hs26-medals', 'night-group', 'hs26-poster'],
  },
  {
    slug: 'haunted-night-run-2025',
    date: '2025-10-31', // from the event posters
    name: 'Haunted Night Run',
    fullName: 'Haunted Night Run 2025',
    headingLines: ['Haunted', 'Night Run', '2025'],
    when: 'October 2025',
    where: 'Bakeria Box, Liloan',
    summary:
      'Where it all started: 300+ runners in costume on Halloween night. Dinosaurs, witches, skeletons, and one very fast queen.',
    description:
      'Haunted Night Run 2025: our first run. 300+ runners in costume on Halloween night at Bakeria Box, Liloan, Cebu. See the photos, from dinosaurs to witches.',
    story: [
      'This is where Outbound Society started. On Halloween night 2025, more than 300 runners lined up at Bakeria Box in Bajac, Liloan for our first ever community run.',
      'Plenty of them came in costume: dinosaurs, witches, skeletons, capes, a pumpkin or two, and one very fast queen. Adults took the night route through Liloan while the kids ran a route of their own.',
      'Every finisher went home with a medal, and the night proved what we hoped: Liloan wanted a run that was about showing up and having fun together. The Haunted Night Run returned on November 7, 2026, with 548 runners.',
    ],
    cover: 'hnr25-group',
    photos: ['hnr25-dino', 'hnr25-capes', 'hnr25-jump', 'hnr25-skeletons', 'hnr25-alien', 'hnr25-queen', 'hnr25-team', 'hnr25-medals'],
    gallery: [
      'hnr25-crowd',
      'hnr25-dino',
      'hnr25-capes',
      'hnr25-jump',
      'hnr25-witches',
      'hnr25-skeletons',
      'hnr25-alien',
      'hnr25-pumpkin',
      'hnr25-queen',
      'hnr25-kids',
      'hnr25-team',
      'hnr25-finishers',
      'hnr25-crew',
      'hnr25-bakeria',
      'hnr25-medals',
      'hnr25-medals-crew',
    ],
  },
];

export type PastEvent = (typeof pastEvents)[number];

export const stats = [
  { value: '600+', label: 'Runners at one night run' },
  { value: '6', label: 'Community runs since Oct 2025' },
  { value: '5.0★', label: 'Google rating' },
  { value: '100%', label: 'Of every peso goes into the community' },
];

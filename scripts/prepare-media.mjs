// Copies the hand-picked source photos into src/assets (resized, EXIF-rotated)
// and encodes the hero video clips. Re-run after changing the lists below.
import sharp from 'sharp';
import ffmpeg from 'ffmpeg-static';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const FB = 'source/facebook/photos';
const MAPS = 'source/google-maps/photos';
const pad = (n) => String(n).padStart(3, '0');
const hnr = (n) => `${FB}/haunted-night-run-2025/haunted-night-run-2025-${pad(n)}.jpg`;
const tl = (n) => `${FB}/photos-timeline/photos-timeline-${pad(n)}.jpg`;
const mob = (n) => `${FB}/mobile-uploads/mobile-uploads-${pad(n)}.jpg`;
const h26 = (n) => `${FB}/haunted-night-run-2026/haunted-night-run-2026-${n}.jpg`;

// [output name, source file]
const photos = [
  // Haunted Night Run 2025 (Oct 31, 2025)
  ['hnr25-group', hnr(71)],
  ['hnr25-dino', hnr(4)],
  ['hnr25-crew', hnr(11)],
  ['hnr25-witches', hnr(21)],
  ['hnr25-alien', hnr(26)],
  ['hnr25-skeletons', hnr(35)],
  ['hnr25-queen', hnr(38)],
  ['hnr25-bakeria', hnr(43)],
  ['hnr25-capes', hnr(44)],
  ['hnr25-medals-crew', hnr(49)],
  ['hnr25-jump', hnr(58)],
  ['hnr25-team', hnr(62)],
  ['hnr25-kids', hnr(34)],
  ['hnr25-crowd', hnr(60)],
  ['hnr25-pumpkin', hnr(25)],
  ['hnr25-finishers', hnr(19)],
  ['hnr25-medals', mob(29)],
  // Heart and Sole (Feb 14, 2026)
  ['hs26-medals', mob(53)],
  ['hs26-poster', tl(104)],
  // Roefan Birthday Run (May 23, 2026)
  ['roe26-medal', tl(24)],
  ['roes-birthday-run-2026-liloan-cebu', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-liloan-cebu.jpg`],
  // Gallery photos by The Nomads: square 1200 px tiles. x/y place the crop (0 = left/top edge, 0.5 = centre).
  ['roe26-gallery-01', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-01.jpg`, { square: 1200, x: 0.5, y: 0 }],
  ['roe26-gallery-02', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-02.jpg`, { square: 1200, x: 0.6, y: 0 }],
  ['roe26-gallery-03', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-03.jpg`, { square: 1200, x: 0.5, y: 0 }],
  ['roe26-gallery-04', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-04.jpg`, { square: 1200, x: 0.5, y: 0 }],
  ['roe26-gallery-05', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-05.jpg`, { square: 1200, x: 0.5, y: 0 }],
  ['roe26-gallery-06', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-06.jpg`, { square: 1200, x: 0.5, y: 0 }],
  ['roe26-gallery-07', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-07.jpg`, { square: 1200, x: 0.5, y: 0 }],
  ['roe26-gallery-08', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-08.jpg`, { square: 1200, x: 0.5, y: 0 }],
  ['roe26-gallery-09', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-09.jpg`, { square: 1200, x: 0.5, y: 0 }],
  ['roe26-gallery-10', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-10.jpg`, { square: 1200, x: 0.85, y: 0 }],
  ['roe26-gallery-11', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-11.jpg`, { square: 1200, x: 0.5, y: 0 }],
  ['roe26-gallery-12', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-12.jpg`, { square: 1200, x: 0.5, y: 0.15 }],
  ['roe26-gallery-13', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-13.jpg`, { square: 1200, x: 0.5, y: 0.1 }],
  ['roe26-gallery-14', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-14.jpg`, { square: 1200, x: 0.5, y: 0.35 }],
  ['roe26-gallery-15', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-15.jpg`, { square: 1200, x: 0.5, y: 0.2 }],
  ['roe26-gallery-16', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-16.jpg`, { square: 1200, x: 0.5, y: 0.15 }],
  ['roe26-gallery-17', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-17.jpg`, { square: 1200, x: 0.5, y: 0 }],
  ['roe26-gallery-18', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-18.jpg`, { square: 1200, x: 0.5, y: 0.15 }],
  ['roe26-gallery-19', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-19.jpg`, { square: 1200, x: 0.5, y: 0.2 }],
  ['roe26-gallery-20', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-20.jpg`, { square: 1200, x: 0.5, y: 0.3 }],
  ['roe26-gallery-21', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-21.jpg`, { square: 1200, x: 0.5, y: 0.2 }],
  ['roe26-gallery-22', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-22.jpg`, { square: 1200, x: 0.5, y: 0.3 }],
  ['roe26-gallery-23', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-23.jpg`, { square: 1200, x: 0.5, y: 0.3 }],
  ['roe26-gallery-24', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-24.jpg`, { square: 1200, x: 0.5, y: 0.15 }],
  ['roe26-gallery-25', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-25.jpg`, { square: 1200, x: 0.5, y: 0.2 }],
  ['roe26-gallery-26', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-26.jpg`, { square: 1200, x: 0.45, y: 0.5 }],
  ['roe26-gallery-27', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-27.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['roe26-gallery-28', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-28.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['roe26-gallery-29', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-29.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['roe26-gallery-30', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-30.jpg`, { square: 1200, x: 0.45, y: 0.5 }],
  ['roe26-gallery-31', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-31.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['roe26-gallery-32', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-32.jpg`, { square: 1200, x: 0.55, y: 0.5 }],
  ['roe26-gallery-33', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-33.jpg`, { square: 1200, x: 0.55, y: 0.5 }],
  ['roe26-gallery-34', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-34.jpg`, { square: 1200, x: 0.45, y: 0.5 }],
  ['roe26-gallery-35', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-35.jpg`, { square: 1200, x: 0.55, y: 0.5 }],
  ['roe26-gallery-36', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-36.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['roe26-gallery-37', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-37.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['roe26-gallery-38', `${FB}/roes-birthday-run-2026/roes-birthday-run-2026-gallery-38.jpg`, { square: 1200, x: 0.45, y: 0.5 }],
  ['hs26-gallery-01', `${FB}/heart-and-sole-2026/hs26-src-02.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  // Group photo at the Liloan baywalk: the wide banner behind the Events page header
  ['hs26-group-hero', `${FB}/heart-and-sole-2026/hs26-group-baywalk.jpg`],
  ['roe26-group-hero', `${FB}/roes-birthday-run-2026/roe26-group-court.jpg`],
  ['hs26-gallery-02', `${FB}/heart-and-sole-2026/hs26-src-03.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-03', `${FB}/heart-and-sole-2026/hs26-src-04.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-04', `${FB}/heart-and-sole-2026/hs26-src-05.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-05', `${FB}/heart-and-sole-2026/hs26-src-06.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-06', `${FB}/heart-and-sole-2026/hs26-src-07.jpg`, { square: 1200, x: 0.4, y: 0.5 }],
  ['hs26-gallery-07', `${FB}/heart-and-sole-2026/hs26-src-08.jpg`, { square: 1200, x: 0.55, y: 0.5 }],
  ['hs26-gallery-08', `${FB}/heart-and-sole-2026/hs26-src-09.jpg`, { square: 1200, x: 0.45, y: 0.5 }],
  ['hs26-gallery-09', `${FB}/heart-and-sole-2026/hs26-src-10.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-10', `${FB}/heart-and-sole-2026/hs26-src-11.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-11', `${FB}/heart-and-sole-2026/hs26-src-12.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-12', `${FB}/heart-and-sole-2026/hs26-src-13.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-13', `${FB}/heart-and-sole-2026/hs26-src-14.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-14', `${FB}/heart-and-sole-2026/hs26-src-15.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-15', `${FB}/heart-and-sole-2026/hs26-src-16.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-16', `${FB}/heart-and-sole-2026/hs26-src-17.jpg`, { square: 1200, x: 0.45, y: 0.5 }],
  ['hs26-gallery-17', `${FB}/heart-and-sole-2026/hs26-src-18.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['hs26-gallery-18', `${FB}/heart-and-sole-2026/hs26-src-19.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['hs26-gallery-19', `${FB}/heart-and-sole-2026/hs26-src-20.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['hs26-gallery-20', `${FB}/heart-and-sole-2026/hs26-src-21.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['hs26-gallery-21', `${FB}/heart-and-sole-2026/hs26-src-22.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['hs26-gallery-22', `${FB}/heart-and-sole-2026/hs26-src-23.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['hs26-gallery-23', `${FB}/heart-and-sole-2026/hs26-src-24.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['hs26-gallery-24', `${FB}/heart-and-sole-2026/hs26-src-25.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['hs26-gallery-25', `${FB}/heart-and-sole-2026/hs26-src-26.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['hs26-gallery-26', `${FB}/heart-and-sole-2026/hs26-src-27.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-27', `${FB}/heart-and-sole-2026/hs26-src-28.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['hs26-gallery-28', `${FB}/heart-and-sole-2026/hs26-src-29.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['hs26-gallery-29', `${FB}/heart-and-sole-2026/hs26-src-30.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['hs26-gallery-30', `${FB}/heart-and-sole-2026/hs26-src-31.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['hs26-gallery-31', `${FB}/heart-and-sole-2026/hs26-src-32.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['hs26-gallery-32', `${FB}/heart-and-sole-2026/hs26-src-33.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-33', `${FB}/heart-and-sole-2026/hs26-src-34.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-34', `${FB}/heart-and-sole-2026/hs26-src-35.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-35', `${FB}/heart-and-sole-2026/hs26-src-36.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['hs26-gallery-36', `${FB}/heart-and-sole-2026/hs26-src-37.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-37', `${FB}/heart-and-sole-2026/hs26-src-38.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-38', `${FB}/heart-and-sole-2026/hs26-src-39.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['hs26-gallery-39', `${FB}/heart-and-sole-2026/hs26-src-40.jpg`, { square: 1200, x: 0.4, y: 0.5 }],
  // Cielo's Happy Pace (Aug 29, 2026)
  ['cielo26-poster', tl(214)],
  ['cielo26-runners-1', tl(146)],
  ['cielo26-runners-2', tl(148)],
  ['cielo26-runners-3', tl(151)],
  ['cielo26-runners-4', tl(152)],
  ['cielo26-family', tl(153)],
  ['cielo26-bibs', tl(156)],
  ['cielo26-duo', tl(164)],
  ['cielo26-friends', tl(237)],
  ['cielo26-group-1', tl(242)],
  ['cielo26-group-2', tl(243)],
  ['cielo26-smile', tl(244)],
  ['cielo26-squad', tl(53)],
  ['cielo26-dad', tl(52)],
  ['cielo26-night', tl(59)],
  ['cielo26-crew', tl(60)],
  ['cielo26-shirts', mob(42)],
  ['cielos-happy-pace-2026-liloan-cebu', `${FB}/cielos-happy-pace-2026/cielos-happy-pace-2026-liloan-cebu.jpg`],
  // Gallery photos by Lens by Louise: square 1200 px tiles. x/y place the crop (0 = left/top edge, 0.5 = centre).
  ['cielo26-gallery-01', `${FB}/cielos-happy-pace-2026/cielos-happy-pace-2026-gallery-01.jpg`, { square: 1200, x: 0.5, y: 0 }],
  ['cielo26-gallery-02', `${FB}/cielos-happy-pace-2026/cielos-happy-pace-2026-gallery-02.jpg`, { square: 1200, x: 0.54, y: 0 }],
  ['cielo26-gallery-03', `${FB}/cielos-happy-pace-2026/cielos-happy-pace-2026-gallery-03.jpg`, { square: 1200, x: 0.5, y: 0.15 }],
  ['cielo26-gallery-04', `${FB}/cielos-happy-pace-2026/cielos-happy-pace-2026-gallery-04.jpg`, { square: 1200, x: 0.5, y: 0 }],
  ['cielo26-gallery-05', `${FB}/cielos-happy-pace-2026/cielos-happy-pace-2026-gallery-05.jpg`, { square: 1200, x: 0.5, y: 0.02 }],
  ['cielo26-gallery-06', `${FB}/cielos-happy-pace-2026/cielos-happy-pace-2026-gallery-06.jpg`, { square: 1200, x: 0.5, y: 0 }],
  ['cielo26-gallery-07', `${FB}/cielos-happy-pace-2026/cielos-happy-pace-2026-gallery-07.jpg`, { square: 1200, x: 0.5, y: 0 }],
  ['cielo26-gallery-08', `${FB}/cielos-happy-pace-2026/cielos-happy-pace-2026-gallery-08.jpg`, { square: 1200, x: 0.5, y: 0 }],
  ['cielo26-gallery-09', `${FB}/cielos-happy-pace-2026/cielos-happy-pace-2026-gallery-09.jpg`, { square: 1200, x: 0.5, y: 0 }],
  // Community / general
  ['night-runner', mob(56)],
  ['runner-lights', mob(57)],
  ['zumba', mob(58)],
  ['pickleball-group', `${MAPS}/maps-photo-02.jpg`],
  ['foam-party', `${MAPS}/maps-photo-15.jpg`],
  ['night-group', `${MAPS}/maps-photo-19.jpg`],
  ['zumba-night', `${MAPS}/review-photo-03.jpg`],
  // Haunted Night Run 2026 (Nov 7, 2026), photos by Iskwad
  ['hnr26-warmup', h26('64')],
  ['hnr26-crew', h26('65')],
  ['hnr26-bakeria', h26('04')],
  ['hnr26-scream', h26('02')],
  ['hnr26-duo', h26('03')],
  ['hnr26-team', h26('06')],
  ['hnr26-finishers', h26('09')],
  ['hnr26-medals', h26('11')],
  ['hnr26-zombie', h26('12')],
  ['hnr26-thumbs', h26('67')],
  ['hnr26-nun', h26('74')],
  ['hnr26-costumes', h26('38')],
  ['hnr26-catrina', h26('00')],
  ['hnr26-fairy', h26('18')],
  ['hnr26-kid', h26('20')],
  ['hnr26-witch', h26('22')],
  ['hnr26-hat', h26('28')],
  ['hnr26-ghost', h26('29')],
  ['hnr26-joy', h26('40')],
  ['hnr26-catrina-pair', h26('59')],
  ['hnr26-kids', h26('68')],
  ['hnr26-pumpkin', h26('73')],
  ['hnr26-trick-or-treat', h26('76')],
  ['hnr26-tinkerbell', h26('79')],
  // The viral "Duster King" photos: Iskwad's (shared by DotTv Nationwide) and Fotopedia's (shared by Balitang Bisdak)
  ['duster-king', `${FB}/duster-king/iskwad-album.jpg`],
  ['duster-king-fotopedia', `${FB}/duster-king/balitang-bisdak.jpg`],
  // Duster King carrying the LPG tank: the Haunted Night Run 2026 cover. The source is only 640 px wide, so it is upscaled 2x.
  ['haunted-night-run-2026-liloan-cebu', `${FB}/haunted-night-run-2026/haunted-night-run-2026-liloan-cebu.jpg`, { upscale: 2 }],
  // Upcoming
  ['hs27-poster', `${FB}/posters-2026-12/heart-and-sole-2027-poster.png`],
  ['hs27-cupid', `${FB}/posters-2026-12/heart-and-sole-2027-cupid.webp`],
  // SRCDC Alumni Pickleball Meet 2026 (Pickle Park at Woodlands): group photo as the cover, 19 square gallery crops
  ['srcdc26-cover', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-84.jpg`],
  ['srcdc26-gallery-01', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-84.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['srcdc26-gallery-02', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-66.jpg`, { square: 1200, x: 0.45, y: 0.5 }],
  ['srcdc26-gallery-03', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-73.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['srcdc26-gallery-04', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-69.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['srcdc26-gallery-05', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-77.jpg`, { square: 1200, x: 0.5, y: 0.4 }],
  ['srcdc26-gallery-06', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-70.jpg`, { square: 1200, x: 0.5, y: 0.4 }],
  ['srcdc26-gallery-07', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-80.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['srcdc26-gallery-08', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-79.jpg`, { square: 1200, x: 0.5, y: 0.35 }],
  ['srcdc26-gallery-09', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-83.jpg`, { square: 1200, x: 0.4, y: 0.5 }],
  ['srcdc26-gallery-10', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-72.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['srcdc26-gallery-11', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-74.jpg`, { square: 1200, x: 0.35, y: 0.5 }],
  ['srcdc26-gallery-12', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-76.jpg`, { square: 1200, x: 0.5, y: 0.55 }],
  ['srcdc26-gallery-13', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-71.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['srcdc26-gallery-14', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-78.jpg`, { square: 1200, x: 0.5, y: 0.45 }],
  ['srcdc26-gallery-15', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-82.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  ['srcdc26-gallery-16', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-75.jpg`, { square: 1200, x: 0.5, y: 0.55 }],
  ['srcdc26-gallery-17', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-67.jpg`, { square: 1200, x: 0.4, y: 0.5 }],
  ['srcdc26-gallery-18', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-68.jpg`, { square: 1200, x: 0.55, y: 0.5 }],
  ['srcdc26-gallery-19', `${FB}/srcdc-alumni-pickleball-2026/srcdc26-src-81.jpg`, { square: 1200, x: 0.5, y: 0.5 }],
  // Virtual Santa Run 2026: 4:5 poster, the same size as the Heart & Sole 2027 cupid feature
  ['santa-run-feature', `${FB}/posters-2026-12/santa-run-2026-portrait.webp`],
  ['santa-run-poster', `${FB}/posters-2026-12/santa-run-2026-portrait.webp`],
];

const outDir = 'src/assets/photos';
fs.mkdirSync(outDir, { recursive: true });
for (const [name, src, opts = {}] of photos) {
  const out = path.join(outDir, `${name}.jpg`);
  let img = sharp(src).rotate();
  if (opts.frame) {
    // Landscape poster in a portrait frame (e.g. 4:5) without cropping it: the poster's own sky colour
    // (opts.sky, with a few snowflakes) fills above it and its ground colour (opts.ground) below
    const [fw, fh] = opts.frame;
    const poster = await sharp(src).rotate().resize({ width: fw, kernel: 'lanczos3' }).sharpen({ sigma: 0.5 }).toBuffer();
    const { height: ph } = await sharp(poster).metadata();
    // fade the poster's top edge into the sky so there is no seam
    const fade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${fw}" height="${ph}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-opacity="0"/><stop offset="${(60 / ph).toFixed(3)}" stop-opacity="1"/></linearGradient></defs><rect width="${fw}" height="${ph}" fill="url(#g)"/></svg>`);
    const fg = await sharp(poster).ensureAlpha().composite([{ input: fade, blend: 'dest-in' }]).png().toBuffer();
    const top = Math.round((fh - ph) * opts.y);
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const flakes = Array.from({ length: 70 }, () => {
      const r = 2 + rnd() ** 3 * 16;
      return `<circle cx="${(rnd() * fw).toFixed(0)}" cy="${(rnd() * (top + 40)).toFixed(0)}" r="${r.toFixed(1)}" fill="#fff" opacity="${(0.35 + rnd() * 0.6).toFixed(2)}"${r > 9 ? ' filter="url(#s)"' : ''}/>`;
    }).join('');
    const sky = `<svg xmlns="http://www.w3.org/2000/svg" width="${fw}" height="${fh}"><defs><filter id="s"><feGaussianBlur stdDeviation="3"/></filter></defs><rect width="${fw}" height="${fh}" fill="${opts.sky}"/><rect y="${top + ph - 4}" width="${fw}" height="${fh}" fill="${opts.ground}"/>${flakes}</svg>`;
    img = sharp(Buffer.from(sky)).composite([{ input: fg, top, left: 0 }]);
  } else if (opts.square) {
    // Same-size square for gallery tiles: crop the largest square at x/y, then scale to opts.square
    const { width, height } = await sharp(src).rotate().metadata();
    const side = Math.min(width, height);
    const left = Math.round((width - side) * opts.x);
    const top = Math.round((height - side) * opts.y);
    img = img.extract({ left, top, width: side, height: side }).resize(opts.square, opts.square, { kernel: 'lanczos3' });
    if (side < opts.square) img = img.sharpen({ sigma: 0.6 });
  } else if (opts.upscale) {
    // Small source: enlarge with Lanczos and a light sharpen so it stays crisp on large and retina screens
    const { width } = await sharp(src).metadata();
    img = img.resize({ width: width * opts.upscale, kernel: 'lanczos3' }).sharpen({ sigma: 0.6 });
  } else {
    img = img.resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true });
  }
  await img.jpeg({ quality: 84, mozjpeg: true }).toFile(out);
}
fs.copyFileSync('source/brand/logo-circle.webp', 'src/assets/logo-circle.webp');
fs.copyFileSync('source/google-site/images/events-haunted-night-run-2026-poster.jpg', path.join(outDir, 'hnr26-poster.jpg'));
console.log('photos:', photos.length + 1);

// Hero clips: [name, source, start seconds, duration]
const V = 'source/facebook/videos';
const clips = [
  ['hero-start', `${V}/liloan-community-run-2026_gun-start.mp4`, 12, 9],
  ['hero-bridge', `${V}/heart-and-sole-2026_recap-part-1.mp4`, 8, 9],
  ['hero-costumes', `${V}/haunted-night-run-2025_thank-you.mp4`, 17, 9],
];
const vDir = 'public/video';
fs.mkdirSync(vDir, { recursive: true });
for (const [name, src, ss, t] of clips) {
  const fit = 'scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280';
  const base = ['-v', 'error', '-y', '-ss', String(ss), '-t', String(t), '-i', src, '-an', '-vf', `${fit},fps=30,unsharp=5:5:0.6`];
  execFileSync(ffmpeg, [...base, '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', '22', '-preset', 'slow', '-movflags', '+faststart', `${vDir}/${name}.mp4`]);
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', String(ss + 1), '-i', src, '-frames:v', '1', '-vf', fit, '-q:v', '3', `${vDir}/${name}.jpg`]);
  console.log(name, (fs.statSync(`${vDir}/${name}.mp4`).size / 1e6).toFixed(2), 'MB');
}

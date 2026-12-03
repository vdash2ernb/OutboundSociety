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
  ['santa-run-poster', `${FB}/posters-2026-11/santa-run-2026-poster.jpg`],
];

const outDir = 'src/assets/photos';
fs.mkdirSync(outDir, { recursive: true });
for (const [name, src, opts = {}] of photos) {
  const out = path.join(outDir, `${name}.jpg`);
  let img = sharp(src).rotate();
  if (opts.square) {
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

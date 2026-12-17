#!/usr/bin/env node
import { compileFlux3Prompt } from './index.mjs';

const args = process.argv.slice(2);
const flag = (k, d) => {
  const i = args.indexOf(`--${k}`);
  return i !== -1 && args[i + 1] ? args[i + 1] : d;
};

if (args.includes('--help') || args.includes('-h')) {
  console.log('Usage: flux3-shot [--title <text>] [--resolution 720p|1080p] [--aspect 16:9|9:16|1:1|4:3] [--duration 1..20]');
  process.exit(0);
}

const durationSec = Number(flag('duration', '15'));
const third = Math.round((durationSec / 3) * 10) / 10;
const twoThirds = Math.round(((durationSec * 2) / 3) * 10) / 10;

const result = compileFlux3Prompt({
  title: flag('title', 'Rainy Diner Counter'),
  resolution: flag('resolution', '1080p'),
  aspectRatio: flag('aspect', '16:9'),
  durationSec,
  beats: [
    { startSec: 0, endSec: third, camera: 'slow dolly in', visual: 'neon reflections across rain-streaked glass', audioCue: 'steady rain against windowpane' },
    { startSec: third, endSec: twoThirds, camera: 'medium close-up', visual: 'cook slides ceramic mug across counter', dialogue: 'Still awake at two?', audioCue: 'porcelain clink' },
    { startSec: twoThirds, endSec: durationSec, camera: 'over-the-shoulder', visual: 'steam curls under warm pendant bulb', dialogue: 'Waiting on the last train.', audioCue: 'distant rail rumble' },
  ],
});

console.log(JSON.stringify(result, null, 2));

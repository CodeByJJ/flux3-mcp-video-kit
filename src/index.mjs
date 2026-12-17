/**
 * FLUX 3 20-second clip shot-sheet compiler and synchronized dialogue/sound validator.
 */

export const SUPPORTED_RESOLUTIONS = Object.freeze(['720p', '1080p']);
export const SUPPORTED_ASPECT_RATIOS = Object.freeze(['16:9', '9:16', '1:1', '4:3']);
export const MAX_CLIP_DURATION_SEC = 20;

export function validateBeatSheet(beats, totalDurationSec = 20) {
  if (!Array.isArray(beats) || beats.length === 0) {
    throw new Error('beats must be a non-empty array');
  }
  if (totalDurationSec <= 0 || totalDurationSec > MAX_CLIP_DURATION_SEC) {
    throw new RangeError(`totalDurationSec must be in (0, ${MAX_CLIP_DURATION_SEC}]`);
  }
  let cursor = 0;
  const normalized = beats.map((b, idx) => {
    const startSec = Number(b.startSec ?? cursor);
    const endSec = Number(b.endSec);
    if (!Number.isFinite(startSec) || !Number.isFinite(endSec) || endSec <= startSec) {
      throw new RangeError(`Beat ${idx} has invalid timestamps (${startSec}..${endSec})`);
    }
    if (startSec < cursor - 1e-6) {
      throw new RangeError(`Beat ${idx} overlaps previous beat (starts at ${startSec}s < ${cursor}s)`);
    }
    if (endSec > totalDurationSec + 1e-6) {
      throw new RangeError(`Beat ${idx} exceeds clip duration ${totalDurationSec}s`);
    }
    cursor = endSec;
    return {
      index: idx,
      startSec,
      endSec,
      durationSec: Math.round((endSec - startSec) * 100) / 100,
      camera: String(b.camera || 'steady medium shot').trim(),
      visual: String(b.visual || '').trim(),
      audioCue: String(b.audioCue || '').trim(),
      dialogue: String(b.dialogue || '').trim(),
    };
  });
  return {
    totalDurationSec,
    coveredSec: Math.round(cursor * 100) / 100,
    beats: normalized,
  };
}

export function compileFlux3Prompt({
  title = 'Untitled FLUX 3 Scene',
  resolution = '1080p',
  aspectRatio = '16:9',
  durationSec = 15,
  ambientBed = 'subtle room tone and natural street ambience',
  beats,
}) {
  if (!SUPPORTED_RESOLUTIONS.includes(resolution)) {
    throw new Error(`Unsupported resolution "${resolution}". Expected: ${SUPPORTED_RESOLUTIONS.join(', ')}`);
  }
  if (!SUPPORTED_ASPECT_RATIOS.includes(aspectRatio)) {
    throw new Error(`Unsupported aspectRatio "${aspectRatio}". Expected: ${SUPPORTED_ASPECT_RATIOS.join(', ')}`);
  }
  const sheet = validateBeatSheet(beats, durationSec);
  const lines = sheet.beats.map((b) => {
    const parts = [`[${b.startSec}s-${b.endSec}s] ${b.camera}: ${b.visual}`];
    if (b.dialogue) parts.push(`Dialogue: "${b.dialogue}"`);
    if (b.audioCue) parts.push(`SFX: ${b.audioCue}`);
    return parts.join(' | ');
  });

  return {
    model: 'FLUX 3',
    title,
    resolution,
    aspectRatio,
    durationSec,
    coveredSec: sheet.coveredSec,
    ambientBed,
    beats: sheet.beats,
    prompt: `${title} (${resolution}, ${aspectRatio}, ${durationSec}s, ambient bed: ${ambientBed}). ${lines.join(' ')}`,
    mcpRequest: {
      endpoint: 'https://www.kavel.ai/api/mcp',
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: {
        name: 'find_kavel_tool',
        arguments: { query: 'FLUX 3 video generator with sound' },
      },
    },
  };
}

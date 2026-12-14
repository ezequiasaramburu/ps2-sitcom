// Browser version of finish.sh + burn_subs.sh: pure helpers that turn ffmpeg logs and dialogue into
// subtitle cues and ffmpeg arguments. The page (src/pages/[lang]/finish.astro) runs them with ffmpeg.wasm.
export type Cue = { start: number; end: number; text: string };
type Seg = [number, number];

export const SPEED = 1.5;

// "Lucia says: "We live in a studio!"" → the quoted lines, in order. Plain text → one line per row.
export function extractLines(text: string): string[] {
  const said = [...text.matchAll(/says:\s*["“]([^"”]+)["”]/g)].map((m) => m[1].trim());
  if (said.length) return said;
  return text.split('\n').map((l) => l.trim()).filter(Boolean);
}

export const duration = (log: string) => {
  const m = log.match(/Duration: (\d+):(\d+):([\d.]+)/);
  return m ? +m[1] * 3600 + +m[2] * 60 + +m[3] : 0;
};

// Same rule as finish.sh: cut the fade to black, but only if it starts in the last 3 seconds.
export function trimEnd(log: string, dur: number): number {
  const starts = [...log.matchAll(/black_start:([\d.]+)/g)].map((m) => +m[1]);
  const last = starts.at(-1);
  return last !== undefined && last > dur - 3 && last > 0 ? last : dur;
}

// silencedetect log → the parts with sound (speech), in output seconds.
export function speech(log: string, total: number): Seg[] {
  const segs: Seg[] = [];
  let from = 0;
  for (const m of log.matchAll(/silence_(start|end): ([\d.]+)/g)) {
    const t = +m[2];
    if (m[1] === 'start') { if (t - from > 0.05) segs.push([from, t]); from = total; }
    else from = t;
  }
  if (total - from > 0.05) segs.push([from, total]);
  return segs;
}

// One cue per line: merge the closest speech parts or split the longest until the counts match.
export function fitLines(segs: Seg[], lines: string[], total: number): Cue[] {
  if (!lines.length) return [];
  const s: Seg[] = segs.length ? segs.map((x) => [...x] as Seg) : [[0, total]];
  while (s.length > lines.length) {
    let k = 0;
    for (let i = 1; i < s.length - 1; i++) if (s[i + 1][0] - s[i][1] < s[k + 1][0] - s[k][1]) k = i;
    s.splice(k, 2, [s[k][0], s[k + 1][1]]);
  }
  while (s.length < lines.length) {
    let k = 0;
    for (let i = 1; i < s.length; i++) if (s[i][1] - s[i][0] > s[k][1] - s[k][0]) k = i;
    const mid = (s[k][0] + s[k][1]) / 2;
    s.splice(k, 1, [s[k][0], mid], [mid, s[k][1]]);
  }
  return s.map(([a, b], i) => ({ start: round(a), end: round(Math.min(b + 0.2, s[i + 1]?.[0] ?? total)), text: lines[i] }));
}

const round = (n: number) => Math.round(n * 100) / 100;

const stamp = (t: number) => {
  const ms = Math.round(t * 1000);
  const p = (n: number, w = 2) => String(n).padStart(w, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};

// { } would be read as libass style tags.
export const toSrt = (cues: Cue[]) =>
  cues.map((c, i) => `${i + 1}\n${stamp(c.start)} --> ${stamp(c.end)}\n${c.text.replace(/[{}]/g, '')}\n`).join('\n');

// One ffmpeg run: trim + join the clips, PS2 look, 1.5x speed with the pitch kept, yellow subtitles.
export function renderArgs(inputs: string[], ends: number[], subs: boolean, out: string): string[] {
  const parts = inputs.map((_, i) =>
    `[${i}:v]trim=0:${ends[i]},setpts=PTS-STARTPTS,scale=720:1280,fps=30,setsar=1[v${i}];` +
    `[${i}:a]atrim=0:${ends[i]},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo[a${i}];`).join('');
  const joined = inputs.map((_, i) => `[v${i}][a${i}]`).join('') + `concat=n=${inputs.length}:v=1:a=1[v][a];`;
  const style = 'FontName=Arimo,FontSize=11,Bold=1,PrimaryColour=&H0000FFFF,OutlineColour=&H00000000,BorderStyle=1,Outline=0.9,Shadow=0,Alignment=2,MarginV=38';
  const look = `[v]scale=480:854:flags=neighbor,scale=720:1280:flags=neighbor,eq=contrast=0.97:brightness=0.02:saturation=1.06:gamma=1.03,setpts=PTS/${SPEED}` +
    (subs ? `,subtitles=filename=subs.srt:fontsdir=/fonts:force_style='${style}'` : '') + `[vo];[a]atempo=${SPEED}[ao]`;
  return [...inputs.flatMap((f) => ['-i', f]), '-filter_complex', parts + joined + look, '-map', '[vo]', '-map', '[ao]',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out];
}

// Audio only, for the subtitle times: the same trim, join and speed-up, then silencedetect.
export function speechArgs(inputs: string[], ends: number[]): string[] {
  const parts = inputs.map((_, i) => `[${i}:a]atrim=0:${ends[i]},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo[a${i}];`).join('');
  const joined = inputs.map((_, i) => `[a${i}]`).join('') + `concat=n=${inputs.length}:v=0:a=1,atempo=${SPEED},silencedetect=noise=-30dB:d=0.2[ao]`;
  return [...inputs.flatMap((f) => ['-i', f]), '-filter_complex', parts + joined, '-map', '[ao]', '-f', 'null', '-'];
}

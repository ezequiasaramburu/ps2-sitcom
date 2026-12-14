import { test } from 'node:test';
import assert from 'node:assert/strict';
import { extractLines, trimEnd, speech, fitLines, toSrt, duration, renderArgs } from './finish.ts';

test('extractLines reads the dialogue out of a video prompt, or one line per row', () => {
  const prompt = '[5-8s] Two-shot: Lucia says: "We live in a studio!" Dante says: "Mm. Now it\'s a cinema."\n[12-15s] Dante says: “Mm. The door.”';
  assert.deepEqual(extractLines(prompt), ['We live in a studio!', "Mm. Now it's a cinema.", 'Mm. The door.']);
  assert.deepEqual(extractLines(' Hi \n\nMm. Bye\n'), ['Hi', 'Mm. Bye']);
});

test('duration and trimEnd follow finish.sh', () => {
  assert.equal(duration('  Duration: 00:00:15.04, start: 0'), 15.04);
  assert.equal(trimEnd('black_start:2.1 black_end:2.4\nblack_start:14.2', 15), 14.2);
  assert.equal(trimEnd('black_start:5.0', 15), 15); // a dark shot mid-clip is not the ending
  assert.equal(trimEnd('', 15), 15);
});

test('speech is the gaps between silences', () => {
  const log = 'silence_start: 0\nsilence_end: 0.5\nsilence_start: 2\nsilence_end: 3\nsilence_start: 9';
  assert.deepEqual(speech(log, 10), [[0.5, 2], [3, 9]]);
  assert.deepEqual(speech('', 10), [[0, 10]]);
});

test('fitLines gives one cue per line', () => {
  const segs: [number, number][] = [[0, 1], [1.1, 2], [4, 5]];
  assert.deepEqual(fitLines(segs, ['a', 'b'], 6).map((c) => [c.start, c.end]), [[0, 2.2], [4, 5.2]]); // merges the closest gap
  assert.deepEqual(fitLines([[0, 4]], ['a', 'b'], 4).map((c) => [c.start, c.end]), [[0, 2], [2, 4]]); // splits the longest
  assert.equal(fitLines([], ['a', 'b', 'c'], 9).length, 3);
  assert.deepEqual(fitLines(segs, [], 6), []);
});

test('toSrt and renderArgs', () => {
  assert.equal(toSrt([{ start: 0.5, end: 61.25, text: 'Mm. {x}' }]), '1\n00:00:00,500 --> 00:01:01,250\nMm. x\n');
  const args = renderArgs(['c0.mp4', 'c1.mp4'], [14.2, 15], true, 'out.mp4');
  const graph = args[args.indexOf('-filter_complex') + 1];
  assert.match(graph, /concat=n=2:v=1:a=1/);
  assert.match(graph, /atempo=1.5/);
  assert.match(graph, /subtitles=filename=subs.srt/);
  assert.doesNotMatch(renderArgs(['c0.mp4'], [15], false, 'o.mp4').join(' '), /subtitles/);
});

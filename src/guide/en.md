---
title: "The PS2 AI sitcom course"
intro: "Everything you need to make PS2 style AI sitcoms, the faceless format with a recurring low-poly cast, deadpan jokes and yellow subtitles. The Claude skill, every prompt, the cast and the exact settings behind the episodes below."
---

## 01 · What this format is

These are short comedy videos that look like a cutscene from a 2003 PlayStation 2 game. Low-poly characters with visible facets, blurry textures, the same cast in every video, a few short lines of dialogue and big yellow subtitles. There are no actors and no camera: every frame is made with AI.


The joke is always the same. The men agree with each other's nonsense like it's wisdom, and the woman is the only one using logic. People know the characters after a few episodes and come back for the next one.

## 02 · Set up the skill

Unzip the skill (download it at the top of this page) and put the `ps2-sitcom` folder inside your Claude skills folder (`~/.claude/skills` on a Mac).

Connect an AI media connector that has **Nano Banana 2** for images and **Seedance 2.5** for video. Both Arcads and Higgsfield have them. To finish the videos you only need your browser: the finish tool is in the members area.

Then tell Claude something like *"make a PS2 sitcom episode where he buys a boat and they live in Arizona"* and it walks you through every step below.

## 03 · Make your cast once

Your roles, always the same. The demo episodes use these:

- **The "Mm." man** starts every line with "Mm." and backs every bad idea.
- **The bro** says or buys something absurd.
- **The woman with logic** can't believe what she's hearing.

![The cast](/api/file/cast.jpg)

Make one turnaround sheet per character: front, side, back and a big portrait, on a white background. The video model uses these sheets to keep the faces and outfits the same in every shot.

![A character turnaround sheet](/api/file/sheet.jpg)

**Character sheet** · Nano Banana 2 · 4:3 · 2K

```text
Original character, early-2000s console game cutscene model (PS2 era): low polygon count with visible flat facets, blurry low-resolution textures, slightly stiff game proportions, flat baked lighting. Role: [one line about who they are in the show]. Adult [man / woman], [age range], [build], [skin tone], [hair], [facial hair or makeup], [eye colour]. Wearing [top], [bottom], [shoes], [accessories]. Expression: [expression]. Turnaround sheet on a plain white background: full body from the front, from the side and from the back, plus a large chest-up portrait on the right. Same character and outfit in every view. No text, no labels, no logos.
```

## 04 · Make each location, empty

Every location is an empty image, with no people in it. The characters come from their sheets. Put the prop the joke needs in the location, like the giant TV and the box blocking the door, and keep every screen dark and every sign without letters.

![An empty studio apartment with a giant TV](/api/file/set-office.jpg)

![An empty car on a country road](/api/file/set-kitchen.jpg)

**Location** · Nano Banana 2 · 16:9 · 2K

```text
Location from an early-2000s console game cutscene (PS2 era): low polygon count with visible flat facets, blurry low-resolution textures, flat baked lighting. [Kind of place] in [city] at [time of day], [light and sky]. From left to right: [3 to 6 things in the room, including the prop the joke needs]. [Mood] feeling. Empty, no people, no text, no logos.
```

## 05 · Write the episode

Two clips of 15 seconds, about 30 words each. The first line is spoken in the first second and every line is under 8 words.

1. **She asks the obvious question.** In the first second. "You bought a 98-inch TV?!"
2. **The "Mm." man answers.** Something absurd, completely flat. "Mm. Black Friday."
3. **She pushes back, he tops it.** "We live in a studio!" "Mm. Now it's a cinema."
4. **The bro arrives and loves it.** Clip 2. "Bro. Is that the 98?"
5. **The guys agree completely.** "Mm. You can live here." And they hug.
6. **She facepalms.** Silent. Cut to black.

Make the joke about everyday life, like shopping, driving, moving or money. There are 25 more ideas in the prompt library.

## 06 · Generate each clip

Seedance 2.5 with reference images, 15 seconds, vertical, 720p, audio on. Attach the character sheets first and the location last, in the order the prompt names them. It writes the voices and the lip-sync from the dialogue you put in the prompt. This is the exact prompt of the first clip of Episode 1:

**Video** · Seedance 2.5 · 15s · 9:16 · 720p · audio on

```text
15-second vertical scene, 5 shots with clean cuts. Early-2000s console game cutscene look: low-poly characters, pixelated textures, soft afternoon window light. Match the faces and style of the references exactly.

CHARACTERS
- LUCIA = @Image1. Same face, hair and outfit as the reference: oversized cream blazer over a black top, cream trousers, gold hoop earrings, high black ponytail. The only one using logic, fed up. Voice: adult female, sharp, American accent, fast when annoyed.
- DANTE = @Image2. Same face, hair and outfit as the reference: black turtleneck, charcoal trousers, small round silver glasses. Calm and unbothered, starts every line with a slow "Mm." Voice: deep low male voice, American accent, very slow and flat.
Keep both characters consistent in every shot.

SETTING
The tiny studio apartment of @Image3 in the afternoon. A gigantic dark TV covers the entire back wall. A huge empty TV box blocks the front door.

SHOTS
[0-3s] Close-up: Lucia, pointing at the TV, says: "You bought a ninety-eight inch TV?!"
[3-5s] Close-up: Dante, arms crossed, says: "Mm. Black Friday."
[5-8s] Two-shot: Lucia says: "We live in a studio!" Dante says: "Mm. Now it's a cinema."
[8-12s] Close-up: Lucia, pointing at the box in the doorway, says: "It doesn't even fit through the door!"
[12-15s] Close-up: Dante says: "Mm. The door is the problem." Lucia stares in silence. Cut to black.

AUDIO
Fridge hum, distant traffic, a clock ticking. Quieter under dialogue. Every line is spoken on screen by the character who says it, with visible lip movement, no voice-over. Accurate lip-sync. All dialogue in English with American accents.

AVOID
No subtitles or text, nothing on the TV screen, no logos, no music, no extra dialogue.
```

<video class="guide-video" src="/demo/episode-1.mp4" poster="/demo/episode-1.jpg" controls playsinline preload="none"></video>

To be honest, getting a video out is the easy part. Getting your own style and keeping your cast the same across 50 episodes is what takes the work, but once you find it the skill repeats it for you.

## 07 · Make it feel like a real game

The finish tool does the last step for you in one click. It joins the clips, cuts the fade to black at the end of each one, drops the video to old console resolution and back up so the edges get jagged, and speeds it up 1.5x because the model leaves long pauses, with the voices at their normal pitch. Then it adds the yellow subtitles.

1. **Open the [finish tool](/en/finish).** It is in the members area, next to the downloads.
2. **Add your clips.** Name them clip1, clip2… so they are joined in the right order.
3. **Paste the video prompts.** The tool takes the dialogue out of them for the subtitles.
4. **Click and download.** If a subtitle comes in too early or too late, change its time and make it again.

Everything happens in your browser, so your videos are never uploaded. If you use the skill in Claude Code, Claude can also do this step for you.

<video class="guide-video" src="/demo/episode-2.mp4" poster="/demo/episode-2.jpg" controls playsinline preload="none"></video>

## 08 · Post it

1. **Start mid-line.** The first second already has someone talking. Never open on an empty room.
2. **Caption with the joke.** Use the first line or the punchline, then ask the viewer something.
3. **Post everywhere.** The same video goes on TikTok, Instagram Reels and YouTube Shorts.
4. **Make them in batches of 5.** The cast only starts paying off after people have seen them 3 or 4 times.

## Bonus · 25 episode ideas

Ready-to-make premises for the same cast. They are also in the prompt library download.

1. He spent the rent on a gaming chair. "Mm. Lumbar support."
2. He adopted a second dog without asking. "Mm. The first one was lonely."
3. He bought a boat. They live in Arizona.
4. He quit his job to become a day trader. It's day one.
5. He paid $400 for a haircut that looks the same.
6. He invited his whole gym to their wedding.
7. He returned the gift and kept the box.
8. He named their baby after his fantasy football team.
9. He fixed the sink. There is now a fountain.
10. He bought a smart fridge that only plays music.
11. He brought a lawn mower on vacation.
12. He sold the car to buy rims.
13. He booked the cheapest flight. It's in four days.
14. He replaced the couch with three massage chairs.
15. He went to the store for bread and came back with a grill.
16. He planned the anniversary dinner at a gas station.
17. He paid for a course on how to buy courses.
18. He started a podcast. With the dog.
19. He installed a basketball hoop in the living room.
20. He invested the savings in a friend's lemonade stand.
21. He took the family on a road trip to see a giant chair.
22. He rented a horse for the school pickup.
23. He bought matching tracksuits for the whole family.
24. He answered the job interview from a hot tub.
25. He got a tattoo of the Wi-Fi password.

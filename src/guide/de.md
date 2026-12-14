---
title: "Der PS2-KI-Sitcom-Kurs"
intro: "Alles, was du brauchst, um KI-Sitcoms im PS2-Stil zu machen: das Format ohne Gesicht mit fester Low-Poly-Besetzung, trockenen Witzen und gelben Untertiteln. Der Claude-Skill, jeder Prompt, die Besetzung und die exakten Einstellungen hinter den Folgen unten."
---

## 01 · Was dieses Format ist

Das sind kurze Comedy-Videos, die wie eine Zwischensequenz aus einem PlayStation-2-Spiel von 2003 aussehen. Low-Poly-Figuren mit sichtbaren Flächen, verschwommene Texturen, dieselbe Besetzung in jedem Video, ein paar kurze Sätze und große gelbe Untertitel. Es gibt keine Schauspieler und keine Kamera: Jedes Bild ist mit KI gemacht.


Der Witz ist immer derselbe. Die Männer geben sich bei ihrem Unsinn gegenseitig recht, als wäre es Weisheit, und die Frau ist die Einzige mit Logik. Nach ein paar Folgen kennen die Leute die Figuren und kommen für die nächste zurück.

## 02 · Den Skill einrichten

Entpacke den Skill (Download oben auf dieser Seite) und lege den Ordner `ps2-sitcom` in deinen Claude-Skills-Ordner (`~/.claude/skills` auf dem Mac).

Verbinde einen KI-Medien-Connector mit **Nano Banana 2** für Bilder und **Seedance 2.5** für Video. Arcads und Higgsfield haben beide. Zum Fertigstellen der Videos brauchst du nur deinen Browser: Das Finish-Tool ist im Mitgliederbereich.

Sag Claude dann etwas wie *"make a PS2 sitcom episode where he buys a boat and they live in Arizona"*, und er führt dich durch jeden Schritt unten.

## 03 · Die Besetzung einmal erstellen

Deine Rollen, immer dieselben. Die Demo-Folgen nutzen diese:

- **Der "Mm."-Mann** beginnt jeden Satz mit "Mm." und unterstützt jede schlechte Idee.
- **Der Bro** sagt oder kauft etwas Absurdes.
- **Die Frau mit Logik** kann nicht glauben, was sie hört.

![Die Besetzung](/api/file/cast.jpg)

Erstelle pro Figur ein Turnaround-Blatt: vorne, seitlich, hinten und ein großes Porträt, auf weißem Hintergrund. Das Videomodell nutzt diese Blätter, damit Gesichter und Outfits in jeder Einstellung gleich bleiben.

![Ein Turnaround-Blatt einer Figur](/api/file/sheet.jpg)

**Charakterblatt** · Nano Banana 2 · 4:3 · 2K

```text
Original character, early-2000s console game cutscene model (PS2 era): low polygon count with visible flat facets, blurry low-resolution textures, slightly stiff game proportions, flat baked lighting. Role: [one line about who they are in the show]. Adult [man / woman], [age range], [build], [skin tone], [hair], [facial hair or makeup], [eye colour]. Wearing [top], [bottom], [shoes], [accessories]. Expression: [expression]. Turnaround sheet on a plain white background: full body from the front, from the side and from the back, plus a large chest-up portrait on the right. Same character and outfit in every view. No text, no labels, no logos.
```

## 04 · Jeden Schauplatz leer erstellen

Jeder Schauplatz ist ein leeres Bild, ohne Menschen. Die Figuren kommen aus ihren Blättern. Stell das Requisit, das der Witz braucht, in den Schauplatz, etwa den riesigen Fernseher und den Karton vor der Tür, und lass jeden Bildschirm dunkel und jedes Schild ohne Buchstaben.

![Ein leeres Apartment mit riesigem Fernseher](/api/file/set-office.jpg)

![Ein leeres Auto auf einer Landstraße](/api/file/set-kitchen.jpg)

**Schauplatz** · Nano Banana 2 · 16:9 · 2K

```text
Location from an early-2000s console game cutscene (PS2 era): low polygon count with visible flat facets, blurry low-resolution textures, flat baked lighting. [Kind of place] in [city] at [time of day], [light and sky]. From left to right: [3 to 6 things in the room, including the prop the joke needs]. [Mood] feeling. Empty, no people, no text, no logos.
```

## 05 · Die Folge schreiben

Zwei Clips à 15 Sekunden, je etwa 30 Wörter. Der erste Satz fällt in der ersten Sekunde, und jeder Satz hat weniger als 8 Wörter.

1. **Sie stellt die offensichtliche Frage.** In der ersten Sekunde. "You bought a 98-inch TV?!"
2. **Der "Mm."-Mann antwortet.** Etwas Absurdes, völlig trocken. "Mm. Black Friday."
3. **Sie hält dagegen, er legt nach.** "We live in a studio!" "Mm. Now it's a cinema."
4. **Der Bro kommt und ist begeistert.** Clip 2. "Bro. Is that the 98?"
5. **Die Jungs sind sich völlig einig.** "Mm. You can live here." Und sie umarmen sich.
6. **Sie schlägt die Hand vors Gesicht.** Stumm. Schnitt auf Schwarz.

Mach den Witz über den Alltag, etwa Einkaufen, Autofahren, Umziehen oder Geld. In der Prompt-Bibliothek findest du 25 weitere Ideen.

## 06 · Jeden Clip generieren

Seedance 2.5 mit Referenzbildern, 15 Sekunden, Hochformat, 720p, Ton an. Hänge zuerst die Charakterblätter an und den Schauplatz zuletzt, in der Reihenfolge, in der der Prompt sie nennt. Das Modell erzeugt die Stimmen und die Lippensynchronität aus dem Dialog im Prompt. Das ist der exakte Prompt des ersten Clips von Folge 1:

**Video** · Seedance 2.5 · 15s · 9:16 · 720p · Ton an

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

Ehrlich gesagt ist ein Video zu bekommen der leichte Teil. Deinen eigenen Stil zu finden und die Besetzung über 50 Folgen gleich zu halten ist die eigentliche Arbeit, aber sobald du ihn hast, wiederholt der Skill ihn für dich.

## 07 · Es wie ein echtes Spiel wirken lassen

Das Finish-Tool erledigt den letzten Schritt mit einem Klick für dich. Es verbindet die Clips, schneidet die Abblende am Ende jedes Clips weg, rechnet das Video auf alte Konsolenauflösung herunter und wieder hoch, damit die Kanten pixelig werden, und beschleunigt es 1,5x, weil das Modell lange Pausen lässt, mit den Stimmen in normaler Tonhöhe. Dann fügt es die gelben Untertitel hinzu.

1. **Öffne das [Finish-Tool](/de/finish).** Es ist im Mitgliederbereich, neben den Downloads.
2. **Füge deine Clips hinzu.** Nenne sie clip1, clip2…, damit sie in der richtigen Reihenfolge verbunden werden.
3. **Füge die Video-Prompts ein.** Das Tool holt sich daraus den Dialog für die Untertitel.
4. **Klicken und herunterladen.** Kommt ein Untertitel zu früh oder zu spät, ändere seine Zeit und erstelle das Video neu.

Alles passiert in deinem Browser, deine Videos werden also nie hochgeladen. Wenn du den Skill in Claude Code nutzt, kann Claude diesen Schritt auch für dich erledigen.

<video class="guide-video" src="/demo/episode-2.mp4" poster="/demo/episode-2.jpg" controls playsinline preload="none"></video>

## 08 · Veröffentlichen

1. **Mitten im Satz beginnen.** In der ersten Sekunde spricht schon jemand. Nie mit einem leeren Raum anfangen.
2. **Den Witz als Caption nutzen.** Nimm den ersten Satz oder die Pointe und stell dann dem Zuschauer eine Frage.
3. **Überall posten.** Dasselbe Video kommt auf TikTok, Instagram Reels und YouTube Shorts.
4. **In Batches von 5 produzieren.** Die Besetzung zahlt sich erst aus, wenn die Leute sie 3 oder 4 Mal gesehen haben.

## Bonus · 25 Ideen für Folgen

Fertige Prämissen für dieselbe Besetzung. Du findest sie auch in der Prompt-Bibliothek zum Download.

1. Er hat die Miete für einen Gaming-Stuhl ausgegeben. "Mm. Lumbar support."
2. Er hat ohne zu fragen einen zweiten Hund adoptiert. "Mm. The first one was lonely."
3. Er hat ein Boot gekauft. Sie wohnen in Arizona.
4. Er hat gekündigt, um Daytrader zu werden. Es ist Tag eins.
5. Er hat 400 $ für einen Haarschnitt bezahlt, der genauso aussieht.
6. Er hat sein ganzes Fitnessstudio zur Hochzeit eingeladen.
7. Er hat das Geschenk zurückgegeben und den Karton behalten.
8. Er hat das Baby nach seinem Fantasy-Football-Team benannt.
9. Er hat das Waschbecken repariert. Jetzt gibt es einen Springbrunnen.
10. Er hat einen smarten Kühlschrank gekauft, der nur Musik spielt.
11. Er hat einen Rasenmäher in den Urlaub mitgenommen.
12. Er hat das Auto verkauft, um Felgen zu kaufen.
13. Er hat den billigsten Flug gebucht. Er dauert vier Tage.
14. Er hat das Sofa durch drei Massagesessel ersetzt.
15. Er ist Brot holen gegangen und mit einem Grill zurückgekommen.
16. Er hat das Jubiläumsdinner an einer Tankstelle geplant.
17. Er hat für einen Kurs bezahlt, wie man Kurse kauft.
18. Er hat einen Podcast gestartet. Mit dem Hund.
19. Er hat einen Basketballkorb im Wohnzimmer montiert.
20. Er hat das Ersparte in den Limonadenstand eines Freundes investiert.
21. Er hat mit der Familie einen Roadtrip zu einem riesigen Stuhl gemacht.
22. Er hat ein Pferd gemietet, um die Kinder von der Schule abzuholen.
23. Er hat passende Trainingsanzüge für die ganze Familie gekauft.
24. Er hat das Vorstellungsgespräch aus einem Whirlpool geführt.
25. Er hat sich das WLAN-Passwort tätowieren lassen.

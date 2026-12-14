---
title: "De PS2 AI-sitcomcursus"
intro: "Alles wat je nodig hebt om AI-sitcoms in PS2-stijl te maken, het format zonder gezicht met een vaste low-poly cast, droge grappen en gele ondertitels. De Claude-skill, elke prompt, de cast en de exacte instellingen achter de afleveringen hieronder."
---

## 01 · Wat dit format is

Dit zijn korte comedyvideo's die eruitzien als een cutscene uit een PlayStation 2-game van 2003. Low-poly personages met zichtbare vlakken, wazige texturen, dezelfde cast in elke video, een paar korte zinnen en grote gele ondertitels. Er zijn geen acteurs en geen camera: elk frame is gemaakt met AI.


De grap is altijd dezelfde. De mannen geven elkaar gelijk in hun onzin alsof het wijsheid is, en de vrouw is de enige die logisch nadenkt. Na een paar afleveringen kennen mensen de personages en komen ze terug voor de volgende.

## 02 · Installeer de skill

Pak de skill uit (download hem bovenaan deze pagina) en zet de map `ps2-sitcom` in je Claude-skillsmap (`~/.claude/skills` op een Mac).

Koppel een AI-mediaconnector met **Nano Banana 2** voor beelden en **Seedance 2.5** voor video. Arcads en Higgsfield hebben ze allebei. Om de video’s af te werken heb je alleen je browser nodig: de afwerktool staat in het ledengedeelte.

Zeg dan tegen Claude iets als *"make a PS2 sitcom episode where he buys a boat and they live in Arizona"* en hij leidt je door elke stap hieronder.

## 03 · Maak je cast één keer

Jouw rollen, altijd dezelfde. De demo-afleveringen gebruiken deze:

- **De "Mm."-man** begint elke zin met "Mm." en steunt elk slecht idee.
- **De bro** zegt of koopt iets absurds.
- **De vrouw met logica** gelooft niet wat ze hoort.

![De cast](/api/file/cast.jpg)

Maak per personage één draaiblad: voorkant, zijkant, achterkant en een groot portret, op een witte achtergrond. Het videomodel gebruikt deze bladen om gezichten en kleding in elk shot gelijk te houden.

![Een draaiblad van een personage](/api/file/sheet.jpg)

**Personageblad** · Nano Banana 2 · 4:3 · 2K

```text
Original character, early-2000s console game cutscene model (PS2 era): low polygon count with visible flat facets, blurry low-resolution textures, slightly stiff game proportions, flat baked lighting. Role: [one line about who they are in the show]. Adult [man / woman], [age range], [build], [skin tone], [hair], [facial hair or makeup], [eye colour]. Wearing [top], [bottom], [shoes], [accessories]. Expression: [expression]. Turnaround sheet on a plain white background: full body from the front, from the side and from the back, plus a large chest-up portrait on the right. Same character and outfit in every view. No text, no labels, no logos.
```

## 04 · Maak elke locatie, leeg

Elke locatie is een leeg beeld, zonder mensen. De personages komen van hun bladen. Zet het object dat de grap nodig heeft in de locatie, zoals de gigantische tv en de doos die de deur blokkeert, en houd elk scherm donker en elk bord zonder letters.

![Een lege studio met een gigantische tv](/api/file/set-office.jpg)

![Een lege auto op een landweg](/api/file/set-kitchen.jpg)

**Locatie** · Nano Banana 2 · 16:9 · 2K

```text
Location from an early-2000s console game cutscene (PS2 era): low polygon count with visible flat facets, blurry low-resolution textures, flat baked lighting. [Kind of place] in [city] at [time of day], [light and sky]. From left to right: [3 to 6 things in the room, including the prop the joke needs]. [Mood] feeling. Empty, no people, no text, no logos.
```

## 05 · Schrijf de aflevering

Twee clips van 15 seconden, elk ongeveer 30 woorden. De eerste zin valt in de eerste seconde en elke zin heeft minder dan 8 woorden.

1. **Zij stelt de voor de hand liggende vraag.** In de eerste seconde. "You bought a 98-inch TV?!"
2. **De "Mm."-man antwoordt.** Iets absurds, volkomen vlak. "Mm. Black Friday."
3. **Zij gaat ertegenin, hij overtreft het.** "We live in a studio!" "Mm. Now it's a cinema."
4. **De bro komt binnen en vindt het geweldig.** Clip 2. "Bro. Is that the 98?"
5. **De mannen zijn het helemaal eens.** "Mm. You can live here." En ze omhelzen elkaar.
6. **Zij slaat haar hand voor haar gezicht.** Stil. Naar zwart.

Maak de grap over het dagelijks leven, zoals boodschappen, autorijden, verhuizen of geld. Er staan nog 25 ideeën in de promptbibliotheek.

## 06 · Genereer elke clip

Seedance 2.5 met referentiebeelden, 15 seconden, verticaal, 720p, audio aan. Voeg eerst de personagebladen toe en de locatie als laatste, in de volgorde waarin de prompt ze noemt. Het model maakt de stemmen en de lipsync uit de dialoog in de prompt. Dit is de exacte prompt van de eerste clip van Aflevering 1:

**Video** · Seedance 2.5 · 15s · 9:16 · 720p · audio aan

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

Eerlijk gezegd is een video eruit krijgen het makkelijke deel. Je eigen stijl vinden en je cast 50 afleveringen lang gelijk houden is het echte werk, maar zodra je het hebt, herhaalt de skill het voor je.

## 07 · Laat het voelen als een echte game

De afwerktool doet de laatste stap voor je met één klik. Hij voegt de clips samen, knipt de fade naar zwart aan het einde van elke clip weg, zet de video terug naar de resolutie van een oude console en weer omhoog zodat de randen kartelig worden, en versnelt hem 1,5x omdat het model lange pauzes laat, met de stemmen op hun normale toonhoogte. Daarna voegt hij de gele ondertitels toe.

1. **Open de [afwerktool](/nl/finish).** Hij staat in het ledengedeelte, naast de downloads.
2. **Voeg je clips toe.** Noem ze clip1, clip2… zodat ze in de juiste volgorde worden samengevoegd.
3. **Plak de videoprompts.** De tool haalt er de dialoog voor de ondertitels uit.
4. **Klik en download.** Komt een ondertitel te vroeg of te laat, pas dan de tijd aan en maak hem opnieuw.

Alles gebeurt in je browser, dus je video’s worden nooit geüpload. Gebruik je de skill in Claude Code, dan kan Claude deze stap ook voor je doen.

<video class="guide-video" src="/demo/episode-2.mp4" poster="/demo/episode-2.jpg" controls playsinline preload="none"></video>

## 08 · Plaats het

1. **Begin midden in een zin.** In de eerste seconde praat er al iemand. Open nooit met een lege kamer.
2. **Gebruik de grap als bijschrift.** Neem de eerste zin of de clou en stel de kijker daarna een vraag.
3. **Plaats het overal.** Dezelfde video gaat op TikTok, Instagram Reels en YouTube Shorts.
4. **Maak ze in batches van 5.** De cast begint pas te werken als mensen ze 3 of 4 keer hebben gezien.

## Bonus · 25 ideeën voor afleveringen

Kant-en-klare premissen voor dezelfde cast. Ze staan ook in de promptbibliotheek die je kunt downloaden.

1. Hij gaf de huur uit aan een gamestoel. "Mm. Lumbar support."
2. Hij adopteerde zonder te vragen een tweede hond. "Mm. The first one was lonely."
3. Hij kocht een boot. Ze wonen in Arizona.
4. Hij nam ontslag om daytrader te worden. Het is dag één.
5. Hij betaalde $400 voor een knipbeurt die er hetzelfde uitziet.
6. Hij nodigde zijn hele sportschool uit voor de bruiloft.
7. Hij bracht het cadeau terug en hield de doos.
8. Hij noemde de baby naar zijn fantasy-footballteam.
9. Hij repareerde de gootsteen. Nu is er een fontein.
10. Hij kocht een slimme koelkast die alleen muziek speelt.
11. Hij nam een grasmaaier mee op vakantie.
12. Hij verkocht de auto om velgen te kopen.
13. Hij boekte de goedkoopste vlucht. Die duurt vier dagen.
14. Hij verving de bank door drie massagestoelen.
15. Hij ging brood halen en kwam terug met een barbecue.
16. Hij plande het jubileumdiner bij een tankstation.
17. Hij betaalde voor een cursus over het kopen van cursussen.
18. Hij begon een podcast. Met de hond.
19. Hij hing een basketbalring op in de woonkamer.
20. Hij investeerde het spaargeld in de limonadekraam van een vriend.
21. Hij nam de familie mee op roadtrip naar een gigantische stoel.
22. Hij huurde een paard om de kinderen van school te halen.
23. Hij kocht bijpassende trainingspakken voor het hele gezin.
24. Hij deed het sollicitatiegesprek vanuit een bubbelbad.
25. Hij liet het wifi-wachtwoord tatoeëren.

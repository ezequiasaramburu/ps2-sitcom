---
title: "Il corso per sitcom PS2 con l’IA"
intro: "Tutto ciò che serve per creare sitcom con l’IA in stile PS2, il formato senza volto con un cast low-poly fisso, battute impassibili e sottotitoli gialli. La skill di Claude, tutti i prompt, il cast e le impostazioni esatte degli episodi qui sotto."
---

## 01 · Cos’è questo formato

Sono brevi video comici che sembrano una cutscene di un gioco PlayStation 2 del 2003. Personaggi low-poly con le sfaccettature visibili, texture sfocate, lo stesso cast in ogni video, poche battute brevi e grandi sottotitoli gialli. Niente attori, niente telecamera: ogni fotogramma è fatto con l’IA.


La battuta è sempre la stessa. Gli uomini si danno ragione sulle loro assurdità come se fossero saggezza, e la donna è l’unica che usa la logica. Dopo pochi episodi il pubblico conosce i personaggi e torna per il successivo.

## 02 · Configura la skill

Decomprimi la skill (scaricala in cima a questa pagina) e metti la cartella `ps2-sitcom` nella cartella delle skill di Claude (`~/.claude/skills` su Mac).

Collega un connettore media IA che abbia **Nano Banana 2** per le immagini e **Seedance 2.5** per i video. Arcads e Higgsfield li hanno entrambi. Per rifinire i video ti basta il browser: lo strumento di rifinitura è nell’area membri.

Poi di’ a Claude qualcosa come *"make a PS2 sitcom episode where he buys a boat and they live in Arizona"* e ti guiderà in ogni passo qui sotto.

## 03 · Crea il cast una volta sola

I tuoi ruoli, sempre gli stessi. Gli episodi demo usano questi:

- **L’uomo del "Mm."** inizia ogni battuta con "Mm." e appoggia ogni cattiva idea.
- **Il bro** dice o compra qualcosa di assurdo.
- **La donna con la logica** non crede a quello che sente.

![Il cast](/api/file/cast.jpg)

Crea una scheda di rotazione per personaggio: fronte, profilo, retro e un grande ritratto, su sfondo bianco. Il modello video usa queste schede per mantenere volti e vestiti uguali in ogni inquadratura.

![Una scheda di rotazione del personaggio](/api/file/sheet.jpg)

**Scheda personaggio** · Nano Banana 2 · 4:3 · 2K

```text
Original character, early-2000s console game cutscene model (PS2 era): low polygon count with visible flat facets, blurry low-resolution textures, slightly stiff game proportions, flat baked lighting. Role: [one line about who they are in the show]. Adult [man / woman], [age range], [build], [skin tone], [hair], [facial hair or makeup], [eye colour]. Wearing [top], [bottom], [shoes], [accessories]. Expression: [expression]. Turnaround sheet on a plain white background: full body from the front, from the side and from the back, plus a large chest-up portrait on the right. Same character and outfit in every view. No text, no labels, no logos.
```

## 04 · Crea ogni location, vuota

Ogni location è un’immagine vuota, senza persone. I personaggi arrivano dalle loro schede. Metti nella location l’oggetto che serve alla battuta, come la TV gigante e la scatola che blocca la porta, e tieni ogni schermo spento e ogni insegna senza lettere.

![Un monolocale vuoto con una TV gigante](/api/file/set-office.jpg)

![Un’auto vuota su una strada di campagna](/api/file/set-kitchen.jpg)

**Location** · Nano Banana 2 · 16:9 · 2K

```text
Location from an early-2000s console game cutscene (PS2 era): low polygon count with visible flat facets, blurry low-resolution textures, flat baked lighting. [Kind of place] in [city] at [time of day], [light and sky]. From left to right: [3 to 6 things in the room, including the prop the joke needs]. [Mood] feeling. Empty, no people, no text, no logos.
```

## 05 · Scrivi l’episodio

Due clip da 15 secondi, circa 30 parole ciascuna. La prima battuta arriva nel primo secondo e ogni battuta ha meno di 8 parole.

1. **Lei fa la domanda ovvia.** Nel primo secondo. "You bought a 98-inch TV?!"
2. **L’uomo del "Mm." risponde.** Qualcosa di assurdo, del tutto piatto. "Mm. Black Friday."
3. **Lei insiste, lui rilancia.** "We live in a studio!" "Mm. Now it's a cinema."
4. **Arriva il bro ed è entusiasta.** Clip 2. "Bro. Is that the 98?"
5. **I ragazzi sono completamente d’accordo.** "Mm. You can live here." E si abbracciano.
6. **Lei si copre la faccia.** In silenzio. Stacco sul nero.

Fai la battuta sulla vita quotidiana: spesa, guida, traslochi o soldi. Ci sono altre 25 idee nella libreria di prompt.

## 06 · Genera ogni clip

Seedance 2.5 con immagini di riferimento, 15 secondi, verticale, 720p, audio attivo. Allega prima le schede dei personaggi e per ultima la location, nell’ordine in cui le nomina il prompt. Il modello crea le voci e il lip-sync dal dialogo che scrivi nel prompt. Questo è il prompt esatto della prima clip dell’Episodio 1:

**Video** · Seedance 2.5 · 15s · 9:16 · 720p · audio attivo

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

A dire il vero, far uscire un video è la parte facile. Trovare il tuo stile e mantenere il cast uguale per 50 episodi è ciò che richiede lavoro, ma quando lo trovi la skill lo ripete per te.

## 07 · Fallo sembrare un vero videogioco

Lo strumento di rifinitura fa l’ultimo passo per te con un clic. Unisce le clip, taglia la dissolvenza al nero alla fine di ognuna, porta il video alla risoluzione di una vecchia console e di nuovo su perché i bordi diventino seghettati, e lo accelera 1,5x perché il modello lascia pause lunghe, con le voci al loro tono normale. Poi aggiunge i sottotitoli gialli.

1. **Apri lo [strumento di rifinitura](/it/finish).** È nell’area membri, accanto ai download.
2. **Aggiungi le tue clip.** Chiamale clip1, clip2… così vengono unite nell’ordine giusto.
3. **Incolla i prompt video.** Lo strumento ne estrae i dialoghi per i sottotitoli.
4. **Clicca e scarica.** Se un sottotitolo arriva troppo presto o troppo tardi, cambia il tempo e crealo di nuovo.

Tutto avviene nel tuo browser, quindi i tuoi video non vengono mai caricati. Se usi la skill in Claude Code, Claude può fare questo passo anche per te.

<video class="guide-video" src="/demo/episode-2.mp4" poster="/demo/episode-2.jpg" controls playsinline preload="none"></video>

## 08 · Pubblicalo

1. **Inizia a metà battuta.** Nel primo secondo qualcuno sta già parlando. Non aprire mai su una stanza vuota.
2. **Usa la battuta come didascalia.** Metti la prima battuta o il finale, poi fai una domanda a chi guarda.
3. **Pubblica ovunque.** Lo stesso video va su TikTok, Instagram Reels e YouTube Shorts.
4. **Falli in serie da 5.** Il cast comincia a rendere dopo che la gente l’ha visto 3 o 4 volte.

## Bonus · 25 idee per episodi

Premesse pronte da realizzare con lo stesso cast. Le trovi anche nella libreria di prompt da scaricare.

1. Ha speso l’affitto in una sedia da gaming. "Mm. Lumbar support."
2. Ha adottato un secondo cane senza chiedere. "Mm. The first one was lonely."
3. Ha comprato una barca. Vivono in Arizona.
4. Ha lasciato il lavoro per fare il day trader. È il primo giorno.
5. Ha pagato 400 $ per un taglio di capelli identico a prima.
6. Ha invitato tutta la palestra al matrimonio.
7. Ha restituito il regalo e ha tenuto la scatola.
8. Ha chiamato il bambino come la sua squadra di fantacalcio.
9. Ha riparato il lavandino. Ora c’è una fontana.
10. Ha comprato un frigo smart che fa solo musica.
11. Ha portato un tosaerba in vacanza.
12. Ha venduto l’auto per comprare i cerchi.
13. Ha prenotato il volo più economico. Dura quattro giorni.
14. Ha sostituito il divano con tre poltrone massaggianti.
15. È uscito a comprare il pane ed è tornato con un barbecue.
16. Ha organizzato la cena di anniversario in un distributore di benzina.
17. Ha pagato un corso su come comprare corsi.
18. Ha aperto un podcast. Con il cane.
19. Ha montato un canestro in salotto.
20. Ha investito i risparmi nel chiosco di limonata di un amico.
21. Ha portato la famiglia in viaggio per vedere una sedia gigante.
22. Ha noleggiato un cavallo per prendere i figli a scuola.
23. Ha comprato tute coordinate per tutta la famiglia.
24. Ha fatto il colloquio di lavoro da una vasca idromassaggio.
25. Si è tatuato la password del Wi-Fi.

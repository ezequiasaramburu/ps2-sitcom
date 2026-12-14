---
title: "Le cours de sitcoms IA style PS2"
intro: "Tout ce qu’il faut pour créer des sitcoms IA style PS2, le format sans visage avec un casting low-poly récurrent, un humour pince-sans-rire et des sous-titres jaunes. Le skill Claude, chaque prompt, le casting et les réglages exacts des épisodes ci-dessous."
---

## 01 · Ce qu’est ce format

Ce sont de courtes vidéos comiques qui ressemblent à une cinématique d’un jeu PlayStation 2 de 2003. Des personnages low-poly aux facettes visibles, des textures floues, le même casting dans chaque vidéo, quelques répliques courtes et de grands sous-titres jaunes. Pas d’acteurs, pas de caméra : chaque image est faite avec l’IA.


La blague est toujours la même. Les hommes valident leurs bêtises mutuelles comme si c’était de la sagesse, et la femme est la seule à utiliser la logique. Après quelques épisodes, le public connaît les personnages et revient pour le suivant.

## 02 · Installer le skill

Décompressez le skill (à télécharger en haut de cette page) et placez le dossier `ps2-sitcom` dans votre dossier de skills Claude (`~/.claude/skills` sur Mac).

Connectez un connecteur média IA qui propose **Nano Banana 2** pour les images et **Seedance 2.5** pour la vidéo. Arcads et Higgsfield les proposent tous les deux. Pour finaliser les vidéos, votre navigateur suffit : l’outil de finition est dans l’espace membres.

Dites ensuite à Claude quelque chose comme *"make a PS2 sitcom episode where he buys a boat and they live in Arizona"* et il vous guide à travers chaque étape ci-dessous.

## 03 · Créer votre casting une seule fois

Vos rôles, toujours les mêmes. Les épisodes de démo utilisent ceux-ci :

- **L’homme du "Mm."** commence chaque réplique par "Mm." et soutient chaque mauvaise idée.
- **Le pote** dit ou achète quelque chose d’absurde.
- **La femme logique** n’en croit pas ses oreilles.

![Le casting](/api/file/cast.jpg)

Faites une fiche de rotation par personnage : face, profil, dos et un grand portrait, sur fond blanc. Le modèle vidéo utilise ces fiches pour garder les visages et les tenues identiques dans chaque plan.

![Une fiche de rotation de personnage](/api/file/sheet.jpg)

**Fiche personnage** · Nano Banana 2 · 4:3 · 2K

```text
Original character, early-2000s console game cutscene model (PS2 era): low polygon count with visible flat facets, blurry low-resolution textures, slightly stiff game proportions, flat baked lighting. Role: [one line about who they are in the show]. Adult [man / woman], [age range], [build], [skin tone], [hair], [facial hair or makeup], [eye colour]. Wearing [top], [bottom], [shoes], [accessories]. Expression: [expression]. Turnaround sheet on a plain white background: full body from the front, from the side and from the back, plus a large chest-up portrait on the right. Same character and outfit in every view. No text, no labels, no logos.
```

## 04 · Créer chaque décor, vide

Chaque décor est une image vide, sans personne. Les personnages viennent de leurs fiches. Placez dans le décor l’accessoire dont la blague a besoin, comme la télé géante et le carton qui bloque la porte, et gardez chaque écran éteint et chaque panneau sans lettres.

![Un studio vide avec une télé géante](/api/file/set-office.jpg)

![Une voiture vide sur une route de campagne](/api/file/set-kitchen.jpg)

**Décor** · Nano Banana 2 · 16:9 · 2K

```text
Location from an early-2000s console game cutscene (PS2 era): low polygon count with visible flat facets, blurry low-resolution textures, flat baked lighting. [Kind of place] in [city] at [time of day], [light and sky]. From left to right: [3 to 6 things in the room, including the prop the joke needs]. [Mood] feeling. Empty, no people, no text, no logos.
```

## 05 · Écrire l’épisode

Deux clips de 15 secondes, environ 30 mots chacun. La première réplique tombe dans la première seconde et chaque réplique fait moins de 8 mots.

1. **Elle pose la question évidente.** Dans la première seconde. "You bought a 98-inch TV?!"
2. **L’homme du "Mm." répond.** Quelque chose d’absurde, totalement neutre. "Mm. Black Friday."
3. **Elle insiste, il surenchérit.** "We live in a studio!" "Mm. Now it's a cinema."
4. **Le pote arrive et adore.** Clip 2. "Bro. Is that the 98?"
5. **Les gars sont totalement d’accord.** "Mm. You can live here." Et ils se prennent dans les bras.
6. **Elle se prend la tête.** En silence. Coupe au noir.

Faites la blague sur la vie quotidienne : courses, conduite, déménagement ou argent. Il y a 25 autres idées dans la bibliothèque de prompts.

## 06 · Générer chaque clip

Seedance 2.5 avec images de référence, 15 secondes, vertical, 720p, audio activé. Joignez d’abord les fiches personnages et le décor en dernier, dans l’ordre où le prompt les nomme. Le modèle crée les voix et la synchronisation labiale à partir du dialogue du prompt. Voici le prompt exact du premier clip de l’Épisode 1 :

**Vidéo** · Seedance 2.5 · 15s · 9:16 · 720p · audio activé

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

Pour être honnête, sortir une vidéo est la partie facile. Trouver votre propre style et garder le même casting sur 50 épisodes, c’est ça le vrai travail, mais une fois trouvé, le skill le répète pour vous.

## 07 · Donner l’impression d’un vrai jeu

L’outil de finition fait la dernière étape pour vous en un clic. Il assemble les clips, coupe le fondu au noir à la fin de chacun, descend la vidéo à la résolution d’une vieille console puis la remonte pour que les bords soient crénelés, et l’accélère 1,5x parce que le modèle laisse de longues pauses, avec les voix à leur hauteur normale. Ensuite il ajoute les sous-titres jaunes.

1. **Ouvrez l’[outil de finition](/fr/finish).** Il est dans l’espace membres, à côté des téléchargements.
2. **Ajoutez vos clips.** Nommez-les clip1, clip2… pour qu’ils soient assemblés dans le bon ordre.
3. **Collez les prompts vidéo.** L’outil en extrait les dialogues pour les sous-titres.
4. **Cliquez et téléchargez.** Si un sous-titre arrive trop tôt ou trop tard, changez son temps et recréez la vidéo.

Tout se passe dans votre navigateur, vos vidéos ne sont donc jamais envoyées. Si vous utilisez le skill dans Claude Code, Claude peut aussi faire cette étape pour vous.

<video class="guide-video" src="/demo/episode-2.mp4" poster="/demo/episode-2.jpg" controls playsinline preload="none"></video>

## 08 · Le publier

1. **Commencez en pleine réplique.** Dès la première seconde, quelqu’un parle. N’ouvrez jamais sur une pièce vide.
2. **Mettez la blague en légende.** Reprenez la première réplique ou la chute, puis posez une question au spectateur.
3. **Publiez partout.** La même vidéo va sur TikTok, Instagram Reels et YouTube Shorts.
4. **Faites-les par séries de 5.** Le casting ne commence à payer qu’après que le public l’a vu 3 ou 4 fois.

## Bonus · 25 idées d’épisodes

Des pitchs prêts à produire avec le même casting. Ils sont aussi dans la bibliothèque de prompts à télécharger.

1. Il a dépensé le loyer dans une chaise gaming. "Mm. Lumbar support."
2. Il a adopté un deuxième chien sans demander. "Mm. The first one was lonely."
3. Il a acheté un bateau. Ils vivent en Arizona.
4. Il a quitté son travail pour devenir day trader. C’est le premier jour.
5. Il a payé 400 $ pour une coupe de cheveux identique.
6. Il a invité toute sa salle de sport au mariage.
7. Il a rendu le cadeau et gardé la boîte.
8. Il a donné au bébé le nom de son équipe de fantasy football.
9. Il a réparé l’évier. Il y a maintenant une fontaine.
10. Il a acheté un frigo connecté qui ne fait que de la musique.
11. Il a emporté une tondeuse en vacances.
12. Il a vendu la voiture pour acheter des jantes.
13. Il a réservé le vol le moins cher. Il dure quatre jours.
14. Il a remplacé le canapé par trois fauteuils de massage.
15. Il est allé chercher du pain et est revenu avec un barbecue.
16. Il a organisé le dîner d’anniversaire dans une station-service.
17. Il a payé une formation sur comment acheter des formations.
18. Il a lancé un podcast. Avec le chien.
19. Il a installé un panier de basket dans le salon.
20. Il a investi les économies dans le stand de limonade d’un ami.
21. Il a emmené la famille en road trip pour voir une chaise géante.
22. Il a loué un cheval pour aller chercher les enfants à l’école.
23. Il a acheté des survêtements assortis pour toute la famille.
24. Il a passé l’entretien d’embauche depuis un jacuzzi.
25. Il s’est fait tatouer le mot de passe du Wi-Fi.

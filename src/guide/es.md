---
title: "El curso de sitcoms PS2 con IA"
intro: "Todo lo que necesitas para crear sitcoms con IA estilo PS2, el formato sin cara con un elenco low-poly fijo, humor seco y subtítulos amarillos. La skill de Claude, todos los prompts, el elenco y los ajustes exactos de los episodios de abajo."
---

## 01 · Qué es este formato

Son vídeos cortos de comedia que parecen una cinemática de un juego de PlayStation 2 de 2003. Personajes low-poly con caras visibles, texturas borrosas, el mismo elenco en cada vídeo, unas pocas frases cortas y grandes subtítulos amarillos. No hay actores ni cámara: cada fotograma está hecho con IA.


El chiste es siempre el mismo. Los hombres se dan la razón en sus tonterías como si fueran sabiduría, y la mujer es la única que usa la lógica. El público conoce a los personajes tras unos pocos episodios y vuelve a por el siguiente.

## 02 · Configura la skill

Descomprime la skill (descárgala arriba en esta página) y coloca la carpeta `ps2-sitcom` dentro de tu carpeta de skills de Claude (`~/.claude/skills` en Mac).

Conecta un conector de medios con IA que tenga **Nano Banana 2** para imágenes y **Seedance 2.5** para vídeo. Arcads e Higgsfield tienen ambos. Para terminar los vídeos solo necesitas tu navegador: la herramienta de acabado está en el área de miembros.

Después dile a Claude algo como *"make a PS2 sitcom episode where he buys a boat and they live in Arizona"* y te guiará por cada paso de abajo.

## 03 · Crea tu elenco una sola vez

Tus papeles, siempre los mismos. Los episodios de muestra usan estos:

- **El hombre del "Mm."** empieza cada frase con "Mm." y apoya cada mala idea.
- **El colega** dice o compra algo absurdo.
- **La mujer con lógica** no se cree lo que está oyendo.

![El elenco](/api/file/cast.jpg)

Haz una ficha de giro por personaje: frente, perfil, espalda y un retrato grande, sobre fondo blanco. El modelo de vídeo usa estas fichas para mantener caras y ropa iguales en cada plano.

![Una ficha de giro de personaje](/api/file/sheet.jpg)

**Ficha de personaje** · Nano Banana 2 · 4:3 · 2K

```text
Original character, early-2000s console game cutscene model (PS2 era): low polygon count with visible flat facets, blurry low-resolution textures, slightly stiff game proportions, flat baked lighting. Role: [one line about who they are in the show]. Adult [man / woman], [age range], [build], [skin tone], [hair], [facial hair or makeup], [eye colour]. Wearing [top], [bottom], [shoes], [accessories]. Expression: [expression]. Turnaround sheet on a plain white background: full body from the front, from the side and from the back, plus a large chest-up portrait on the right. Same character and outfit in every view. No text, no labels, no logos.
```

## 04 · Crea cada escenario, vacío

Cada escenario es una imagen vacía, sin personas. Los personajes salen de sus fichas. Pon en el escenario el objeto que necesita el chiste, como la tele gigante y la caja que bloquea la puerta, y deja todas las pantallas apagadas y todos los carteles sin letras.

![Un estudio vacío con una tele gigante](/api/file/set-office.jpg)

![Un coche vacío en una carretera rural](/api/file/set-kitchen.jpg)

**Escenario** · Nano Banana 2 · 16:9 · 2K

```text
Location from an early-2000s console game cutscene (PS2 era): low polygon count with visible flat facets, blurry low-resolution textures, flat baked lighting. [Kind of place] in [city] at [time of day], [light and sky]. From left to right: [3 to 6 things in the room, including the prop the joke needs]. [Mood] feeling. Empty, no people, no text, no logos.
```

## 05 · Escribe el episodio

Dos clips de 15 segundos, unas 30 palabras cada uno. La primera frase se dice en el primer segundo y cada frase tiene menos de 8 palabras.

1. **Ella hace la pregunta obvia.** En el primer segundo. "You bought a 98-inch TV?!"
2. **El hombre del "Mm." responde.** Algo absurdo, totalmente plano. "Mm. Black Friday."
3. **Ella insiste, él la supera.** "We live in a studio!" "Mm. Now it's a cinema."
4. **Llega el colega y le encanta.** Clip 2. "Bro. Is that the 98?"
5. **Los chicos están totalmente de acuerdo.** "Mm. You can live here." Y se abrazan.
6. **Ella se tapa la cara.** En silencio. Corte a negro.

Haz el chiste sobre la vida cotidiana: compras, conducir, mudanzas o dinero. Hay 25 ideas más en la biblioteca de prompts.

## 06 · Genera cada clip

Seedance 2.5 con imágenes de referencia, 15 segundos, vertical, 720p, audio activado. Adjunta primero las fichas de personaje y al final el escenario, en el orden en que los nombra el prompt. Genera las voces y la sincronización labial a partir del diálogo que pones en el prompt. Este es el prompt exacto del primer clip del Episodio 1:

**Vídeo** · Seedance 2.5 · 15s · 9:16 · 720p · audio activado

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

Para ser sincero, sacar un vídeo es la parte fácil. Encontrar tu propio estilo y mantener el elenco igual durante 50 episodios es lo que cuesta, pero cuando lo encuentras, la skill lo repite por ti.

## 07 · Haz que parezca un juego de verdad

La herramienta de acabado hace el último paso por ti con un clic. Une los clips, corta el fundido a negro del final de cada uno, baja el vídeo a la resolución de una consola antigua y lo vuelve a subir para que los bordes queden dentados, y lo acelera 1,5x porque el modelo deja pausas largas, con las voces en su tono normal. Después añade los subtítulos amarillos.

1. **Abre la [herramienta de acabado](/es/finish).** Está en el área de miembros, junto a las descargas.
2. **Añade tus clips.** Llámalos clip1, clip2… para que se unan en el orden correcto.
3. **Pega los prompts de vídeo.** La herramienta saca de ellos los diálogos para los subtítulos.
4. **Haz clic y descarga.** Si un subtítulo entra demasiado pronto o tarde, cambia su tiempo y vuelve a crearlo.

Todo pasa en tu navegador, así que tus vídeos nunca se suben. Si usas la skill en Claude Code, Claude también puede hacer este paso por ti.

<video class="guide-video" src="/demo/episode-2.mp4" poster="/demo/episode-2.jpg" controls playsinline preload="none"></video>

## 08 · Publícalo

1. **Empieza a mitad de frase.** En el primer segundo ya hay alguien hablando. Nunca abras con una habitación vacía.
2. **Usa el chiste como descripción.** Pon la primera frase o el remate y después hazle una pregunta al espectador.
3. **Publica en todas partes.** El mismo vídeo va a TikTok, Instagram Reels y YouTube Shorts.
4. **Hazlos en lotes de 5.** El elenco empieza a funcionar cuando la gente lo ha visto 3 o 4 veces.

## Bonus · 25 ideas de episodios

Premisas listas para producir con el mismo elenco. También están en la biblioteca de prompts descargable.

1. Se gastó el alquiler en una silla gamer. "Mm. Lumbar support."
2. Adoptó un segundo perro sin preguntar. "Mm. The first one was lonely."
3. Se compró un barco. Viven en Arizona.
4. Dejó su trabajo para hacerse day trader. Es el primer día.
5. Pagó 400 $ por un corte de pelo que se ve igual.
6. Invitó a todo su gimnasio a la boda.
7. Devolvió el regalo y se quedó con la caja.
8. Le puso al bebé el nombre de su equipo de fantasy football.
9. Arregló el fregadero. Ahora hay una fuente.
10. Compró una nevera inteligente que solo pone música.
11. Se llevó un cortacésped de vacaciones.
12. Vendió el coche para comprar llantas.
13. Reservó el vuelo más barato. Dura cuatro días.
14. Cambió el sofá por tres sillones de masaje.
15. Fue a por pan y volvió con una barbacoa.
16. Organizó la cena de aniversario en una gasolinera.
17. Pagó un curso sobre cómo comprar cursos.
18. Empezó un podcast. Con el perro.
19. Instaló una canasta de baloncesto en el salón.
20. Invirtió los ahorros en el puesto de limonada de un amigo.
21. Llevó a la familia de viaje para ver una silla gigante.
22. Alquiló un caballo para recoger a los niños del colegio.
23. Compró chándales a juego para toda la familia.
24. Hizo la entrevista de trabajo desde un jacuzzi.
25. Se tatuó la contraseña del wifi.

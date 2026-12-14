---
title: "O curso de sitcoms PS2 com IA"
intro: "Tudo o que você precisa para criar sitcoms com IA no estilo PS2, o formato sem rosto com um elenco low-poly fixo, humor seco e legendas amarelas. A skill do Claude, todos os prompts, o elenco e as configurações exatas dos episódios abaixo."
---

## 01 · O que é este formato

São vídeos curtos de comédia que parecem uma cutscene de um jogo de PlayStation 2 de 2003. Personagens low-poly com faces visíveis, texturas borradas, o mesmo elenco em todo vídeo, poucas falas curtas e grandes legendas amarelas. Não há atores nem câmera: cada quadro é feito com IA.


A piada é sempre a mesma. Os homens concordam com as bobagens um do outro como se fosse sabedoria, e a mulher é a única que usa a lógica. Depois de alguns episódios o público conhece os personagens e volta para o próximo.

## 02 · Configure a skill

Descompacte a skill (baixe no topo desta página) e coloque a pasta `ps2-sitcom` dentro da sua pasta de skills do Claude (`~/.claude/skills` no Mac).

Conecte um conector de mídia com IA que tenha **Nano Banana 2** para imagens e **Seedance 2.5** para vídeo. Arcads e Higgsfield têm os dois. Para finalizar os vídeos você só precisa do navegador: a ferramenta de finalização está na área de membros.

Depois diga ao Claude algo como *"make a PS2 sitcom episode where he buys a boat and they live in Arizona"* e ele te guia por cada passo abaixo.

## 03 · Crie seu elenco uma única vez

Seus papéis, sempre os mesmos. Os episódios de demonstração usam estes:

- **O homem do "Mm."** começa toda fala com "Mm." e apoia toda ideia ruim.
- **O parceiro** diz ou compra algo absurdo.
- **A mulher com lógica** não acredita no que está ouvindo.

![O elenco](/api/file/cast.jpg)

Faça uma ficha de giro por personagem: frente, lado, costas e um retrato grande, em fundo branco. O modelo de vídeo usa essas fichas para manter rostos e roupas iguais em cada cena.

![Uma ficha de giro de personagem](/api/file/sheet.jpg)

**Ficha de personagem** · Nano Banana 2 · 4:3 · 2K

```text
Original character, early-2000s console game cutscene model (PS2 era): low polygon count with visible flat facets, blurry low-resolution textures, slightly stiff game proportions, flat baked lighting. Role: [one line about who they are in the show]. Adult [man / woman], [age range], [build], [skin tone], [hair], [facial hair or makeup], [eye colour]. Wearing [top], [bottom], [shoes], [accessories]. Expression: [expression]. Turnaround sheet on a plain white background: full body from the front, from the side and from the back, plus a large chest-up portrait on the right. Same character and outfit in every view. No text, no labels, no logos.
```

## 04 · Crie cada cenário, vazio

Cada cenário é uma imagem vazia, sem pessoas. Os personagens vêm das fichas. Coloque no cenário o objeto de que a piada precisa, como a TV gigante e a caixa bloqueando a porta, e deixe toda tela apagada e toda placa sem letras.

![Um apartamento vazio com uma TV gigante](/api/file/set-office.jpg)

![Um carro vazio em uma estrada rural](/api/file/set-kitchen.jpg)

**Cenário** · Nano Banana 2 · 16:9 · 2K

```text
Location from an early-2000s console game cutscene (PS2 era): low polygon count with visible flat facets, blurry low-resolution textures, flat baked lighting. [Kind of place] in [city] at [time of day], [light and sky]. From left to right: [3 to 6 things in the room, including the prop the joke needs]. [Mood] feeling. Empty, no people, no text, no logos.
```

## 05 · Escreva o episódio

Dois clipes de 15 segundos, com cerca de 30 palavras cada. A primeira fala acontece no primeiro segundo e cada fala tem menos de 8 palavras.

1. **Ela faz a pergunta óbvia.** No primeiro segundo. "You bought a 98-inch TV?!"
2. **O homem do "Mm." responde.** Algo absurdo, totalmente sem emoção. "Mm. Black Friday."
3. **Ela rebate, ele supera.** "We live in a studio!" "Mm. Now it's a cinema."
4. **O parceiro chega e adora.** Clipe 2. "Bro. Is that the 98?"
5. **Os caras concordam totalmente.** "Mm. You can live here." E se abraçam.
6. **Ela põe a mão na testa.** Em silêncio. Corte para preto.

Faça a piada sobre o dia a dia, como compras, dirigir, mudança ou dinheiro. Há mais 25 ideias na biblioteca de prompts.

## 06 · Gere cada clipe

Seedance 2.5 com imagens de referência, 15 segundos, vertical, 720p, áudio ligado. Anexe primeiro as fichas dos personagens e por último o cenário, na ordem em que o prompt os cita. O modelo cria as vozes e a sincronia labial a partir do diálogo do prompt. Este é o prompt exato do primeiro clipe do Episódio 1:

**Vídeo** · Seedance 2.5 · 15s · 9:16 · 720p · áudio ligado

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

Sendo sincero, gerar um vídeo é a parte fácil. Encontrar seu próprio estilo e manter o elenco igual por 50 episódios é o que dá trabalho, mas quando você encontra, a skill repete para você.

## 07 · Faça parecer um jogo de verdade

A ferramenta de finalização faz o último passo por você com um clique. Ela une os clipes, corta o fade para preto no fim de cada um, baixa o vídeo para a resolução de um console antigo e sobe de novo para as bordas ficarem serrilhadas, e acelera 1,5x porque o modelo deixa pausas longas, com as vozes no tom normal. Depois ela adiciona as legendas amarelas.

1. **Abra a [ferramenta de finalização](/pt/finish).** Ela fica na área de membros, ao lado dos downloads.
2. **Adicione seus clipes.** Chame-os de clip1, clip2… para serem unidos na ordem certa.
3. **Cole os prompts de vídeo.** A ferramenta tira deles os diálogos para as legendas.
4. **Clique e baixe.** Se uma legenda entra cedo ou tarde demais, mude o tempo dela e crie de novo.

Tudo acontece no seu navegador, então seus vídeos nunca são enviados. Se você usa a skill no Claude Code, o Claude também pode fazer este passo por você.

<video class="guide-video" src="/demo/episode-2.mp4" poster="/demo/episode-2.jpg" controls playsinline preload="none"></video>

## 08 · Publique

1. **Comece no meio da fala.** No primeiro segundo alguém já está falando. Nunca abra com um cômodo vazio.
2. **Use a piada como legenda do post.** Coloque a primeira fala ou o desfecho e depois faça uma pergunta ao público.
3. **Publique em todo lugar.** O mesmo vídeo vai para TikTok, Instagram Reels e YouTube Shorts.
4. **Faça em lotes de 5.** O elenco só começa a dar retorno depois que as pessoas o veem 3 ou 4 vezes.

## Bônus · 25 ideias de episódios

Premissas prontas para produzir com o mesmo elenco. Elas também estão na biblioteca de prompts para baixar.

1. Ele gastou o aluguel numa cadeira gamer. "Mm. Lumbar support."
2. Ele adotou um segundo cachorro sem perguntar. "Mm. The first one was lonely."
3. Ele comprou um barco. Eles moram no Arizona.
4. Ele largou o emprego para virar day trader. É o primeiro dia.
5. Ele pagou US$ 400 num corte de cabelo que ficou igual.
6. Ele convidou a academia inteira para o casamento.
7. Ele devolveu o presente e ficou com a caixa.
8. Ele deu ao bebê o nome do time de fantasy football dele.
9. Ele consertou a pia. Agora tem uma fonte.
10. Ele comprou uma geladeira inteligente que só toca música.
11. Ele levou um cortador de grama para as férias.
12. Ele vendeu o carro para comprar rodas.
13. Ele reservou o voo mais barato. A viagem leva quatro dias.
14. Ele trocou o sofá por três poltronas de massagem.
15. Ele foi comprar pão e voltou com uma churrasqueira.
16. Ele planejou o jantar de aniversário de casamento num posto de gasolina.
17. Ele pagou um curso sobre como comprar cursos.
18. Ele começou um podcast. Com o cachorro.
19. Ele instalou uma cesta de basquete na sala.
20. Ele investiu as economias na barraca de limonada de um amigo.
21. Ele levou a família numa viagem para ver uma cadeira gigante.
22. Ele alugou um cavalo para buscar as crianças na escola.
23. Ele comprou agasalhos combinando para a família toda.
24. Ele fez a entrevista de emprego de dentro de uma banheira de hidromassagem.
25. Ele tatuou a senha do Wi-Fi.

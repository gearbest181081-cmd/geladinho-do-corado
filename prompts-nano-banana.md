# Prompts para gerar as imagens do Geladinho do Corado (Nano Banana)

Cole cada prompt como está. Ele está em inglês porque o modelo segue melhor assim. Gere **na maior resolução disponível** (2048 px ou 4K), em PNG, no formato indicado em cada um.

O estilo segue o catálogo: fundo **azul gelado** com cristais de gelo e gotas, **placas de madeira**, folhas de palmeira e frutas tropicais, com acabamento brilhante e bem colorido.

## Dica para tudo sair combinando

1. Gere primeiro a foto do **Maracujá**.
2. Se gostar, mande essa imagem como **referência** nas próximas e acrescente no fim do prompt:
   `Match the exact lighting, camera angle, background and styling of the reference image.`
3. Se quiser, mande também o catálogo antigo como segunda referência de estilo.

---

## 1. Fotos dos geladinhos (catálogo do site)

O site mostra cada foto quadrada e grande, pra pessoa achar o sabor na geladeira. Por isso o geladinho aparece inteiro, centralizado e com a cor bem visível.

### Modelo (troque só o que está entre colchetes)

```
Hyper-realistic commercial product photo of one Brazilian "geladinho": a frozen homemade ice pop sealed in a clear plastic tube bag, cylindrical, with a small tied knot at the top, standing slightly tilted (about 15 degrees) in the center of the frame. Flavor: [SABOR]. The frozen filling is [COR E TEXTURA], with visible frost crystals and tiny cold water droplets on the plastic. Background: bright icy blue (from light sky blue #BFE6FB at the top to #2A8FE3 at the bottom) with soft bokeh of ice crystals, small water splashes and a few clear ice cubes at the base. [INGREDIENTES] placed beside the ice pop at the bottom, never covering it. Bright, fresh, high-key studio lighting with a cool rim light, glossy reflections, food advertising quality, true-to-life colors, everything sharp. Square 1:1, the ice pop fully visible with generous margin on all sides. No text, no labels, no logos, no hands, no watermark.
```

### Sabores

**Frutas**

| Sabor | [SABOR] | [COR E TEXTURA] | [INGREDIENTES] |
|---|---|---|---|
| Buriti | buriti fruit (Brazilian palm fruit) | bright orange, creamy | a few whole buriti fruits with scaly red-brown skin and one cut open |
| Coco | coconut | snow white and creamy with tiny coconut flakes | a coconut cracked in half |
| Cupuaçu | cupuaçu (Amazon fruit) | pale creamy beige, velvety | an open cupuaçu fruit showing the white pulp |
| Maracujá | passion fruit | bright golden yellow with dark seeds | two passion fruit halves |

**Gourmet**

| Sabor | [SABOR] | [COR E TEXTURA] | [INGREDIENTES] |
|---|---|---|---|
| Açaí | açaí | deep purple, thick and glossy | a small pile of açaí berries |
| Amendoim com doce de leite | peanut with dulce de leche | light caramel with swirls of dulce de leche and peanut bits | roasted peanuts and a small bowl of dulce de leche |
| Cocada | Brazilian coconut candy (cocada) | creamy white with shredded coconut and light caramel spots | a few square pieces of cocada |
| Ninho com chocolate | powdered milk with chocolate | ivory white with thick chocolate swirls | milk powder and chocolate shavings |
| Ninho com morango | powdered milk with strawberry | soft pink and white swirls with strawberry bits | fresh strawberries, one cut in half |
| Ninho com Nutella | powdered milk with hazelnut chocolate spread | ivory white with glossy hazelnut-chocolate swirls | a spoon of hazelnut chocolate spread and milk powder |
| Prestígio | coconut with chocolate (Brazilian "prestígio" style) | white coconut cream with dark chocolate layer and shredded coconut | shredded coconut and pieces of dark chocolate |
| Pudim | Brazilian flan (pudim de leite) | light caramel yellow with a darker caramel top layer | a small flan with caramel sauce |

Use **[INGREDIENTES] sem marcas**. O modelo costuma recusar ou distorcer logotipos (como o pote de Nutella).

---

## 2. Avatares para os clientes

São 12 mascotes de geladinho no mesmo estilo, pra quem não quiser usar foto própria. Formato **1:1**.

```
Cute mascot avatar for a mobile app profile picture: a kawaii Brazilian "geladinho" character (a cylindrical frozen ice pop inside a clear plastic tube bag tied at the top), with a friendly face, big shiny eyes and rosy cheeks. Flavor color: [COR]. Personality: [PERSONALIDADE]. [ACESSÓRIO]. Head-and-shoulders framing, centered, filling about 70% of the frame and fully inside a circle-safe area. Background: icy blue gradient (#BFE6FB to #2A8FE3) with a few ice crystals and water droplets. Glossy 3D cartoon render, smooth shapes, vibrant colors, soft studio light. Square 1:1. No text, no watermark.
```

| # | [COR] | [PERSONALIDADE] | [ACESSÓRIO] |
|---|---|---|---|
| 1 | passion fruit yellow | cheerful and waving | tiny round sunglasses |
| 2 | açaí purple | cool and confident | backwards cap |
| 3 | coconut white | calm and sweet | small straw hat |
| 4 | buriti orange | excited, laughing | headphones |
| 5 | strawberry pink | shy and romantic | holding a little heart |
| 6 | chocolate brown | elegant | tiny bow tie |
| 7 | caramel (pudim) | sleepy | holding a tiny coffee cup |
| 8 | cupuaçu beige | nerdy and smart | round glasses |
| 9 | peanut caramel | sporty | sweatband |
| 10 | white with chocolate swirls | party lover | party hat and confetti |
| 11 | pink and white swirl | happy and dancing | flower on the knot |
| 12 | coconut white with chocolate | adventurous | palm leaf on its head |

---

## 3. Fundo com parallax (topo do site)

Três camadas que se movem em velocidades diferentes. Formato **16:9**.

**Camada de trás:**
```
Wide background: bright icy blue surface covered with frost texture, ice crystals and water droplets, lighter in the center (#5CC4F5) and deeper blue at the edges (#0B5FC4), with tropical palm leaves entering from the top-left and top-right corners. Glossy, fresh, vibrant, same style as a colorful Brazilian ice pop menu poster. Empty center for content. 16:9. No text.
```

**Camada do meio (fundo transparente):**
```
Floating water splashes, droplets and small clear ice cubes scattered toward the left and right edges, center left empty, glossy and realistic. Transparent background, PNG with alpha. 16:9. No text.
```

**Camada da frente (fundo transparente):**
```
A few close-up out-of-focus decorative elements near the bottom corners: clear ice cubes, a coconut half, passion fruit, açaí berries and green leaves. Transparent background, PNG with alpha. 16:9. No text.
```

Se o Nano Banana não entregar fundo transparente, peça fundo verde chapado (#00FF00) e eu removo.

---

## 4. Faixa de rodapé com gelo

```
Wide horizontal strip of glossy clear blue ice cubes piled at the bottom, frosty, with water droplets, bright icy blue light, top edge fading to transparent. PNG with transparent background, very wide 4:1 format. No text.
```

---

### Depois de gerar

Me mande as imagens aqui no chat. Eu coloco no site, ajusto o tamanho e deixo tudo leve pra abrir rápido no celular. As fotos dos sabores também podem ser colocadas pela vendedora em **Catálogo > Editar > Escolher foto**.

---

## Tudo de uma vez (uma imagem só, depois eu recorto)

Gere em **formato retrato 2:3, na maior resolução (4K)**. Sai uma folha com 24 quadrados: 12 sabores e 12 avatares. Eu recorto cada um e coloco no site.

```
A single high-resolution contact sheet in portrait 2:3 format, arranged as a perfectly even grid of 4 columns and 6 rows (24 equal square cells), separated by thin straight white gutters, with no text, numbers, labels or logos anywhere. Every cell uses the same style: bright icy blue background (light sky blue #BFE6FB at the top to #2A8FE3 at the bottom) with frost, tiny ice crystals and water droplets, glossy fresh lighting, vibrant colors, matching a tropical Brazilian ice pop shop called "Geladinho do Corado" with blue ice and wooden signs.

Rows 1 to 3 (cells 1–12), hyper-realistic product photos: each cell shows ONE Brazilian "geladinho" (a cylindrical frozen homemade ice pop sealed in a clear plastic tube bag with a small tied knot on top), slightly tilted, centered, fully visible with margin, frost and cold droplets on the plastic, with its fruit or ingredient beside it at the bottom, no brand packaging. Order, left to right, top to bottom:
1 buriti (bright orange, buriti fruits), 2 coconut (snow white, cracked coconut), 3 cupuaçu (pale creamy beige, open cupuaçu fruit), 4 passion fruit (golden yellow with dark seeds, passion fruit halves),
5 açaí (deep purple, açaí berries), 6 peanut with dulce de leche (light caramel with swirls, peanuts), 7 cocada coconut candy (creamy white with shredded coconut, cocada squares), 8 powdered milk with chocolate (ivory with chocolate swirls, chocolate shavings),
9 powdered milk with strawberry (pink and white swirl, strawberries), 10 powdered milk with hazelnut chocolate spread (ivory with glossy brown swirls, a spoon of spread), 11 prestígio coconut and chocolate (white coconut with dark chocolate layer, shredded coconut and chocolate pieces), 12 Brazilian flan pudim (light caramel with darker caramel top, a small flan).

Rows 4 to 6 (cells 13–24), cute mascot avatars in glossy 3D cartoon style: each cell shows ONE kawaii geladinho character (ice pop in a tied clear plastic tube bag) with a friendly face, big shiny eyes and rosy cheeks, head-and-shoulders, centered and fully inside a circle-safe area. Order:
13 yellow, cheerful, tiny sunglasses; 14 purple, cool, backwards cap; 15 white, calm, straw hat; 16 orange, laughing, headphones;
17 pink, shy, holding a little heart; 18 chocolate brown, elegant, bow tie; 19 caramel, sleepy, tiny coffee cup; 20 beige, nerdy, round glasses;
21 peanut caramel, sporty, sweatband; 22 white with chocolate swirls, party hat and confetti; 23 pink and white swirl, dancing, flower on the knot; 24 coconut white with chocolate, adventurous, palm leaf on its head.

All 24 cells must have identical size, framing, lighting and background so they look like one matching set.
```

Se a folha sair com algum quadrado torto ou misturado, gere de novo só aquele com o prompt individual lá de cima.

---

## Refazer a logo

Mande junto a imagem **logo-corado-recortada.png** como referência. Formato **16:9** (ou 3:2), maior resolução.

```
Recreate the attached logo as a clean, high-resolution brand logo, keeping the same design and spelling exactly: the words "Geladinho do" on the top line and "Corado" large on the bottom line, in a bold rounded white script lettering with a thick royal blue outline (#1B5FC9) and a darker navy outer stroke (#0F3C8C), glossy highlights and a soft drop shadow. Behind the text, a curved rustic wooden sign board in warm brown wood with visible grain and small shiny blue metal rivets at the corners, with blue satin ribbons on both ends. Above the sign, a fan of six Brazilian geladinho ice pops in clear tube bags (chocolate brown, coconut white, passion fruit yellow, açaí purple, strawberry pink, red), with a coconut half on the left, a passion fruit half, açaí berries and green leaves on the right, small water droplets splashing around. Crisp sharp edges, vibrant colors, professional vector-like finish, perfectly centered and symmetrical, nothing cut off at the borders. Transparent background (PNG with alpha); if transparency is not possible, use a plain solid white background. Spell the text exactly: "Geladinho do" and "Corado". No other text, no watermark.
```

Para uma versão simples (ícone do app e cabeçalho pequeno), use:

```
Simplified version of the same logo: only the curved wooden sign with "Geladinho do" above and "Corado" in large white script with royal blue and navy outline, no ice pops and no fruits, centered, crisp and high resolution, transparent background. Spell the text exactly: "Geladinho do" and "Corado". No other text.
```

---

## 6. Sabores novos (17/12)

Anexe uma das fotos que já ficaram prontas (ex.: Maracujá) como referência, pra sair no mesmo estilo.

Base usada em todos:

```
Hyper-realistic commercial product photo, square 1:1, highest resolution. One Brazilian "geladinho": a frozen homemade ice pop sealed in a clear plastic tube bag, cylindrical, tied knot at the top, standing slightly tilted in the center, filling the frame vertically. Rustic wooden table with scattered ice cubes and frost; softly blurred tropical background with green palm leaves and warm sunlight. Glossy condensation drops on the bag, sharp focus, shallow depth of field, vibrant appetizing colors. No text, no logos, no brand packaging. Match the exact lighting, camera angle, background and styling of the reference image.
```

| Sabor | Acrescente no fim |
|---|---|
| Ovomaltine | Flavor: chocolate malt crunch. Filling: light chocolate-milk brown cream full of crunchy malt flakes. Props: a small pile of crunchy chocolate malt balls and malt flakes. |
| Cupuaçu trufado | Flavor: truffled cupuaçu. Filling: pale creamy beige cupuaçu cream with a thick glossy dark chocolate truffle core and chocolate swirls. Props: an open cupuaçu fruit with white pulp and chocolate truffle pieces. |
| Leite condensado | Flavor: sweetened condensed milk. Filling: smooth ivory-cream, dense and silky, with a drizzle of condensed milk. Props: a small bowl of thick condensed milk with a spoon dripping. |
| Maracujá trufado | Flavor: truffled passion fruit. Filling: golden yellow passion fruit cream with dark seeds and a glossy dark chocolate truffle layer. Props: two passion fruit halves and chocolate truffle pieces. |
| Morango | Flavor: strawberry. Filling: bright red-pink creamy strawberry with visible strawberry bits. Props: fresh strawberries, one cut in half. |
| Flocos | Flavor: "flocos" (vanilla cream with chocolate chips). Filling: white vanilla cream speckled with many dark chocolate flakes. Props: chocolate shavings and chocolate chips. |
| Morango com Nutella | Flavor: strawberry with hazelnut chocolate spread. Filling: pink strawberry cream with thick glossy hazelnut-chocolate swirls and strawberry bits. Props: fresh strawberries and a spoon of hazelnut chocolate spread (no jar, no brand). |

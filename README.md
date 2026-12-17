# Geladinho do Corado

Site para controlar o "fiado" dos geladinhos vendidos na geladeira do trabalho.

- **Cliente:** entra com uma senha de 4 dígitos (ou faz o cadastro com nome e WhatsApp), toca no sabor e na quantidade que pegou, vê quanto deve e paga com Pix copia e cola ou QR Code com o valor exato.
- **Vendedora:** confirma os Pix recebidos, anota retiradas por alguém, vê quem deve e quem está em dia, vendas do dia, da semana e do mês, cadastra sabores com foto e preço, marca sabores em falta e cobra pelo WhatsApp.
- Catálogo separado em **De fruta** e **Gourmet**, com fotos dos sabores, e frutas 3D girando no topo com efeito parallax.

## Como funciona

Tudo fica em um único arquivo, `dist/index.html`, gerado a partir das partes abaixo:

| Arquivo | O que é |
|---|---|
| `src.html` | Telas, estilo e comportamento do site |
| `logic.js` | Regras do negócio (as mesmas no modo demonstração e no Google Planilhas) |
| `Code.gs` | Servidor no Google Apps Script, que grava tudo numa planilha |
| `qrlib.js` | Gerador de QR Code (qrcode-generator, MIT) |
| `fotos/` | Fotos dos sabores |
| `img/` | Logo, fundo do topo e frutas |
| `ice3d/` | Frutas 3D do topo (three.js) e os modelos `.glb` já otimizados |

Abrindo `dist/index.html` direto no navegador, o site roda em **modo demonstração**, salvando os dados só naquele aparelho. A senha da vendedora na demonstração é `1234`.

## Gerar o site

```bash
python3 build.py          # gera dist/index.html e a pasta google-planilha/
```

Só se mexer em `ice3d/ice3d.js`:

```bash
npm install
npm run build
```

## Colocar no ar com Google Planilhas

Siga o [passo a passo](google-planilha/PASSO-A-PASSO.md). Em resumo: crie uma planilha, abra **Extensões → Apps Script**, cole `Code.gs`, `Logica.gs` e `index.html` da pasta `google-planilha/`, rode `configurar` uma vez e publique como app da Web.

## Créditos

- Bibliotecas: [three.js](https://threejs.org) (MIT), [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT).
- Fotos dos sabores, logo e frutas 3D gerados com IA (Nano Banana e Tripo). Os prompts estão em `prompts-nano-banana.md`.

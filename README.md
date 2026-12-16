# Sítio João de Barro — Site

Site institucional em React (Vite) do **Sítio João de Barro** (Humildes, Feira de Santana – BA): Day Use, Eventos e Hospedagem exclusiva.

- Hero full-screen com booking bar, carrossel de modalidades, estrutura, galeria com lightbox e FAQ.
- Formulário de reserva (nome, tipo, datas, número de pessoas e observações) que abre o WhatsApp do sítio — **(75) 99165-3901** — com a mensagem já formatada, pronta para enviar.
- Identidade grafite + amarelo-ouro da logo; layout editorial inspirado em resorts premium, totalmente responsivo, com animações suaves de rolagem (respeita `prefers-reduced-motion`).

## Rodar localmente

```bash
npm install
npm run dev
```

## Build / deploy

```bash
npm run build
```

Publicado na Vercel a partir deste repositório (framework preset: Vite).

> Nota técnica: as fotos em `public/images/` estão como SVG com o raster embutido (base64). Isso mantém o repositório 100% texto e o deploy GitHub → Vercel funcionando de ponta a ponta; para trocar por JPG/PNG puros, basta substituir os arquivos e ajustar as extensões em `src/App.jsx`.
Conteúdo e fotos fornecidos pelo cliente / Instagram [@sitiojoaodebarrofsa](https://www.instagram.com/sitiojoaodebarrofsa/).
Site por [Anilox Design](https://www.aniloxdesign.com.br/).

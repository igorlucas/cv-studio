# Igor Silva — Executive CV Studio (2026)

Interactive 2-page A4 executive CV editor and ATS exporter built with React, TypeScript, Vite, and Tailwind CSS.

## What is included

- **2-Page A4 Executive CV** (`EN` and `PT`) with a portrait on page 1, selectable text, local `Inter` typography, and clean print-to-PDF layout (`@page { size: A4; margin: 0; }`).
- **Live Customization Sidebar**: update your LinkedIn URL, confirm Ridata and Winning dates, switch positioning presets (*Senior Consultant*, *Backend & Cloud*, *Full-Stack*), adjust Winning framing, and append optional real impact metrics.
- **ATS Plain-Text / Markdown View** without a portrait, plus one-click `.md` download.
- **LinkedIn Authority Upgrade** tab with ready-to-paste Headline, About section, and 2026 proof ideas.
- **Pre-generated exports** in `exports/`:
  - `exports/Igor_Silva_CV_2026_EN.pdf`
  - `exports/Igor_Silva_CV_2026_PT.pdf`
  - `exports/Igor_Silva_CV_2026_EN.md`
  - `exports/Igor_Silva_CV_2026_PT.md`

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown in your terminal, customize the fields in the sidebar, and click **Exportar PDF** (in the print dialog, ensure margins are set to *None* and *Background graphics* is enabled).

## LinkedIn

O repositório no GitHub tem de chamar-se `cv-studio`, na conta `igorlucas`. Em Settings → Pages, escolhe **GitHub Actions**. Depois do primeiro push para `main`, estes links ficam estáveis:

- Estúdio: https://igorlucas.github.io/cv-studio/
- CV em português: https://igorlucas.github.io/cv-studio/cv/Igor_Silva_CV_2026_PT.pdf
- CV em inglês: https://igorlucas.github.io/cv-studio/cv/Igor_Silva_CV_2026_EN.pdf

No LinkedIn, em Destaques, adiciona os dois PDFs com os títulos "CV — Português" e "CV — English".

## Usando como template

1. No GitHub, clique em **Use this template** para criar sua própria cópia do repositório.
2. Atualize seus dados em `src/data/cvData.ts` (informações pessoais, experiências, formação e textos).
3. Substitua a foto em `src/assets/igor-silva-portrait.jpg` (e ajuste o import em `src/components/CvDocument.tsx`, se mudar o nome do arquivo).
4. (Opcional) Substitua os PDFs estáticos em `public/cv/`.
5. Em **Settings → Pages**, selecione **GitHub Actions**. O `base` do Vite é ajustado automaticamente para o nome do seu repositório no deploy.

## Build

```bash
npm run lint
npm run build
```

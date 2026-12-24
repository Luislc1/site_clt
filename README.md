# site_clt

Site do [CLT](https://github.com/Luislc1/clt), o app de controle financeiro por voz. Feito com React, TypeScript, Tailwind CSS e Vite.

## Rodar

```bash
npm install
npm run dev
```

`npm run build` confere os tipos e gera o site em `dist/`. `npm run preview` abre essa versão. Os caminhos são relativos, então `dist/` funciona em qualquer hospedagem estática, inclusive em subpasta.

## Onde mexer

| O quê | Arquivo |
|---|---|
| Frases da demonstração | `src/data/phrases.ts` |
| Demonstração do celular | `src/components/Demo.tsx` |
| Textos das seções | `src/components/` |
| Política de privacidade completa | `privacidade.html` |
| Cores e fontes | `src/index.css` |

Cores, fontes, logo e telas vêm do mídia kit v2 do app.

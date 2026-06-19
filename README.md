# UI Lab

Galeria pessoal de componentes de interface — animações, interacções e
o código fonte por trás de cada uma.

**Live:** `sabo-alberto.vercel.app/ui-lab`

## Stack

- React 18 + TypeScript (strict mode)
- Framer Motion (spring physics, layout animation, AnimatePresence)
- Vite
- CSS puro com design tokens — sem Tailwind, sem biblioteca de UI

## Porquê este projecto

Mostra, em vez de descrever, capacidade de:
- Construir componentes reutilizáveis com props bem tipadas
- Trabalhar com física de animação (spring, easing, stagger) em vez de apenas `transition: all 0.3s`
- Estruturar um design system pequeno mas coerente (tokens, naming, escala)
- Escrever código que outro developer conseguiria ler e copiar directamente

## Espécimes incluídos

| # | Nome | Técnica |
|---|------|---------|
| 01 | Magnetic Button | Pointer tracking + spring |
| 02 | Tilt Card | 3D transform + glow radial |
| 03 | Toggle Switch | Layout animation automática |
| 04 | Animated Counter | useInView + useSpring |
| 05 | Text Scramble | Character cycling |
| 06 | Accordion | AnimatePresence + auto-height |
| 07 | Spring Modal | createPortal + spring |
| 08 | Orbit Loader | Stagger infinito |
| 09 | Spotlight Card | CSS custom properties (zero deps) |

## Rodar localmente

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # gera /dist
npm run preview   # serve o build
```

## Deploy

Configurado com `base: '/ui-lab/'` no `vite.config.ts` para servir
como subpasta de `sabo-alberto.vercel.app`.

No Vercel:
1. Importar este repositório como novo projecto
2. Settings → Build & Output → manter defaults (Vite detecta automaticamente)
3. Adicionar rewrite no projecto principal para apontar `/ui-lab/*` para este deploy,
   **ou** publicar como projecto Vercel próprio com domínio `ui-lab.sabo-alberto.vercel.app`
   e linkar a partir do portfólio principal.

---

Desenvolvido por **Sabo Carlos Alberto** — INVICTUS

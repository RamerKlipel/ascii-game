# ASCII Game (nome provisório)

**No ar:** https://ramerklipel.github.io/ascii-game/

Jogo 3D de navegador renderizado em **ASCII art de alta resolução**. A cena é renderizada em 3D com Three.js, e um shader próprio converte cada quadro numa grade de caracteres coloridos.

Tema medieval e sombrio. O gênero e o gameplay ainda estão em aberto e vão ser decididos quando houver um protótipo jogável.

![Referência visual: busto de cavaleiro em ASCII, com olhos em brasa e luz de tocha](knowledge/references/knight-ascii.png)

## Visual

- Tudo em 3D, mostrado como caracteres coloridos (cerca de 320x98 caracteres em 1920x1080).
- Muito escuro e com contraste forte: luz quente de tocha de um lado, luz fria de recorte do outro.
- Silhuetas fortes e modelos low-poly, porque detalhe geométrico demais vira ruído em ASCII.

## Como vai funcionar

O renderizador ASCII ainda não existe: ele entra no Marco 1.

1. A cena 3D é renderizada fora da tela, em baixa resolução.
2. O shader ASCII divide a imagem em células e escolhe um caractere para cada uma:
   - o brilho escolhe o caractere numa rampa de densidade (` .:-=+*o%#@`);
   - a detecção de bordas troca o caractere por `| - / \` conforme a direção;
   - a cor da célula vem da cena, e os emissivos (olhos, fogo) têm prioridade.
3. Os caracteres vêm de um atlas de glifos gerado a partir de uma fonte monoespaçada.

Detalhes em [`knowledge/rendering.md`](knowledge/rendering.md).

## Stack

- TypeScript 6.0 (strict) + Vite
- Three.js para a base 3D. O renderizador ASCII é nosso.
- ESLint (com regras de tipo) e Prettier.
- Site estático, publicado no GitHub Pages por GitHub Actions a cada push na `main`, depois de passar por lint, formatação, checagem de tipos e build.

## Estado

O **Marco 0** está concluído: um cubo 3D iluminado girando, publicado no GitHub Pages. O próximo é o **Marco 1**: uma cena simples, um personagem andando e o shader ASCII por cima. Veja [`knowledge/milestones.md`](knowledge/milestones.md).

## Rodar localmente

Precisa do Node 26 ou mais novo (ver `.nvmrc`).

```sh
npm ci
npm run dev
```

| Comando | Pra quê |
|---|---|
| `npm run dev` | Servidor local com recarga automática |
| `npm run build` | Checar os tipos e gerar o `dist/` |
| `npm run preview` | Servir o `dist/` como no GitHub Pages |
| `npm run lint` | Rodar o ESLint |
| `npm run format` | Formatar o código |
| `npm run format:check` | Conferir a formatação |

## Organização do repositório

| Caminho | Conteúdo |
|---|---|
| `src/` | Código do jogo |
| `assets/` | Assets e seus créditos (`CREDITS.md`) |
| `.github/workflows/` | Deploy no GitHub Pages |
| `CLAUDE.md` | Regras do projeto para o Claude Code |
| `knowledge/` | Visão, stack, renderização, convenções, deploy e fluxo de trabalho |
| `demands/` | Uma pasta por demanda, com investigação, spec e tasks |

Projeto pessoal, feito por gosto e para aprender TypeScript, desenvolvido em parceria com o [Claude Code](https://claude.com/claude-code).

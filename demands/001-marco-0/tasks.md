# 001 — Marco 0 (no ar): tasks

Cada task cabe numa revisão de poucos minutos e deixa o jogo rodando.
Status: `pendente` | `em andamento` | `em revisão` | `feita`

| Task | Descrição | Arquivos prováveis | Status | Commit |
|---|---|---|---|---|
| T1 | Esqueleto Vite + TypeScript, ainda sem Three.js | `package.json`, `package-lock.json`, `index.html`, `vite.config.ts`, `tsconfig.json`, `.nvmrc`, `src/main.ts` | feita | `84dc246` |
| T2 | Cena Three.js com o cubo girando | `package.json`, `package-lock.json`, `src/main.ts`, `vite.config.ts` | feita | `a321bcb` |
| T3 | ESLint + Prettier | `package.json`, `package-lock.json`, `eslint.config.js`, `.prettierrc`, `.prettierignore`, arquivos reformatados | feita | `f99299d` |
| T4 | Workflow de deploy no Pages + `assets/CREDITS.md` | `.github/workflows/deploy.yml`, `assets/CREDITS.md` | feita | `f2056e5` |

Os detalhes de cada arquivo estão na spec (`spec.md`, seção "Como vai funcionar"). Abaixo, só o que cada task entrega e como testar.

### T1 — Esqueleto Vite + TypeScript

- Instalar só `vite`, `typescript` (`~6.0.3`) e `@types/node` como `devDependencies`, com `npm install -D`, pra gerar o `package-lock.json`.
- `package.json` com `type`, `private`, `engines` e os scripts `dev`, `build` e `preview` da spec. Os scripts de lint e formatação ficam pra T3.
- `index.html`, `vite.config.ts`, `tsconfig.json` e `.nvmrc` como na spec.
- `src/main.ts` provisório: pega o `<canvas id="game">` (falhando com erro claro se não existir), ajusta o tamanho à janela e pinta o fundo de uma cor escura via canvas 2D. Serve só pra provar que o TS roda e é trocado na T2.
- **Como testar:** `npm run dev` abre uma página escura, sem erros no console. `npm run build` passa, e `npm run preview` abre em `/ascii-game/`.

### T2 — Cubo girando

- Instalar `three` (`dependencies`) e `@types/three` (`devDependencies`).
- Reescrever `src/main.ts` conforme a spec: renderer no canvas, câmera, cena escura, cubo com `MeshStandardMaterial`, luz quente de um lado e fria do outro, rotação por tempo decorrido em `setAnimationLoop`, ajuste no `resize` e `devicePixelRatio` limitado a 2.
- **Como testar:** `npm run dev` mostra o cubo iluminado girando. Ao redimensionar a janela, o cubo não deforma. `npm run build && npm run preview` mostra o mesmo em `/ascii-game/`, sem 404 no console.

### T3 — ESLint + Prettier

- Instalar `eslint`, `@eslint/js`, `typescript-eslint`, `eslint-config-prettier`, `globals` e `prettier` nas faixas da spec.
- Criar `eslint.config.js`, `.prettierrc` e `.prettierignore` como na spec, e acrescentar os scripts `lint`, `format` e `format:check`.
- Rodar `npm run format` e corrigir o que o lint apontar. Se o diff de formatação ficar grande, explicar o que mudou.
- **Como testar:** `npm run lint` e `npm run format:check` passam sem erros nem avisos. `npm run build` e o cubo continuam funcionando.

### T4 — Deploy + créditos

- Criar `.github/workflows/deploy.yml` exatamente como descrito na spec (versões das actions incluídas).
- Criar `assets/CREDITS.md` com a tabela vazia.
- Rodar localmente, na ordem do CI, `npm ci && npm run lint && npm run format:check && npm run build`, pra adiantar falhas que só apareceriam no GitHub.
- **Como testar:** os comandos acima passam. O workflow em si só roda de verdade no merge (ver o fechamento).

## Fechamento

Pedido como "fecha a demanda 001". Feito numa sessão própria, depois que T1 a T4 estiverem `feita`:

1. Conferir os critérios de aceite da spec que dão pra conferir localmente.
2. **Pedir ao Râmer autorização** pra fazer o merge e o push. Merge da `demand/001-marco-0` na `main`, sem squash, pra manter os commits de cada task (os hashes anotados continuam válidos), e depois `git push`.
3. Acompanhar o workflow (`gh run watch`) e abrir `https://ramerklipel.github.io/ascii-game/`. Se falhar, investigar e mostrar ao Râmer antes de corrigir.
4. Atualizar `knowledge/milestones.md` (Marco 0 concluído) e `knowledge/stack.md` (TypeScript travado em 6.0 porque o `typescript-eslint` ainda não aceita a 7), marcar os critérios da spec e mudar o status da spec pra `concluída`. Tudo num commit `docs: close demand 001` na `main`, e push.

## Notas

- **Hash do commit:** o hash só existe depois do commit, então cada task aprovada gera dois commits: o da task (que já a marca como `feita`) e, logo em seguida, um `docs(demands): record TN commit hash` que preenche a coluna "Commit". Não usar `--amend` pra isso.
- **TypeScript 7:** não atualizar, mesmo que o `npm` sugira. O motivo está na investigação.
- **Explicações:** ao entregar cada task, explicar em poucas linhas o que for novidade pro Râmer em TypeScript, Vite ou Three.js (ver `knowledge/working-with-me.md`).
- **Desvios:** se algo da spec não funcionar como escrito (uma opção de config que não existe, uma versão incompatível), parar e avisar em vez de improvisar.

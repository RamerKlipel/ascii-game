# 001 — Marco 0 (no ar): spec

**Status da demanda:** concluída
**Branch:** demand/001-marco-0

## Objetivo

Um cubo 3D girando em `https://ramerklipel.github.io/ascii-game/`, publicado automaticamente a cada push na `main`, com lint, formatação e checagem de tipos rodando na máquina e no CI.

## Escopo

- Entra:
  - projeto Vite + TypeScript + Three.js montado à mão;
  - cena mínima com um cubo girando, iluminado, ocupando a janela e se ajustando ao redimensionar;
  - ESLint com regras de tipo e Prettier;
  - workflow do GitHub Actions que valida e publica no Pages;
  - `assets/CREDITS.md`;
  - `knowledge/milestones.md` e `knowledge/stack.md` atualizados no fechamento.
- Não entra:
  - shader ASCII, atlas de glifos ou qualquer pós-processamento (Marco 1);
  - input, câmera controlável ou loop de lógica com passo fixo (Marco 1);
  - testes automatizados: ainda não há lógica que valha testar;
  - ajuste automático de qualidade pelo FPS.

## Como vai funcionar

### Dependências

Todas como `devDependencies`, exceto `three`, que é `dependencies`. As faixas ficam no `package.json` e as versões exatas no `package-lock.json`, que é commitado (o equivalente do `composer.json` + `composer.lock`).

| Pacote | Faixa | Por quê |
|---|---|---|
| `three` | `^0.187.0` | Base 3D |
| `@types/three` | `^0.187.0` | Tipos do Three.js |
| `vite` | `^8.4.4` | Servidor de desenvolvimento e build |
| `typescript` | `~6.0.3` | `~` trava na série 6.0: o `typescript-eslint` ainda não aceita a 7 |
| `@types/node` | `^26` | Os tipos do Vite usam os do Node; sem isso o `tsc` falha no `vite.config.ts` (decidido na T1) |
| `eslint`, `@eslint/js` | `^10` | Lint |
| `typescript-eslint` | `^8.76.0` | Regras de TypeScript, com checagem de tipos |
| `eslint-config-prettier` | `^10.2.0` | Desliga as regras do ESLint que brigam com o Prettier |
| `prettier` | `^3.10.3` | Formatação |
| `globals` | `^17.15.0` | Declara as variáveis globais do navegador pro ESLint |

O `package.json` declara `"type": "module"`, `"private": true` e `"engines": { "node": ">=26" }`.

### Scripts do `package.json`

| Script | Comando | Pra quê |
|---|---|---|
| `dev` | `vite` | Rodar localmente com recarga automática |
| `build` | `tsc --noEmit && vite build` | Checar tipos e gerar o `dist/` |
| `preview` | `vite preview` | Servir o `dist/` como no Pages |
| `lint` | `eslint .` | Lint |
| `format` | `prettier --write .` | Formatar tudo |
| `format:check` | `prettier --check .` | Conferir a formatação (usado no CI) |

O Vite só remove os tipos sem checá-los, por isso o `tsc --noEmit` vem antes no `build`.

### Arquivos

- **`index.html`:** página mínima com `<canvas id="game">` e `<script type="module" src="/src/main.ts">`. CSS inline: fundo preto, sem margem, canvas ocupando a janela inteira. Favicon vazio (`data:,`) pra evitar o 404 de `/favicon.ico`.
- **`vite.config.ts`:** `base: '/ascii-game/'` e `build.chunkSizeWarningLimit: 600`, porque o Three.js sozinho passa um pouco dos 500 kB padrão (decidido na T2).
- **`tsconfig.json`:** `strict: true`, `noUncheckedIndexedAccess: true`, `target`/`module` `ESNext`, `moduleResolution: "bundler"`, `noEmit: true`, `types: ["vite/client"]`. Inclui `src` e `vite.config.ts`.
- **`eslint.config.js`:** config flat com `@eslint/js` recomendado, `typescript-eslint` `recommendedTypeChecked` (com `parserOptions.projectService: true` e `tsconfigRootDir: import.meta.dirname`), `globals.browser` e `eslint-config-prettier` por último. Ignora `dist/`. Arquivos `*.js` (o próprio `eslint.config.js`) usam `tseslint.configs.disableTypeChecked`, porque não estão no `tsconfig`.
- **`.prettierrc`:** `singleQuote: true`, `semi: true`, `printWidth: 100`. Mais um **`.prettierignore`** com `dist`, `package-lock.json`, `*.md` e `.*/`: os docs são escritos à mão e o Prettier não deve reformatá-los, e os diretórios que começam com ponto guardam configuração de ferramentas, não código do jogo (decidido na T3).
- **`.nvmrc`:** `26`.
- **`src/main.ts`:**
  - cria `WebGLRenderer` no canvas, `PerspectiveCamera` e `Scene` com fundo escuro;
  - um `Mesh` com `BoxGeometry` e `MeshStandardMaterial`, iluminado por uma luz quente de um lado e uma fria do outro (já no espírito do `vision.md`);
  - gira o cubo dentro de `renderer.setAnimationLoop`, usando o tempo decorrido pra que a velocidade não dependa do FPS;
  - no `resize` da janela, atualiza o tamanho do renderer e o aspecto da câmera;
  - limita o `devicePixelRatio` a 2.
- **`assets/CREDITS.md`:** tabela vazia (asset, autor, origem, licença), pronta pra receber os primeiros.

### Workflow `.github/workflows/deploy.yml`

- Dispara em `push` na `main` e em `workflow_dispatch`.
- Permissões: `contents: read`, `pages: write`, `id-token: write`.
- `concurrency: { group: pages, cancel-in-progress: false }`.
- Job **`build`:** `actions/checkout@v7` → `actions/setup-node@v7` (com `node-version-file: .nvmrc` e `cache: npm`) → `npm ci` → `npm run lint` → `npm run format:check` → `npm run build` → `actions/upload-pages-artifact@v5` com `path: dist`.
- Job **`deploy`:** depende do `build`, usa o ambiente `github-pages` com a URL da página e roda `actions/deploy-pages@v5`.

Se qualquer passo do `build` falhar, nada é publicado, e a versão anterior continua no ar.

## Critérios de aceite

- [x] `npm ci && npm run dev` abre um cubo iluminado girando, que ocupa a janela e se ajusta ao redimensionar.
- [x] `npm run lint`, `npm run format:check` e `npm run build` passam sem erros nem avisos.
- [x] `npm run preview` serve o build em `/ascii-game/` com o cubo aparecendo, sem 404 no console.
- [x] `package-lock.json` commitado, com `typescript` em 6.0.x.
- [x] Depois do merge na `main`, o workflow fica verde na aba Actions.
- [x] `https://ramerklipel.github.io/ascii-game/` mostra o cubo girando.
- [x] `assets/CREDITS.md` existe.
- [x] `knowledge/milestones.md` marca o Marco 0 como concluído, e `knowledge/stack.md` registra o TypeScript 6.0 e o motivo.

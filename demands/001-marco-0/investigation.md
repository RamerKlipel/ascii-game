# 001 — Marco 0 (no ar): investigação

**Status da demanda:** investigada

## Demanda

Colocar o projeto no ar desde já, pra que build e deploy deixem de ser um problema no futuro. É o Marco 0 de `knowledge/milestones.md`:

- Vite + TypeScript + Three.js, com Prettier e ESLint;
- um cubo 3D girando na tela, **ainda sem shader ASCII**;
- deploy automático no GitHub Pages, com a URL pública abrindo o jogo;
- `.gitignore` cobrindo `node_modules`, `dist` e `.env*`;
- `assets/CREDITS.md` criado.

## Situação atual

- O repositório `RamerKlipel/ascii-game` é público e tem só a documentação (commits `d9a9a56` e `2c42467` na `main`).
- Nenhum código ainda: não há `package.json`, workflow nem pasta `src/`.
- O `.gitignore` já cobre `node_modules/`, `dist/`, `.env*`, `secrets/`, `*.pem` e `*.key`. Esse item do marco já está feito.
- Ferramentas na máquina: Node 26.15, npm 12.2 e `gh` 2.108. Não há pnpm.
- URL pública esperada: `https://ramerklipel.github.io/ascii-game/`, então o `base` do Vite é `/ascii-game/`.

Versões atuais no npm (21/12/2026):

| Pacote | Versão |
|---|---|
| vite | 8.4.4 |
| three / @types/three | 0.187.0 |
| typescript | 7.1.2 (`latest`); 6.0.3 é a última da série 6 |
| eslint | 10.17.0 |
| typescript-eslint | 8.76.0 |
| prettier | 3.10.3 |

Actions do GitHub: `actions/checkout@v7`, `actions/setup-node@v7`, `actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5`.

## Pontos de decisão

### 1. Versão do TypeScript

O `typescript-eslint` 8.76 aceita `typescript >=4.8.4 <6.1.0`. **Ainda não suporta o TypeScript 7**, a versão nativa reescrita em Go. Como o lint com regras de tipo é parte do marco, isso pesa.

**Opção A — TypeScript 6.0.x (fixado em `~6.0.3`)**
- Prós: funciona com o `typescript-eslint` sem gambiarra, e a linguagem que você vai aprender é a mesma da 7.
- Contras: o `tsc` é mais lento que o da 7, o que não faz diferença num projeto deste tamanho. Vai ser preciso atualizar quando o `typescript-eslint` suportar a 7.

**Opção B — TypeScript 7.x**
- Prós: versão mais nova, e o `tsc` fica muito mais rápido.
- Contras: o `typescript-eslint` reclama da versão (peer dependency) e pode quebrar ou se comportar de forma inesperada. Também daria pra usar ESLint sem regras de tipo, mas aí se perde boa parte do valor do lint pra quem está aprendendo TS.

### 2. Como montar o projeto

**Opção A — `npm create vite` com o template `vanilla-ts` e depois limpar**
- Prós: rápido, e é o ponto de partida oficial.
- Contras: traz arquivos de exemplo (contador, logos, CSS) que precisam ser apagados, e a revisão fica com um diff cheio de ruído.

**Opção B — montar à mão, só com o necessário**
- Prós: cada arquivo tem um motivo pra existir e a revisão fica limpa. Também ensina melhor o que cada peça faz (`index.html`, `vite.config.ts`, `tsconfig.json`).
- Contras: um pouco mais de trabalho, mas pouca coisa.

### 3. Deploy

O formato já está decidido em `knowledge/deploy.md`: GitHub Actions a cada push na `main`, usando `upload-pages-artifact` e `deploy-pages`. Os detalhes que faltam são:

- **Node no CI:** usar a mesma versão maior da máquina (26) e fixá-la num `.nvmrc`, que o `setup-node` lê, pra CI e máquina não divergirem.
- **`npm ci`** no CI, com o `package-lock.json` commitado.
- **O CI roda lint, checagem de tipos e build antes de publicar.** Se o lint quebrar, nada vai pro ar e a `main` publicada continua jogável.
- **`workflow_dispatch`** pra poder publicar de novo manualmente pela aba Actions, sem precisar de commit.

## Recomendação

- **TypeScript 6.0.x (opção 1A)**, revisitando quando o `typescript-eslint` suportar a 7.
- **Projeto montado à mão (opção 2B)**.
- **Deploy como descrito no ponto 3.**

Estrutura prevista, pra referência da spec:

```
index.html
vite.config.ts        # base: '/ascii-game/'
tsconfig.json
eslint.config.js
.prettierrc
.nvmrc
package.json / package-lock.json
src/main.ts           # cena Three.js com o cubo girando
assets/CREDITS.md
.github/workflows/deploy.yml
```

**Aprovado pelo Râmer (21/12/2026):** TypeScript 6.0.x, travado no `package-lock.json`; projeto montado à mão; deploy como no ponto 3. O passo de Settings → Pages → "GitHub Actions" já foi feito.

## Riscos e dúvidas em aberto

- ~~Passo manual único no GitHub: Settings → Pages → Source → "GitHub Actions".~~ Feito pelo Râmer em 21/12/2026.
- **O deploy só pode ser provado depois do merge.** Por padrão, o ambiente `github-pages` só aceita deploy da branch padrão, então o workflow só é testado de verdade quando a demanda entrar na `main`. Pra reduzir o risco, o build vai ser conferido localmente com `npm run build && npm run preview`, simulando o `base` do Pages. Se o primeiro deploy falhar, a correção vai num commit direto de conserto.
- **Three.js no bundle:** importar o pacote inteiro gera um JS de algumas centenas de KB. Não importa no Marco 0, mas fica anotado pra quando o tamanho começar a pesar.
- **`main` jogável:** antes do merge da 001 a `main` só tem docs e não há o que jogar. A regra começa a valer a partir do merge.

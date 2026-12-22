# Convenções

## Código

- Tudo em inglês: identificadores, comentários, nomes de arquivos.
- TypeScript em modo `strict`. Evitar `any`; preferir tipos explícitos nas fronteiras dos módulos.
- Formatação e lint automáticos (Prettier + ESLint), configurados no Marco 0.

## Git

- Branch por demanda: `demand/NNN-short-name`.
- Cada task aprovada gera um commit com o trabalho e, logo em seguida, um commit `docs(demands): record TN commit hash`, que anota o hash do primeiro na `tasks.md`.
- Mensagens em inglês no formato Conventional Commits: `type(scope): description`.
  - Exemplos: `feat(render): add brightness-based character ramp`, `fix(input): stop camera drift on blur`, `chore(ci): deploy to pages on push`.
- A `main` só recebe merge de demanda concluída ou commit de modo ajuste já testado.

## Assets

- Registrar origem, autor e licença de cada asset em `assets/CREDITS.md`.
- Preferir glTF (`.glb`) para modelos e animações.

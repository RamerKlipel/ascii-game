# Deploy

O jogo fica no ar desde o Marco 0, pra que problemas de build e publicação apareçam cedo, enquanto o projeto é pequeno.

## Destino: GitHub Pages

- O repositório é **público** (decisão do Râmer, pra poder usar o GitHub Pages no plano gratuito).
- Deploy automático por **GitHub Actions** a cada push na `main`: build do Vite → `actions/upload-pages-artifact` → `actions/deploy-pages`.
- Fonte do Pages: Settings → Pages → **"GitHub Actions"**.
- `base` do Vite igual ao nome do repositório (ex.: `base: '/ascii-game/'`), senão os assets quebram no Pages.
- URL pública: `https://<usuario>.github.io/<repositorio>/`.

## Regras

- Nenhum passo manual de deploy.
- Depois de cada merge na `main`, conferir se o workflow passou e se o jogo abre na URL pública.
- **Repositório público:** nunca commitar segredos (tokens, senhas, `.env`). O `.gitignore` já deve cobrir `.env*` desde o Marco 0.

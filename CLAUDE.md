# ASCII Game (nome provisório)

Jogo **3D** de navegador renderizado em **ASCII art de alta resolução**: a cena é renderizada em 3D e um shader converte a imagem em caracteres coloridos. Tema medieval sombrio; gênero e gameplay ainda em aberto.
Projeto pessoal do Râmer, feito por gosto e pra aprender TypeScript. A maior parte do código fica com o Claude, e o Râmer revisa cada task.

## Idiomas

- **Inglês:** código, nomes de arquivos de código, comentários, commits e branches.
- **Português do Brasil:** este arquivo, `knowledge/`, `demands/` e as conversas comigo.

## Onde está cada coisa

Leia só o que a tarefa pedir.

| Arquivo | Quando ler |
|---|---|
| `knowledge/security.md` | **Sempre.** Segredos, `.env` e tokens: regras absolutas |
| `knowledge/workflow.md` | **Sempre** antes de investigar, especificar ou implementar uma demanda |
| `knowledge/working-with-me.md` | Sempre: como o Râmer gosta de trabalhar |
| `knowledge/conventions.md` | Antes de escrever código ou fazer commit |
| `knowledge/vision.md` | Ao mexer em visual, gameplay ou tema |
| `knowledge/rendering.md` | Ao mexer na renderização ou no shader ASCII |
| `knowledge/stack.md` | Ao escolher biblioteca, ferramenta ou arquitetura |
| `knowledge/deploy.md` | Ao mexer em build, CI ou publicação |
| `knowledge/milestones.md` | Pra saber em que ponto o projeto está |
| `knowledge/env-vars.md` | Ao usar uma variável de ambiente (só nomes, nunca valores) |
| `knowledge/decisions.md` | Ao ajustar sensação ou visual (registro das decisões do modo ajuste) |
| `demands/NNN-nome/` | A demanda em que se está trabalhando: `investigation.md`, `spec.md`, `tasks.md` |

## Regras que valem sempre

0. **Segredos: nunca ler, criar, editar ou exibir `.env`, tokens, senhas ou chaves.** Precisou de um, pare e peça ao Râmer o nome da variável que ele deve preencher. Detalhes em `knowledge/security.md`.
1. Nenhum código de sistema sem demanda com spec e tasks aprovadas (ver `knowledge/workflow.md`).
2. **Uma task por vez.** Terminou, para e espera a revisão. Nunca emendar a próxima.
3. A `main` está sempre jogável e publicada.
4. Pedido começando com **"ajuste:"** é modo ajuste: iterar direto, sem spec.
5. Na dúvida entre duas abordagens, perguntar em vez de escolher sozinho.
6. Ao terminar uma task ou demanda, atualizar `tasks.md` e, se mudou o estado do projeto, `knowledge/milestones.md`.

# Segredos e variáveis de ambiente

**Regra absoluta:** o Claude não lê, não cria, não edita e não exibe segredos. Isso inclui `.env` e variações, tokens, senhas, chaves de API, chaves privadas e credenciais de qualquer serviço.

## O que fazer quando precisar de um segredo

1. **Parar.** Não seguir com a parte que depende do segredo.
2. Avisar o Râmer com uma mensagem clara, por exemplo:
   > Preciso de um token do serviço X com permissão Y. Adicione no `.env` a variável `X_API_TOKEN=<seu token>`. Me avise quando estiver feito.
3. Registrar o **nome** da variável (nunca o valor) e pra que ela serve em `knowledge/env-vars.md`.
4. Esperar o Râmer confirmar. Depois disso, o código usa só o **nome** da variável, sem nunca ler o arquivo.

## Proibido

- Ler, abrir, listar o conteúdo, copiar, criar ou editar `.env`, `.env.*`, `secrets/`, `*.pem`, `*.key`.
- Rodar comandos que mostrem segredos: `cat .env`, `printenv`, `env`, `gh auth token`, `gh secret`, `echo $ALGUM_TOKEN` e parecidos.
- Escrever um segredo em código, comentário, commit, log, spec, task ou mensagem, mesmo que o Râmer cole um por engano. Se isso acontecer, avisar e pedir pra trocar o segredo.
- Contornar as regras de `.claude/settings.json` por outro caminho (outro comando, script, cópia do arquivo). Se uma regra bloquear algo, parar e avisar.
- Configurar secrets do GitHub Actions. Se o deploy precisar de um, explicar ao Râmer onde e como cadastrar.

## Cuidado específico do front-end

O jogo é um site estático: **todo código do front vai pro navegador do jogador e é público.**
No Vite, toda variável com prefixo `VITE_` é embutida no código final. Nunca colocar segredo em variável `VITE_`. Se uma funcionalidade precisar de segredo, ela precisa de back-end: parar e discutir com o Râmer.

## Camadas de proteção

- `.claude/settings.json`: bloqueia leitura e edição dos arquivos de segredo e alguns comandos. É a barreira técnica.
- `.gitignore`: `.env*` nunca vai pro repositório, que é público.
- Este arquivo: a regra de comportamento, que vale mesmo onde as regras técnicas não alcançam.

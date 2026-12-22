# Fluxo de trabalho

Toda funcionalidade de **sistema** (input, câmera, combate, renderizador, IA, build) vira uma **demanda**.
Cada demanda tem uma pasta própria, e os arquivos dela são a memória do trabalho: qualquer sessão nova consegue continuar só lendo a pasta.

## Estrutura de uma demanda

```
demands/
  001-nome-curto/
    investigation.md   # o que existe, opções, riscos, recomendação
    spec.md            # o que vai ser feito e como saber que ficou pronto
    tasks.md           # as tasks, com status
```

Os modelos estão em `demands/_template/`. Numeração com três dígitos, em ordem de criação.

## Etapas e sessões

O fluxo usa sessões curtas: limpar a sessão (`/clear`) entre etapas não perde nada, porque tudo fica nos arquivos.

### Sessão de planejamento (Opus)

1. O Râmer descreve a demanda do jeito dele.
2. O Claude cria a pasta e escreve `investigation.md`: lê o código atual, levanta opções com prós e contras, riscos e uma recomendação. **Para e espera revisão.**
3. Com a investigação aprovada, escreve `spec.md`. **Para e espera revisão.**
4. Com a spec aprovada, escreve `tasks.md`. **Para e espera revisão.**
5. Aprovou as tasks: status da demanda `aprovada`, cria a branch `demand/NNN-short-name`. Fim da sessão.

### Sessão de implementação (Sonnet, uma por task)

1. Sessão nova. O Râmer pede algo como "faz a task T1 da demanda 001".
2. O Claude lê `CLAUDE.md`, a pasta da demanda e só os arquivos de `knowledge/` que a task precisar.
3. Implementa **só essa task**, na branch da demanda.
4. Para e mostra: o que mudou, arquivos tocados, como testar no navegador.
5. O Râmer revisa o diff. Se pedir mudança, ajusta e mostra de novo.
6. Aprovado: commit da task (já marcada como `feita` em `tasks.md`) e, em seguida, um commit `docs(demands): record TN commit hash`. Fim da sessão.

O Sonnet pode consultar o advisor quando travar numa decisão difícil. Se a task revelar que a spec está errada ou incompleta, **para e avisa** em vez de improvisar: a spec é corrigida primeiro.

### Fechamento

Todas as tasks feitas → conferir os critérios de aceite da spec → merge na `main` → conferir o deploy e a URL pública → status `concluída` → atualizar `knowledge/milestones.md`.

## Modo ajuste (sensação e visual)

Peso de golpe, velocidade de esquiva, câmera, rampa de caracteres, cores, iluminação: isso se descobre jogando, não especificando.
Pedido começando com **"ajuste:"** → iterar direto, sem demanda, em ciclos rápidos de pedir, testar e ajustar.
No fim, registrar os valores e decisões que ficaram em `knowledge/decisions.md` (uma linha por decisão, com data). Os ajustes podem ir num commit só.

## Skills

Ainda não. Depois de algumas rodadas deste fluxo, os passos que se repetirem (criar demanda, fechar task, conferir deploy) viram skills em `.claude/skills/`.

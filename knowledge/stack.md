# Stack

## Agora

- **TypeScript** (strict) + **Vite**.
- TypeScript travado em **6.0** (`~6.0.3`): o `typescript-eslint` ainda não aceita a 7. Não atualizar, mesmo que o `npm` sugira.
- **Three.js** pra base 3D. O renderizador ASCII é nosso.
- Arquivos estáticos: o jogo roda inteiro no navegador do jogador.
- Assets iniciais: pacotes gratuitos CC0 low-poly (Kenney, Quaternius) em glTF.

## Quando sentir necessidade (não antes)

- **Save:** quando houver progresso que valha salvar.
- **Login e save na nuvem:** back-end em Node + TypeScript, compartilhando os tipos com o front.
- **App de desktop:** empacotar com Tauri. Usa o mesmo WebGL; serve pra distribuição, não pra ganhar desempenho.
- **itch.io:** publicar lá também quando houver algo jogável pra mostrar.

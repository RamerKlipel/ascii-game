# Pipeline de renderização

O jogo por dentro é um jogo 3D comum. O ASCII é um filtro de pós-processamento no final.

1. **Cena 3D** com Three.js (WebGL), renderizada num render target fora da tela, em resolução baixa (ex.: 640x360).
2. **Shader ASCII**, escrito por nós (é a identidade do jogo):
   - divide a tela em células; cada célula vira um caractere;
   - o brilho escolhe o caractere numa rampa de densidade (ex.: ` .:-=+*o%#@`);
   - detecção de bordas (Sobel na profundidade e nas normais) troca o caractere por `| - / \` conforme a direção da borda;
   - cor por célula, tirada da cena;
   - emissivos (olhos, fogo) têm prioridade sobre bordas e rampa.
3. **Atlas de glifos:** textura gerada a partir de uma fonte monoespaçada.
4. **Tecla de debug** pra desligar o filtro e ver a cena 3D crua.

## Desempenho

- Quem trabalha é a GPU, no navegador ou no app. Não há renderização no servidor.
- A qualidade interna (resolução do render 3D, sombras, efeitos) se ajusta pelo FPS medido nos primeiros segundos, com opção manual.
- Alvo: 60 FPS. Lógica do jogo com passo de tempo fixo, separada do desenho (`requestAnimationFrame`).

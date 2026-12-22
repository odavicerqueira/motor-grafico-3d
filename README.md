# Motor Gráfico 3D

Um motor gráfico 3D simples, feito do zero em JavaScript e Canvas 2D, sem bibliotecas externas ou WebGL.

## Demo

Você pode testar o projeto rodando direto no navegador pelo GitHub Pages:
https://odavicerqueira.github.io/motor-grafico-3d/

## Como funciona atualmente

O projeto renderiza um cubo em wireframe girando no eixo Y. Todo o pipeline foi implementado manualmente:

- **Geometria:** vértices e triângulos definidos em código para formar o cubo centrado na origem.
- **Transformação:** rotação no eixo Y usando uma matriz 4x4 (coordenadas homogêneas com `w = 1`, já deixando a base pronta para futuras translações e câmera).
- **Projeção:** conversão de 3D para 2D em perspectiva (`x * d / z`, `y * d / z`) e mapeamento do viewport para pixels do canvas.
- **Rasterização:** desenho das arestas dos triângulos pixel por pixel usando interpolação linear, evitando buracos ou falhas nas linhas.

## Próximos passos

Algumas ideias planejadas para as próximas versões:

- Separar a lógica de transformação da função de renderização.
- Adicionar rotações nos eixos X e Z, escala e translação usando matrizes 4x4.
- Implementar câmera e suporte a múltiplos objetos na cena.
- Adicionar preenchimento sólido dos triângulos e ocultação de faces traseiras.
- Suporte para carregar modelos externos (como arquivos `.obj`).

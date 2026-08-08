# CardProduto — CSS-in-JS com Styled Components

Refatoração de um card de produto para usar **CSS-in-JS**, com estilos escritos em template literals via **styled-components**, incluindo estilização dinâmica de um botão conforme uma prop.

## Tecnologias utilizadas

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [styled-components](https://styled-components.com/)

## O que o exercício demonstra

- Estilos definidos inteiramente em JavaScript (`.styles.js`), com `styled.tag\`...\`` no lugar de arquivos `.css`.
- **Estilização dinâmica**: o componente `BotaoAdicionar` recebe a prop `$adicionado` e escolhe a cor de fundo dentro do próprio template literal — verde (`#198754`) quando `true`, cinza (`#6c757d`) quando `false`.
- Uso do prefixo `$` (transient prop do styled-components) para impedir que uma prop só-de-estilo vaze para o DOM.
- Composição de estilo condicional com o helper `css` (bloco `::before` exibido apenas quando o produto já foi adicionado).
- Estilos organizados por componente, cada um em seu próprio arquivo `*.styles.js`, mesmo estando todos em JavaScript.

## Estrutura

```
src/
├── App.jsx
├── App.styles.js            # estilos do layout da página
├── main.jsx
├── index.css                 # apenas reset global mínimo
├── data/
│   └── produtos.js           # dados estáticos usados nos cards
└── components/
    └── CardProduto/
        ├── CardProduto.jsx        # lógica: recebe props, controla state local
        └── CardProduto.styles.js  # todos os styled-components do card
```

## Como o CardProduto funciona

`CardProduto` recebe `nome` e `preco` via props e mantém localmente o state `adicionado` (`useState`). Ao clicar no botão, esse state alterna e é passado para `BotaoAdicionar` como `$adicionado`, que resolve a cor certa dentro do próprio styled-component:

```js
background: ${(props) => (props.$adicionado ? '#198754' : '#6c757d')};
```

## Como rodar o projeto localmente

```bash
npm install
npm run dev
```

Acesse o endereço exibido no terminal (por padrão `http://localhost:5173`).

### Build de produção

```bash
npm run build
npm run preview
```

import styled, { css } from 'styled-components'

// --- Tokens locais ---------------------------------------------------
// Em CSS-in-JS os "tokens" viram apenas constantes JS, reaproveitadas
// dentro dos template literals de cada styled-component abaixo.
const cores = {
  fundo: '#17171c',
  borda: '#2a2a31',
  texto: '#f2f0ea',
  textoMuted: '#8b8b93',
  acentoRoxo: '#8b7fe8',
  verdeAdicionado: '#198754',
  cinzaPadrao: '#6c757d',
}

// --- CardProdutoWrapper ------------------------------------------------
// Contêiner do card. Todo o estilo (antes em .card-produto no CSS
// separado) agora vive aqui, dentro do próprio componente que o usa.
export const CardProdutoWrapper = styled.article`
  background: ${cores.fundo};
  border: 1px solid ${cores.borda};
  border-radius: 12px;
  padding: 22px;
  width: 100%;
  max-width: 280px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${cores.acentoRoxo};
    transform: translateY(-3px);
  }
`

// --- ProdutoNome ---------------------------------------------------
export const ProdutoNome = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.05rem;
  font-weight: 600;
  color: ${cores.texto};
  margin: 0;
  line-height: 1.3;
`

// --- ProdutoPreco ---------------------------------------------------
// Usa a fonte monoespaçada para reforçar a leitura de valores,
// mesmo critério visual usado nos outros projetos do catálogo.
export const ProdutoPreco = styled.span`
  font-family: 'JetBrains Mono', monospace;
  font-size: 1.15rem;
  font-weight: 600;
  color: ${cores.acentoRoxo};
`

// --- BotaoAdicionar ---------------------------------------------------
// Estilização dinâmica: a cor de fundo depende da prop `$adicionado`.
// O prefixo `$` é a convenção do styled-components (transient prop) para
// props usadas só no estilo, sem serem repassadas ao elemento DOM real —
// evita o warning "unknown prop `adicionado` on <button>".
export const BotaoAdicionar = styled.button`
  border: none;
  border-radius: 8px;
  padding: 10px 16px;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 0.88rem;
  color: #fff;
  cursor: pointer;
  transition: filter 0.2s ease, transform 0.15s ease;

  /* Interpolação condicional: a mesma regra de negócio do requisito
     (true = verde #198754, false = cinza #6c757d) expressa direto no
     template literal, sem precisar de classes CSS extras. */
  background: ${(props) => (props.$adicionado ? cores.verdeAdicionado : cores.cinzaPadrao)};

  &:hover {
    filter: brightness(1.12);
  }

  &:active {
    transform: scale(0.97);
  }

  &:focus-visible {
    outline: 2px solid ${cores.acentoRoxo};
    outline-offset: 2px;
  }

  /* Exemplo de bloco de estilo reutilizável com o helper css, aplicado
     apenas quando o produto já foi adicionado — outro recurso comum das
     aulas de Styled Components/Emotion (composição de estilos condicionais). */
  ${(props) =>
    props.$adicionado &&
    css`
      &::before {
        content: '✓ ';
      }
    `}
`

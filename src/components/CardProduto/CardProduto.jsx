import { useState } from 'react'
import { CardProdutoWrapper, ProdutoNome, ProdutoPreco, BotaoAdicionar } from './CardProduto.styles'

function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

/**
 * CardProduto — recebe os dados do produto via props e controla
 * localmente se ele já foi "adicionado ao carrinho". Esse state
 * alimenta a prop `$adicionado` do BotaoAdicionar, que decide a cor
 * do botão dentro do próprio styled-component (verde/cinza).
 */
function CardProduto({ nome, preco }) {
  const [adicionado, setAdicionado] = useState(false)

  function handleClick() {
    setAdicionado((atual) => !atual)
  }

  return (
    <CardProdutoWrapper>
      <ProdutoNome>{nome}</ProdutoNome>
      <ProdutoPreco>{formatarPreco(preco)}</ProdutoPreco>

      <BotaoAdicionar
        type="button"
        onClick={handleClick}
        $adicionado={adicionado}
        aria-pressed={adicionado}
      >
        {adicionado ? 'Adicionado' : 'Adicionar ao carrinho'}
      </BotaoAdicionar>
    </CardProdutoWrapper>
  )
}

export default CardProduto

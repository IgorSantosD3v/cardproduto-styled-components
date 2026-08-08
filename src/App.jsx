import CardProduto from './components/CardProduto/CardProduto'
import { produtos } from './data/produtos'
import { AppContainer, AppEyebrow, AppTitulo, GradeProdutos } from './App.styles'

function App() {
  return (
    <AppContainer>
      <AppEyebrow>css-in-js · styled-components</AppEyebrow>
      <AppTitulo>Vitrine de produtos</AppTitulo>

      <GradeProdutos>
        {produtos.map((produto) => (
          <CardProduto key={produto.id} nome={produto.nome} preco={produto.preco} />
        ))}
      </GradeProdutos>
    </AppContainer>
  )
}

export default App

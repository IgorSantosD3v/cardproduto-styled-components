import styled from 'styled-components'

export const AppContainer = styled.main`
  max-width: 960px;
  margin: 0 auto;
  padding: 56px 24px 100px;
`

export const AppEyebrow = styled.span`
  display: inline-block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8b7fe8;
  margin-bottom: 8px;
`

export const AppTitulo = styled.h1`
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(1.8rem, 4vw, 2.4rem);
  font-weight: 700;
  margin: 0 0 32px;
  letter-spacing: -0.01em;
`

export const GradeProdutos = styled.section`
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
`

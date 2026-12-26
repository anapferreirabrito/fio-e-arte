
import { useState } from 'react'
import './App.css'


const produtos = [
  {
    id: 1,
    nome: 'Bolsa de Crochê',
    categoria: 'Bolsas',
    preco: 85,
    imagem: '/pexels-sarah-chai-7262477.jpg'
  },
  {
    id: 2,
    nome: 'Ursinho Amigurumi',
    categoria: 'Amigurumis',
    preco: 45,
    imagem: '/pexels-berkecanavci-22729433.jpg'
  },
  {
    id: 3,
    nome: 'Bolsa Artesanal',
    categoria: 'Bolsas',
    preco: 110,
    imagem: '/pexels-nur-tok-1105432560-30859912.jpg'
  },
  {
    id: 4,
    nome: 'Peça Decorativa',
    categoria: 'Decoração',
    preco: 65,
    imagem: '/pexels-joannaareal-29242682.jpg'
  },
]



function App() {
  const [carrinho, setCarrinho] = useState([])
  const [categoria, setCategoria] = useState('Todos')

  function adicionarAoCarrinho(produto) {
    setCarrinho([...carrinho, produto])
  }

  function removerDoCarrinho(index) {
    setCarrinho(carrinho.filter((_, i) => i !== index))
  }

  const produtosFiltrados = categoria === 'Todos'
    ? produtos
    : produtos.filter(produto => produto.categoria === categoria)

  const total = carrinho.reduce((soma, produto) => soma + produto.preco, 0)

  function finalizarPedido() {
    const mensagem = carrinho
      .map(produto => `${produto.nome} - R$ ${produto.preco.toFixed(2)}`)
      .join('\n')

    const texto = `Olá! Gostaria de solicitar estes produtos:\n${mensagem}\nTotal: R$ ${total.toFixed(2)}`

    window.open(`https://wa.me/?text=${encodeURIComponent(texto)}`, '_blank')
  }

  return (
    <div>
      <header className="topo">
        <a className="logo" href="#">Fio & Arte<span>.</span></a>
        <nav>
          <a href="#inicio">Início</a>
          <a href="#produtos">Produtos</a>
          <a href="#sobre">Sobre nós</a>
        </nav>
        <a href="#carrinho" className="botao-carrinho">
          Carrinho ({carrinho.length})
        </a>
      </header>
<a href="#carrinho" className="carrinho-flutuante">
  🛒
  <span>{carrinho.length}</span>
</a>
      <main>
        <section className="banner" id="inicio">
          <div className="banner-texto">
            <span className="subtitulo">FEITO À MÃO, FEITO COM AMOR</span>
            <h1>Arte em cada<br />ponto de crochê.</h1>
            <p>Peças artesanais feitas com carinho para tornar seus momentos ainda mais especiais.</p>
            <a href="#produtos" className="botao-principal">Conheça nossos produtos</a>
          </div>
        </section>

        <section className="produtos" id="produtos">
          <div className="titulo-secao">
            <span>NOSSA COLEÇÃO</span>
            <h2>Produtos artesanais</h2>
            <p>Encontre uma peça especial feita à mão.</p>
          </div>

          <div className="categorias">
            {['Todos', 'Bolsas', 'Amigurumis', 'Decoração'].map(item => (
              <button
                key={item}
                className={categoria === item ? 'categoria ativa' : 'categoria'}
                onClick={() => setCategoria(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="grade-produtos">
            {produtosFiltrados.map(produto => (
              <article className="card-produto" key={produto.id}>
                <img src={produto.imagem} alt={produto.nome} />
                <div className="info-produto">
                  <span>{produto.categoria}</span>
                  <h3>{produto.nome}</h3>
                  <strong>R$ {produto.preco.toFixed(2)}</strong>
                  <button onClick={() => adicionarAoCarrinho(produto)}>
                    Adicionar ao carrinho
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="pagamentos" id="pagamentos">
  <div className="titulo-secao">
    <span>COMPRA COM TRANQUILIDADE</span>
    <h2>Formas de pagamento</h2>
    <p>Escolha a opção que for melhor para você.</p>
  </div>

  <div className="grade-pagamentos">
    <div className="pagamento-card">
      <span>💠</span>
      <h3>Pix</h3>
      <p>Pagamento rápido e prático.</p>
    </div>

    <div className="pagamento-card">
      <span>💳</span>
      <h3>Cartão de crédito</h3>
      <p>Pagamento com cartão de crédito.</p>
    </div>

    <div className="pagamento-card">
      <span>💳</span>
      <h3>Cartão de débito</h3>
      <p>Pagamento com cartão de débito.</p>
    </div>

    <div className="pagamento-card">
      <span>💵</span>
      <h3>Dinheiro</h3>
      <p>Pagamento em dinheiro.</p>
    </div>

    <div className="pagamento-card">
      <span>🏦</span>
      <h3>Transferência bancária</h3>
      <p>Transferência bancária.</p>
    </div>
  </div>
</section>
        <section className="sobre" id="sobre">
          <span>UM POUCO SOBRE NÓS</span>
          <h2>O carinho está em cada detalhe.</h2>
          <p>A Fio & Arte é uma loja fictícia criada para valorizar a beleza do trabalho artesanal e transformar fios em peças únicas.</p>
        </section>

        <section className="carrinho" id="carrinho">
          <h2>Meu carrinho</h2>
          {carrinho.length === 0 ? (
            <p>Seu carrinho está vazio.</p>
          ) : (
            <>
              {carrinho.map((produto, index) => (
                <div className="item-carrinho" key={`${produto.id}-${index}`}>
                  <span>{produto.nome} — R$ {produto.preco.toFixed(2)}</span>
                  <button onClick={() => removerDoCarrinho(index)}>Remover</button>
                </div>
              ))}
              <h3>Total: R$ {total.toFixed(2)}</h3>
              <button className="botao-principal" onClick={finalizarPedido}>
                Finalizar pelo WhatsApp
              </button>
            </>
          )}
        </section>
      </main>

      <footer>
        <h2>Fio & Arte.</h2>
        <p>Feito à mão, feito com carinho.</p>
        <small>Projeto fictício desenvolvido para fins de portfólio.</small>
      </footer>
    </div>
  )
}

export default App

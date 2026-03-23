import styles from "./Carrinho.module.css"

function Carrinho({ itens = [] }) {
  const valorTotal = itens.reduce((acc, item) => {
    return acc + item.preco * item.quantidade
  }, 0)

  return (
    <div className={styles.containerCarrinho}>
      <h2>🛒 Resumo da Compra</h2>

      <ul className={styles.listaProdutos}>
        {itens.map((item) => {
          const subtotal = item.preco * item.quantidade
          return (
            <li key={item.id} className={styles.cardItem}>
              <img
                src={item.imagem}
                alt={item.nome}
                className={styles.fotoProduto}
              />

              <div className={styles.infoProduto}>
                <h3>{item.nome}</h3>
                <p>Quantidade: {item.quantidade}</p>
                <p>R$ {(item.preco).toFixed(2)}</p>
              </div>

              <div className={styles.precoBox}>R$ {subtotal.toFixed(2)}</div>
            </li>
          )
        })}
      </ul>

      <hr className={styles.linhaDivisoria} />

      <div className={styles.totalBox}>
        <span>Total a pagar:</span>
        <span className={styles.valorDestaque}>R$ {valorTotal.toFixed(2)}</span>
      </div>

      <button className={styles.botaoFinalizar}>Finalizar Compra</button>
    </div>
  )
}

export default Carrinho
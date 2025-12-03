(function () {

  function criarFaixas() {
    // retorna um nodelist
    const ruaComFaixas = document.querySelectorAll('[faixas]')
    
    ruaComFaixas.forEach(rua => {
      // Converte em number (+)
      const qtdeFaixas = +rua.getAttribute('faixas')

      for (let i = 0; i < qtdeFaixas; i++) {
        const faixa = document.createElement('div')
        faixa.classList.add('faixa')
        rua.appendChild(faixa)
      }
    })
  }

  criarFaixas()
})()

// Função auto invocada inibe o conflito entre arquivos
(function () {
  // Selecionado a tag
  const tagH1 = document.querySelector('h1')
  // console.log(tagH1)

  // Selecionado a class
  const conteudo = document.querySelector('.conteudo')
  console.log(conteudo)

  // Selecionando o ID
  const tituloConteudo = document.querySelector('#titulo-conteudo')
  console.log(tituloConteudo)

  // Selecionando varias tag
  const itensLista = document.querySelectorAll('li')
  console.log(itensLista)

  // Selecionado o atributo
  const primeiroLugar = document.querySelector('[primeiro]')
  // Exibindo o conteúdo da tag
  console.log(primeiroLugar.textContent)

})()

function adicionarItem() {
  const novoItem = document.createElement("li")
  novoItem.setAttribute('novo', 'true')
  novoItem.textContent = "Novo nome"
  novoItem.classList.add('vermelho')

  const listaAprovados = document.querySelector('ul[aprovados]')
  listaAprovados.appendChild(novoItem)
  console.log(novoItem)
}

function removerItensNovos() {
  const listaAprovados = document.querySelector('ul[aprovados]')
  const novosItens = document.querySelectorAll('li[novo]')
  novosItens.forEach(item => {
    listaAprovados.removeChild(item)
  })
}


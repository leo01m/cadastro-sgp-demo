const telas = [...document.querySelectorAll('[data-passo]')]
let atual = 0

function mostrar(passo) {
  telas[atual].hidden = true
  atual = passo
  const tela = telas[atual]
  tela.hidden = false
  const titulo = tela.querySelector('h1')
  titulo.tabIndex = -1
  titulo.focus({ preventScroll: true })
  window.scrollTo(0, 0)
}

for (const tela of telas) {
  tela.querySelector('form')?.addEventListener('submit', evento => {
    evento.preventDefault()
    mostrar(atual + 1)
  })
  tela.querySelector('[data-voltar]')?.addEventListener('click', () => mostrar(atual - 1))
}

document.querySelector('#reiniciar').addEventListener('click', () => {
  for (const formulario of document.forms) formulario.reset()
  mostrar(0)
})

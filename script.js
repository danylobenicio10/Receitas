const ingredientes = document.querySelectorAll('.lista-interativa li');
const botaoLimpar = document.getElementById('btn-limpar');

ingredientes.forEach(item => {
  item.addEventListener('click', () => {
    item.classList.toggle('riscado');
  });
});

if (botaoLimpar) {
  botaoLimpar.addEventListener('click', () => {
    ingredientes.forEach(item => {
      item.classList.remove('riscado');
    });
  });
}

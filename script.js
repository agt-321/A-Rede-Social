// Sinopse do filme
const synopsis = `Baseado em fatos reais, "A Rede Social" (2010), dirigido por David Fincher e escrito por Aaron Sorkin, conta a história de Mark Zuckerberg, estudante de Harvard que, em 2004, cria o Facebook. O filme mostra sua ascensão meteórica, as amizades traídas, os processos judiciais e o preço do sucesso. Com um roteiro ágil e intenso, retrata como uma ideia simples pode mudar o mundo, mas também destruir laços humanos. Uma reflexão poderosa sobre ambição, genialidade e solidão no mundo digital.`;

// Efeito de digitação
function typeWriter(element, text, speed = 35) {
  let i = 0;
  element.textContent = '';
  const timer = setInterval(() => {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(timer);
    }
  }, speed);
}

// Carregar sinopse com animação
window.onload = function () {
  const synopsisElement = document.getElementById('synopsis-text');
  typeWriter(synopsisElement, synopsis, 40);
};

// Mostrar respostas com digitação
document.querySelectorAll('.btn-show').forEach(button => {
  button.addEventListener('click', function () {
    const answer = this.previousElementSibling;
    const text = answer.getAttribute('data-text');

    answer.style.display = 'block';
    typeWriter(answer, text, 30);

    this.textContent = 'Análise exibida';
    this.disabled = true;
    this.style.opacity = '0.7';
    this.style.cursor = 'default';
  });
});

// Botão "Voltar ao topo"
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

backToTop.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
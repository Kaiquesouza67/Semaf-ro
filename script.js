let luzAtual = 'vermelha';
// Inicia automaticamente logo ao carregar a página
let tempoIntervalo = setInterval(proximaLuz, 3000);

function desativarTodas() {
  document.getElementById('vermelha').classList.remove('ativa');
  document.getElementById('amarela').classList.remove('ativa');
  document.getElementById('verde').classList.remove('ativa');
}

function ativarLuz(cor) {
  desativarTodas();
  document.getElementById(cor).classList.add('ativa');
  luzAtual = cor;
}

function proximaLuz() {
  if (luzAtual === 'vermelha') {
    ativarLuz('verde');
  } else if (luzAtual === 'verde') {
    ativarLuz('amarela');
  } else {
    ativarLuz('vermelha');
  }
}

function alternarAutomatico() {
  const botao = document.getElementById('btnAutomatico');
  
  if (tempoIntervalo) {
    pararAutomatico();
    botao.textContent = 'Retomar Automático';
  } else {
    tempoIntervalo = setInterval(proximaLuz, 3000);
    botao.textContent = 'Pausar Automático';
  }
}

function pararAutomatico() {
  if (tempoIntervalo) {
    clearInterval(tempoIntervalo);
    tempoIntervalo = null;
  }
}
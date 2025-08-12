const nomeInput = document.getElementById('nome');
const relatoInput = document.getElementById('relato');
const carta = document.getElementById('carta');
const cartaTexto = document.getElementById('carta-texto');
const cartaNome = document.getElementById('carta-nome');
const cartaData = document.getElementById('carta-data');
const btnEnviar = document.getElementById('enviar');
const btnEditar = document.getElementById('editar');
const btnLimpar = document.getElementById('limpar');

btnEnviar.addEventListener('click', () => {
  const nome = nomeInput.value.trim();
  const relato = relatoInput.value.trim();

  if (!nome || !relato) {
    alert("Por favor, preencha o nome e o relato!");
    return;
  }

  cartaTexto.textContent = relato;
  cartaNome.textContent = nome;

  const data = new Date();
  const dataFormatada = data.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  cartaData.textContent = dataFormatada;

  carta.classList.remove('escondido');
  btnEditar.disabled = false;
});

btnEditar.addEventListener('click', () => {
  carta.classList.add('escondido');
  btnEditar.disabled = true;
});

btnLimpar.addEventListener('click', () => {
  nomeInput.value = '';
  relatoInput.value = '';
  carta.classList.add('escondido');
  btnEditar.disabled = true;
});

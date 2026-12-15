// 1. Captura dos elementos do DOM
const formCep = document.querySelector("#form-cep");
const inputCep = document.querySelector("#input-cep");
const btnBuscar = document.querySelector("#btn-buscar");
const mensagem = document.querySelector("#mensagem");
const resultado = document.querySelector("#resultado");

const resCep = document.querySelector("#res-cep");
const resLogradouro = document.querySelector("#res-logradouro");
const resBairro = document.querySelector("#res-bairro");
const resCidade = document.querySelector("#res-cidade");

// 2. Função assíncrona responsável por consultar a API ViaCEP
async function buscarCep(cep) {
  // Prepara a interface antes de iniciar a requisição
  mensagem.textContent = "Buscando endereço...";
  mensagem.className = "info";
  resultado.classList.add("oculto");
  btnBuscar.disabled = true;

  try {
    // Consulta o serviço ViaCEP
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    // Verifica se a resposta HTTP foi bem-sucedida
    if (!resposta.ok) {
      throw new Error("Não foi possível consultar o CEP. Tente novamente.");
    }

    // Converte a resposta para um objeto JavaScript
    const dados = await resposta.json();

    // A API ViaCEP pode retornar erro mesmo com status HTTP 200
    if (dados.erro) {
      throw new Error("CEP não encontrado.");
    }

    // Preenche os campos do cartão com os dados recebidos
    resCep.textContent = dados.cep || "Não informado";
    resLogradouro.textContent = dados.logradouro || "Não informado";
    resBairro.textContent = dados.bairro || "Não informado";
    resCidade.textContent = dados.localidade && dados.uf
      ? `${dados.localidade} / ${dados.uf}`
      : (dados.localidade || "Não informado");

    // Limpa a mensagem e mostra o resultado
    mensagem.textContent = "";
    mensagem.className = "";
    resultado.classList.remove("oculto");

  } catch (erro) {
    // Exibe a mensagem de erro e mantém o cartão escondido
    mensagem.textContent = erro.message || "Ocorreu um erro ao buscar o CEP.";
    mensagem.className = "erro";
    resultado.classList.add("oculto");

  } finally {
    // Reabilita o botão tanto no sucesso quanto no erro
    btnBuscar.disabled = false;
  }
}

// 3. Evento de envio do formulário
formCep.addEventListener("submit", (evento) => {
  evento.preventDefault();

  // Remove pontos, traços, letras e mantém apenas os números
  const cepLimpo = inputCep.value.replace(/\D/g, "");

  // Valida se o CEP possui exatamente oito dígitos
  if (cepLimpo.length !== 8) {
    mensagem.textContent = "Digite um CEP válido com 8 números.";
    mensagem.className = "erro";
    resultado.classList.add("oculto");
    return;
  }

  // Se estiver válido, inicia a consulta
  buscarCep(cepLimpo);
});

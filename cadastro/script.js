const cadastrarUsuario = () => {
  // 1. Capturando os dados dos inputs
  const usuario = {
    nome: document.getElementById("nome-input").value,
    email: document.getElementById("email-input").value,
    senha: document.getElementById("senha-input").value,
    confSenha: document.getElementById("confSenha-input").value,
    rg: document.getElementById("rg").value,
    dataNasc: document.getElementById("dataNasc-input").value,
    color: document.getElementById("color").value,
    logradouro: document.getElementById("logradouro").value,
    numero: document.getElementById("numero-input").value,
    bairro: document.getElementById("bairro").value,
    cidade: document.getElementById("cidade").value,
    estado: document.getElementById("estado").value,
    cep: document.getElementById("cep").value,
  };

  // 2. Recuperando os usuários já cadastrados
  const listaRecuperada = JSON.parse(localStorage.getItem("usuarios") || "[]");

  // 3. Adicionando o novo usuário
  const novaLista = [...listaRecuperada, usuario];

  // 4. Salvando no navegador
  localStorage.setItem("usuarios", JSON.stringify(novaLista));
  window.location.href = '../index.html'
};

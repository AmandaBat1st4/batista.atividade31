// Considerando os dados salvos localmente na tela de login, utilize como base a função abaixo para buscar as informações salvas no banco de dados local e realizar o login no seu sistema.

const validarLogin = () => {
    //pego os dados dos inputs
    const emailDigitado  = document.getElementById('inputLogin').value;
    const senhaDigitada  = document.getElementById('inputSenha').value;

    // 1. Recupera a lista do localStorage (e garante que seja um array)
    const usuariosSalvos = JSON.parse(localStorage.getItem("usuarios")) || [];

    // 2. Procura por um usuário com o mesmo e-mail e senha
    const usuarioEncontrado = usuariosSalvos.find(
        (user) => user.email === emailDigitado && user.senha === senhaDigitada
    );

    // 3. Se encontrar, redireciona o usuário para outra tela, se não, mostra um alert.
    if (usuarioEncontrado) {
        console.log("Login realizado com sucesso! Bem-vindo, " + usuarioEncontrado.nome);
        //redirecione para a sua tela!
        window.location.href = '../pages/index.html'
    } else {
        alert("E-mail ou senha incorretos.");
    }
}

const redirecionaCadastro = () => {
      window.location.href = '../cadastro/cadastro.html'
}
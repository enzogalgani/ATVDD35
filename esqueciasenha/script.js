const recuperarSenha = () => {
   
    const emailDigitado = document.getElementById("email-recuperacao").value;

    const usuariosSalvos = JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuarioEncontrado = usuariosSalvos.find(
        (user) => user.email === emailDigitado
    );

    if (usuarioEncontrado) {
        alert("Link de recuperação enviado para " + usuarioEncontrado.email);
        window.location.href = "../login/login.html";
    } else {
        alert("E-mail não cadastrado.");
    }
};
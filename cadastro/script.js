const cadastrarUsuario = () => {

    const listaRecuperada = JSON.parse(localStorage.getItem("usuarios") || '[]');

    const novaLista = [...listaRecuperada,
    {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        nascimento: document.getElementById("nascimento").value,
        senha: document.getElementById("senha").value,
        rg: document.getElementById("rg").value,
        cpf: document.getElementById("cpf").value,
        cep: document.getElementById("cep").value,
        endereco: document.getElementById("endereço").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value,
        pais: document.getElementById("pais").value
    }];


    localStorage.setItem("usuarios", JSON.stringify(novaLista));
};


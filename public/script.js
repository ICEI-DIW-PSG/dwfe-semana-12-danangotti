//recupera os funcionarios do localStorage ou inicializa um array vazio se nao houver nenhum funcionario salvo
let funcionarios = JSON.parse(localStorage.getItem("funcionarios")) || [];

//variaveis para acessar os elementos do formulario e da lista de funcionarios
const nome = document.getElementById("nome");
const cargo = document.getElementById("cargo");
const departamento = document.getElementById("departamento");
const email = document.getElementById("email");
const senha = document.getElementById("senha");
const btnCadastrar = document.getElementById("btnCadastrar");
const listaFuncionarios = document.getElementById("listaFuncionarios");
const totalFuncionarios = document.getElementById("totalFuncionarios");

//funcao para cadastrar um novo funcionario pelo clique do botao cadastrar

btnCadastrar.addEventListener("click", function () {

    const funcionario = {
        id: funcionarios.length + 1, //gera um id unico para cada funcionario
        nome: nome.value,
        email: email.value,
        cargo: cargo.value,
        departamento: departamento.value,
        senha: senha.value
    };

funcionarios.push(funcionario); //adiciona o funcionario ao array de funcionarios

localStorage.setItem("funcionarios", JSON.stringify(funcionarios)); //salva o array de funcionarios no localStorage como uma string JSON



console.log(funcionario);

});

//mostrar funcionarios na tela
function listarFuncionarios() {
listaFuncionarios.innerHTML = "";

for (let i = 0; i < funcionarios.length; i++) {
const funcionario = funcionarios[i];
const card = document.createElement("div");
card.classList.add("card");
listaFuncionarios.appendChild(card); //adiciona o card como filho da div listaFuncionarios

//preenche o card com as informacoes do funcionario
card.innerHTML = `
    <h3>${funcionario.nome}</h3>
    <p>Email: ${funcionario.email}</p>
    <p>Cargo: ${funcionario.cargo}</p>
    <p>Departamento: ${funcionario.departamento}</p>
`;
}


//atualiza o total de funcionarios na tela 
totalFuncionarios.textContent = `Total de Funcionários: ${funcionarios.length}`; 

}



//chama a funcao para listar os funcionarios quando a pagina for carregada
listarFuncionarios();

//limpa os campos do formulario apos cadastrar um funcionario
nome.value = "";
email.value = "";
cargo.value = "";
departamento.value = "";
senha.value = "";


  
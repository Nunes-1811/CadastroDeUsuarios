// constantes
const form = document.getElementById('cadastro-form');
const inputNome = document.getElementById('nome');
const inputIdade = document.getElementById('idade');
const areaResultado = document.getElementById('mensagem-resultado');
const listaUsuarios = document.getElementById('lista-usuarios');
const btnLimpar = document.getElementById('btn-limpar');

// 
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o recarregamento da página.

    const nome = inputNome.value.trim();
    const idade = parseInt(inputIdade.value);

    // Vai avaliar se a idade colocado no campo vai está certa, se não vai aparecer mensagem de erro no código.
    if (nome === "" || isNaN(idade)) {
        mostrarMensagem("Preencha todos os campos!", "erro");
        return;
    }
    // Vai validar a idade se está certa ou errada (se colocar acima de 120 anos vai aparecer a mensagem de erro).
    if (idade < 0 || idade > 120) {
        mostrarMensagem("Idade inválida (0 a 120)!", "erro");
        return;
    }

    // Adicionar na lista embaixo os nomes e as idades.
    adicionarNaLista(nome, idade);
    form.reset(); // Limpa os campos do input após adicionar.
});

function adicionarNaLista(nome, idade) {
    const li = document.createElement('li'); // Vai criar o (LI) para mostrar idade e nome.
    let tipo = "";
    let classeCor = ""; // Aqui vai mostrar a cor (sendo amarelo menor de idade) - (Verde maior de idade).
    // Se a idade for maior de 18 anos aparecerá "maior de idade", se for menor vai aparecer "menor de idade".
    if (idade >= 18) {
        tipo = "Maior de idade";
        classeCor = "maior-idade";
    } else {
        tipo = "Menor de idade";
        classeCor = "menor-idade";
    }
    //Aqui a (LI) já está criada e vai dar o resultado do que foi escrito nos campos.
    li.innerHTML = `Nome: ${nome} | Idade: ${idade} - <span class="${classeCor}">${tipo}</span>`;
    listaUsuarios.appendChild(li);
    
    // Limpa mensagem de erro. Caso o erro aconteça.
    areaResultado.textContent = ""; 
}

// Botão de Limpar (para limpar o que foi escrito nos campos).
btnLimpar.addEventListener('click', function() {
    listaUsuarios.innerHTML = "";
    areaResultado.textContent = "";
    form.reset();
});
 // Vai colocar abaixo o nome e a idade inserida (além de aplicar a cor para a idade).
function mostrarMensagem(texto, classe) {
    areaResultado.textContent = texto;
    areaResultado.className = classe; // Aplica a cor via CSS.
}
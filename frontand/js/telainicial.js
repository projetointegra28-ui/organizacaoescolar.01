// =====================================
// LOGIN - ORGANIZAÇÃO ESCOLAR
// =====================================

const loginForm = document.getElementById("loginForm");

const email = document.getElementById("email");

const senha = document.getElementById("senha");

const mensagem = document.getElementById("mensagem");

const btnCadastrar = document.getElementById("btnCadastrar");

const togglePassword = document.getElementById("togglePassword");


// =====================================
// BOTÃO ENTRAR
// =====================================

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const emailDigitado = email.value.trim();

    const senhaDigitada = senha.value.trim();

    if (!emailDigitado || !senhaDigitada) {

        mensagem.textContent = "Preencha seu e-mail e sua senha.";

        return;
    }

    mensagem.textContent = "Acessando o sistema...";

    // Redirecionar para o Dashboard

    window.location.href = "dashboard.html";

});


// =====================================
// MOSTRAR E OCULTAR SENHA
// =====================================

togglePassword.addEventListener("click", function() {

    if (senha.type === "password") {

        senha.type = "text";

        togglePassword.textContent = "◎";

    } else {

        senha.type = "password";

        togglePassword.textContent = "◉";

    }

});


// =====================================
// BOTÃO CADASTRAR-SE
// =====================================

btnCadastrar.addEventListener("click", function() {

    alert("Área de cadastro em desenvolvimento!");

});
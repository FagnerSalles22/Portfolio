// Inicializa o EmailJS
emailjs.init("bSGr8oq-jMK3Sfft1");

// Seleciona o formulário
const form = document.getElementById("form-contato");

// Evento de envio
form.addEventListener("submit", function(event) {

    // Impede recarregar a página
    event.preventDefault();

    // Envia o formulário
    emailjs.sendForm(
        "service_upvjs4r",
        "template_vwlny3l",
        this
    )

    .then(function() {

        alert("Mensagem enviada com sucesso!");

        // Limpa formulário
        form.reset();

    })

    .catch(function(error) {

        alert("Erro ao enviar mensagem!");

        console.log(error);

    });

});


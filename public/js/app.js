document.addEventListener("DOMContentLoaded", (event) => {
    // CODAR AQUI
    // Elementos do formulário
    const formElement = document.getElementById("cadastro");
    const nomeInput = document.getElementById("nome");
    const categoriaSelect = document.getElementById("categoria");
    const aceitoCheckbox = document.getElementById("aceito");
    const arquivoInput = document.getElementById("arquivo");
    
    // Elementos da prévia
    const previaNome = document.getElementById("p-nome");
    const previaCategoria = document.getElementById("p-categoria");
    const previaAceito = document.getElementById("p-aceito");
    const previaArquivo = document.getElementById("p-arquivo");

    // Atualização da prévia em tempo real
    nomeInput.addEventListener("input", () => {
        previaNome.textContent = nomeInput.value || "—";
    });

    categoriaSelect.addEventListener("change", () => {
        previaCategoria.textContent = categoriaSelect.value || "—";
    });

    aceitoCheckbox.addEventListener("change", () => {
        previaAceito.textContent = aceitoCheckbox.checked ? "sim" : "não";
    });

    arquivoInput.addEventListener("change", () => {
        if (arquivoInput.files.length > 0) {
            previaArquivo.textContent = arquivoInput.files[0].name;
        } else {
            previaArquivo.textContent = "nenhum";
        }
    });

    // Envio do formulário no console
    formElement.addEventListener("submit", (event) => {
        event.preventDefault();
        // Dados do formulário
        const formData = new FormData(formElement);

        // Exibe no console todos os campos e valores do formulário.
        console.log("FormData entries:");
        for (const [key, value] of formData.entries()) {
            console.log(`${key}:`, value);
        }
    });
});
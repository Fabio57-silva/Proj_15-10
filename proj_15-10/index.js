document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const input = document.querySelector("#Nome");
  const tarefasContainer = document.querySelector(".quant");

  let tarefas = [];

  const renderTarefas = () => {
    tarefasContainer.innerHTML = "";

    if (tarefas.length === 0) {
      tarefasContainer.innerHTML = `
        <h1 class="emogi">😪</h1>
        <p class="text"><strong>Nenhum registro encontrado</strong></p>
      `;
      return;
    }

    const lista = document.createElement("ul");
    lista.classList.add("lista-tarefas");

    tarefas.forEach((tarefa, index) => {
      const item = document.createElement("li");
      item.classList.add("tarefa-item");
      item.style.backgroundColor = tarefa.concluida ? "#d4edda" : "#e2d6f5";

      const nome = document.createElement("p");
      nome.textContent = tarefa.nome;

      const data = document.createElement("small");
      data.textContent = tarefa.concluida
        ? `Concluída em: ${tarefa.data}`
        : `Criada em: ${tarefa.data}`;

      const excluir = document.createElement("span");
      excluir.innerHTML = "🗑️";
      excluir.style.cursor = "pointer";
      excluir.title = "Excluir tarefa";
      excluir.addEventListener("click", () => {
        tarefas.splice(index, 1);
        renderTarefas();
      });

      item.appendChild(nome);
      item.appendChild(data);
      item.appendChild(excluir);
      lista.appendChild(item);
    });

    tarefasContainer.appendChild(lista);
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nomeTarefa = input.value.trim();
    if (nomeTarefa === "") return;

    const hoje = new Date();
    const dataFormatada = hoje.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    tarefas.push({
      nome: nomeTarefa,
      data: dataFormatada,
      concluida: false,
    });

    input.value = "";
    renderTarefas();
  });

  renderTarefas();
});

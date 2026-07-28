let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvarTarefas() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function addTask() {
  const input = document.getElementById("taskInput");
  const texto = input.value.trim();

  if (texto === "") {
    alert("Digite uma tarefa!");
    return;
  }

  const novaTarefa = {
    id: Date.now(),
    tarefa: texto,
    status: "pendente",
  };

  tarefas.push(novaTarefa);
  salvarTarefas();
  renderTasks();

  // Mantém na página de início (não muda de aba) e apenas limpa o campo
  input.value = "";
}

function renderTasks() {
  const listaPendentes = document.getElementById("taskList");
  const listaConcluidas = document.getElementById("completedList");

  listaPendentes.innerHTML = "";
  listaConcluidas.innerHTML = "";

  tarefas.forEach((tarefa) => {
    const li = document.createElement("li");

    li.innerHTML = `
    <span>${tarefa.tarefa}</span>
    <div>
        <button onclick="toggleTask(${tarefa.id})">✔</button>
        <button onclick="editTask(${tarefa.id})">Editar</button>
        <button onclick="deleteTask(${tarefa.id})">✖</button>
    </div>
    `;

    if (tarefa.status === "concluido") {
      li.classList.add("concluida");
      listaConcluidas.appendChild(li);
    } else {
      listaPendentes.appendChild(li);
    }
  });
}

function toggleTask(id) {
  tarefas = tarefas.map((tarefa) => {
    if (tarefa.id === id) {
      tarefa.status = tarefa.status === "pendente" ? "concluido" : "pendente";
    }
    return tarefa;
  });

  salvarTarefas();
  renderTasks();
}

function deleteTask(id) {
  tarefas = tarefas.filter((tarefa) => tarefa.id !== id);
  salvarTarefas();
  renderTasks();
}

function editTask(id) {
  const novoTexto = prompt("Editar tarefa:");

  if (!novoTexto || novoTexto.trim() === "") {
    return;
  }

  tarefas = tarefas.map((tarefa) => {
    if (tarefa.id === id) {
      tarefa.tarefa = novoTexto;
    }
    return tarefa;
  });

  salvarTarefas();
  renderTasks();
}

function trocarAba(nomeDaAba) {
  const todasAsAbas = document.querySelectorAll(".aba-conteudo");
  todasAsAbas.forEach((aba) => {
    aba.style.display = "none";
  });

  const abaAtiva = document.getElementById(`aba-${nomeDaAba}`);
  if (abaAtiva) {
    abaAtiva.style.display = "block";
  }
}

// Executa a renderização inicial ao carregar a página
renderTasks();

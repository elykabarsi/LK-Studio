window.onload = function () {
  const diaPadrao = document.getElementById("default-selected-day");
  if (diaPadrao) {
    diaPadrao.classList.add("selecionado");
  }
  renderizarReservas();
};

function selecionarDia(elementoCelula, numeroDia) {
  const diaAnterior = document.querySelector(".calendar-table .selecionado");
  if (diaAnterior) {
    diaAnterior.classList.remove("selecionado");
  }

  elementoCelula.classList.add("selecionado");
  
  const campoDia = document.getElementById("dia-escolhido");
  if (campoDia) {
    campoDia.value = numeroDia;
  }

  const informacaoBadge = document.getElementById("data-selecionada-info");
  if (informacaoBadge) {
    informacaoBadge.innerText =
      "Dia selecionado: " +
      (numeroDia < 10 ? "0" + numeroDia : numeroDia) +
      "/05/2026";
  }
}

let listaAgendamentos = [
  {
    id: 1,
    dia: "24",
    nome: "Mariana Silva",
    telefone: "(11) 98888-7777",
    servico: "Cortes",
  },
];

function validarAgendamento(evento) {
  evento.preventDefault();
  
  const campoDia = document.getElementById("dia-escolhido");
  const campoNome = document.getElementById("campo-nome");
  const campoTelefone = document.getElementById("campo-telefone");
  const selectBox = document.getElementById("campo-servico");

  if (!campoDia || !campoNome || !campoTelefone || !selectBox) {
    return;
  }

  const dia = campoDia.value;
  const nome = campoNome.value;
  const telefone = campoTelefone.value;
  const servico = selectBox.options[selectBox.selectedIndex].text;

  if (nome.trim() === "" || telefone.trim() === "") {
    return;
  }

  const novoAgendamento = {
    id: Date.now(),
    dia: dia,
    nome: nome,
    telefone: telefone,
    servico: servico,
  };

  listaAgendamentos.unshift(novoAgendamento);
  renderizarReservas();

  const caixaSucesso = document.getElementById("mensagem-sucesso");
  if (caixaSucesso) {
    caixaSucesso.classList.remove("oculto");

    const formulario = document.getElementById("formulario-reserva");
    if (formulario) {
      formulario.reset();
    }

    setTimeout(function () {
      caixaSucesso.classList.add("oculto");
    }, 5000);
  }
}

function renderizarReservas() {
  const listagemContainer = document.getElementById("bookings-list");
  
  if (!listagemContainer) {
    return; 
  }

  listagemContainer.innerHTML = "";

  if (listaAgendamentos.length === 0) {
    listagemContainer.innerHTML = `<p style="font-size: 13px; text-align: center; color: #888; padding: 20px; width: 100%;">Nenhum agendamento ativo.</p>`;
    return;
  }

  for (let i = 0; i < listaAgendamentos.length; i++) {
    const item = listaAgendamentos[i];

    const card = document.createElement("div");
    card.style.backgroundColor = "rgba(255, 255, 255, 0.9)";
    card.style.border = "1px solid var(--cor-borda)";
    card.style.padding = "15px";
    card.style.borderRadius = "4px";
    card.style.display = "flex";
    card.style.justifyContent = "space-between";
    card.style.alignItems = "center";
    card.className = "animate-fadeIn";

    card.innerHTML = `
      <div>
        <strong style="display:block; font-size: 15px;">${item.servico}</strong>
        <span style="font-size: 12px; color: #777;">Cliente: ${item.nome}</span>
      </div>
      <div style="text-align: right;">
        <span style="background-color: rgba(127, 88, 68, 0.1); color: var(--cor-destaque); font-size: 11px; padding: 4px 8px; border-radius: 3px; font-weight: bold;">
          Dia ${item.dia}/05 às 14:00
        </span>
        <button onclick="cancelarReserva(${item.id})" style="display:block; width: 100%; text-align: right; background:none; border:none; color: #c00000; font-size: 10px; cursor: pointer; margin-top: 5px; text-decoration: underline;">
          Cancelar
        </button>
      </div>
    `;

    listagemContainer.appendChild(card);
  }
}

function cancelarReserva(idAgendamento) {
  listaAgendamentos = listaAgendamentos.filter(function (item) {
    return item.id !== idAgendamento;
  });

  renderizarReservas();
}

function abrirModal() {
  const modal = document.getElementById("modal-portfolio");
  if (modal) {
    modal.classList.remove("oculto");
  }
}

function fecharModal() {
  const modal = document.getElementById("modal-portfolio");
  if (modal) {
    modal.classList.add("oculto");
  }
}
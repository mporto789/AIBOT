const input = document.getElementById("input");
const chatBox = document.getElementById("chat-box");
const button = document.querySelector("button");

// Enviar com ENTER
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});

async function sendMessage() {
  const message = input.value.trim();

  if (!message) return;

  addMessage(message, "user");

  input.value = "";
  button.disabled = true;

  // 👇 indicador de "digitando"
  const typing = addMessage("Digitando...", "bot");

  try {
    const response = await fetch("/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();

    // remove "digitando"
    typing.remove();

    addMessage(data.reply || "Erro na resposta", "bot");

  } catch (error) {
    typing.remove();
    addMessage("Erro ao conectar", "bot");
    console.error(error);
  }

  button.disabled = false;
}

// Função para adicionar mensagem
function addMessage(text, type) {
  const div = document.createElement("div");
  div.classList.add("message", type);

  // animação suave
  div.style.opacity = "0";
  div.style.transform = "translateY(10px)";
  div.innerText = text;

  chatBox.appendChild(div);

  // animação aparecer
  setTimeout(() => {
    div.style.transition = "0.3s";
    div.style.opacity = "1";
    div.style.transform = "translateY(0)";
  }, 10);

  // scroll suave
  chatBox.scrollTo({
    top: chatBox.scrollHeight,
    behavior: "smooth",
  });

  return div;
}
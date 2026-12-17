const list = document.querySelector("#messages");
const input = document.querySelector("#message");
const button = document.querySelector("#send");

function renderMessages(messages, append = false) {
  if (!append) list.replaceChildren();
  messages.forEach(message => {
    const item = document.createElement("li");
    item.textContent = `[${message.time}] ${message.text}`;
    list.append(item);
  });
}

async function sendWithFetch() {
  const text = input.value.trim();
  if (!text) return;
  const response = await fetch("/api/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Ошибка отправки");
  input.value = "";
}

button.addEventListener("click", async () => {
  try { await sendWithFetch(); }
  catch (error) { alert(error.message); }
});
input.addEventListener("keydown", event => {
  if (event.key === "Enter") button.click();
});

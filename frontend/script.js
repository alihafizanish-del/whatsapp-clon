const socket = io("http://localhost:5000");

const messagesContainer = document.getElementById("messages");
const messageInput = document.getElementById("messageInput");

function sendMessage() {
  const message = messageInput.value;
  if (message.trim() !== "") {
    // send to backend
    socket.emit("sendMessage", { text: message });

    // show in my own chat (sent message)
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", "sent");
    msgDiv.innerText = message;
    messagesContainer.appendChild(msgDiv);

    messageInput.value = "";
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }
}

// jab koi dusra user message bheje
socket.on("receiveMessage", (data) => {
  // agar ye mera message hai to dobara show mat karo
  if (data.id === socket.id) return;

  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", "received");
  msgDiv.innerText = data.text;
  messagesContainer.appendChild(msgDiv);

  messagesContainer.scrollTop = messagesContainer.scrollHeight;
});
const chatWindow = document.getElementById("chat-window");
const errorToast = document.getElementById("error-toast");
const messageInput = document.getElementById("message-input");
const sendButton = document.getElementById("send-button");
const chatStatus = document.getElementById("chat-status");

const processMessage = (rawText) => {
    const cleanText = rawText.trim();

    if (cleanText.length === 0) {
        throw new Error("Введите что-то!");
    }

    const spamRegex = /купи|спам|реклама/i;

    if (spamRegex.test(cleanText)) {
        throw new Error("Сообщение не должно иметь плохие слова!");
    }

    return cleanText;
};

const getTimeSendMessage = () => {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, "0");
    const minutes = now.getMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
};

const simulateSendToServer = (text) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const processedText = processMessage(text);

                resolve({
                    id: Date.now(),
                    text: processedText,
                    status: "sent",
                    sender: "user",
                });
            } catch (err) {
                reject(err);
            }
        }, 500);
    });
};

const setStatus = (text, isTyping = false) => {
    chatStatus.textContent = text;

    if (isTyping) {
        chatStatus.classList.remove("online");
        chatStatus.classList.add("typing");
    } else {
        chatStatus.classList.remove("typing");
        chatStatus.classList.add("online");
    }
};

const renderMessage = (text, sender = "user") => {
    const messageWrapper = document.createElement("div");
    messageWrapper.classList.add("message", sender);

    const messageText = document.createElement("div");
    messageText.classList.add("message-text");
    messageText.textContent = text;

    const messageTime = document.createElement("span");
    messageTime.classList.add("message-time");
    messageTime.textContent = getTimeSendMessage();

    messageWrapper.append(messageText, messageTime);
    chatWindow.appendChild(messageWrapper);

    chatWindow.scrollTop = chatWindow.scrollHeight;
};

const showMessage = (message) => {
    errorToast.textContent = message;
    errorToast.style.display = "block";

    setTimeout(() => {
        errorToast.style.display = "none";
    }, 1500);
};

const sendBotReply = () => {
    setStatus("печатает...", true);

    setTimeout(() => {
        renderMessage("Hello, I'm Rayan Gosling😁", "bot");
        setStatus("в сети");
    }, 1200);
};

const sendMessage = () => {
    const text = messageInput.value;
    sendButton.disabled = true;

    simulateSendToServer(text)
        .then((response) => {
            renderMessage(response.text, "user");
            messageInput.value = "";
            sendBotReply();
        })
        .catch((err) => {
            showMessage(err.message);
        })
        .finally(() => {
            sendButton.disabled = false;
        });
};

sendButton.addEventListener("click", sendMessage);

messageInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        sendMessage();
    }
});

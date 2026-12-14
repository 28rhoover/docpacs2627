const socket = io();
const connectionStatus = document.querySelector("#connectionStatus");
const messageBox = document.querySelector("#message");
const messageBtn = document.querySelector("#messageBtn");
const roomInput = document.querySelector("#rooms");
const roomDisplay = document.querySelector("#currentRoom");
const errorMessage = document.querySelector("#error");
const roomForm = document.querySelector("#roomForm");
const messageForm = document.querySelector('#messageForm');

let isInRoom = false;

function updateUI() {
    if(socket.connected === false) {
        connectionStatus.textContent = "Inactive";
        roomDisplay.textContent = "No Room Active";
        messageBox.disabled = true;
        messageBtn.disabled = true;
    } else {
        connectionStatus.textContent = "Active";
        messageBox.disabled = false;
        messageBtn.disabled = false;
    }
}

socket.on("connect", () => {
    updateUI();
});

socket.on("disconnect", () => {
    updateUI();
    isInRoom = false;
});

socket.on("roomJoined", roomToJoin => {
    roomDisplay.textContent = roomToJoin;
    errorMessage.textContent = "";
    isInRoom = true;
});

socket.on("roomError", errMessage => {
    errorMessage.textContent = errMessage;
});

roomForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const roomToJoin = roomInput.value;
    socket.emit("joinRoom", roomToJoin);
});

messageForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = messageBox.value?.trim();
    if (socket.connected === true && isInRoom === true && message !== "") {
        socket.emit("chatMessage", message);
        messageForm.reset();
    }
});
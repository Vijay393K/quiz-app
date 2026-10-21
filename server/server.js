
const WebSocket = require("ws");
const { randomUUID } = require("crypto");
const QUESTION_BANK = require("./questionBank");
const server = new WebSocket.Server({ port: 8080 });
const rooms = new Map();

const QUESTION_TIME = 15;
function shuffleQuestions(questions) {
  const shuffled = [...questions];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function send(socket, data) {
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(data));
  }
}

function broadcast(room, data) {
  for (const player of room.players.values()) {
    send(player.socket, data);
  }
}

function createRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code;

  do {
    code = Array.from(
      { length: 6 },
      () => chars[Math.floor(Math.random() * chars.length)]
    ).join("");
  } while (rooms.has(code));

  return code;
}

function getPlayers(room) {
  return Array.from(room.players.values()).map((player) => ({
    id: player.id,
    name: player.name,
    score: player.score,
    isHost: player.id === room.hostId,
  }));
}

function broadcastLobby(room) {
  const players = getPlayers(room);

  for (const player of room.players.values()) {
    send(player.socket, {
      type: "LOBBY_STATE",
      roomCode: room.code,
      hostId: room.hostId,
      selfPlayerId: player.id,
      players,
      status: room.status,
    });
  }
}

function getScores(room) {
  return getPlayers(room).sort(
    (a, b) => b.score - a.score || a.name.localeCompare(b.name)
  );
}

function clearRoomTimer(room) {
  if (room.timer) {
    clearTimeout(room.timer);
    room.timer = null;
  }
}

function leaveRoom(socket) {
const code = socket.roomCode;

if (!code) return;
socket.roomCode = null;
const room = rooms.get(code);
if (!room || !room.players.has(socket.playerId)) return;
room.players.delete(socket.playerId);
room.answers.delete(socket.playerId);
if (room.players.size === 0) {
clearRoomTimer(room);
rooms.delete(code);
return;
}
if (room.hostId === socket.playerId) {
room.hostId = room.players.keys().next().value;
}

if (room.status === "waiting") {
broadcastLobby(room);
} else {
broadcast(room, {
  type: "SCORE_UPDATE",
  players: getScores(room),
});

if (
  room.status === "playing" &&
  !room.questionEnded &&
  room.answers.size === room.players.size
) {
  endQuestion(room);
}
}

function createPlayer(socket, name) {
  socket.playerId = randomUUID();
  socket.playerName = name;
}


function startQuestion(room) {
if (room.status !== "playing") return;

clearRoomTimer(room);
room.questionIndex++;

if (room.questionIndex >= room.questions.length) {
finishGame(room);
return;
}
const question = room.questions[room.questionIndex];

room.answers = new Map();
room.questionEnded = false;
room.deadline = Date.now() + QUESTION_TIME * 1000;
broadcast(room, {
type: "QUESTION",
questionIndex: room.questionIndex,
totalQuestions: room.questions.length,
question: question.question,
options: question.options,
deadline: room.deadline,
duration: QUESTION_TIME,
players: getScores(room),
});

room.timer = setTimeout(() => {
endQuestion(room);
}, QUESTION_TIME * 1000);
}
function endQuestion(room) {
if (room.status !== "playing" || room.questionEnded) return;
room.questionEnded = true;
clearRoomTimer(room);
const question = room.questions[room.questionIndex];
broadcast(room, {
type: "QUESTION_ENDED",
questionIndex: room.questionIndex,
correctIndex: question.correctIndex,
players: getScores(room),
});
room.timer = setTimeout(() => {
startQuestion(room);
}, 1800);
}
function finishGame(room) {
clearRoomTimer(room);
room.status = "finished";
const players = getScores(room);
broadcast(room, {
type: "GAME_OVER",
players,
winner: players[0] || null,
});
broadcastLobby(room);
}
function handleMessage(socket, rawData) {
let data;
try {
data = JSON.parse(rawData.toString());
} catch {
send(socket, {
type: "ERROR",
message: "Invalid message format.",
});
return;
}
if (!data || typeof data.type !== "string") {
send(socket, { type: "ERROR", message: "Invalid request." });
return;
}
if (data.type === "CREATE_ROOM") {
const name = typeof data.name === "string" ? data.name.trim() : "";
if (!name || name.length > 20) {
send(socket, {
  type: "ERROR",
  message: "Enter a name between 1 and 20 characters.",
});
return;
}

leaveRoom(socket);
createPlayer(socket, name);

const code = createRoomCode();

const room = {
code,
hostId: socket.playerId,
players: new Map(),
status: "waiting",
questionIndex: -1,
questions: [],
answers: new Map(),
questionEnded: false,
deadline: null,
timer: null,
};

room.players.set(socket.playerId, {
  id: socket.playerId,
  name,
  score: 0,
  socket,
});

rooms.set(code, room);
socket.roomCode = code;

broadcastLobby(room);
return;
}

if (data.type === "JOIN_ROOM") {
const name = typeof data.name === "string" ? data.name.trim() : "";
const code =
typeof data.roomCode === "string"
  ? data.roomCode.trim().toUpperCase()
  : "";

if (!name || name.length > 20) {
send(socket, {
  type: "ERROR",
  message: "Enter a name between 1 and 20 characters.",
});
return;
}

if (!/^[A-HJ-NP-Z2-9]{6}$/.test(code)) {
send(socket, {
  type: "ERROR",
  message: "enter a 6 character room code.",
});
return;
}

const room = rooms.get(code);

if (!room) {
send(socket, {
  type: "ERROR",
  message: "room not found.check the room code.",
});
return;
}

if (room.status !== "waiting") {
send(socket, {
  type: "ERROR",
  message: "This game has already started.",
});
return;
}

if (socket.roomCode === code) {
send(socket, {
type: "ERROR",
message: "You are already in this room.",
});
return;
}

leaveRoom(socket);
createPlayer(socket, name);

room.players.set(socket.playerId, {
id: socket.playerId,
name,
score: 0,
socket,
});

socket.roomCode = code;
broadcastLobby(room);
return;
}


if (data.type === "START_GAME") {
const room = rooms.get(socket.roomCode);

if (!room || !room.players.has(socket.playerId)) {
send(socket, {
type: "ERROR",
message: "Join a room before starting the game.",
});
return;
}

if (room.hostId !== socket.playerId) {
send(socket, {
type: "ERROR",
message: "Only the host can start the game.",
});
return;
}

if (room.status !== "waiting" && room.status !== "finished") {
send(socket, {
type: "ERROR",
message: "A game is already in progress.",
});
return;
}

if (room.players.size < 2) {
send(socket, {
type: "ERROR",
message: "At least 2 players are required to start.",
});
return;
}

clearRoomTimer(room);

room.status = "playing";
room.questionIndex = -1;
room.questions = shuffleQuestions(QUESTION_BANK);
room.answers.clear();
room.questionEnded = false;
room.deadline = null;

for (const player of room.players.values()) {
player.score = 0;
}
broadcastLobby(room);
startQuestion(room);
return;
}
if (data.type === "SUBMIT_ANSWER") {
const room = rooms.get(socket.roomCode);
if (!room ||room.status !== "playing" ||room.questionEnded ||!room.players.has(socket.playerId)
) {
send(socket, {
type: "ERROR",
message: "There is no active question.",
});
return;
}

if (
!Number.isInteger(data.answerIndex) ||
data.answerIndex < 0 ||
data.answerIndex >= room.questions[room.questionIndex].options.length    ) {
send(socket, {
type: "ERROR",
message: "Invalid answer.",
});
return;
}

if (room.answers.has(socket.playerId)) {
send(socket, {
type: "ERROR",
message: "You have already answered this question.",
});
return;
}

if (Date.now() >= room.deadline) {
endQuestion(room);
return;
}

const question = room.questions[room.questionIndex];
const correct = data.answerIndex === question.correctIndex;
const remaining = Math.max(0, room.deadline - Date.now());

const points = correct? 1000 + Math.floor(500 * remaining / (QUESTION_TIME * 1000))
: 0;

room.answers.set(socket.playerId, data.answerIndex);

const player = room.players.get(socket.playerId);
player.score += points;

send(socket, {
type: "ANSWER_RESULT",
correct,
points,
answerIndex: data.answerIndex,
message: correct ? "Correct answer!" : "Not quite!",
});

broadcast(room, {
type: "SCORE_UPDATE",
players: getScores(room),
});

if (room.answers.size === room.players.size) {
endQuestion(room);
}

return;
}

if (data.type === "LEAVE_ROOM") {
leaveRoom(socket);
send(socket, { type: "LEFT_ROOM" });
return;
}

send(socket, {
type: "ERROR",
message: "Unknown request type.",
});
}

server.on("connection", (socket) => {
socket.playerId = null;
socket.playerName = null;
socket.roomCode = null;

console.log("A client connected");

send(socket, {
type: "WELCOME",
message: "Connected to Multiplayer Quiz Arena!",
});

socket.on("message", (data) => {
handleMessage(socket, data);
});

socket.on("close", () => {
leaveRoom(socket);
console.log("A client disconnected");
});

socket.on("error", (error) => {
console.error("WebSocket error:", error.message);
});
});

server.on("listening", () => {
console.log("WebSocket server running at ws://localhost:8080");
});

server.on("error", (error) => {
console.error("Server error:", error.message);
});
}
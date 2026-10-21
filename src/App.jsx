
import { useEffect, useRef, useState } from "react";
import "./App.css";

import {getLastName,getLocalProfile,saveLocalProfile,recordGameResult,} from "./utils/profiles";

import StudyMaterials from "./components/StudyMaterials";
import Header from "./components/Header";
import Profile from "./components/Profile";
import Leaderboard from "./components/Leaderboard";
import QuizLobby from "./components/QuizLobby";
import Results from "./components/Results";
import QuestionCard from "./components/QuestionCard";

function App() {
const recordedGameRef = useRef(null);
const socketRef = useRef(null);
const [copied, setCopied] = useState(false);
const [status, setStatus] = useState("Connecting...");
const [name, setName] = useState(() => getLastName());
const [profile, setProfile] = useState(() => getLocalProfile(getLastName()));
const [roomCodeInput, setRoomCodeInput] = useState("");
const [room, setRoom] = useState(null);
const [error, setError] = useState("");
const [question, setQuestion] = useState(null);
const [selectedAnswer, setSelectedAnswer] = useState(null);
const [feedback, setFeedback] = useState(null);
const [correctIndex, setCorrectIndex] = useState(null);
const [gameOver, setGameOver] = useState(null);
const [now, setNow] = useState(Date.now());

useEffect(() => {
  if (!gameOver) {
    recordedGameRef.current = null;
    return;
  }

  if (!room || recordedGameRef.current === gameOver) return;
  const currentPlayer = gameOver.players?.find((player) => player.id === room.selfPlayerId);
  if (!currentPlayer) return;
  recordedGameRef.current = gameOver;
  const updatedProfile = recordGameResult(name, currentPlayer.score, gameOver.winner?.id === currentPlayer.id);
  setProfile(updatedProfile);
}, [gameOver, room, name]);
useEffect(() => {
  const ws = new WebSocket("ws://localhost:8080");
  socketRef.current = ws;
  ws.onopen = () => setStatus("Connected");
  ws.onmessage = (event) => {
    let data;
try {
data = JSON.parse(event.data);
} catch {
return;
}
if (data.type === "LOBBY_STATE") {
setRoom(data);
setError("");
}
if (data.type === "ERROR") {
setError(data.message);
}
if (data.type === "QUESTION") {
setQuestion(data);
setSelectedAnswer(null);
setFeedback(null);
setCorrectIndex(null);
setGameOver(null);
setError("");
setNow(Date.now());
}
if (data.type === "ANSWER_RESULT") {
setFeedback(data);
}
if (data.type === "QUESTION_ENDED") {
setCorrectIndex(data.correctIndex);
setRoom((prev) => prev ? { ...prev, players: data.players } : prev);
}
if (data.type === "SCORE_UPDATE") {
setRoom((prev) => prev ? { ...prev, players: data.players } : prev);
}
if (data.type === "GAME_OVER") {
setQuestion(null);
setGameOver(data);
setRoom((prev) => prev ? { ...prev, status: "finished", players: data.players } : prev);
}
    if (data.type === "LEFT_ROOM") {
    setRoom(null);
    setQuestion(null);
    setSelectedAnswer(null);
    setFeedback(null);
    setCorrectIndex(null);
    setGameOver(null);
    setError("");
    }
    };

    ws.onerror = () => setStatus("Connection error");

    ws.onclose = () => {
      setStatus("Disconnected");
      setRoom(null);
      setQuestion(null);
    };

    return () => {
      ws.close();
      socketRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!question) return;

    const interval = setInterval(() => setNow(Date.now()), 100);

    return () => clearInterval(interval);
  }, [question]);

  const copyRoomCode = async () => {
    const code = room?.roomCode;

    if (!code) {
      setError("Room code not found.");
      return;
    }

try {
if (navigator.clipboard && window.isSecureContext) {
  await navigator.clipboard.writeText(code);
} else {
  const textArea = document.createElement("textarea");
  textArea.value = code;
  textArea.style.position = "fixed";
  textArea.style.left = "-9999px";

  document.body.appendChild(textArea);
  textArea.select();

  const success = document.execCommand("copy");
  textArea.remove();

  if (!success) {
    throw new Error("Copy failed");
  }
}
setCopied(true);
setError("");
setTimeout(() => setCopied(false), 2000);
} catch {
setError(`Copy failed. Please copy this code manually: ${code}`);
}
};
function handleNameChange(value) {
setName(value);

if (value.trim()) {
setProfile(saveLocalProfile(value));
} else {
setProfile(null);
}
}
function send(data) {
const ws = socketRef.current;

if (!ws || ws.readyState !== WebSocket.OPEN) {
setError("Not connected to the server. Please wait.");
return;
}
setError("");
ws.send(JSON.stringify(data));
}
function createRoom() {
    if (!name.trim()) {
    setError("Please enter your player name.");
    return;
    }
send({ type: "CREATE_ROOM", name: name.trim() });
}
function joinRoom() {
if (!name.trim()) {
setError("Please enter your player name.");
return;
}
if (!roomCodeInput.trim()) {
setError("Please enter a room code.");
return;
}
send({ type: "JOIN_ROOM", name: name.trim(), roomCode: roomCodeInput.trim().toUpperCase() });
}
function submitAnswer(index) {
if (selectedAnswer !== null || correctIndex !== null || !question) {
return;
}
if (Date.now() >= question.deadline) {
setError("Time is up. Wait for the next question.");
return;
}
setSelectedAnswer(index);
send({ type: "SUBMIT_ANSWER", answerIndex: index });
}

function leaveRoom() {
send({ type: "LEAVE_ROOM" });
}
const isHost = room && room.selfPlayerId === room.hostId;

const secondsLeft = question ? Math.max(0, Math.ceil((question.deadline - now) / 1000)) : 0;
const players = room?.players ?? [];
const sortedPlayers = [...players].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));

return (
<main className="app">
<Header status={status} />

{!room ? (
<section className="setup-card">
<div className="eyebrow">REAL-TIME MULTIPLAYER</div>
<h1>Challenge your friends.</h1>
<p className="subtitle">Create a room or join your friends to compete in a live quiz.</p>

<label htmlFor="player-name">Your player name</label>
<input id="player-name" value={name} onChange={(event) => handleNameChange(event.target.value)} maxLength={20} placeholder="Enter your name" />

<Profile profile={profile} />

{profile && <StudyMaterials />}

<button className="primary-button" onClick={createRoom} disabled={status !== "Connected"}>
Create a room
</button>

<div className="or-divider">
<span />join in a Room<span />
</div>

  <label htmlFor="room-code">Room code</label>

  <div className="join-row">
    <input id="room-code" value={roomCodeInput} onChange={(event) => setRoomCodeInput(event.target.value.toUpperCase().replace(/[^A-HJ-NP-Z2-9]/g, "").slice(0, 6))}
      placeholder="ABC234"  maxLength={6}/>

    <button className="secondary-button" onClick={joinRoom} disabled={status !== "Connected"}>Join
    </button>
  </div>

  {error && <p className="error">{error}</p>}
  <p className="footnote">At least 2 players are needed to start a game.</p>
</section>
) : gameOver ? (
<Results gameOver={gameOver} room={room} isHost={isHost} players={players} onPlayAgain={() => send({ type: "START_GAME" })} onLeaveRoom={leaveRoom} />
) : question ? (
<section className="lobby-card quiz-card">
  <QuestionCard question={{ ...question, roomCode: room.roomCode }} secondsLeft={secondsLeft} selectedAnswer={selectedAnswer} correctIndex={correctIndex} feedback={feedback} onSubmitAnswer={submitAnswer} />

  <Leaderboard players={players} sortedPlayers={sortedPlayers} selfPlayerId={room.selfPlayerId} />
</section>
) : (
<QuizLobby room={room} players={players} isHost={isHost} error={error} copied={copied} onCopyRoomCode={copyRoomCode} onStartQuiz={() => send({ type: "START_GAME" })} onLeaveRoom={leaveRoom} />
)}

{error && room && question && <p className="error">{error}</p>}
</main>
);
}

export default App;

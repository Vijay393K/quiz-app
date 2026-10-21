
import PlayerList from "./PlayerList";

function QuizLobby({room,players,isHost,error,copied,
  onCopyRoomCode,
  onStartQuiz,
  onLeaveRoom,
}) {
  return (
    <section className="lobby-card">
<div className="lobby-heading">
<div>
    <div className="eyebrow">GAME LOBBY</div>
    <h1>You're in.</h1>
  <p className="subtitle">Invite your friends and get ready to compete.</p>
</div>

<div className="room-code-card">
    <span>ROOM CODE</span>
< strong>{room.roomCode}</strong>

<button type="button" className="copy-button" onClick={onCopyRoomCode}>
  {copied ? "Copied!" : "Copy code"}</button>
  </div>
</div>

<div className="players-heading">
    <h2>Players</h2>
<span>{players.length} connected</span>
</div>

<PlayerList players={players} selfPlayerId={room.selfPlayerId}/>

{error && <p className="error">{error}</p>}

<div className="lobby-actions">
    <div className="waiting-info">
<span className="waiting-dot" />Waiting for players</div>

{isHost ? (
<button className="primary-button start-button" onClick={onStartQuiz}
  disabled={players.length < 2}>
  Start quiz <span>→</span>
</button>
) : (
<p className="host-message">The host will start the quiz when everyone is ready.</p>
)}
</div>
<button className="leave-button" onClick={onLeaveRoom}>Leave room</button>
</section>
);
}

export default QuizLobby;

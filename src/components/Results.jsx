
import ProfileAvatar from "./ProfileAvatar";

function Results({ gameOver,room,isHost,
  players,
  onPlayAgain,
  onLeaveRoom,
}) {
return (
<section className="lobby-card results-card">
<div className="winner-hero">
<div className="winner-trophy"></div>
<div className="eyebrow">QUIZ COMPLETE</div>

<h1>
{gameOver.winner
  ? `${gameOver.winner.name} wins!`
  : "Game over!"}
</h1>

<p className="subtitle">
{gameOver.winner
  ? `${gameOver.winner.score.toLocaleString()} points earned. Great game!`
  : "Thanks for playing Quiz Arena."}
</p>
</div>

<div className="podium">
{gameOver.players.slice(0, 3).map((player, index) => (
<div
  key={player.id}
  className={`podium-place podium-${index + 1}`}
>
  <div className="podium-medal">
    {index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉"}
  </div>

  <strong className="podium-name">{player.name}</strong>

  <span className="podium-points">
    {player.score.toLocaleString()} pts
  </span>

  <div className="podium-step">{index + 1}</div>
</div>
))}
</div>

<div className="final-rankings">
<div className="players-heading">
<h2>Final leaderboard</h2>
<span>{gameOver.players.length} players</span>
</div>

{gameOver.players.map((player, index) => (
<div className="rank-row" key={player.id}>
  <span className="rank-number">
    {index === 0 ? "🏆" : `#${index + 1}`}
  </span>

  <div className="rank-player">
    <ProfileAvatar name={player.name} size="small" />

    <span className="rank-name">
      {player.name}
      {player.id === room?.selfPlayerId ? " (You)" : ""}
    </span>
  </div>

  <strong>{player.score.toLocaleString()} pts</strong>
</div>
))}
</div>

{isHost ? (
<button
className="primary-button replay-button"
onClick={onPlayAgain}
disabled={players.length < 2}
>
Play Again <span>↻</span>
</button>
) : (
<p className="host-message">
Waiting for the host to start another round.
</p>
)}

<button className="leave-button" onClick={onLeaveRoom}>
Leave room
</button>
</section>
);
}

export default Results;


import ProfileAvatar from "./ProfileAvatar";

function Leaderboard({ players, sortedPlayers, selfPlayerId }) {
  return (
<div className="live-scores">
<div className="players-heading">
<h2>Live leaderboard</h2>
<span>{players.length} players</span>
</div>

<div className="leaderboard-list">
{sortedPlayers.map((player, index) => {
const isCurrentPlayer = player.id === selfPlayerId;

return (
<div
className={`score-row ${
isCurrentPlayer ? "current-player" : ""
} ${index === 0 ? "leader-first" : ""}`}
key={player.id}
>
<span className="score-rank">
{index === 0
  ? "1"
  : index === 1
  ? "2"
  : index === 2
  ? "3"
  : `#${index + 1}`}
</span>

<div className="leader-player-info">
<ProfileAvatar name={player.name} size="small" />
<span className="score-name">{player.name}</span>

{isCurrentPlayer && (
  <span className="you-badge">YOU</span>
)}

{player.isHost && (
  <span className="leader-host-badge">HOST</span>
)}
</div>

<div className="leader-score">
<strong>{player.score.toLocaleString()}</strong>
<span>PTS</span>
</div>
</div>
);
})}
</div>
</div>
  );
}

export default Leaderboard;

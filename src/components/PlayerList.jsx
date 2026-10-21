import ProfileAvatar from "./ProfileAvatar";
function PlayerList({ players, selfPlayerId }) {
return (
<div className="player-list">
{players.map((player, index) => (
<div className="player-row" key={player.id}>
<ProfileAvatar name={player.name} />
<div className="player-details">
<strong> {player.name} {player.id === selfPlayerId ? " (You)" : ""} </strong>
 <span>{player.isHost ? "Room host" : "Player"}</span>
</div>
 {player.isHost && <span className="host-badge">Host..</span>}
<span className="player-number">
 {String(index + 1).padStart(2, "0")}</span>
 </div>))}
 </div>
);
}
export default PlayerList;

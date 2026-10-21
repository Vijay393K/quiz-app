
import ProfileAvatar from "./ProfileAvatar";

function Profile({ profile }) {
  if (!profile) return null;
  return (
<div className="profile-preview">
<ProfileAvatar name={profile.username} size="large" />
<div className="profile-preview-details">
<strong>{profile.username}</strong>
<span> player profile</span>
<div className="profile-stats">
  <span>{profile.gamesPlayed}games</span>
  <span>{profile.wins}wins</span>
  <span>{profile.totalScore.toLocaleString()} points</span>
</div>
</div>
</div>
  );
}

export default Profile;

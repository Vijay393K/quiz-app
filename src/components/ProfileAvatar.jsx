
import { getInitials, getAvatarColor } from "../utils/profiles";

function ProfileAvatar({ name, size = "medium" }) {
  return (
    <div className={`profile-avatar profile-avatar-${size}`}
style={{ backgroundColor: getAvatarColor(name) }}
    aria-label={`${name || "Player"} avatar`} title={name || "Player"} >
      {getInitials(name)}
    </div>
  );
}

export default ProfileAvatar;

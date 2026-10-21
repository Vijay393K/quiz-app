
const STORAGE_KEY = "quizArenaProfiles";
const LAST_NAME_KEY = "quizArenaLastName";

export function getInitials(name = "") {
const words = name.trim().split(/\s+/).filter(Boolean);

if (words.length === 0) return "?";
if (words.length === 1) return words[0].slice(0, 2).toUpperCase();

return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

export function getAvatarColor(name = "") {
let hash = 0;

for (const char of name.trim().toLowerCase()) {
    hash = char.charCodeAt(0) + ((hash << 5) - hash);
}

return `hsl(${Math.abs(hash) % 360}, 65%, 48%)`;
}

export function getAllProfiles() {
try {
return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
} catch {
return {};
}
}

export function getLocalProfile(name = "") {
const key = name.trim().toLowerCase();
if (!key) return null;

const profiles = getAllProfiles();
return profiles[key] || null;
}
export function saveLocalProfile(name = "") {
const username = name.trim();
if (!username) return null;
const key = username.toLowerCase();
const profiles = getAllProfiles();
const profile = profiles[key] || {
username,
gamesPlayed: 0,
wins: 0,
totalScore: 0,
createdAt: new Date().toISOString(),
};
profile.username = username;
profile.initials = getInitials(username);
profile.avatarColor = getAvatarColor(username);
profile.updatedAt = new Date().toISOString();

profiles[key] = profile;
localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
localStorage.setItem(LAST_NAME_KEY, username);
return profile;
}
export function recordGameResult(name, score, won) {
const profile = saveLocalProfile(name);
if (!profile) return null;
const profiles = getAllProfiles();
const key = name.trim().toLowerCase();
profile.gamesPlayed += 1;
profile.totalScore += score;
if (won) profile.wins += 1;
profiles[key] = profile;
localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
return profile;
}

export function getLastName() {
  return localStorage.getItem(LAST_NAME_KEY) || "";
}

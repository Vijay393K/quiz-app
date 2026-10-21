
function Header({ status }) {
  return (
<header className="topbar">
<div className="brand">

<span>QUIZ APP</span>
</div>

<div className="connection">
<span
  className={`connection-dot ${
    status === "Connected" ? "connected" : ""
  }`}
/>
{status}
</div>
</header>
  );
}

export default Header;

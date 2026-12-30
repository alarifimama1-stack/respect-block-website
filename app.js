document.getElementById("year").textContent = new Date().getFullYear();

fetch("/api/me", { credentials: "same-origin", cache: "no-store" })
  .then(response => response.ok ? response.json() : null)
  .then(user => {
    if (!user) return;

    const avatar = user.avatar
      ? `https://cdn.discordapp.com/avatars/${encodeURIComponent(user.id)}/${encodeURIComponent(user.avatar)}.png?size=256`
      : "https://cdn.discordapp.com/embed/avatars/0.png";

    const account = document.getElementById("account");
    account.innerHTML = `
      <div class="signed-in">
        <span>${escapeHtml(user.username)}</span>
        <a class="logout" href="/api/logout">تسجيل الخروج</a>
      </div>
    `;

    document.getElementById("profile-avatar").src = avatar;
    document.getElementById("profile-name").textContent = user.username;
    document.getElementById("profile-area").hidden = false;
  })
  .catch(() => {});

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[character]));
}

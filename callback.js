const crypto = require("node:crypto");

function sign(value, secret) {
  return crypto.createHmac("sha256", secret).update(value).digest("base64url");
}

module.exports = async (req, res) => {
  const url = new URL(req.url, `https://${req.headers.host}`);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");

  const cookies = Object.fromEntries(
    (req.headers.cookie || "").split(";").map(value => {
      const parts = value.trim().split(/=(.*)/s);
      return [parts[0], parts[1] || ""];
    })
  );

  if (!code || !state || !cookies.rb_oauth_state || state !== cookies.rb_oauth_state) {
    return res.status(400).send("OAuth state check failed. Please try signing in again.");
  }

  const {
    DISCORD_CLIENT_ID,
    DISCORD_CLIENT_SECRET,
    DISCORD_REDIRECT_URI,
    SESSION_SECRET
  } = process.env;

  if (![DISCORD_CLIENT_ID, DISCORD_CLIENT_SECRET, DISCORD_REDIRECT_URI, SESSION_SECRET].every(Boolean)) {
    return res.status(500).send("Discord settings are not configured yet.");
  }

  try {
    const tokenResponse = await fetch("https://discord.com/api/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: DISCORD_CLIENT_ID,
        client_secret: DISCORD_CLIENT_SECRET,
        grant_type: "authorization_code",
        code,
        redirect_uri: DISCORD_REDIRECT_URI
      })
    });

    if (!tokenResponse.ok) throw new Error("Discord token exchange failed");
    const token = await tokenResponse.json();

    const userResponse = await fetch("https://discord.com/api/users/@me", {
      headers: { Authorization: `Bearer ${token.access_token}` }
    });

    if (!userResponse.ok) throw new Error("Could not fetch Discord profile");
    const user = await userResponse.json();

    const payload = Buffer.from(JSON.stringify({
      id: user.id,
      username: user.global_name || user.username,
      avatar: user.avatar || null,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000
    })).toString("base64url");

    const session = `${payload}.${sign(payload, SESSION_SECRET)}`;

    res.setHeader("Set-Cookie", [
      `rb_session=${session}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800`,
      "rb_oauth_state=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0"
    ]);
    res.writeHead(302, { Location: "/" });
    res.end();
  } catch (error) {
    res.status(500).send("Discord sign-in failed. Please try again.");
  }
};

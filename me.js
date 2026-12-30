const crypto = require("node:crypto");

function sign(value, secret) {
  return crypto.createHmac("sha256", secret).update(value).digest("base64url");
}

module.exports = (req, res) => {
  const cookie = (req.headers.cookie || "")
    .split(";")
    .map(value => value.trim())
    .find(value => value.startsWith("rb_session="));

  if (!cookie) return res.status(401).json({ error: "Not signed in" });

  const parts = cookie.slice("rb_session=".length).split(".");
  if (parts.length !== 2 || !process.env.SESSION_SECRET) {
    return res.status(401).json({ error: "Invalid session" });
  }

  const expected = sign(parts[0], process.env.SESSION_SECRET);
  const actualBuffer = Buffer.from(parts[1]);
  const expectedBuffer = Buffer.from(expected);

  if (actualBuffer.length !== expectedBuffer.length ||
      !crypto.timingSafeEqual(actualBuffer, expectedBuffer)) {
    return res.status(401).json({ error: "Invalid session" });
  }

  try {
    const user = JSON.parse(Buffer.from(parts[0], "base64url").toString());
    if (user.exp < Date.now()) return res.status(401).json({ error: "Session expired" });

    res.setHeader("Cache-Control", "no-store");
    return res.json({
      id: user.id,
      username: user.username,
      avatar: user.avatar
    });
  } catch {
    return res.status(401).json({ error: "Invalid session" });
  }
};

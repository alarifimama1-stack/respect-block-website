const crypto = require("node:crypto");
module.exports = (req,res)=>{
 const state=crypto.randomBytes(24).toString("hex");
 const secure=process.env.NODE_ENV==="production"?"; Secure":"";
 res.setHeader("Set-Cookie",`rb_oauth_state=${state}; HttpOnly; SameSite=Lax; Path=/; Max-Age=600${secure}`);
 const url=new URL("https://discord.com/oauth2/authorize");
 url.searchParams.set("client_id",process.env.DISCORD_CLIENT_ID);
 url.searchParams.set("redirect_uri",process.env.DISCORD_REDIRECT_URI);
 url.searchParams.set("response_type","code");
 url.searchParams.set("scope","identify");
 url.searchParams.set("state",state);
 res.writeHead(302,{Location:url.toString()});res.end();
};
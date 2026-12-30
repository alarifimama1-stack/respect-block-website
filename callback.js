const crypto=require("node:crypto");
const sign=v=>crypto.createHmac("sha256",process.env.SESSION_SECRET).update(v).digest("base64url");
module.exports=async(req,res)=>{
 try{
  const url=new URL(req.url,`https://${req.headers.host}`);
  const code=url.searchParams.get("code"),state=url.searchParams.get("state");
  const cookies=Object.fromEntries((req.headers.cookie||"").split(";").map(x=>x.trim().split("=")).filter(x=>x.length===2));
  if(!code||!state||!cookies.rb_oauth_state||state!==cookies.rb_oauth_state)throw new Error("OAuth state check failed");
  const body=new URLSearchParams({client_id:process.env.DISCORD_CLIENT_ID,client_secret:process.env.DISCORD_CLIENT_SECRET,grant_type:"authorization_code",code,redirect_uri:process.env.DISCORD_REDIRECT_URI});
  const tokenRes=await fetch("https://discord.com/api/oauth2/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body});
  const token=await tokenRes.json();if(!token.access_token)throw new Error("Discord token exchange failed");
  const userRes=await fetch("https://discord.com/api/users/@me",{headers:{Authorization:`Bearer ${token.access_token}`}});
  const user=await userRes.json();if(!user.id)throw new Error("Discord user lookup failed");
  const session=Buffer.from(JSON.stringify({id:user.id,username:user.username,avatar:user.avatar,exp:Date.now()+7*86400000})).toString("base64url");
  const value=`${session}.${sign(session)}`;
  const secure=process.env.NODE_ENV==="production"?"; Secure":"";
  res.setHeader("Set-Cookie",[`rb_session=${value}; HttpOnly; SameSite=Lax; Path=/; Max-Age=604800${secure}`,"rb_oauth_state=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0"]);
  res.writeHead(302,{Location:"/"});res.end();
 }catch(e){res.writeHead(400,{"Content-Type":"text/plain; charset=utf-8"});res.end("تعذر تسجيل الدخول عبر Discord: "+e.message);}
};
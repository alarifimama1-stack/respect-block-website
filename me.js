const crypto=require("node:crypto");
const sign=v=>crypto.createHmac("sha256",process.env.SESSION_SECRET).update(v).digest("base64url");
module.exports=(req,res)=>{
 res.setHeader("Content-Type","application/json; charset=utf-8");
 try{
  const cookies=Object.fromEntries((req.headers.cookie||"").split(";").map(x=>x.trim().split("=")).filter(x=>x.length===2));
  const raw=cookies.rb_session||"",i=raw.lastIndexOf(".");
  if(i<1)throw new Error("no session");
  const payload=raw.slice(0,i),sig=raw.slice(i+1);
  const a=Buffer.from(sign(payload)),b=Buffer.from(sig);
  if(a.length!==b.length||!crypto.timingSafeEqual(a,b))throw new Error("bad signature");
  const u=JSON.parse(Buffer.from(payload,"base64url").toString());
  if(u.exp<Date.now())throw new Error("expired");
  res.statusCode=200;res.end(JSON.stringify({id:u.id,username:u.username,avatar:u.avatar?`https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png`:"https://cdn.discordapp.com/embed/avatars/0.png"}));
 }catch{res.statusCode=401;res.end(JSON.stringify({authenticated:false}));}
};
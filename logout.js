module.exports=(req,res)=>{
 res.setHeader("Set-Cookie","rb_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0");
 res.statusCode=200;res.setHeader("Content-Type","application/json");res.end(JSON.stringify({ok:true}));
};
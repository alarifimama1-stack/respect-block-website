const products=[
 {id:1,name:"باقة تجريبية",desc:"عنصر تجريبي لتجربة المتجر. استبدله بمنتجات السيرفر الفعلية.",price:25},
 {id:2,name:"عضوية مميزة",desc:"وصف العضوية ومميزاتها يضاف من الإدارة.",price:50},
 {id:3,name:"باقة خاصة",desc:"باقة تجريبية قابلة للتعديل حسب نظام السيرفر.",price:100}
];
let cart=[];
const $=id=>document.getElementById(id);
function renderProducts(){$("products").innerHTML=products.map(p=>`<article class="product"><span class="pill">متوفر</span><h3>${p.name}</h3><p>${p.desc}</p><div class="price">${p.price} ر.س</div><button class="btn" data-add="${p.id}">أضف للسلة</button></article>`).join("");}
function renderCart(){$("cartCount").textContent=`السلة: ${cart.length}`;$("cartSummary").textContent=cart.length?cart.map(p=>p.name).join("، ")+` — الإجمالي: ${cart.reduce((s,p)=>s+p.price,0)} ر.س`:"السلة فارغة حالياً.";}
$("products").addEventListener("click",e=>{const id=Number(e.target.dataset.add);if(id){cart.push(products.find(p=>p.id===id));renderCart();}});
$("clearCart").onclick=()=>{cart=[];renderCart();};
$("checkout").onclick=()=>alert(cart.length?"الدفع الإلكتروني غير مفعل حالياً. لم يتم إنشاء طلب أو خصم أي مبلغ.":"السلة فارغة.");
function renderTickets(){const list=JSON.parse(localStorage.getItem("rb_tickets")||"[]");$("ticketList").innerHTML=list.length?list.map(t=>`<div class="ticket"><strong>${escapeHtml(t.title)}</strong><small>${escapeHtml(t.type)} · ${new Date(t.date).toLocaleString("ar-SA")}</small><p>${escapeHtml(t.details)}</p></div>`).join(""):"<p>لا توجد طلبات حالياً.</p>";}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("ticketForm").addEventListener("submit",e=>{e.preventDefault();const list=JSON.parse(localStorage.getItem("rb_tickets")||"[]");list.unshift({title:$("ticketTitle").value,type:$("ticketType").value,details:$("ticketDetails").value,date:Date.now()});localStorage.setItem("rb_tickets",JSON.stringify(list));$("ticketForm").reset();$("ticketNotice").textContent="تم حفظ التذكرة على هذا الجهاز فقط. لم تُرسل إلى لوحة الإدارة.";renderTickets();});
$("logoutBtn").onclick=async()=>{await fetch("/api/logout",{method:"POST"});location.reload();};
async function loadUser(){try{const r=await fetch("/api/me");if(!r.ok)return;const u=await r.json();if(u&&u.id){$("loginBtn").hidden=true;$("userBox").hidden=false;$("username").textContent=u.username;$("avatar").src=u.avatar;}}catch{}}
renderProducts();renderCart();renderTickets();loadUser();

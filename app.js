const defaultProducts=[
  {id:"toor",name:"కందిపప్పు",en:"Toor Dal",category:"పప్పులు",emoji:"🫘",photo:"",unit:"kg",qty:[1,2,5,10,25],price:[140,135,130,125,120]},
  {id:"moong",name:"పెసరపప్పు",en:"Moong Dal",category:"పప్పులు",emoji:"🫘",photo:"",unit:"kg",qty:[1,2,5,10,25],price:[155,150,145,140,135]},
  {id:"rice",name:"సన్న రకం బియ్యం",en:"Rice",category:"బియ్యం",emoji:"🌾",photo:"",unit:"kg",qty:[5,10,25],price:[65,62,58]},
  {id:"oil",name:"సన్‌ఫ్లవర్ నూనె",en:"Sunflower Oil",category:"నూనెలు",emoji:"🛢️",photo:"",unit:"L",qty:[1,2,5],price:[165,160,155]},
  {id:"jaggery",name:"తాజా బెల్లం",en:"Pure Jaggery",category:"బెల్లం",emoji:"🍯",photo:"",unit:"kg",qty:[1,2,5,10],price:[85,82,78,75]},
  {id:"atta",name:"గోధుమపిండి",en:"Wheat Flour",category:"పిండ్లు",emoji:"🥣",photo:"",unit:"kg",qty:[1,5,10,25],price:[58,55,52,49]},
  {id:"mirchi",name:"గుంటూరు మిర్చి పౌడర్",en:"Chilli Powder",category:"మసాలాలు",emoji:"🌶️",photo:"",unit:"kg",qty:[1,2,5],price:[280,270,260]},
  {id:"detergent",name:"డిటర్జెంట్ పవ్డర్",en:"Detergent Powder",category:"క్లీనింగ్",emoji:"🧼",photo:"",unit:"kg",qty:[1,3,5],price:[95,90,85]}
];
const kits=[
  {id:"small",name:"చిన్న కుటుంబ కిట్",desc:"2–3 మంది కుటుంబం",price:1999,emoji:"🧺",items:["కందిపప్పు 5kg","నూనె 5L","బెల్లం 2kg","పిండి 5kg","మసాలాలు"]},
  {id:"full",name:"పూర్తి కుటుంబ కిట్",desc:"4–6 మంది కుటుంబం",price:3499,emoji:"📦",items:["బియ్యం 25kg","పప్పులు 10kg","నూనె 10L","బెల్లం 5kg","పిండి 10kg"]}
];
const categories=["అన్నీ","పప్పులు","బియ్యం","నూనెలు","బెల్లం","పిండ్లు","మసాలాలు","క్లీనింగ్"];
let products=JSON.parse(localStorage.getItem("solasa-products")||"null")||defaultProducts;
let cart=JSON.parse(localStorage.getItem("solasa-cart")||"[]");
let activeCategory="అన్నీ",selected={},adminTab="dashboard",loginRole="customer",language="te";

function money(n){return "₹"+Number(n||0).toLocaleString("en-IN")}
function saveCart(){localStorage.setItem("solasa-cart",JSON.stringify(cart))}
function saveProducts(){localStorage.setItem("solasa-products",JSON.stringify(products))}
function toast(text){const el=document.getElementById("toast");el.textContent=text;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),1800)}
function session(){return JSON.parse(sessionStorage.getItem("solasa-session")||"null")}
function getOrders(){const saved=JSON.parse(localStorage.getItem("solasa-orders")||"[]");return saved.length?saved:[{id:"SB482719",date:new Date().toLocaleDateString("en-CA"),displayDate:"18/12/2026",total:2450,items:["నెలసరి కిరాణా","నూనె 5L","కందిపప్పు 5kg"],status:"Delivered",paymentMethod:"COD",paymentStatus:"Paid"}]}
function saveOrders(orders){localStorage.setItem("solasa-orders",JSON.stringify(orders))}

function renderKits(){
  document.getElementById("kits").innerHTML=kits.map((k,i)=>`<article class="kit ${i?'featured':''}">
    <div>${k.emoji}</div><h3>${k.name}</h3><p>${k.desc}</p><p>${k.items.join(" • ")}</p><strong>${money(k.price)}</strong>
    <button onclick="addKit('${k.id}')">కార్ట్‌లో జోడించు</button></article>`).join("");
}
function renderCategories(){
  document.getElementById("categories").innerHTML=categories.map(c=>`<button class="category ${c===activeCategory?'active':''}" onclick="setCategory('${c}')">${c}</button>`).join("");
}
function setCategory(c){activeCategory=c;renderCategories();renderProducts()}
function photoHTML(p){
  return p.photo?`<img src="${p.photo}" alt="${p.name}">`:`<span>${p.emoji||"🛒"}</span>`;
}
function quantityConfig(p){
  const isLiter=/^l$/i.test(p.unit);
  const configuredMaximum=Math.max(...(p.qty||[]));
  return isLiter?{step:.25,min:.25,max:configuredMaximum}:{step:.05,min:.05,max:configuredMaximum};
}
function formatQuantity(q,p){
  const isLiter=/^l$/i.test(p.unit);
  if(isLiter)return `${Math.round(q*1000)} ml (${Number(q.toFixed(2))} L)`;
  if(q<1)return `${Math.round(q*1000)} g`;
  return `${Number(q.toFixed(2))} kg`;
}
function rulerLabels(p,cfg){
  const isLiter=/^l$/i.test(p.unit);
  const values=[cfg.min,...(p.qty||[])].filter((v,i,a)=>v<=cfg.max&&a.indexOf(v)===i).sort((a,b)=>a-b);
  if(values[values.length-1]!==cfg.max)values.push(cfg.max);
  return values.map(v=>`<span class="ruler-label" style="left:${(v/cfg.max)*100}%">${isLiter?`${Math.round(v*1000)}ml`:(v<1?`${Math.round(v*1000)}g`:`${Number(v.toFixed(2))}kg`)}</span>`).join("");
}
function quantityEntry(p,q){
  const isLiter=/^l$/i.test(p.unit);
  const step=isLiter?.25:.05;
  const value=isLiter?Number(q.toFixed(2)):Number(q.toFixed(2));
  return `<div class="quantity-entry"><input id="quantity-${p.id}" type="number" min="${isLiter?.25:.05}" max="${p.qty.length?Math.max(...p.qty):0}" step="${step}" value="${value}" onchange="setTypedQuantity('${p.id}',this.value)" aria-label="Set ${p.name} quantity"><span>${isLiter?"Litre":"kg"} · ${isLiter?"250 ml":"50 g"} steps</span></div>`;
}
function productPrice(p,q){
  if(!p.qty?.length)return 0;
  const exact=p.qty.indexOf(q);
  if(exact>=0)return p.price[exact];
  if(q<=p.qty[0])return p.price[0]*(q/p.qty[0]);
  if(q>=p.qty[p.qty.length-1])return p.price[p.price.length-1]*(q/p.qty[p.qty.length-1]);
  for(let i=0;i<p.qty.length-1;i++){
    if(q>=p.qty[i]&&q<=p.qty[i+1]){
      const ratio=(q-p.qty[i])/(p.qty[i+1]-p.qty[i]);
      return p.price[i]+(p.price[i+1]-p.price[i])*ratio;
    }
  }
  return p.price[0];
}
function renderProducts(){
  const list=activeCategory==="అన్నీ"?products:products.filter(p=>p.category===activeCategory);
  document.getElementById("products").innerHTML=list.length?list.map(p=>{
    const cfg=quantityConfig(p),chosen=selected[p.id]??Math.min(p.qty[0],cfg.max);
    const name=language==="en"?p.en:p.name;
    const maxLabel=/^l$/i.test(p.unit)?`${Number(cfg.max)} L`:`${Number(cfg.max)} kg`;
    const fill=Math.max(0,Math.min(100,(chosen/cfg.max)*100));
    return `<article class="product"><div class="product-emoji">${photoHTML(p)}</div><h3>${p.name}</h3>
      <div class="product-meta">${language==="en"?p.en:p.category}</div>
      <div class="quantity-scale"><button onclick="changeQuantity('${p.id}',-${cfg.step})" type="button" aria-label="Decrease quantity">−</button>
      <div class="quantity-scaling" id="quantity-scaling-${p.id}">
        <div class="quantity-scale-header"><span>0</span><strong id="quantity-status-${p.id}">${formatQuantity(chosen,p)}</strong><span>${maxLabel}</span></div>
        <input class="quantity-range" type="range" min="${cfg.min}" max="${cfg.max}" step="${cfg.step}" value="${chosen}" style="--fill:${fill}%"
          oninput="setBarQuantity('${p.id}',Number(this.value))" aria-label="${name} quantity">
        <div class="quantity-scale-footer"><span id="quantity-percent-${p.id}">${Math.round(fill)}%</span><span id="quantity-readout-${p.id}">${formatQuantity(chosen,p)}</span><span>${maxLabel}</span></div>
        ${quantityEntry(p,chosen)}
      </div>
      <button onclick="changeQuantity('${p.id}',${cfg.step})" type="button" aria-label="Increase quantity">+</button></div>
      <div class="product-price"><strong>${money(Math.round(productPrice(p,chosen)))}</strong><button onclick="addProduct('${p.id}')" aria-label="Add ${name}">+</button></div></article>`;
  }).join(""):`<div class="empty">ఈ వర్గంలో సరుకులు లేవు</div>`;
}
function selectQty(id,q){const p=products.find(x=>x.id===id);if(!p)return;const cfg=quantityConfig(p);selected[id]=Math.min(cfg.max,Math.max(cfg.min,Number(q)));renderProducts()}
function setBarQuantity(id,value){
  const p=products.find(x=>x.id===id);if(!p)return;
  const cfg=quantityConfig(p),q=Math.min(cfg.max,Math.max(cfg.min,Number(value)));
  selected[id]=q;
  const fill=Math.max(0,Math.min(100,(q/cfg.max)*100));
  const card=[...document.querySelectorAll(".product")].find(el=>el.querySelector(`[onclick*="addProduct('${id}')"]`));
  if(card){
    const range=card.querySelector(".quantity-range");if(range)range.style.setProperty("--fill",fill+"%");
    const entry=card.querySelector(".quantity-entry input");if(entry)entry.value=q;
    const status=card.querySelector(`#quantity-status-${id}`);if(status)status.textContent=formatQuantity(q,p);
    const readout=card.querySelector(`#quantity-readout-${id}`);if(readout)readout.textContent=formatQuantity(q,p);
    const percent=card.querySelector(`#quantity-percent-${id}`);if(percent)percent.textContent=Math.round(fill)+"%";
    const price=card.querySelector(".product-price strong");if(price)price.textContent=money(Math.round(productPrice(p,q)));
  }
}
function setTypedQuantity(id,value){
  const p=products.find(x=>x.id===id);if(!p||value==="")return;
  const cfg=quantityConfig(p),numeric=Number(value);
  if(!Number.isFinite(numeric))return;
  const snapped=Math.round(numeric/cfg.step)*cfg.step;
  selectQty(id,Math.min(cfg.max,Math.max(cfg.min,snapped)));
}
function changeQuantity(id,delta){const p=products.find(x=>x.id===id);if(!p)return;const cfg=quantityConfig(p);selectQty(id,(selected[id]??cfg.min)+delta)}
function addProduct(id){
  const p=products.find(x=>x.id===id);if(!p)return;
  const cfg=quantityConfig(p),qty=selected[id]??cfg.min,key=id+"-"+qty;
  const existing=cart.find(x=>x.key===key);
  if(existing)existing.count++;else cart.push({key,id,name:p.name,emoji:p.emoji,photo:p.photo,qty,unit:p.unit,price:Math.round(productPrice(p,qty)),count:1});
  saveCart();renderCart();toast(p.name+" జోడించబడింది");
}
function addKit(id){const k=kits.find(x=>x.id===id);cart.push({key:"kit-"+id,name:k.name,emoji:k.emoji,qty:"1 కిట్",unit:"",price:k.price,count:1});saveCart();renderCart();toast(k.name+" జోడించబడింది")}
function repeatLastOrder(){[["toor",5],["oil",5],["jaggery",2],["atta",5]].forEach(([id,qty])=>{const p=products.find(x=>x.id===id);if(!p)return;const idx=p.qty.indexOf(qty);cart.push({key:id+"-"+qty+"-repeat",id,name:p.name,emoji:p.emoji,photo:p.photo,qty,unit:p.unit,price:p.price[Math.max(idx,0)],count:1})});saveCart();renderCart();toast("గత నెల సరుకులు కార్ట్‌కు వచ్చాయి")}
function changeCount(key,delta){const item=cart.find(x=>x.key===key);if(!item)return;item.count+=delta;if(item.count<=0)cart=cart.filter(x=>x.key!==key);saveCart();renderCart()}
function cartTotal(){return cart.reduce((sum,x)=>sum+x.price*x.count,0)}
function renderCart(){
  document.getElementById("cartCount").textContent=cart.reduce((n,x)=>n+x.count,0);
  document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-item"><div class="emoji">${x.photo?`<img src="${x.photo}" alt="">`:x.emoji||"🛒"}</div><div><strong>${x.name}</strong><small>${typeof x.qty==="number"?x.qty+" "+x.unit:x.qty} • ${money(x.price)}</small></div>
    <div class="cart-controls"><button onclick="changeCount('${x.key}',-1)">−</button><strong>${x.count}</strong><button onclick="changeCount('${x.key}',1)">+</button></div></div>`).join(""):`<div class="empty">కార్ట్ ఖాళీగా ఉంది<br>నెలసరి సరుకులు ఎంచుకోండి</div>`;
  document.getElementById("cartSummary").innerHTML=cart.length?`<div class="cart-summary-row"><span>ఉత్పత్తుల మొత్తం</span><strong>${money(cartTotal())}</strong></div><div class="cart-summary-row"><span>డెలివరీ</span><strong>అంగడికి తర్వాత</strong></div><button class="checkout" onclick="checkout()">ఆర్డర్ చేయండి • COD</button>`:"";
}
function checkout(){
  if(!cart.length)return;
  const orders=getOrders();
  const now=new Date();
  orders.unshift({id:"SB"+now.getTime().toString().slice(-6),date:now.toLocaleDateString("en-CA"),displayDate:now.toLocaleDateString("en-IN"),total:cartTotal(),items:cart.map(x=>x.name+" × "+x.count),status:"Ordered",paymentMethod:"COD",paymentStatus:"Due"});
  saveOrders(orders);cart=[];saveCart();renderCart();renderOrders();toast("ఆర్డర్ నమోదు అయింది");navigate("orders");
}
function renderOrders(){
  const orders=getOrders();
  document.getElementById("ordersList").innerHTML=orders.map(o=>`<article class="order-card"><div class="order-head"><div><strong>#${o.id}</strong><small>${o.displayDate||o.date}</small></div><strong>${money(o.total)}</strong></div><p>${o.items.join(" • ")}</p><span class="status">${o.status||"Ordered"} • ${o.paymentMethod||"COD"} • ${o.paymentStatus||"Due"}</span></article>`).join("");
}

function navigate(page){
  ensureAdminNav();
  if(page==="admin"&&(!session()||session().role!=="admin")){openLogin("admin");return}
  document.querySelectorAll(".page").forEach(el=>el.classList.toggle("active",el.id===page+"Page"));
  document.querySelectorAll(".nav-item").forEach(el=>el.classList.toggle("active",el.dataset.page===page));
  if(page==="admin")renderAdmin();
  if(page==="account")renderAccount();
  window.scrollTo({top:0,behavior:"smooth"});
}
function renderAccount(){
  const content=document.getElementById("accountContent");
  const s=session();
  if(!s){
    content.innerHTML=`<div class="account-card"><div class="account-profile"><div class="account-avatar">👤</div><div><strong>Guest Account</strong><small>Login to view orders and bills</small></div></div><div class="account-actions"><button class="primary-action" type="button" onclick="openLogin('customer')">Customer Login</button><button class="secondary-action" type="button" onclick="openLogin('admin')">Admin Login</button></div></div>
    ${accountMenu("guest")}`;
    return;
  }
  if(s.role==="admin"){
    content.innerHTML=`<div class="account-card"><div class="account-profile"><div class="account-avatar">A</div><div><strong>admin</strong><small>Administrator account</small></div></div><div class="account-actions"><button class="primary-action" type="button" onclick="navigate('admin')">Open Admin Panel</button><button class="secondary-action" type="button" onclick="logoutAccount()">Logout</button></div></div>${accountMenu("admin")}`;
    return;
  }
  const orders=getOrders();
  content.innerHTML=`<div class="account-card"><div class="account-profile"><div class="account-avatar">👤</div><div><strong>Customer</strong><small>Mobile: ${s.identity}</small></div></div></div>${accountMenu("customer")}
    <section class="account-history"><h3>Order History & Bills</h3>${orders.map(o=>`<div class="bill-row"><div><strong>#${o.id}</strong><br><small>${o.displayDate||o.date} • ${o.status||"Ordered"}</small></div><strong>${money(o.total)}</strong></div>`).join("")||'<div class="empty">No orders yet</div>'}</section>`;
}
function accountMenu(role){
  const adminAction=role==="admin"?`<button type="button" onclick="navigate('admin')"><span>⚙️</span><strong>Admin Panel</strong><small>Catalogs, orders & payments</small></button>`:"";
  return `<div class="account-menu">
    <button type="button" onclick="navigate('orders')"><span>📦</span><strong>My Orders</strong><small>Track and return orders</small></button>
    <button type="button" onclick="navigate('orders')"><span>🧾</span><strong>Bills & Payments</strong><small>Invoices and payment status</small></button>
    <button type="button"><span>📍</span><strong>Saved Addresses</strong><small>Delivery locations</small></button>
    <button type="button"><span>💳</span><strong>Payment Methods</strong><small>COD, UPI and cards</small></button>${adminAction}
  </div><div class="account-support"><button type="button">Help Centre</button><button type="button">About Solasa Bazar</button>${role==="customer"?'<button type="button" onclick="logoutAccount()">Logout</button>':''}</div>`;
}
function logoutAccount(){sessionStorage.removeItem("solasa-session");updateAccountButton();ensureAdminNav();renderAccount();navigate("account");toast("లాగౌట్ అయింది")}
function openLogin(role){
  loginRole=role||"customer";
  const modal=document.getElementById("loginModal"),tabs=modal.querySelectorAll("[data-role]");
  tabs.forEach(b=>b.classList.toggle("active",b.dataset.role===loginRole));
  modal.classList.toggle("admin-login",loginRole==="admin");
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");
  document.getElementById("loginIdentity").placeholder=loginRole==="admin"?"admin":"9876543210";
  document.getElementById("loginIdentityLabel").textContent=loginRole==="admin"?"అడ్మిన్ యూజర్":"మొబైల్ నెంబర్";
}
function closeLogin(){const m=document.getElementById("loginModal");m.classList.remove("open");m.setAttribute("aria-hidden","true")}
function updateAccountButton(){const s=session();document.getElementById("accountButton").textContent=s?s.role==="admin"?"అడ్మిన్":"ఖాతా":"లాగిన్"}
document.getElementById("loginForm").addEventListener("submit",e=>{
  e.preventDefault();const identity=document.getElementById("loginIdentity").value.trim(),password=document.getElementById("loginPassword").value;
  if(loginRole==="admin"){
    if(identity!=="admin"||password!=="M@he$h#050908"){toast("అడ్మిన్ వివరాలు సరియైనవి కాదు");return}
  }else{
    if(!/^\d{10}$/.test(identity)){toast("10 అంకెల మొబైల్ నెంబర్ ఇవ్వండి");return}
    if(password.length<4){toast("కస్టమర్ పాస్‌వర్డ్ ఇవ్వండి");return}
  }
  sessionStorage.setItem("solasa-session",JSON.stringify({role:loginRole,identity}));
  closeLogin();updateAccountButton();toast(loginRole==="admin"?"అడ్మిన్ లాగిన్ విజయవంతం":"లాగిన్ విజయవంతం");
  if(loginRole==="admin")navigate("admin");
});
document.getElementById("accountButton").addEventListener("click",()=>{const s=session();if(s?.role==="admin"){navigate("admin")}else if(s){navigate("account")}else openLogin("customer")});
document.getElementById("closeLogin").addEventListener("click",closeLogin);
document.querySelectorAll("[data-role]").forEach(b=>b.addEventListener("click",()=>openLogin(b.dataset.role)));

const translations={
  te:{login:"లాగిన్",account:"ఖాతా",shop:"అంగడి",cart:"కార్ట్",orders:"ఆర్డర్లు"},
  en:{login:"Login",account:"Account",shop:"Shop",cart:"Cart",orders:"My Orders"}
};
function applyLanguage(){
  document.documentElement.lang=language==="te"?"te":"en";
  document.getElementById("languageButton").textContent=language==="te"?"తెలుగు / En":"Telugu / EN";
  const s=session();
  document.getElementById("accountButton").textContent=s?(s.role==="admin"?"Admin":"Account"):(language==="te"?translations.te.login:translations.en.login);
  document.querySelectorAll(".nav-item").forEach(el=>{
    const key=el.dataset.page==="admin"?"admin":el.dataset.page;
    const label=el.querySelector("small");
    if(key==="shop")label.textContent=language==="te"?translations.te.shop:translations.en.shop;
    if(key==="cart")label.textContent=language==="te"?translations.te.cart:translations.en.cart;
    if(key==="orders")label.textContent=language==="te"?translations.te.orders:translations.en.orders;
    if(key==="account")label.textContent=language==="te"?translations.te.account:translations.en.account;
  });
  renderCategories();renderProducts();renderCart();renderOrders();
}
document.getElementById("languageButton").addEventListener("click",()=>{language=language==="te"?"en":"te";applyLanguage();toast(language==="te"?"తెలుగు భాష ఎంచబడింది":"English selected")});

function renderAdmin(){
  const content=document.getElementById("adminContent");
  if(adminTab==="dashboard"){
    const orders=getOrders(),today=new Date().toLocaleDateString("en-CA"),todayOrders=orders.filter(o=>o.date===today);
    const count=status=>todayOrders.filter(o=>o.status===status).length;
    content.innerHTML=`<div class="stat-grid">
      <div class="stat-card"><strong>${todayOrders.length}</strong><span>ఈ రోజు ఆర్డర్లు</span></div><div class="stat-card"><strong>${count("Delivered")}</strong><span>డెలివరీ అయినవి</span></div>
      <div class="stat-card"><strong>${todayOrders.filter(o=>o.paymentStatus==="Paid").length}</strong><span>చెల్లించినవి</span></div><div class="stat-card"><strong>${count("Cancelled")}</strong><span>రద్దైనవి</span></div></div>
      <div class="admin-panel"><h3>రోజువారీ చరిత్ర</h3>${renderDailyHistory()}</div>`;
  }else if(adminTab==="products")renderAdminProducts(content);
  else if(adminTab==="orders")renderAdminOrders(content);
  else renderAdminPayments(content);
}
function renderDailyHistory(){
  const orders=getOrders();
  const groups={};
  orders.forEach(o=>{const d=o.displayDate||o.date;(groups[d]??=[]).push(o)});
  return Object.entries(groups).map(([date,rows])=>`<div class="order-admin-row"><strong>${date}</strong> — ${rows.length} ఆర్డర్లు • ${money(rows.reduce((s,o)=>s+Number(o.total||0),0))}<br><small>${rows.map(o=>o.status||"Ordered").join(", ")}</small></div>`).join("");
}
function renderAdminProducts(content){
  content.innerHTML=`<div class="admin-panel"><h3>సరుకు జోడించు / మార్చు</h3><form class="product-form" id="productForm">
    <input type="hidden" name="id"><label>పేరు<br><input name="name" required></label><label>English name<br><input name="en" required></label>
    <label>వర్గం<br><select name="category">${categories.filter(c=>c!="అన్నీ").map(c=>`<option>${c}</option>`).join("")}</select></label>
    <label>Unit (kg/L)<br><input name="unit" value="kg" required></label><label>Quantities (comma)<br><input name="qty" value="1,2,5" required></label>
    <label>Prices (comma)<br><input name="price" value="100,95,90" required></label><label class="span-two">ఫోటో URL<br><input name="photo" placeholder="https://..."></label>
    <label class="span-two">Emoji (backup)<br><input name="emoji" value="🛒"></label><button type="submit">సరుకును సేవ్ చేయి</button></form></div>
    <div class="admin-panel"><h3>సరుకుల జాబితా</h3><div style="overflow-x:auto"><table class="admin-table"><thead><tr><th>ఫోటో</th><th>పేరు</th><th>విలువలు</th><th>చర్య</th></tr></thead><tbody>${products.map(p=>`<tr><td>${p.photo?`<img src="${p.photo}" alt="">`:p.emoji||"🛒"}</td><td>${p.name}<br><small>${p.en}</small></td><td>${p.qty.map((q,i)=>`${q}${p.unit}: ${money(p.price[i])}`).join("<br>")}</td><td><button class="table-action" onclick="editProduct('${p.id}')">Edit</button><button class="table-action" onclick="deleteProduct('${p.id}')">Delete</button></td></tr>`).join("")}</tbody></table></div></div>`;
  document.getElementById("productForm").addEventListener("submit",saveProductForm);
}
function saveProductForm(e){
  e.preventDefault();const f=new FormData(e.target),id=f.get("id"),qty=f.get("qty").split(",").map(Number),prices=f.get("price").split(",").map(Number);
  if(qty.length!==prices.length){toast("Quantities మరియు prices సంఖ్యలు సరిపోలాలి");return}
  const data={id:id||"p"+Date.now(),name:f.get("name").trim(),en:f.get("en").trim(),category:f.get("category"),emoji:f.get("emoji"),photo:f.get("photo").trim(),unit:f.get("unit").trim(),qty,price:prices};
  if(id){const i=products.findIndex(p=>p.id===id);products[i]=data}else products.push(data);
  saveProducts();renderAdminProducts(document.getElementById("adminContent"));renderProducts();renderCategories();toast("సరుకులు సేవ్ అయ్యాయి");
}
function editProduct(id){const p=products.find(x=>x.id===id),f=document.getElementById("productForm");if(!p||!f)return;["id","name","en","unit","photo","emoji"].forEach(k=>f.elements[k].value=k==="id"?p.id:p[k]||"");f.elements.category.value=p.category;f.elements.qty.value=p.qty.join(",");f.elements.price.value=p.price.join(",");f.scrollIntoView({behavior:"smooth"})}
function deleteProduct(id){if(!confirm("ఈ సరుకును delete చేయాలా?"))return;products=products.filter(p=>p.id!==id);saveProducts();renderAdmin();renderProducts();toast("సరుకు తొలగించబడింది")}
function renderAdminOrders(content){
  const orders=getOrders();
  content.innerHTML=`<div class="admin-panel"><h3>ఆర్డర్ స్థితులు</h3>${orders.map(o=>`<div class="order-admin-row"><strong>#${o.id}</strong> • ${money(o.total)} • ${o.displayDate||o.date}<br>
    <select onchange="updateOrder('${o.id}','status',this.value)">${["Ordered","Packed","Out for delivery","Delivered","Cancelled"].map(s=>`<option ${o.status===s?"selected":""}>${s}</option>`).join("")}</select>
    <select onchange="updateOrder('${o.id}','paymentMethod',this.value)">${["COD","UPI","Cash"].map(s=>`<option ${(o.paymentMethod||"COD")===s?"selected":""}>${s}</option>`).join("")}</select>
    <select onchange="updateOrder('${o.id}','paymentStatus',this.value)">${["Due","Paid","Refunded"].map(s=>`<option ${o.paymentStatus===s?"selected":""}>${s}</option>`).join("")}</select></div>`).join("")||'<div class="empty">ఆర్డర్లు లేవు</div>'}</div>`;
}
function updateOrder(id,field,value){const orders=getOrders(),o=orders.find(x=>x.id===id);if(!o)return;o[field]=value;saveOrders(orders);renderOrders();renderAdmin();toast("ఆర్డర్ నవీకరించబడింది")}
function renderAdminPayments(content){
  const orders=getOrders();
  content.innerHTML=`<div class="admin-panel"><h3>చెల్లింపు నిర్వహణ</h3><table class="admin-table"><thead><tr><th>ఆర్డర్</th><th>మొత్తం</th><th>Method</th><th>Status</th><th>Action</th></tr></thead><tbody>${orders.map(o=>`<tr><td>#${o.id}</td><td>${money(o.total)}</td><td>${o.paymentMethod||"COD"}</td><td class="${o.paymentStatus==="Paid"?"payment-paid":"payment-due"}">${o.paymentStatus||"Due"}</td><td><select onchange="updateOrder('${o.id}','paymentStatus',this.value)">${["Due","Paid","Refunded"].map(s=>`<option ${o.paymentStatus===s?"selected":""}>${s}</option>`).join("")}</select></td></tr>`).join("")}</tbody></table></div>`;
}

document.querySelectorAll(".nav-item").forEach(el=>el.addEventListener("click",()=>navigate(el.dataset.page)));
document.getElementById("repeatOrder").addEventListener("click",repeatLastOrder);
document.getElementById("adminLogout").addEventListener("click",()=>{sessionStorage.removeItem("solasa-session");updateAccountButton();navigate("shop");toast("లాగౌట్ అయింది")});
document.getElementById("adminTabs").addEventListener("click",e=>{const b=e.target.closest("[data-admin-tab]");if(!b)return;adminTab=b.dataset.adminTab;document.querySelectorAll("[data-admin-tab]").forEach(x=>x.classList.toggle("active",x===b));renderAdmin()});
function ensureAdminNav(){
  const top=document.querySelector(".bottom-nav");
  if(session()?.role==="admin"){
    if(!top.querySelector('[data-page="admin"]')){
      top.insertAdjacentHTML("beforeend",`<button class="nav-item" data-page="admin" type="button"><span>⚙</span><small>అడ్మిన్</small></button>`);
      top.querySelector('[data-page="admin"]').addEventListener("click",()=>navigate("admin"));
    }
    top.style.gridTemplateColumns="repeat(5,1fr)";
  }else{
    top.querySelector('[data-page="admin"]')?.remove();
    top.style.gridTemplateColumns="repeat(4,1fr)";
  }
}
renderKits();renderCategories();renderProducts();renderCart();renderOrders();updateAccountButton();ensureAdminNav();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));

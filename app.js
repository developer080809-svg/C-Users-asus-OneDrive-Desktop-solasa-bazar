const defaultProducts=[
  {id:"toor",name:"కందిపప్పు",en:"Toor Dal",category:"Kirana & Dry Staples",emoji:"🫘",photo:"",unit:"kg",qty:[1,2,5,10,25],price:[140,135,130,125,120]},
  {id:"moong",name:"పెసరపప్పు",en:"Moong Dal",category:"Kirana & Dry Staples",emoji:"🫘",photo:"",unit:"kg",qty:[1,2,5,10,25],price:[155,150,145,140,135]},
  {id:"rice",name:"సన్న రకం బియ్యం",en:"Rice",category:"Kirana & Dry Staples",emoji:"🌾",photo:"",unit:"kg",qty:[5,10,25],price:[65,62,58]},
  {id:"oil",name:"సన్‌ఫ్లవర్ నూనె",en:"Sunflower Oil",category:"Kirana & Dry Staples",emoji:"🛢️",photo:"",unit:"L",qty:[1,2,5],price:[165,160,155]},
  {id:"jaggery",name:"తాజా బెల్లం",en:"Pure Jaggery",category:"Kirana & Dry Staples",emoji:"🍯",photo:"",unit:"kg",qty:[1,2,5,10],price:[85,82,78,75]},
  {id:"atta",name:"గోధుమపిండి",en:"Wheat Flour",category:"Kirana & Dry Staples",emoji:"🥣",photo:"",unit:"kg",qty:[1,5,10,25],price:[58,55,52,49]},
  {id:"mirchi",name:"గుంటూరు మిర్చి పౌడర్",en:"Chilli Powder",category:"Kirana & Dry Staples",emoji:"🌶️",photo:"",unit:"kg",qty:[1,2,5],price:[280,270,260]},
  {id:"detergent",name:"డిటర్జెంట్ పౌడర్",en:"Detergent Powder",category:"Home Cleaning & Laundry",emoji:"🧼",photo:"",unit:"pcs",qty:[1,3,5],price:[95,90,85]},
  {id:"soap",name:"సోప్",en:"Bathing Soap",category:"Personal Care & Toiletries",emoji:"🧼",photo:"",unit:"pcs",qty:[1,2,5,10],price:[45,88,210,400]},
  {id:"tomato",name:"టమాటోలు",en:"Tomatoes",category:"Sabzi & Phal (Produce)",emoji:"🍅",photo:"",unit:"kg",qty:[1,2,5,10],price:[20,38,90,175]}
];
const defaultKits=[
  {id:"small",name:"చిన్న కుటుంబ కిట్",desc:"2–3 మంది కుటుంబం",price:1999,emoji:"🧺",items:["కందిపప్పు 5kg","నూనె 5L","బెల్లం 2kg","పిండి 5kg","మసాలాలు"]},
  {id:"full",name:"పూర్తి కుటుంబ కిట్",desc:"4–6 మంది కుటుంబం",price:3499,emoji:"📦",items:["బియ్యం 25kg","పప్పులు 10kg","నూనె 10L","బెల్లం 5kg","పిండి 10kg"]}
];
let kits=JSON.parse(localStorage.getItem("solasa-kits")||"null")||defaultKits;
const savedProducts=JSON.parse(localStorage.getItem("solasa-products")||"null");
let products=(savedProducts||defaultProducts).map(p=>({
  ...p,
  category:{
    "పప్పులు":"Kirana & Dry Staples","బియ్యం":"Kirana & Dry Staples","నూనెలు":"Kirana & Dry Staples",
    "బెల్లం":"Kirana & Dry Staples","పిండ్లు":"Kirana & Dry Staples","మసాలాలు":"Kirana & Dry Staples",
    "క్లీనింగ్":"Home Cleaning & Laundry"
  }[p.category]||p.category,
  unit:({
    "పప్పులు":"Kirana & Dry Staples","బియ్యం":"Kirana & Dry Staples","నూనెలు":"Kirana & Dry Staples",
    "బెల్లం":"Kirana & Dry Staples","పిండ్లు":"Kirana & Dry Staples","మసాలాలు":"Kirana & Dry Staples",
    "క్లీనింగ్":"Home Cleaning & Laundry"
  }[p.category]||p.category)==="Sabzi & Phal (Produce)"?"kg":p.unit,
  basePrice:Number(p.basePrice??p.price?.[0]??0),
  autoCalculate:p.autoCalculate===true,
  discountEnabled:p.discountEnabled===true,
  discountPercent:Number(p.discountPercent||0)
}));
let cart=JSON.parse(localStorage.getItem("solasa-cart")||"[]");
let activeCategory="అన్నీ",selected={},adminTab="dashboard",loginRole="customer",customerAuthMode="login",language="te";
const categories=["అన్నీ","Kirana & Dry Staples","Fresh Dairy & Bakery","Sabzi & Phal (Produce)","Personal Care & Toiletries","Home Cleaning & Laundry"];
const categoryNames={
  "అన్నీ":["అన్నీ","All"],
  "Kirana & Dry Staples":["కిరాణా & పొడి వస్తువులు","Kirana & Dry Staples"],
  "Fresh Dairy & Bakery":["పాల ఉత్పత్తులు & బేకరీ","Fresh Dairy & Bakery"],
  "Sabzi & Phal (Produce)":["కూరగాయలు & పండ్లు","Sabzi & Phal (Produce)"],
  "Personal Care & Toiletries":["వ్యక్తిగత సంరక్షణ","Personal Care & Toiletries"],
  "Home Cleaning & Laundry":["ఇంటి శుభ్రత & లాండ్రీ","Home Cleaning & Laundry"]
};
const categoryImages={
  "అన్నీ":{src:"icons/category-all.jpg",emoji:"🛒"},
  "Kirana & Dry Staples":{src:"icons/category-kirana.jpg",emoji:"🌾"},
  "Fresh Dairy & Bakery":{src:"icons/category-dairy.jpg",emoji:"🥛"},
  "Sabzi & Phal (Produce)":{src:"icons/category-produce.jpg",emoji:"🥬"},
  "Personal Care & Toiletries":{src:"icons/category-personal.jpg",emoji:"🧴"},
  "Home Cleaning & Laundry":{src:"icons/category-cleaning.jpg",emoji:"🧹"}
};
function categoryLabel(c){return language==="te"?categoryNames[c]?.[0]||c:categoryNames[c]?.[1]||c}

function money(n){return "₹"+Number(n||0).toLocaleString("en-IN")}
function saveCart(){localStorage.setItem("solasa-cart",JSON.stringify(cart))}
function saveProducts(){localStorage.setItem("solasa-products",JSON.stringify(products))}
function saveKits(){localStorage.setItem("solasa-kits",JSON.stringify(kits))}
async function loadSupabaseCatalog(){
  if(!window.solasaSupabase)return;
  try{
    const [{data:remoteProducts,error:productError},{data:remoteKits,error:kitError}] = await Promise.all([
      window.solasaSupabase.from("products").select("*").eq("is_active",true),
      window.solasaSupabase.from("kits").select("*").eq("is_active",true)
    ]);
    if(!productError&&Array.isArray(remoteProducts)&&remoteProducts.length){
      products=remoteProducts.map(p=>({
        id:p.id,name:p.name,en:p.en||p.name,category:p.category,emoji:p.emoji||"🛒",photo:p.photo||"",
        unit:p.unit||"kg",qty:(p.qty||[]).map(Number),price:(p.price||[]).map(Number),
        basePrice:Number(p.base_price||p.price?.[0]||0),autoCalculate:p.auto_calculate===true,
        discountEnabled:p.discount_enabled===true,discountPercent:Number(p.discount_percent||0)
      }));
      saveProducts();
    }
    if(!kitError&&Array.isArray(remoteKits)&&remoteKits.length){
      kits=remoteKits.map(k=>({id:k.id,name:k.name,desc:k.description||"",price:Number(k.price||0),emoji:k.emoji||"🧺",items:k.items||[]}));
      saveKits();
    }
    renderKits();renderCategories();renderProducts();
  }catch(error){
    console.warn("Supabase catalog unavailable; using local catalog.",error);
  }
}
async function loadSupabaseOrders(){
  if(!window.solasaSupabase)return;
  const {data:{session}}=await window.solasaSupabase.auth.getSession();
  if(!session)return;
  let query=window.solasaSupabase.from("orders").select("*").order("created_at",{ascending:false});
  const {data,error}=await query;
  if(error){console.warn("Supabase orders unavailable",error);return}
  if(Array.isArray(data)){
    const remote=data.map(o=>({
      id:o.order_number,uuid:o.id,date:o.created_at?.slice(0,10)||"",displayDate:o.created_at?new Date(o.created_at).toLocaleDateString("en-IN"):"",
      total:Number(o.total||0),items:(o.items||[]).map(i=>i.name+" × "+(i.count||1)),status:o.status||"Ordered",
      paymentMethod:o.payment_method||"COD",paymentStatus:o.payment_status||"Due"
    }));
    if(remote.length){localStorage.setItem("solasa-orders",JSON.stringify(remote));renderOrders();renderAccount()}
  }
}
async function saveAddressPrompt(){
  if(!window.solasaSupabase)return toast("Supabase configuration లేదు");
  const {data:{session}}=await window.solasaSupabase.auth.getSession();
  if(!session)return toast("Address save చేయడానికి లాగిన్ అవండి");
  const address=prompt(language==="te"?"డెలివరీ చిరునామా:":"Delivery address:");
  if(!address?.trim())return;
  const phone=prompt(language==="te"?"చిరునామా ఫోన్:":"Address phone:");
  const {error}=await window.solasaSupabase.from("addresses").insert({user_id:session.user.id,label:"Home",address:address.trim(),phone:phone?.trim()||null});
  if(error)toast("Address save failed: "+error.message);else toast(language==="te"?"చిరునామా సేవ్ అయింది":"Address saved");
}
function toast(text){const el=document.getElementById("toast");el.textContent=text;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),1800)}
function session(){return JSON.parse(sessionStorage.getItem("solasa-session")||"null")}
function getOrders(){const saved=JSON.parse(localStorage.getItem("solasa-orders")||"[]");return saved.length?saved:[{id:"SB482719",date:new Date().toLocaleDateString("en-CA"),displayDate:"18/12/2026",total:2450,items:["నెలసరి కిరాణా","నూనె 5L","కందిపప్పు 5kg"],status:"Delivered",paymentMethod:"COD",paymentStatus:"Paid"}]}
function saveOrders(orders){localStorage.setItem("solasa-orders",JSON.stringify(orders))}

function renderKits(){
  document.getElementById("kits").innerHTML=kits.map((k,i)=>`<article class="kit ${i?'featured':''}">
    <div>${k.emoji}</div><h3>${k.name}</h3><p>${k.desc}</p><p>${k.items.join(" • ")}</p><strong>${money(k.price)}</strong>
    <button onclick="addKit('${k.id}')">${language==="te"?"కార్ట్‌లో జోడించు":"Add to cart"}</button></article>`).join("");
}
function renderCategories(){
  document.getElementById("categories").innerHTML=categories.map(c=>{
    const image=categoryImages[c];
    const picture=image?`<img class="category-photo" src="${image.src}" alt="" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'"><span class="category-fallback">${image.emoji}</span>`:"";
    return `<button class="category ${image?"category-picture":"category-text"} ${c===activeCategory?'active':''}" onclick="setCategory('${c}')">${picture}<span>${categoryLabel(c)}</span></button>`;
  }).join("");
}
function setCategory(c){activeCategory=c;renderCategories();renderProducts()}
function photoHTML(p){
  return p.photo?`<img src="${p.photo}" alt="${p.name}">`:`<span>${p.emoji||"🛒"}</span>`;
}
function quantityConfig(p){
  const isLiter=/^l$/i.test(p.unit);
  const isPiece=/^(pcs?|pieces?|nos?)$/i.test(p.unit);
  const isProduce=p.category==="Sabzi & Phal (Produce)";
  const configuredMaximum=Math.max(...(p.qty||[]));
  return isPiece?{step:1,min:1,max:configuredMaximum}:isProduce&&/^kg$/i.test(p.unit)?{step:1,min:1,max:configuredMaximum}:isLiter?{step:.25,min:.25,max:configuredMaximum}:{step:.05,min:.05,max:configuredMaximum};
}
function formatQuantity(q,p){
  const isLiter=/^l$/i.test(p.unit);
  const isPiece=/^(pcs?|pieces?|nos?)$/i.test(p.unit);
  if(isLiter)return `${Math.round(q*1000)} ml (${Number(q.toFixed(2))} L)`;
  if(isPiece)return `${Number(q)} pcs`;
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
  const isPiece=/^(pcs?|pieces?|nos?)$/i.test(p.unit);
  const isProduce=p.category==="Sabzi & Phal (Produce)";
  const step=isPiece?1:isProduce&&/^kg$/i.test(p.unit)?1:isLiter?.25:.05;
  const value=isLiter?Number(q.toFixed(2)):Number(q.toFixed(2));
  return `<div class="quantity-entry"><input id="quantity-${p.id}" type="number" min="${step}" max="${p.qty.length?Math.max(...p.qty):0}" step="${step}" value="${value}" onchange="setTypedQuantity('${p.id}',this.value)" aria-label="Set ${p.name} quantity"><span>${isPiece?"pcs":isLiter?"Litre":"kg"} · ${isPiece?"1 piece":isProduce&&/^kg$/i.test(p.unit)?"1 kg":isLiter?"250 ml":"50 g"} steps</span></div>`;
}
function productPrice(p,q){
  if(p.autoCalculate&&Number(p.basePrice)>0){
    const discount=p.discountEnabled?Math.min(100,Math.max(0,Number(p.discountPercent)||0)):0;
    return Number(p.basePrice)*q*(1-discount/100);
  }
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
function originalProductPrice(p,q){
  return p.autoCalculate&&Number(p.basePrice)>0?Number(p.basePrice)*q:0;
}
function productPriceHTML(p,q){
  const finalPrice=Math.round(productPrice(p,q));
  const original=Math.round(originalProductPrice(p,q));
  const hasDiscount=p.autoCalculate&&p.discountEnabled&&Number(p.discountPercent)>0&&original>finalPrice;
  return hasDiscount?`<span><del>${money(original)}</del> <strong>${money(finalPrice)}</strong></span>`:`<strong>${money(finalPrice)}</strong>`;
}
function renderProducts(){
  const list=activeCategory==="అన్నీ"?products:products.filter(p=>p.category===activeCategory);
  document.getElementById("products").innerHTML=list.length?list.map(p=>{
    const cfg=quantityConfig(p),chosen=selected[p.id]??Math.min(p.qty[0],cfg.max);
    const name=language==="en"?p.en:p.name;
    const maxLabel=/^(pcs?|pieces?|nos?)$/i.test(p.unit)?`${Number(cfg.max)} pcs`:/^l$/i.test(p.unit)?`${Number(cfg.max)} L`:`${Number(cfg.max)} kg`;
    const fill=Math.max(0,Math.min(100,(chosen/cfg.max)*100));
    return `<article class="product"><div class="product-emoji">${photoHTML(p)}</div><h3>${name}</h3>
      <div class="product-meta">${categoryLabel(p.category)}</div>
      <div class="quantity-scale"><button onclick="changeQuantity('${p.id}',-${cfg.step})" type="button" aria-label="Decrease quantity">−</button>
      <div class="quantity-scaling" id="quantity-scaling-${p.id}">
        <div class="quantity-scale-header"><span>0</span><strong id="quantity-status-${p.id}">${formatQuantity(chosen,p)}</strong><span>${maxLabel}</span></div>
        <input class="quantity-range" type="range" min="${cfg.min}" max="${cfg.max}" step="${cfg.step}" value="${chosen}" style="--fill:${fill}%"
          oninput="setBarQuantity('${p.id}',Number(this.value))" aria-label="${name} quantity">
        <div class="quantity-scale-footer"><span id="quantity-percent-${p.id}">${Math.round(fill)}%</span><span id="quantity-readout-${p.id}">${formatQuantity(chosen,p)}</span><span>${maxLabel}</span></div>
        ${quantityEntry(p,chosen)}
      </div>
      <button onclick="changeQuantity('${p.id}',${cfg.step})" type="button" aria-label="Increase quantity">+</button></div>
      <div class="product-price">${productPriceHTML(p,chosen)}<button onclick="addProduct('${p.id}')" aria-label="Add ${name}">+</button></div></article>`;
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
    const priceWrap=card.querySelector(".product-price");if(priceWrap){
      const button=priceWrap.querySelector("button");
      priceWrap.innerHTML=productPriceHTML(p,q)+(button?button.outerHTML:"");
    }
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
  document.getElementById("cartSummary").innerHTML=cart.length?`<div class="cart-summary-row"><span>${language==="te"?"ఉత్పత్తుల మొత్తం":"Products total"}</span><strong>${money(cartTotal())}</strong></div><div class="cart-summary-row"><span>${language==="te"?"డెలివరీ":"Delivery"}</span><strong>${language==="te"?"అంగడికి తర్వాత":"After confirmation"}</strong></div><button class="checkout" onclick="checkout()">${language==="te"?"ఆర్డర్ చేయండి • COD":"Place order • COD"}</button>`:"";
}
async function checkout(){
  if(!cart.length)return;
  const orders=getOrders();
  const now=new Date();
  const orderNumber="SB"+now.getTime().toString().slice(-6);
  const localOrder={id:orderNumber,date:now.toLocaleDateString("en-CA"),displayDate:now.toLocaleDateString("en-IN"),total:cartTotal(),items:cart.map(x=>x.name+" × "+x.count),status:"Ordered",paymentMethod:"COD",paymentStatus:"Due"};
  if(window.solasaSupabase){
    const auth=await window.solasaSupabase.auth.getUser();
    const userId=auth.data?.user?.id||null;
    const {data:remoteOrder,error}=await window.solasaSupabase.from("orders").insert({
      order_number:orderNumber,user_id:userId,items:cart.map(x=>({name:x.name,quantity:x.qty,unit:x.unit,count:x.count,price:x.price})),
      total:cartTotal(),status:"Ordered",payment_method:"COD",payment_status:"Due"
    }).select("id").single();
    if(error){
      console.warn("Supabase order insert failed",error);
      toast("Remote order failed; saved locally");
    }else if(remoteOrder?.id){
      const rows=cart.map(x=>({order_id:remoteOrder.id,product_id:x.id||null,name:x.name,quantity:Number(x.qty)||0,unit:x.unit||null,price:Number(x.price)||0,count:Number(x.count)||1}));
      const {error:itemError}=await window.solasaSupabase.from("order_items").insert(rows);
      if(itemError)console.warn("Supabase order items insert failed",itemError);
      await window.solasaSupabase.from("payment_transactions").insert({order_id:remoteOrder.id,provider:"COD",amount:cartTotal(),status:"Due"});
    }
  }
  orders.unshift(localOrder);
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
    content.innerHTML=`<div class="account-card"><div class="account-profile"><div class="account-avatar">👤</div><div><strong>${language==="te"?"అతిథి ఖాతా":"Guest Account"}</strong><small>${language==="te"?"ఆర్డర్లు & బిల్లులు చూడటానికి లాగిన్ అవండి":"Login to view orders and bills"}</small></div></div><div class="account-actions"><button class="primary-action" type="button" onclick="openLogin('customer')">${language==="te"?"కస్టమర్ లాగిన్":"Customer Login"}</button><button class="secondary-action" type="button" onclick="openLogin('admin')">${language==="te"?"అడ్మిన్ లాగిన్":"Admin Login"}</button></div></div>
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
  const en=language==="en";
  return `<div class="account-menu">
    <button type="button" onclick="navigate('orders')"><span>📦</span><strong>${en?"My Orders":"నా ఆర్డర్లు"}</strong><small>${en?"Track and return orders":"ఆర్డర్లను ట్రాక్ చేయండి"}</small></button>
    <button type="button" onclick="navigate('orders')"><span>🧾</span><strong>${en?"Bills & Payments":"బిల్లులు & చెల్లింపులు"}</strong><small>${en?"Invoices and payment status":"ఇన్వాయిస్ & చెల్లింపు స్థితి"}</small></button>
    <button type="button" onclick="saveAddressPrompt()"><span>📍</span><strong>${en?"Saved Addresses":"సేవ్ చేసిన చిరునామాలు"}</strong><small>${en?"Delivery locations":"డెలివరీ చిరునామాలు"}</small></button>
    <button type="button"><span>💳</span><strong>${en?"Payment Methods":"చెల్లింపు విధానాలు"}</strong><small>${en?"COD, UPI and cards":"COD, UPI & కార్డులు"}</small></button>${adminAction}
  </div><div class="account-support"><button type="button">${en?"Help Centre":"సహాయ కేంద్రం"}</button><button type="button">${en?"About Solasa Bazar":"సోలస బజార్ గురించి"}</button>${role==="customer"?`<button type="button" onclick="logoutAccount()">${en?"Logout":"లాగౌట్"}</button>`:''}</div>`;
}
async function logoutAccount(){if(window.solasaSupabase)await window.solasaSupabase.auth.signOut();sessionStorage.removeItem("solasa-session");updateAccountButton();ensureAdminNav();renderAccount();navigate("account");toast("లాగౌట్ అయింది")}
function openLogin(role){
  loginRole=role||"customer";
  const modal=document.getElementById("loginModal"),tabs=modal.querySelectorAll("[data-role]");
  tabs.forEach(b=>b.classList.toggle("active",b.dataset.role===loginRole));
  modal.classList.toggle("admin-login",loginRole==="admin");
  const customerAuthTabs=document.getElementById("customerAuthTabs");
  customerAuthTabs.hidden=loginRole==="admin";
  customerAuthTabs.style.display=loginRole==="admin"?"none":"flex";
  document.getElementById("customerCreateFields").hidden=loginRole==="admin"||customerAuthMode!=="create";
  document.getElementById("loginIdentity").value="";
  document.getElementById("loginPassword").value="";
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");
  document.getElementById("loginIdentity").placeholder=loginRole==="admin"?"admin@example.com":"9876543210";
  document.getElementById("loginIdentityLabel").textContent=loginRole==="admin"?"అడ్మిన్ ఇమెయిల్":"మొబైల్ నెంబర్";
  document.querySelector(".login-submit").textContent=loginRole==="admin"?"Admin Login":customerAuthMode==="create"?"Create Account":"Login";
}
function closeLogin(){const m=document.getElementById("loginModal");m.classList.remove("open");m.setAttribute("aria-hidden","true")}
function updateAccountButton(){const s=session();document.getElementById("accountButton").textContent=s?s.role==="admin"?"అడ్మిన్":"ఖాతా":"లాగిన్"}
document.getElementById("loginForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const identity=document.getElementById("loginIdentity").value.trim(),password=document.getElementById("loginPassword").value;
  const submit=document.querySelector(".login-submit");
  const resetSubmit=()=>{
    submit.disabled=false;submit.removeAttribute("aria-busy");
    submit.textContent=loginRole==="admin"?"Admin Login":customerAuthMode==="create"?"Create Account":"Login";
  };
  if(password.length<6){toast("Password కనీసం 6 characters ఉండాలి");return}
  if(!window.solasaSupabase){toast("Supabase configuration లేదు");return}
  submit.disabled=true;
  submit.setAttribute("aria-busy","true");
  submit.textContent="Please wait...";
  let credentials;
  if(loginRole==="admin"){
    if(!identity.includes("@")){resetSubmit();toast("Admin email ఇవ్వండి");return}
    credentials={email:identity,password};
  }else{
    if(!/^\d{10}$/.test(identity)){resetSubmit();toast("10 అంకెల మొబైల్ నెంబర్ ఇవ్వండి");return}
    credentials={phone:`+91${identity}`,password};
  }
  let data,error;
  if(loginRole==="customer"&&customerAuthMode==="create"){
    const name=document.getElementById("customerName").value.trim();
    const address=document.getElementById("customerAddress").value.trim();
    if(!name||!address){resetSubmit();toast("పేరు మరియు చిరునామా ఇవ్వండి");return}
    try{
      const signUp=await window.solasaSupabase.auth.signUp({...credentials,options:{data:{phone:"+91"+identity,name,address}}});
      data=signUp.data;error=signUp.error;
      if(!error&&!signUp.data?.session&&signUp.data?.user){
        resetSubmit();
        toast("Phone confirmation enabled. OTP-free mode requires Phone confirmation off in Supabase.");
        return;
      }
    }catch(authError){
      resetSubmit();toast(authError?.message||"Account create failed");return;
    }
  }else{
    try{
      const signIn=await window.solasaSupabase.auth.signInWithPassword(credentials);
      data=signIn.data;error=signIn.error;
    }catch(authError){
      resetSubmit();toast(authError?.message||"Login failed");return;
    }
  }
  resetSubmit();
  if(error){toast(error.message);return}
  const user=data?.user||data?.session?.user;
  if(!user){toast("Email confirmation కావచ్చు");return}
  if(loginRole==="customer"&&customerAuthMode==="create"){
    const name=document.getElementById("customerName").value.trim();
    const address=document.getElementById("customerAddress").value.trim();
    const profileResult=await window.solasaSupabase.from("profiles").upsert({id:user.id,name,phone:"+91"+identity,address},{onConflict:"id"});
    if(profileResult.error)console.warn("Profile save failed",profileResult.error);
    const addressResult=await window.solasaSupabase.from("addresses").insert({user_id:user.id,label:"Home",address,phone:"+91"+identity,is_default:true});
    if(addressResult.error)console.warn("Address save failed",addressResult.error);
  }
  let role="customer";
  const roleResult=await window.solasaSupabase.rpc("is_admin");
  if(roleResult.error)console.warn("is_admin RPC unavailable",roleResult.error);
  if(!roleResult.error&&roleResult.data===true)role="admin";
  if(loginRole==="admin"&&role==="customer"){
    const adminEmail=(identity||"").trim().toLowerCase();
    if(adminEmail==="developer080809@gmail.com"){
      toast("Signed in, but admin role RPC is not granted");
    }
  }
  sessionStorage.setItem("solasa-session",JSON.stringify({role,identity}));
  closeLogin();updateAccountButton();toast(role==="admin"?"అడ్మిన్ లాగిన్ విజయవంతం":"లాగిన్ విజయవంతం");
  if(role==="admin")navigate("admin");
  else{renderAccount();loadSupabaseOrders()}
});
document.getElementById("accountButton").addEventListener("click",()=>{const s=session();if(s?.role==="admin"){navigate("admin")}else if(s){navigate("account")}else openLogin("customer")});
document.getElementById("closeLogin").addEventListener("click",closeLogin);
document.querySelectorAll("[data-role]").forEach(b=>b.addEventListener("click",()=>openLogin(b.dataset.role)));
document.getElementById("loginModal").addEventListener("click",e=>{
  if(e.target===e.currentTarget)closeLogin();
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&document.getElementById("loginModal").classList.contains("open"))closeLogin();
});
document.querySelectorAll("[data-auth-mode]").forEach(b=>b.addEventListener("click",()=>{
  if(loginRole==="admin")return;
  customerAuthMode=b.dataset.authMode;
  document.querySelectorAll("[data-auth-mode]").forEach(x=>x.classList.toggle("active",x===b));
  document.getElementById("customerCreateFields").hidden=customerAuthMode!=="create";
  document.querySelector(".login-submit").textContent=customerAuthMode==="create"?"Create Account":"Login";
}));

const translations={
  te:{login:"లాగిన్",account:"ఖాతా",shop:"అంగడి",cart:"కార్ట్",orders:"ఆర్డర్లు"},
  en:{login:"Login",account:"Account",shop:"Shop",cart:"Cart",orders:"My Orders"}
};
const pageTranslations={
  te:{brand:"సోలస బజార్",tagline:"మీ గ్రామీణ నెలసరి అంగడి",heroEyebrow:"నేరుగా మీ ఇంటికే",heroTitle:"నెలసరి సరుకులు<br>పట్టణ ధరలకే",kitEyebrow:"మొత్తం కుటుంబం కోసం",kitsTitle:"నెలసరి కిట్స్",repeatTitle:"గత నెల ఆర్డర్ మళ్లీ?",repeatText:"మీ గత కటకల జాబితాను గుర్తుంచుకున్నాం",repeatButton:"మళ్లీ ఆర్డర్",productsTitle:"సరుకులు",phoneTitle:"ఫోన్లో చెప్పాలనుకుంటున్నారా?",phoneText:"సరుకుల లిస్ట్ ఫోటో పంపండి లేదా నేరుగా కాల్ చేయండి.",call:"కాల్ చేయండి",cartEyebrow:"మీ ఎంపికలు",cartTitle:"కార్ట్",ordersEyebrow:"చరిత్ర & బిల్లులు",ordersTitle:"నా ఆర్డర్లు",accountTitle:"నా ఖాతా"},
  en:{brand:"Solasa Bazar",tagline:"Your village monthly store",heroEyebrow:"Delivered to your home",heroTitle:"Monthly groceries<br>at city prices",kitEyebrow:"For the whole family",kitsTitle:"Monthly kits",repeatTitle:"Repeat last month's order?",repeatText:"We remembered your previous grocery list",repeatButton:"Repeat order",productsTitle:"Products",phoneTitle:"Want to order by phone?",phoneText:"Send a photo of your grocery list or call directly.",call:"Call now",cartEyebrow:"Your selections",cartTitle:"Cart",ordersEyebrow:"History & bills",ordersTitle:"My Orders",accountTitle:"My Account"}
};
function applyLanguage(){
  document.documentElement.lang=language==="te"?"te":"en";
  document.getElementById("languageButton").textContent=language==="te"?"తెలుగు / En":"Telugu / EN";
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n,value=pageTranslations[language][key];
    if(value!==undefined)el.innerHTML=value;
  });
  const adminLabels={te:{dashboard:"డాష్‌బోర్డ్",products:"సరుకులు",kits:"కిట్స్",orders:"ఆర్డర్లు",payments:"చెల్లింపులు"},en:{dashboard:"Dashboard",products:"Products",kits:"Kits",orders:"Orders",payments:"Payments"}};
  document.querySelectorAll("[data-i18n-admin]").forEach(el=>{el.textContent=adminLabels[language][el.dataset.i18nAdmin]});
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
  renderKits();renderCategories();renderProducts();renderCart();renderOrders();renderAccount();
  if(document.getElementById("adminPage").classList.contains("active"))renderAdmin();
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
  else if(adminTab==="kits")renderAdminKits(content);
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
    <label>Unit (kg/L/pcs)<br><input name="unit" value="kg" required></label><label>Quantities (comma)<br><input name="qty" value="1,2,5" required></label>
    <label>Manual prices (comma)<br><input name="price" value="100,95,90"></label>
    <label>Base price / unit<br><input name="basePrice" type="number" min="0" step="0.01" value="100"></label>
    <label class="check-field"><input name="autoCalculate" type="checkbox"> Auto-calculate prices</label>
    <label class="check-field"><input name="discountEnabled" type="checkbox"> Allow discount</label>
    <label>Discount %<br><input name="discountPercent" type="number" min="0" max="100" step="0.1" value="0"></label>
    <label class="span-two">ఫోటో URL<br><input name="photo" placeholder="https://..."></label>
    <label class="span-two">Emoji (backup)<br><input name="emoji" value="🛒"></label><button type="submit">సరుకును సేవ్ చేయి</button></form></div>
    <div class="admin-panel"><h3>సరుకుల జాబితా</h3><div style="overflow-x:auto"><table class="admin-table"><thead><tr><th>ఫోటో</th><th>పేరు</th><th>విలువలు</th><th>చర్య</th></tr></thead><tbody>${products.map(p=>`<tr><td>${p.photo?`<img src="${p.photo}" alt="">`:p.emoji||"🛒"}</td><td>${p.name}<br><small>${p.en}</small></td><td>${p.qty.map((q,i)=>`${q}${p.unit}: ${money(p.price[i])}`).join("<br>")}</td><td><button class="table-action" onclick="editProduct('${p.id}')">Edit</button><button class="table-action" onclick="deleteProduct('${p.id}')">Delete</button></td></tr>`).join("")}</tbody></table></div></div>`;
  document.getElementById("productForm").addEventListener("submit",saveProductForm);
}
async function saveProductForm(e){
  e.preventDefault();const f=new FormData(e.target),id=f.get("id"),qty=f.get("qty").split(",").map(Number);
  const autoCalculate=f.has("autoCalculate"),discountEnabled=f.has("discountEnabled"),basePrice=Number(f.get("basePrice")),discountPercent=Number(f.get("discountPercent")||0);
  const manualPrices=f.get("price").split(",").map(Number).filter(n=>Number.isFinite(n));
  if(qty.some(n=>!Number.isFinite(n)||n<=0)||discountPercent<0||discountPercent>100){toast("Quantities లేదా discount విలువ సరైనది కాదు");return}
  let prices=manualPrices;
  if(autoCalculate){
    if(basePrice<=0){toast("Base price ఇవ్వండి");return}
    prices=qty.map(q=>Math.round(basePrice*q*(1-(discountEnabled?discountPercent:0)/100)));
  }else if(qty.length!==manualPrices.length){toast("Quantities మరియు prices సంఖ్యలు సరిపోలాలి");return}
  const data={id:id||"p"+Date.now(),name:f.get("name").trim(),en:f.get("en").trim(),category:f.get("category"),emoji:f.get("emoji"),photo:f.get("photo").trim(),unit:f.get("unit").trim(),qty,price:prices,basePrice,autoCalculate,discountEnabled,discountPercent};
  if(id){const i=products.findIndex(p=>p.id===id);products[i]=data}else products.push(data);
  if(window.solasaSupabase){
    const {error}=await window.solasaSupabase.from("products").upsert({
      id:data.id,name:data.name,en:data.en,category:data.category,emoji:data.emoji,photo:data.photo,unit:data.unit,
      qty:data.qty,price:data.price,base_price:data.basePrice,auto_calculate:data.autoCalculate,
      discount_enabled:data.discountEnabled,discount_percent:data.discountPercent,is_active:true
    });
    if(error){toast("Supabase save failed: "+error.message);return}
  }
  saveProducts();renderAdminProducts(document.getElementById("adminContent"));renderProducts();renderCategories();toast("సరుకులు సేవ్ అయ్యాయి");
}
function editProduct(id){const p=products.find(x=>x.id===id),f=document.getElementById("productForm");if(!p||!f)return;["id","name","en","unit","photo","emoji","basePrice","discountPercent"].forEach(k=>f.elements[k].value=k==="id"?p.id:p[k]||"");f.elements.category.value=p.category;f.elements.qty.value=p.qty.join(",");f.elements.price.value=p.price.join(",");f.elements.autoCalculate.checked=p.autoCalculate===true;f.elements.discountEnabled.checked=p.discountEnabled===true;f.scrollIntoView({behavior:"smooth"})}
async function deleteProduct(id){if(!confirm("ఈ సరుకును delete చేయాలా?"))return;if(window.solasaSupabase){const {error}=await window.solasaSupabase.from("products").delete().eq("id",id);if(error){toast("Delete failed: "+error.message);return}}products=products.filter(p=>p.id!==id);saveProducts();renderAdmin();renderProducts();toast("సరుకు తొలగించబడింది")}
function renderAdminKits(content){
  content.innerHTML=`<div class="admin-panel"><h3>కిట్ జోడించు / మార్చు</h3><form class="product-form" id="kitForm">
    <input type="hidden" name="id">
    <label>కిట్ పేరు<br><input name="name" required></label>
    <label>Emoji<br><input name="emoji" value="🧺" required></label>
    <label class="span-two">వివరణ<br><input name="desc" required></label>
    <label>ధర (₹)<br><input name="price" type="number" min="0" step="1" required></label>
    <label>Items (comma separated)<br><input name="items" placeholder="Rice 25kg, Oil 10L" required></label>
    <button type="submit">కిట్‌ను సేవ్ చేయి</button></form></div>
    <div class="admin-panel"><h3>కిట్స్</h3>${kits.map(k=>`<div class="order-admin-row"><strong>${k.emoji} ${k.name}</strong> — ${money(k.price)}<br><small>${k.desc}</small><br><small>${k.items.join(" • ")}</small><br><button class="table-action" type="button" onclick="editKit('${k.id}')">Edit</button><button class="table-action" type="button" onclick="deleteKit('${k.id}')">Delete</button></div>`).join("")||'<div class="empty">కిట్స్ లేవు</div>'}</div>`;
  document.getElementById("kitForm").addEventListener("submit",saveKitForm);
}
async function saveKitForm(e){
  e.preventDefault();
  const f=new FormData(e.target),id=f.get("id"),price=Number(f.get("price"));
  const items=f.get("items").split(",").map(x=>x.trim()).filter(Boolean);
  if(!Number.isFinite(price)||price<0||!items.length){toast("కిట్ వివరాలు సరైనవి కాదు");return}
  const data={id:id||"kit-"+Date.now(),name:f.get("name").trim(),desc:f.get("desc").trim(),price,emoji:f.get("emoji").trim(),items};
  if(id){const i=kits.findIndex(k=>k.id===id);if(i>=0)kits[i]=data}else kits.push(data);
  if(window.solasaSupabase){const {error}=await window.solasaSupabase.from("kits").upsert({id:data.id,name:data.name,description:data.desc,price:data.price,emoji:data.emoji,items:data.items,is_active:true});if(error){toast("Supabase save failed: "+error.message);return}}
  saveKits();renderKits();renderAdmin();toast("కిట్ సేవ్ అయ్యింది");
}
function editKit(id){
  const k=kits.find(x=>x.id===id),f=document.getElementById("kitForm");
  if(!k||!f)return;
  f.elements.id.value=k.id;f.elements.name.value=k.name;f.elements.desc.value=k.desc;
  f.elements.price.value=k.price;f.elements.emoji.value=k.emoji;f.elements.items.value=k.items.join(", ");
  f.scrollIntoView({behavior:"smooth"});
}
async function deleteKit(id){
  if(!confirm("ఈ కిట్‌ను delete చేయాలా?"))return;
  if(window.solasaSupabase){const {error}=await window.solasaSupabase.from("kits").delete().eq("id",id);if(error){toast("Delete failed: "+error.message);return}}
  kits=kits.filter(k=>k.id!==id);saveKits();renderKits();renderAdmin();toast("కిట్ తొలగించబడింది");
}
function renderAdminOrders(content){
  const orders=getOrders();
  content.innerHTML=`<div class="admin-panel"><h3>ఆర్డర్ స్థితులు</h3>${orders.map(o=>`<div class="order-admin-row"><strong>#${o.id}</strong> • ${money(o.total)} • ${o.displayDate||o.date}<br>
    <select onchange="updateOrder('${o.id}','status',this.value)">${["Ordered","Packed","Out for delivery","Delivered","Cancelled"].map(s=>`<option ${o.status===s?"selected":""}>${s}</option>`).join("")}</select>
    <select onchange="updateOrder('${o.id}','paymentMethod',this.value)">${["COD","UPI","Cash"].map(s=>`<option ${(o.paymentMethod||"COD")===s?"selected":""}>${s}</option>`).join("")}</select>
    <select onchange="updateOrder('${o.id}','paymentStatus',this.value)">${["Due","Paid","Refunded"].map(s=>`<option ${o.paymentStatus===s?"selected":""}>${s}</option>`).join("")}</select></div>`).join("")||'<div class="empty">ఆర్డర్లు లేవు</div>'}</div>`;
}
async function updateOrder(id,field,value){
  const orders=getOrders(),o=orders.find(x=>x.id===id);if(!o)return;
  o[field]=value;saveOrders(orders);renderOrders();renderAdmin();
  if(window.solasaSupabase){
    const column=field==="status"?"status":field==="paymentMethod"?"payment_method":"payment_status";
    const {error}=await window.solasaSupabase.from("orders").update({[column]:value}).eq("order_number",id);
    if(error)toast("Remote update failed: "+error.message);else toast("ఆర్డర్ నవీకరించబడింది");
  }
}
function renderAdminPayments(content){
  const orders=getOrders();
  content.innerHTML=`<div class="admin-panel"><h3>చెల్లింపు నిర్వహణ</h3><table class="admin-table"><thead><tr><th>ఆర్డర్</th><th>మొత్తం</th><th>Method</th><th>Status</th><th>Action</th></tr></thead><tbody>${orders.map(o=>`<tr><td>#${o.id}</td><td>${money(o.total)}</td><td>${o.paymentMethod||"COD"}</td><td class="${o.paymentStatus==="Paid"?"payment-paid":"payment-due"}">${o.paymentStatus||"Due"}</td><td><select onchange="updateOrder('${o.id}','paymentStatus',this.value)">${["Due","Paid","Refunded"].map(s=>`<option ${o.paymentStatus===s?"selected":""}>${s}</option>`).join("")}</select></td></tr>`).join("")}</tbody></table></div>`;
}

document.querySelectorAll(".nav-item").forEach(el=>el.addEventListener("click",()=>navigate(el.dataset.page)));
document.getElementById("repeatOrder").addEventListener("click",repeatLastOrder);
document.getElementById("adminLogout").addEventListener("click",async()=>{if(window.solasaSupabase)await window.solasaSupabase.auth.signOut();sessionStorage.removeItem("solasa-session");updateAccountButton();navigate("shop");toast("లాగౌట్ అయింది")});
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
async function syncSupabaseSession(){
  if(!window.solasaSupabase)return;
  const sessionResult=await window.solasaSupabase.auth.getSession();
  const session=sessionResult.data?.session;
  if(!session){updateAccountButton();ensureAdminNav();return}
  const {data:isAdmin,error}=await window.solasaSupabase.rpc("is_admin");
  const role=!error&&isAdmin===true?"admin":"customer";
  sessionStorage.setItem("solasa-session",JSON.stringify({role,identity:session.user.email||session.user.phone||"User"}));
  updateAccountButton();ensureAdminNav();renderAccount();loadSupabaseOrders();
}
if(window.solasaSupabase)window.solasaSupabase.auth.onAuthStateChange((_event,_session)=>syncSupabaseSession());
renderKits();renderCategories();renderProducts();renderCart();renderOrders();updateAccountButton();ensureAdminNav();loadSupabaseCatalog();syncSupabaseSession();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));

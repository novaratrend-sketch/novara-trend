// Demonstration catalogue. Replace these products/prices with confirmed supplier information.
const PRODUCTS = [
 {id:"watch",name:"Everyday Smart Watch",category:"Tech",price:249,icon:"⌚",description:"A clean everyday tech accessory."},
 {id:"headphones",name:"Wireless Headphones",category:"Tech",price:189,icon:"🎧",description:"Wireless audio for daily listening."},
 {id:"bag",name:"Minimal Everyday Bag",category:"Accessories",price:159,icon:"👜",description:"A versatile carry-all for daily use."},
 {id:"diffuser",name:"Home Aroma Diffuser",category:"Home",price:129,icon:"♨️",description:"A simple touch for your space."}
];
let cart = [];
const money = n => "GH₵" + Number(n).toFixed(2);
const productsEl=document.getElementById("products"), cartPanel=document.getElementById("cart-panel"), overlay=document.getElementById("overlay");
document.getElementById("year").textContent=new Date().getFullYear();
function renderProducts(category="All"){
 productsEl.innerHTML="";
 PRODUCTS.filter(p=>category==="All"||p.category===category).forEach(p=>{
  const el=document.createElement("article");el.className="product-card";
  el.innerHTML=`<div class="product-art" aria-hidden="true">${p.icon}</div><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><strong>${money(p.price)}</strong><button class="add-button" data-add="${p.id}">Add to bag</button></div>`;
  productsEl.appendChild(el);
 });
}
function renderCart(){
 document.getElementById("cart-count").textContent=cart.reduce((s,x)=>s+x.qty,0);
 const el=document.getElementById("cart-items");el.innerHTML="";
 if(!cart.length)el.innerHTML='<p class="small">Your bag is empty.</p>';
 cart.forEach(item=>{const p=PRODUCTS.find(x=>x.id===item.id);const row=document.createElement("div");row.className="cart-row";row.innerHTML=`<span>${p.name} × ${item.qty}<br><strong>${money(p.price*item.qty)}</strong></span><button data-remove="${p.id}">Remove</button>`;el.appendChild(row)});
 document.getElementById("cart-total").textContent=money(cart.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0));
}
function openCart(){cartPanel.classList.add("open");overlay.classList.add("show");cartPanel.setAttribute("aria-hidden","false")}
function closeCart(){cartPanel.classList.remove("open");overlay.classList.remove("show");cartPanel.setAttribute("aria-hidden","true")}
document.getElementById("cart-open").addEventListener("click",openCart);
document.getElementById("cart-close").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.category)});
productsEl.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const item=cart.find(x=>x.id===b.dataset.add);if(item)item.qty++;else cart.push({id:b.dataset.add,qty:1});renderCart();showNotice("Added to your bag")});
document.getElementById("cart-items").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;cart=cart.filter(x=>x.id!==b.dataset.remove);renderCart()});
function showNotice(msg){const n=document.getElementById("notice");n.textContent=msg;n.classList.add("show");setTimeout(()=>n.classList.remove("show"),2200)}
document.getElementById("checkout-form").addEventListener("submit",async e=>{
 e.preventDefault();if(!cart.length){showNotice("Your bag is empty");return}
 const form=new FormData(e.currentTarget);
 const payload={customer:{name:form.get("name"),email:form.get("email"),phone:form.get("phone"),address:form.get("address")},items:cart};
 const button=e.currentTarget.querySelector("button[type=submit]");button.disabled=true;button.textContent="Preparing secure payment…";
 try{
  const res=await fetch("/.netlify/functions/initialize-payment",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
  const data=await res.json();if(!res.ok||!data.authorization_url)throw new Error(data.error||"Payment could not be initialized.");
  window.location.href=data.authorization_url;
 }catch(err){showNotice(err.message);button.disabled=false;button.textContent="Continue to secure payment"}
});
renderProducts();renderCart();

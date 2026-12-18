"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>"$"+Number(n).toFixed(2);
const store={get(k,d){try{const v=localStorage.getItem("craftora_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem("craftora_"+k,JSON.stringify(v))}};
function hash(s){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return "h"+h.toString(36)+s.length}
let toastT;function toast(msg,err){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}t.textContent=msg;t.className="toast show"+(err?" err":"");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("show"),3400)}
const CATS=["Ceramics","Textiles & Knit","Woodwork","Jewellery","Candles & Soap","Art & Paper","Baskets & Home"];
const MAKERS=[
{id:"kilnfolk",name:"Kilnfolk Studio",craft:"Ceramics",place:"Lisbon, Portugal",img:"12165824",rating:4.9,sales:3214,followers:8420,since:2019,bio:"Marta and Jon throw every piece on two wheels in a sunlit Lisbon studio. Small batches, food-safe glazes mixed in-house, and no two mugs ever quite alike."},
{id:"threadloom",name:"Thread & Loom",craft:"Textiles & Knit",place:"Cusco, Peru",img:"6634269",rating:5.0,sales:2876,followers:9105,since:2018,bio:"A family weaving cooperative of fourteen artisans. Naturally dyed alpaca and cotton, woven on wooden looms passed down three generations."},
{id:"oakandawl",name:"Oak & Awl",craft:"Woodwork",place:"Asheville, USA",img:"5711883",rating:4.8,sales:1932,followers:5210,since:2020,bio:"Reclaimed Appalachian oak and walnut, shaped by hand in a one-person workshop. Finished with food-safe oils, built to be repaired not replaced."},
{id:"littleforge",name:"Little Forge Jewellery",craft:"Jewellery",place:"Bath, England",img:"7166974",rating:4.9,sales:4107,followers:12340,since:2017,bio:"Recycled silver and brass, hammered, stamped and polished at a bench by the window. Every order arrives in a hand-stitched linen pouch."},
{id:"honeywick",name:"Honeywick & Co.",craft:"Candles & Soap",place:"Byron Bay, Australia",img:"7233909",rating:4.9,sales:5640,followers:9870,since:2020,bio:"Cold-process soaps and soy candles scented with essential oils from nearby farms. Palm-free, plastic-free, cured for six full weeks."},
{id:"paperpetal",name:"Paper Petal Art",craft:"Art & Paper",place:"Kyoto, Japan",img:"7858886",rating:5.0,sales:2218,followers:7640,since:2019,bio:"Watercolour originals and giclée prints painted from garden studies. Archival inks on cotton paper, signed and numbered by hand."},
{id:"reedroot",name:"Reed & Root",craft:"Baskets & Home",place:"Hoi An, Vietnam",img:"11137373",rating:4.9,sales:1745,followers:4380,since:2018,bio:"Seagrass and bamboo baskets woven by a women's collective. Fair pay, natural fibres, and patterns that carry each weaver's signature stitch."},
{id:"willowknit",name:"Willowknit",craft:"Textiles & Knit",place:"Galway, Ireland",img:"5659992",rating:4.8,sales:3021,followers:6890,since:2016,bio:"Hand-knitted throws and scarves in undyed Irish wool. Slow knitting, honest fibres, and a repair kit tucked into every parcel."}];
/* id,name,cat,price,old,maker,img,rating,reviews,stock,ready,days,material,personalizable,badge,desc */
const P=[
["speckled-mugs","Speckled Stoneware Mug Set of Four","Ceramics",58,72,"kilnfolk","4830752",4.9,412,14,1,2,"Stoneware",1,"Bestseller","Wheel-thrown 350ml mugs in a warm speckled glaze. Dishwasher and microwave safe, with a satisfying weight in the hand."],
["terracotta-stack","Terracotta & Cream Stacking Mugs","Ceramics",44,0,"kilnfolk","6611421",4.8,268,22,1,2,"Terracotta",0,"","Space-saving stacking mugs glazed inside for coffee, tea and everything between. Each set is dipped by hand, so tones vary gently."],
["studio-mugs","Studio Seconds Mug Bundle","Ceramics",36,54,"kilnfolk","7375022",4.7,189,9,1,1,"Stoneware",0,"Sale","Perfectly usable mugs with tiny glaze quirks, bundled at a friendly price. Great for studios, offices and big families."],
["shelf-bowls","Kiln Shelf Bowl Collection","Ceramics",86,0,"kilnfolk","28864228",5.0,97,6,0,10,"Stoneware",1,"Made to order","A nested set of five serving bowls in earthy layered glazes, thrown to order in your choice of palette."],
["bud-vases","Matte Bud Vase Trio","Ceramics",39,48,"kilnfolk","3094032",4.8,231,18,1,2,"Porcelain",0,"","Three matte porcelain bud vases in graduating heights, made for single stems and dried grasses."],
["wheel-vase","Tall Wheel-Thrown Vase","Ceramics",74,0,"kilnfolk","6611317",4.9,143,4,0,12,"Stoneware",1,"One of a kind","A tall, calm vase thrown in one pull and finished with a soft ash glaze. Stamped with the maker's mark under the foot."],
["rainbow-throw","Rainbow Stripe Crochet Throw","Textiles & Knit",92,118,"willowknit","2267985",4.9,356,7,1,3,"Wool blend",0,"Bestseller","A joyful striped throw crocheted stitch by stitch over two weeks. Generous 130 × 180cm, drapes beautifully over a sofa."],
["chevron-blanket","Chevron Heirloom Blanket","Textiles & Knit",128,0,"threadloom","5709754",5.0,204,5,0,14,"Alpaca wool",1,"Made to order","Woven chevron blanket in naturally dyed alpaca. Add initials woven into the corner band for a keepsake gift."],
["granny-quilt","Granny Square Patchwork Blanket","Textiles & Knit",84,105,"willowknit","6463348",4.8,287,11,1,2,"Cotton yarn",0,"Sale","Classic granny squares joined by hand in a garden palette. Light enough for summer, cosy enough for film nights."],
["woven-hanging","Handwoven Wall Hanging","Textiles & Knit",67,0,"threadloom","4219650",4.9,176,8,1,3,"Cotton & wool",1,"","A textured wall hanging woven on a frame loom with tassels cut by hand. Hangs from a smooth beech dowel."],
["loom-scarf","Loom-Woven Winter Scarf","Textiles & Knit",54,68,"threadloom","6634692",4.9,298,16,1,2,"Alpaca wool",0,"","Feather-light yet warm, woven in a soft twill with hand-twisted fringe. Undyed natural shades that go with everything."],
["yarn-bundle","Hand-Dyed Yarn Bundle, Six Skeins","Textiles & Knit",42,0,"willowknit","5659920",4.8,421,30,1,1,"Merino wool",0,"","Six 50g skeins of small-batch hand-dyed merino in coordinating tones. Perfect for shawls, hats and colourwork."],
["oak-board","Reclaimed Oak Serving Board","Woodwork",64,80,"oakandawl","5711879",4.9,233,12,1,3,"Reclaimed oak",1,"Bestseller","A hefty serving board from century-old barn oak, finished with board butter. Engrave a name or date along the handle."],
["keepsake-box","Hand-Cut Keepsake Box","Woodwork",78,0,"oakandawl","5711890",4.8,154,6,0,9,"Walnut",1,"Made to order","Dovetailed walnut box with a cedar-lined interior, made to order for letters, jewellery and small treasures."],
["workshop-stool","Workshop Stool, Hand-Joined","Woodwork",145,180,"oakandawl","5711883",4.9,88,3,0,16,"Oak & walnut",0,"","A three-legged stool joined without a single screw. Rock-solid, repairable for life, and handsome from every angle."],
["stamped-necklace","Hand-Stamped Silver Necklace","Jewellery",46,58,"littleforge","7166974",4.9,612,25,1,2,"Recycled silver",1,"Bestseller","A recycled-silver disc stamped letter by letter with your word or date, on an 45cm chain. No two impressions identical."],
["beaded-earrings","Glass Bead Drop Earrings","Jewellery",32,0,"littleforge","7585694",4.8,274,19,1,2,"Glass & brass",0,"","Hand-wired glass bead drops that catch the light as you move. Feather-light with hypoallergenic hooks."],
["soap-trio","Cold-Process Soap Trio","Candles & Soap",24,30,"honeywick","6037890",4.9,843,60,1,1,"Plant oils",0,"Bestseller","Three bars — honey & oat, eucalyptus, and rose clay — cured six weeks for a hard, long-lasting lather. Palm-free."],
["candle-duo","Beeswax & Soy Candle Duo","Candles & Soap",38,0,"honeywick","6634662",4.8,391,34,1,2,"Soy & beeswax",1,"","Two hand-poured candles with crackling wooden wicks. Add a short message to the lid for gifting."],
["lavender-candle","Lavender Field Jar Candle","Candles & Soap",22,28,"honeywick","6755744",4.9,517,42,1,1,"Soy wax",0,"Sale","A calm lavender and cedarwood candle in a reusable amber jar, roughly 45 hours of burn time."],
["candle-kit","Make-Your-Own Candle Kit","Candles & Soap",49,0,"honeywick","7233909",4.8,206,21,1,2,"Soy wax kit",0,"","Everything to pour four scented candles at home: wax, wicks, jars, fragrance oils and a maker's guide."],
["watercolour-original","Original Watercolour, Garden Study","Art & Paper",120,0,"paperpetal","7858886",5.0,76,1,1,3,"Watercolour",0,"One of a kind","An original A4 watercolour painted en plein air, signed and dated. Ships flat between archival boards."],
["floral-print","Wildflower Giclée Print","Art & Paper",34,42,"paperpetal","7859275",4.9,329,50,1,2,"Cotton paper",1,"","A museum-grade giclée print of a wildflower study on cotton rag paper. Optional hand-written dedication on the back."],
["pet-portrait","Embroidered Pet Portrait Hoop","Art & Paper",88,0,"paperpetal","9480588",5.0,264,5,0,18,"Cotton thread",1,"Made to order","Send a photo and receive your pet stitched by hand in a beech hoop, with their name embroidered beneath."],
["seagrass-basket","Seagrass Market Basket","Baskets & Home",41,52,"reedroot","11137373",4.9,388,17,1,3,"Seagrass",0,"Bestseller","A sturdy handwoven market basket with wrapped handles. Carries a week's vegetables and folds flat for storage."],
["bamboo-trays","Woven Bamboo Tray Set","Baskets & Home",47,0,"reedroot","6875205",4.8,167,13,1,3,"Bamboo",0,"","Three nesting bamboo trays for serving, organising and breakfast in bed. Woven by the collective's senior makers."],
["leather-wallet","Hand-Stitched Leather Wallet","Baskets & Home",59,74,"oakandawl","6653233",4.9,445,15,1,2,"Vegetable-tanned leather",1,"","Six-card bifold in vegetable-tanned leather, saddle-stitched by hand. Monogram up to three initials in gold foil."],
["resin-dish","Ocean Resin Trinket Dish","Baskets & Home",28,0,"paperpetal","7256845",4.7,198,23,1,2,"Resin",0,"","A swirling ocean-blue resin dish for rings and keys. Each pour is unique; yours will be the only one like it."],
["resin-clock","Resin Wall Clock, Deep Blue","Baskets & Home",72,90,"paperpetal","7256576",4.8,112,4,0,11,"Resin & oak",1,"Made to order","A deep-blue resin clock face with oak hands, poured to order. Add a family name under the twelve."],
["knit-kit","Beginner Knitting Kit with Wool","Textiles & Knit",36,45,"willowknit","19479492",4.8,356,28,1,1,"Wool kit",0,"Sale","Needles, undyed wool, stitch markers and a friendly illustrated guide to your first scarf."]];
const PRODUCTS=P.map(a=>({id:a[0],name:a[1],cat:a[2],price:a[3],old:a[4],maker:a[5],img:a[6],rating:a[7],reviews:a[8],stock:a[9],ready:!!a[10],days:a[11],material:a[12],pers:!!a[13],badge:a[14],desc:a[15]}));
const makerOf=id=>MAKERS.find(m=>m.id===id)||{name:"Your Shop",place:"Your studio",rating:5,sales:0,img:"12165824",bio:""};
const allProducts=()=>[...store.get("listings",[]),...PRODUCTS];
const prodOf=id=>allProducts().find(p=>p.id===id);
const user=()=>store.get("session",null);
const stars=r=>"★".repeat(Math.round(r))+"☆".repeat(5-Math.round(r));
function applyTheme(){document.documentElement.dataset.theme=store.get("theme","light")}
function header(page){
 const cart=store.get("cart",[]),wish=store.get("wish",[]),u=user();
 const links=[["shop.html","Shop"],["makers.html","Makers"],["custom.html","Custom orders"],["sell.html","Sell on Craftora"],["gift.html","Gift finder"],["about.html","Our story"]];
 return `<div class="topbar">Handmade Market Week — code <b>HANDMADE10</b> takes 10% off orders over $60 · Free shipping over $75</div>
 <header class="site"><div class="wrap nav">
 <a class="logo" href="index.html"><span class="mark">✿</span><span>Craftora<small>Handmade marketplace</small></span></a>
 <nav class="main">${links.map(l=>`<a href="${l[0]}" class="${page===l[0]?"on":""}">${l[1]}</a>`).join("")}</nav>
 <button class="iconbtn" data-act="theme" title="Toggle theme">${store.get("theme","light")==="dark"?"☀":"☾"}</button>
 <a class="iconbtn" href="dashboard.html#wishlist">♥${wish.length?`<span class="n">${wish.length}</span>`:""}</a>
 <a class="iconbtn" href="checkout.html">Basket${cart.length?`<span class="n">${cart.reduce((s,c)=>s+c.qty,0)}</span>`:""}</a>
 ${u?`<a class="btn small" href="dashboard.html">Hi, ${esc(u.name.split(" ")[0])}</a>`:`<a class="btn small ghost" href="login.html">Sign in</a>`}
 </div></header>`;
}
function footer(){return `<footer class="site"><div class="wrap"><div class="footgrid">
 <div><h3 style="color:#fff">Craftora</h3><p>The marketplace where every object has a maker. 12,400 independent artisans, fair fees, and pieces made to be kept.</p><p class="small">hello@craftora.example · Mon–Fri, 9am–6pm</p></div>
 <div><h4>Shop</h4>${CATS.map(c=>`<p><a href="shop.html?cat=${encodeURIComponent(c)}">${c}</a></p>`).join("")}</div>
 <div><h4>Makers</h4><p><a href="sell.html">Open a shop</a></p><p><a href="makers.html">Meet the makers</a></p><p><a href="custom.html">Custom orders</a></p><p><a href="gift.html">Gift finder</a></p></div>
 <div><h4>Help</h4><p><a href="faq.html">FAQ & shipping</a></p><p><a href="contact.html">Contact us</a></p><p><a href="about.html">Our story</a></p><p><a href="dashboard.html">Your account</a></p></div>
 </div><p class="small" style="margin-top:26px">© 2026 Craftora Marketplace Ltd. Every item is made by an independent artisan; slight variations are the signature of handmade.</p></div></footer>`}
function card(p){
 const wish=store.get("wish",[]).includes(p.id),cmp=store.get("compare",[]).includes(p.id),m=makerOf(p.maker);
 return `<article class="card"><a href="product.html?id=${p.id}"><img class="thumb" src="images/${p.img}.jpg" alt="${esc(p.name)}"></a><div class="pad">
 <div class="row" style="justify-content:space-between"><span class="badge">${p.ready?"Ready to ship":"Made to order"}</span>${p.badge?`<span class="badge terra">${p.badge}</span>`:""}</div>
 <p class="small muted" style="margin:8px 0 0">HANDMADE · ${esc(m.place.toUpperCase())}</p>
 <h3 style="margin-top:2px"><a href="product.html?id=${p.id}" style="color:var(--ink)">${esc(p.name)}</a></h3>
 <p class="small muted">by <a href="maker.html?id=${p.maker}">${esc(m.name)}</a> · ${p.material}${p.pers?" · Personalizable":""}</p>
 <p><span class="stars">${stars(p.rating)}</span> <span class="small muted">${p.rating} (${p.reviews})</span></p>
 <div class="spread"><span class="price">${money(p.price)} ${p.old?`<span class="old">${money(p.old)}</span>`:""}</span><span class="small muted">${p.stock<=5?`Only ${p.stock} left`:`Ships in ${p.days}d`}</span></div>
 <div class="row" style="margin-top:12px"><button class="btn small" data-act="add" data-id="${p.id}">Add to basket</button>
 <button class="iconbtn" data-act="wish" data-id="${p.id}" title="Save">${wish?"♥":"♡"}</button>
 <button class="iconbtn" data-act="compare" data-id="${p.id}" title="Compare">${cmp?"✓ Compare":"Compare"}</button></div>
 </div></article>`;
}
function toggleIn(key,id,max){let a=store.get(key,[]);if(a.includes(id)){a=a.filter(x=>x!==id);store.set(key,a);return false}if(max&&a.length>=max){toast(`You can compare up to ${max} pieces — remove one first.`,1);return null}a.push(id);store.set(key,a);return true}
function addToCart(id,qty=1,pers="",gift=false){
 const p=prodOf(id);if(!p)return;let cart=store.get("cart",[]);
 const key=id+"|"+pers+"|"+gift;const ex=cart.find(c=>c.key===key);
 if(ex)ex.qty=Math.min(ex.qty+qty,Math.max(p.stock,1));else cart.push({key,id,qty,pers,gift});
 store.set("cart",cart);toast(`${p.name} added to your basket.`);refreshChrome();
}
function refreshChrome(){const page=document.body.dataset.page;const h=$("header.site"),t=$(".topbar");if(h){const tmp=document.createElement("div");tmp.innerHTML=header(page);t.replaceWith(tmp.children[0]);h.replaceWith(tmp.children[0])}}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-act]");if(!b)return;const act=b.dataset.act,id=b.dataset.id;
 if(act==="theme"){store.set("theme",store.get("theme","light")==="dark"?"light":"dark");applyTheme();refreshChrome()}
 if(act==="add")addToCart(id);
 if(act==="wish"){const r=toggleIn("wish",id);toast(r?"Saved to your favourites.":"Removed from favourites.");render()}
 if(act==="compare"){const r=toggleIn("compare",id,3);if(r!==null){toast(r?"Added to compare.":"Removed from compare.");render()}}
 if(act==="follow"){const r=toggleIn("following",id);toast(r?`Following ${makerOf(id).name} — new pieces will appear in your dashboard.`:`Unfollowed ${makerOf(id).name}.`);render()}
 if(act==="logout"){store.set("session",null);toast("Signed out. See you soon.");location.href="index.html"}
});
function modal(html){closeModal();const d=document.createElement("div");d.className="modalbg";d.innerHTML=`<div class="modal">${html}</div>`;d.addEventListener("click",e=>{if(e.target===d)closeModal()});document.body.appendChild(d)}
function closeModal(){const m=$(".modalbg");if(m)m.remove()}
const REVIEWS=[["Amelia R.","Arrived wrapped in tissue with a handwritten note from the maker. The quality is even better in person — you can feel the hand of the maker in it."],["Daniel K.","Bought as a gift and the recipient has not stopped talking about it. Shipping was faster than the estimate, too."],["Sofia M.","This is my third order from this shop. Consistent, beautiful, and made to last. The slight variations make it feel truly mine."],["James T.","Exactly as pictured, solid and thoughtfully finished. Packaging was plastic-free, which I appreciated."]];

function pageHome(){
 const best=[...PRODUCTS].sort((a,b)=>b.reviews-a.reviews).slice(0,8);
 const fresh=PRODUCTS.filter(p=>p.ready).slice(6,14);
 const catImg={"Ceramics":"6611421","Textiles & Knit":"2267985","Woodwork":"5711890","Jewellery":"7585694","Candles & Soap":"6634662","Art & Paper":"7859275","Baskets & Home":"11137373"};
 return `<div class="wrap hero"><div class="hero-grid"><div>
 <p class="eyebrow">12,400 independent makers · Est. 2019</p>
 <h1>Objects with a maker, made to be kept.</h1>
 <p style="font-size:1.12rem">Shop ceramics, textiles, woodwork and more from independent artisans in 40 countries. Ready-to-ship pieces leave within days; made-to-order pieces are crafted just for you.</p>
 <form class="searchbar" id="heroSearch"><input name="q" placeholder="Search mugs, throws, baskets, makers…" aria-label="Search Craftora"><button class="btn">Search</button></form>
 <div class="chips" style="margin-top:14px">${["Personalizable gifts","Ready to ship","Under $50","Made to order"].map((c,i)=>`<a class="chip" href="shop.html?${["pers=1","ready=1","max=50","ready=0"][i]}">${c}</a>`).join("")}</div>
 <div class="stats"><div><b>12,400+</b><span class="muted small">artisan shops</span></div><div><b>4.9 / 5</b><span class="muted small">from 318k reviews</span></div><div><b>40</b><span class="muted small">countries</span></div></div>
 </div><img class="main" src="images/12165824.jpg" alt="Hands shaping clay on a pottery wheel"></div></div>
 <section class="wrap"><div class="spread"><h2>Shop by craft</h2><a href="shop.html">Browse everything →</a></div>
 <div class="catgrid">${CATS.map(c=>`<a class="cat" href="shop.html?cat=${encodeURIComponent(c)}"><img src="images/${catImg[c]}.jpg" alt="${c}"><span>${c}<br><small>${PRODUCTS.filter(p=>p.cat===c).length} featured pieces</small></span></a>`).join("")}</div></section>
 <section class="wrap"><div class="spread"><div><p class="eyebrow">Most loved</p><h2>Bestsellers this week</h2></div><a class="btn ghost small" href="shop.html?sort=reviews">See all</a></div>
 <div class="grid">${best.map(card).join("")}</div></section>
 <section style="background:var(--sage2)"><div class="wrap"><div class="two" style="align-items:center">
 <img src="images/6634269.jpg" alt="Weaver at a wooden loom" style="border-radius:22px;aspect-ratio:4/3;object-fit:cover;width:100%">
 <div><p class="eyebrow">Maker spotlight</p><h2>Thread & Loom, Cusco</h2>
 <p>Fourteen weavers, one wooden loom each, and patterns carried across three generations. Their naturally dyed alpaca blankets take up to two weeks — and last for decades.</p>
 <p><span class="stars">★★★★★</span> 5.0 · 2,876 sales · on Craftora since 2018</p>
 <div class="row"><a class="btn sage" href="maker.html?id=threadloom">Visit the shop</a><a class="btn ghost" href="makers.html">Meet all makers</a></div></div>
 </div></div></section>
 <section class="wrap"><div class="spread"><div><p class="eyebrow">In a hurry?</p><h2>Ready to ship now</h2></div><a href="shop.html?ready=1">All ready-to-ship →</a></div>
 <div class="grid">${fresh.map(card).join("")}</div></section>
 <section class="wrap"><div class="three">
 ${[["✿","Handmade, verified","Every shop is reviewed by our team. Resellers and mass-produced goods are removed — if it says handmade here, it is."],["♡","Fair to makers","Makers keep 93.5% of every sale, with no listing fees for the first 20 pieces. You see who made your order, always."],["✉","Made for you","Personalize it, or commission something entirely new through custom orders with a clear quote before you commit."]].map(x=>`<div class="panel"><div style="font-size:2rem">${x[0]}</div><h3>${x[1]}</h3><p class="muted">${x[2]}</p></div>`).join("")}
 </div>
 <div class="panel center" style="margin-top:24px"><h2>Make something? Sell it here.</h2><p class="muted">Open your shop in minutes. First 20 listings free, then $0.20 per listing and 6.5% only when you sell.</p><a class="btn" href="sell.html">Open your shop</a></div>
 </section>`;
}
function bindHome(){$("#heroSearch").addEventListener("submit",e=>{e.preventDefault();location.href="shop.html?q="+encodeURIComponent(new FormData(e.target).get("q")||"")})}
function shopState(){const q=new URLSearchParams(location.search);return{q:q.get("q")||"",cat:q.get("cat")||"",max:q.get("max")||"",ready:q.get("ready")||"",pers:q.get("pers")==="1",sort:q.get("sort")||"featured",mat:"",minRating:""}}
let SS=null;
function filtered(){
 let list=allProducts().filter(p=>{
  const m=makerOf(p.maker);
  if(SS.q&&!(p.name+" "+p.cat+" "+p.material+" "+m.name).toLowerCase().includes(SS.q.toLowerCase()))return false;
  if(SS.cat&&p.cat!==SS.cat)return false;
  if(SS.max&&p.price>+SS.max)return false;
  if(SS.ready!==""&&p.ready!==(SS.ready==="1"))return false;
  if(SS.pers&&!p.pers)return false;
  if(SS.mat&&p.material!==SS.mat)return false;
  if(SS.minRating&&p.rating<+SS.minRating)return false;
  return true});
 const s=SS.sort;
 if(s==="price-asc")list.sort((a,b)=>a.price-b.price);else if(s==="price-desc")list.sort((a,b)=>b.price-a.price);
 else if(s==="rating")list.sort((a,b)=>b.rating-a.rating);else if(s==="reviews")list.sort((a,b)=>b.reviews-a.reviews);
 else if(s==="fastest")list.sort((a,b)=>a.days-b.days);
 return list;
}
function pageShop(){
 if(!SS)SS=shopState();
 const mats=[...new Set(allProducts().map(p=>p.material))].sort();
 const list=filtered();const cmp=store.get("compare",[]).map(prodOf).filter(Boolean);
 return `<section class="wrap"><p class="eyebrow">The marketplace</p><h1>Shop handmade</h1>
 <p class="muted">Every piece below is made by an independent artisan. Filter by craft, material, or how soon you need it.</p>
 <div class="chips">${["",...CATS].map(c=>`<button class="chip ${SS.cat===c?"on":""}" data-cat="${esc(c)}">${c||"All crafts"}</button>`).join("")}</div>
 <form class="filters" id="filters">
 <div><label>Search</label><input name="q" value="${esc(SS.q)}" placeholder="Name, material, maker"></div>
 <div><label>Material</label><select name="mat"><option value="">Any material</option>${mats.map(m=>`<option ${SS.mat===m?"selected":""}>${esc(m)}</option>`).join("")}</select></div>
 <div><label>Max price ($)</label><input name="max" type="number" min="1" value="${esc(SS.max)}" placeholder="Any"></div>
 <div><label>Availability</label><select name="ready"><option value="">Ready or made to order</option><option value="1" ${SS.ready==="1"?"selected":""}>Ready to ship</option><option value="0" ${SS.ready==="0"?"selected":""}>Made to order</option></select></div>
 <div><label>Minimum rating</label><select name="minRating"><option value="">Any rating</option>${[4.7,4.8,4.9].map(r=>`<option value="${r}" ${SS.minRating==r?"selected":""}>${r} & up</option>`).join("")}</select></div>
 <div><label>Sort by</label><select name="sort">${[["featured","Featured"],["reviews","Most reviewed"],["rating","Highest rated"],["price-asc","Price: low to high"],["price-desc","Price: high to low"],["fastest","Fastest dispatch"]].map(o=>`<option value="${o[0]}" ${SS.sort===o[0]?"selected":""}>${o[1]}</option>`).join("")}</select></div>
 <label class="check"><input type="checkbox" name="pers" ${SS.pers?"checked":""}> Personalizable only</label>
 <div style="align-self:end" class="row"><button class="btn small">Apply filters</button><button class="btn small ghost" type="button" id="clearF">Clear</button></div>
 </form>
 <p class="muted">${list.length} piece${list.length===1?"":"s"} found${SS.cat?` in ${esc(SS.cat)}`:""}.</p>
 ${list.length?`<div class="grid">${list.map(card).join("")}</div>`:`<div class="panel center"><h3>Nothing matches those filters yet</h3><p class="muted">Try widening the price, or commission exactly what you imagined.</p><a class="btn" href="custom.html">Request a custom piece</a></div>`}
 ${cmp.length?`<div class="panel" style="margin-top:30px"><div class="spread"><h2>Compare (${cmp.length}/3)</h2><button class="btn small ghost" id="clearCmp">Clear compare</button></div>
 <div style="overflow:auto"><table><tr><th></th>${cmp.map(p=>`<th><img src="images/${p.img}.jpg" style="width:130px;height:95px;object-fit:cover;border-radius:10px" alt=""><br>${esc(p.name)}</th>`).join("")}</tr>
 ${[["Price",p=>money(p.price)],["Maker",p=>makerOf(p.maker).name],["Material",p=>p.material],["Rating",p=>p.rating+" ("+p.reviews+" reviews)"],["Dispatch",p=>p.ready?`Ready, ships in ${p.days}d`:`Made to order, ${p.days}d`],["Personalizable",p=>p.pers?"Yes":"No"],["Stock",p=>p.stock]].map(r=>`<tr><th>${r[0]}</th>${cmp.map(p=>`<td>${esc(r[1](p))}</td>`).join("")}</tr>`).join("")}
 <tr><th></th>${cmp.map(p=>`<td><button class="btn small" data-act="add" data-id="${p.id}">Add to basket</button></td>`).join("")}</tr></table></div></div>`:""}
 </section>`;
}
function bindShop(){
 $$("[data-cat]").forEach(b=>b.onclick=()=>{SS.cat=b.dataset.cat;render()});
 $("#filters").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);SS={...SS,q:f.get("q"),mat:f.get("mat"),max:f.get("max"),ready:f.get("ready"),minRating:f.get("minRating"),sort:f.get("sort"),pers:!!f.get("pers")};render()});
 $("#clearF").onclick=()=>{SS={q:"",cat:"",max:"",ready:"",pers:false,sort:"featured",mat:"",minRating:""};render()};
 const cc=$("#clearCmp");if(cc)cc.onclick=()=>{store.set("compare",[]);render()};
}
function pageProduct(){
 const id=new URLSearchParams(location.search).get("id");const p=prodOf(id)||PRODUCTS[0];const m=makerOf(p.maker);
 const related=allProducts().filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
 const gallery=[p.img,...allProducts().filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,2).map(x=>x.img)];
 const following=store.get("following",[]).includes(p.maker);
 return `<section class="wrap"><p class="small muted"><a href="shop.html">Shop</a> / <a href="shop.html?cat=${encodeURIComponent(p.cat)}">${p.cat}</a> / ${esc(p.name)}</p>
 <div class="two"><div class="gallery"><img id="mainImg" src="images/${p.img}.jpg" alt="${esc(p.name)}">
 <div class="thumbs">${gallery.map((g,i)=>`<img src="images/${g}.jpg" class="${i===0?"on":""}" data-thumb="${g}" alt="View ${i+1}">`).join("")}</div></div>
 <div><div class="row"><span class="badge">${p.ready?"Ready to ship":"Made to order"}</span>${p.badge?`<span class="badge terra">${p.badge}</span>`:""}${p.pers?`<span class="badge">Personalizable</span>`:""}</div>
 <h1 style="font-size:clamp(1.8rem,4vw,2.6rem)">${esc(p.name)}</h1>
 <p><span class="stars">${stars(p.rating)}</span> ${p.rating} · ${p.reviews} reviews · ${p.stock} available</p>
 <p class="price" style="font-size:2rem">${money(p.price)} ${p.old?`<span class="old">${money(p.old)}</span> <span class="badge terra">Save ${Math.round((1-p.price/p.old)*100)}%</span>`:""}</p>
 <p>${esc(p.desc)}</p>
 <table><tr><th>Material</th><td>${esc(p.material)}</td></tr><tr><th>Made in</th><td>${esc(m.place)}</td></tr>
 <tr><th>Dispatch</th><td>${p.ready?`Ready now — ships within ${p.days} day${p.days>1?"s":""}`:`Made to order — ready in about ${p.days} days`}</td></tr>
 <tr><th>Delivery</th><td>Tracked, 3–7 days after dispatch · Free over $75</td></tr>
 <tr><th>Returns</th><td>30 days on ready-to-ship pieces; personalized pieces are remade if faulty</td></tr></table>
 <form id="buyForm">
 ${p.pers?`<label>Personalization <span class="muted">(name, date or short message — free)</span></label><input name="pers" maxlength="40" placeholder="e.g. For Ana, with love — 2026">`:""}
 <label>Quantity</label><div class="row"><span class="qty"><button type="button" id="qMinus">−</button><b id="qVal">1</b><button type="button" id="qPlus">+</button></span>
 <label class="check" style="margin:0"><input type="checkbox" name="gift"> Gift wrap & note (+$4)</label></div>
 <div class="row" style="margin-top:18px"><button class="btn" type="submit">Add to basket</button>
 <button class="btn ghost" type="button" data-act="wish" data-id="${p.id}">♥ Save</button>
 <button class="btn ghost" type="button" id="msgMaker">Message the maker</button></div>
 </form>
 <div class="panel" style="margin-top:22px"><div class="row"><img class="avatar" src="images/${m.img}.jpg" alt="${esc(m.name)}">
 <div style="flex:1"><h3 style="margin:0"><a href="maker.html?id=${p.maker}">${esc(m.name)}</a></h3>
 <p class="small muted" style="margin:2px 0">${esc(m.craft||p.cat)} · ${esc(m.place)} · ${m.sales.toLocaleString()} sales · since ${m.since||2026}</p>
 <p class="small">${esc(m.bio||"")}</p></div></div>
 <button class="btn small ${following?"ghost":"sage"}" data-act="follow" data-id="${p.maker}">${following?"Following ✓":"Follow this shop"}</button></div>
 </div></div>
 <h2 style="margin-top:44px">Reviews from buyers</h2><div class="grid3">
 ${REVIEWS.map((r,i)=>`<div class="card"><div class="pad"><p class="stars">${"★".repeat(5-(i===3?1:0))}${i===3?"☆":""}</p><p>“${r[1]}”</p><p class="small muted">— ${r[0]}, verified purchase</p></div></div>`).join("")}</div>
 <h2 style="margin-top:44px">More ${p.cat.toLowerCase()} you may love</h2><div class="grid">${related.map(card).join("")}</div>
 </section>`;
}
function bindProduct(){
 const id=new URLSearchParams(location.search).get("id");const p=prodOf(id)||PRODUCTS[0];let qty=1;
 $$("[data-thumb]").forEach(t=>t.onclick=()=>{$("#mainImg").src=`images/${t.dataset.thumb}.jpg`;$$("[data-thumb]").forEach(x=>x.classList.remove("on"));t.classList.add("on")});
 $("#qPlus").onclick=()=>{qty=Math.min(qty+1,p.stock);$("#qVal").textContent=qty};
 $("#qMinus").onclick=()=>{qty=Math.max(qty-1,1);$("#qVal").textContent=qty};
 $("#buyForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);addToCart(p.id,qty,(f.get("pers")||"").trim(),!!f.get("gift"))});
 $("#msgMaker").onclick=()=>{
  if(!user()){toast("Sign in first so the maker can reply to you.",1);setTimeout(()=>location.href="login.html",900);return}
  modal(`<h2>Message ${esc(makerOf(p.maker).name)}</h2><p class="muted small">About: ${esc(p.name)}. Makers usually reply within a day.</p>
  <form id="msgForm"><label>Your message</label><textarea name="msg" rows="4" required minlength="5" placeholder="Hi! Could you make this in a larger size?"></textarea>
  <div class="row" style="margin-top:16px"><button class="btn">Send message</button><button class="btn ghost" type="button" onclick="closeModal()">Cancel</button></div></form>`);
  $("#msgForm").addEventListener("submit",e=>{e.preventDefault();const msgs=store.get("messages",[]);msgs.unshift({maker:p.maker,product:p.name,text:new FormData(e.target).get("msg"),date:new Date().toISOString().slice(0,10),reply:"Thank you so much for writing! Yes, we can do that — we will confirm the details and timing here within a day."});store.set("messages",msgs);closeModal();toast("Message sent — the maker's reply will appear in your dashboard.")});
 };
}
function pageMakers(){
 return `<section class="wrap"><p class="eyebrow">The people behind the pieces</p><h1>Meet the makers</h1>
 <p class="muted" style="max-width:720px">Every Craftora shop is reviewed by hand before it opens. Follow a maker and their newest pieces will appear in your dashboard.</p>
 <div class="grid3">${MAKERS.map(m=>{const items=PRODUCTS.filter(p=>p.maker===m.id);const fol=store.get("following",[]).includes(m.id);
 return `<article class="card"><img class="thumb" src="images/${m.img}.jpg" alt="${esc(m.name)} at work"><div class="pad">
 <div class="spread"><h3 style="margin:0"><a href="maker.html?id=${m.id}" style="color:var(--ink)">${esc(m.name)}</a></h3><span class="badge">${esc(m.craft)}</span></div>
 <p class="small muted">${esc(m.place)} · since ${m.since}</p><p class="small">${esc(m.bio)}</p>
 <p><span class="stars">${stars(m.rating)}</span> ${m.rating} · ${m.sales.toLocaleString()} sales · ${m.followers.toLocaleString()} followers</p>
 <div class="row"><a class="btn small" href="maker.html?id=${m.id}">Visit shop (${items.length} pieces)</a>
 <button class="btn small ${fol?"ghost":"sage"}" data-act="follow" data-id="${m.id}">${fol?"Following ✓":"Follow"}</button></div>
 </div></article>`}).join("")}</div></section>`;
}
function pageMaker(){
 const id=new URLSearchParams(location.search).get("id");const m=makerOf(id);const items=allProducts().filter(p=>p.maker===id);
 const fol=store.get("following",[]).includes(id);
 return `<section class="wrap"><p class="small muted"><a href="makers.html">Makers</a> / ${esc(m.name)}</p>
 <div class="makerhead"><img src="images/${m.img}.jpg" alt="${esc(m.name)}" style="border-radius:22px;aspect-ratio:1;object-fit:cover;width:100%">
 <div><span class="badge">${esc(m.craft||"Handmade")}</span><h1>${esc(m.name)}</h1>
 <p class="muted">${esc(m.place)} · on Craftora since ${m.since||2026}</p><p style="max-width:680px">${esc(m.bio||"")}</p>
 <div class="stats"><div><b>${m.rating}</b><span class="muted small">average rating</span></div><div><b>${m.sales.toLocaleString()}</b><span class="muted small">sales</span></div><div><b>${m.followers.toLocaleString()}</b><span class="muted small">followers</span></div><div><b>${items.length}</b><span class="muted small">pieces listed</span></div></div>
 <div class="row" style="margin-top:16px"><button class="btn ${fol?"ghost":"sage"}" data-act="follow" data-id="${id}">${fol?"Following ✓":"Follow this shop"}</button>
 <a class="btn ghost" href="custom.html?maker=${id}">Request a custom piece</a></div></div></div>
 <h2 style="margin-top:40px">Pieces from ${esc(m.name)}</h2>
 ${items.length?`<div class="grid">${items.map(card).join("")}</div>`:`<div class="panel center"><p>This shop is preparing its first collection.</p><a class="btn" href="shop.html">Browse the marketplace</a></div>`}
 <h2 style="margin-top:40px">What buyers say</h2><div class="grid3">${REVIEWS.slice(0,3).map(r=>`<div class="card"><div class="pad"><p class="stars">★★★★★</p><p>“${r[1]}”</p><p class="small muted">— ${r[0]}</p></div></div>`).join("")}</div>
 </section>`;
}

function pageCustom(){
 const pre=new URLSearchParams(location.search).get("maker")||"";
 return `<section class="wrap"><p class="eyebrow">Commission something one of a kind</p><h1>Custom orders</h1>
 <p class="muted" style="max-width:760px">Describe the piece you imagine — a wedding set, a portrait, a blanket in your colours. A maker replies with a firm quote and timeline before you pay anything. Typical custom pieces run $45–$400 and take 1–4 weeks.</p>
 <div class="two"><form class="panel" id="customForm">
 <label>Craft</label><select name="cat">${CATS.map(c=>`<option>${c}</option>`).join("")}</select>
 <label>Preferred maker <span class="muted">(optional)</span></label><select name="maker"><option value="">Match me with the best maker</option>${MAKERS.map(m=>`<option value="${m.id}" ${pre===m.id?"selected":""}>${esc(m.name)} — ${esc(m.craft)}</option>`).join("")}</select>
 <label>What should we make?</label><textarea name="desc" rows="4" required minlength="20" placeholder="A set of six dinner plates in deep green, roughly 27cm, with our initials under the rim…"></textarea>
 <label>Budget: <b id="budgetOut">$150</b></label><input type="range" name="budget" min="30" max="600" step="10" value="150" id="budget">
 <label>Needed by</label><input type="date" name="by" required>
 <label>Occasion</label><select name="occasion"><option>Just because</option><option>Wedding</option><option>Birthday</option><option>New home</option><option>Anniversary</option><option>For my business</option></select>
 <div class="panel" style="background:var(--soft);margin:16px 0"><b>Estimated quote range:</b> <span id="quoteOut">$120 – $180</span><p class="small muted" style="margin:4px 0 0">Based on craft, budget and timeline. Your maker confirms a firm price before any payment.</p></div>
 <button class="btn">Send custom request</button></form>
 <div><img src="images/6243344.jpg" alt="Potter shaping a vessel on the wheel" style="border-radius:22px;aspect-ratio:4/3;object-fit:cover;width:100%">
 <div class="panel" style="margin-top:20px"><h3>How it works</h3>
 ${["Tell us what you imagine, with your budget and date.","A maker replies within 48 hours with sketches or options and a firm quote.","Approve the quote and pay securely — funds are held until your piece ships.","Watch progress photos in your dashboard, then receive your one-of-a-kind piece."].map((s,i)=>`<p><b>${i+1}.</b> ${s}</p>`).join("")}
 <p class="small muted">4,180 custom pieces commissioned last year · average rating 5.0</p></div></div></div></section>`;
}
function bindCustom(){
 const upd=()=>{const b=+$("#budget").value;$("#budgetOut").textContent="$"+b;$("#quoteOut").textContent=`$${Math.round(b*.8)} – $${Math.round(b*1.2)}`};
 $("#budget").addEventListener("input",upd);upd();
 const d=new Date(Date.now()+21*864e5);document.querySelector("[name=by]").value=d.toISOString().slice(0,10);
 $("#customForm").addEventListener("submit",e=>{e.preventDefault();
  if(!user()){toast("Sign in first so makers can reply to your request.",1);setTimeout(()=>location.href="login.html",900);return}
  const f=new FormData(e.target);const reqs=store.get("custom",[]);
  const maker=f.get("maker")||MAKERS.find(m=>m.craft===f.get("cat"))?.id||"kilnfolk";
  reqs.unshift({cat:f.get("cat"),maker,desc:f.get("desc"),budget:+f.get("budget"),by:f.get("by"),occasion:f.get("occasion"),status:"Quote requested",date:new Date().toISOString().slice(0,10)});
  store.set("custom",reqs);toast(`Request sent to ${makerOf(maker).name}. Their quote will appear in your dashboard.`);
  setTimeout(()=>location.href="dashboard.html#custom",1100)});
}
function pageSell(){
 const mine=store.get("listings",[]);
 return `<section class="wrap"><div class="two" style="align-items:center"><div>
 <p class="eyebrow">For makers</p><h1>Sell your craft on Craftora</h1>
 <p style="font-size:1.1rem">Join 12,400 artisans selling to buyers who value handmade. Your first 20 listings are free; after that it's $0.20 per listing and 6.5% only when you sell. Payouts every Friday.</p>
 <div class="stats"><div><b>93.5%</b><span class="muted small">of every sale is yours</span></div><div><b>$1,840</b><span class="muted small">median monthly maker sales</span></div><div><b>48h</b><span class="muted small">to first listing live</span></div></div>
 </div><img src="images/5197794.jpg" alt="Hands centring clay on a wheel" style="border-radius:22px;aspect-ratio:4/3;object-fit:cover;width:100%"></div>
 <div class="two" style="margin-top:36px"><div class="panel"><h2>Fee calculator</h2>
 <label>Item price ($)</label><input type="number" id="feePrice" value="60" min="1">
 <label>Shipping you charge ($)</label><input type="number" id="feeShip" value="6" min="0">
 <label>Items sold per month</label><input type="number" id="feeQty" value="25" min="1">
 <div id="feeOut" style="margin-top:16px"></div></div>
 <form class="panel" id="listForm"><h2>List your first piece</h2>
 <label>Shop name</label><input name="shop" required minlength="3" placeholder="e.g. Sunrise Ceramics">
 <label>Piece title</label><input name="title" required minlength="5" placeholder="e.g. Hand-thrown breakfast bowl">
 <div class="two"><div><label>Craft</label><select name="cat">${CATS.map(c=>`<option>${c}</option>`).join("")}</select></div>
 <div><label>Price ($)</label><input name="price" type="number" min="1" step="0.5" required placeholder="45"></div></div>
 <div class="two"><div><label>Material</label><input name="material" required placeholder="Stoneware"></div>
 <div><label>Quantity available</label><input name="stock" type="number" min="1" value="5" required></div></div>
 <label class="check" style="margin-top:10px"><input type="checkbox" name="ready" checked> Ready to ship (unchecked = made to order)</label>
 <label class="check" style="margin-top:6px"><input type="checkbox" name="pers"> I offer personalization</label>
 <label>Description</label><textarea name="desc" rows="3" required minlength="20" placeholder="Tell buyers how it's made, its size, and how to care for it…"></textarea>
 <button class="btn" style="margin-top:14px">Publish listing</button>
 <p class="small muted">Your listing appears in the marketplace immediately and in your dashboard.</p></form></div>
 ${mine.length?`<h2 style="margin-top:36px">Your live listings</h2><div class="grid">${mine.map(card).join("")}</div>`:""}
 <div class="three" style="margin-top:36px">${[["Verified handmade","We review every shop so buyers trust the label — and your work is never undercut by factory goods."],["Tools that help","Listing analytics, restock reminders, custom-order inbox and printable shipping labels, all included."],["A real community","Monthly maker circles, craft fairs in 12 cities, and a support team of former artisans."]].map(x=>`<div class="panel"><h3>${x[0]}</h3><p class="muted">${x[1]}</p></div>`).join("")}</div>
 </section>`;
}
function bindSell(){
 const upd=()=>{const p=+$("#feePrice").value||0,s=+$("#feeShip").value||0,q=+$("#feeQty").value||0;
  const gross=(p+s)*q,fee=gross*.065,list=Math.max(0,q-20)*.2;
  $("#feeOut").innerHTML=`<table><tr><th>Monthly sales</th><td>${money(gross)}</td></tr><tr><th>Transaction fee (6.5%)</th><td>−${money(fee)}</td></tr><tr><th>Listing fees</th><td>−${money(list)}</td></tr><tr><th>You keep</th><td><b class="price">${money(gross-fee-list)}</b></td></tr></table>`};
 ["feePrice","feeShip","feeQty"].forEach(id=>$("#"+id).addEventListener("input",upd));upd();
 $("#listForm").addEventListener("submit",e=>{e.preventDefault();
  if(!user()){toast("Sign in first so your shop belongs to your account.",1);setTimeout(()=>location.href="login.html",900);return}
  const f=new FormData(e.target);const catImg={"Ceramics":"4830752","Textiles & Knit":"2267985","Woodwork":"5711890","Jewellery":"7585694","Candles & Soap":"6634662","Art & Paper":"7859275","Baskets & Home":"11137373"};
  const listing={id:"mine-"+Date.now(),name:f.get("title"),cat:f.get("cat"),price:+f.get("price"),old:0,maker:"you",img:catImg[f.get("cat")],rating:5,reviews:0,stock:+f.get("stock"),ready:!!f.get("ready"),days:f.get("ready")?2:10,material:f.get("material"),pers:!!f.get("pers"),badge:"New shop",desc:f.get("desc")};
  const mine=store.get("listings",[]);mine.unshift(listing);store.set("listings",mine);
  const u=user();u.shop=f.get("shop");store.set("session",u);
  toast("Your listing is live in the marketplace.");render();window.scrollTo(0,document.body.scrollHeight)});
}
const QUIZ=[["Who is the gift for?",[["A homebody","Baskets & Home"],["Someone stylish","Jewellery"],["A creative soul","Art & Paper"],["A tea & coffee lover","Ceramics"]]],
["Pick a texture:",[["Warm wool","Textiles & Knit"],["Smooth wood","Woodwork"],["Soft candlelight","Candles & Soap"],["Cool glazed clay","Ceramics"]]],
["Your budget?",[["Under $35","low"],["$35–$70","mid"],["$70+","high"],["Money is no object","high"]]],
["How soon do you need it?",[["This week","ready"],["A few weeks is fine","any"],["It's a planned surprise","any"],["Whenever it's perfect","any"]]]];
let quizStep=0,quizAns=[];
function pageGift(){
 if(quizStep>=QUIZ.length){
  const cats=quizAns.slice(0,2);const budget=quizAns[2];const ready=quizAns[3]==="ready";
  let list=allProducts().filter(p=>cats.includes(p.cat));
  if(budget==="low")list=list.filter(p=>p.price<35);if(budget==="mid")list=list.filter(p=>p.price>=30&&p.price<=80);
  if(ready)list=list.filter(p=>p.ready);
  if(list.length<4)list=[...list,...allProducts().filter(p=>!list.includes(p)).sort((a,b)=>b.rating-a.rating)].slice(0,8);
  return `<section class="wrap"><p class="eyebrow">Gift finder</p><h1>Pieces they'll actually treasure</h1>
  <p class="muted">Matched to your answers — handmade, personal, and ready to gift-wrap at checkout.</p>
  <div class="grid">${list.slice(0,8).map(card).join("")}</div>
  <p style="margin-top:24px"><button class="btn ghost" id="quizAgain">Start again</button></p></section>`;
 }
 const [q,opts]=QUIZ[quizStep];
 return `<section class="wrap" style="max-width:760px"><p class="eyebrow">Gift finder · Question ${quizStep+1} of ${QUIZ.length}</p>
 <div class="progress"><i style="width:${(quizStep)/QUIZ.length*100}%"></i></div>
 <h1 style="margin-top:22px">${q}</h1><div class="grid3" style="grid-template-columns:1fr 1fr">
 ${opts.map(o=>`<button class="panel" data-quiz="${esc(o[1])}" style="cursor:pointer;text-align:left;font:inherit;color:var(--ink)"><h3 style="margin:0">${o[0]}</h3></button>`).join("")}</div>
 ${quizStep?`<p style="margin-top:18px"><button class="btn ghost small" id="quizBack">← Back</button></p>`:""}</section>`;
}
function bindGift(){
 $$("[data-quiz]").forEach(b=>b.onclick=()=>{quizAns[quizStep]=b.dataset.quiz;quizStep++;render()});
 const back=$("#quizBack");if(back)back.onclick=()=>{quizStep--;render()};
 const again=$("#quizAgain");if(again)again.onclick=()=>{quizStep=0;quizAns=[];render()};
}
function cartTotals(){
 const cart=store.get("cart",[]);let sub=0;
 const lines=cart.map(c=>{const p=prodOf(c.id);const line=p?(p.price*c.qty+(c.gift?4:0)):0;sub+=line;return{...c,p,line}}).filter(l=>l.p);
 return{lines,sub};
}
function pageCheckout(){
 const{lines,sub}=cartTotals();const promo=store.get("promo","");
 const discount=promo==="HANDMADE10"&&sub>=60?sub*.1:0;
 const ship=sub===0?0:(sub-discount>=75?0:6.95);const total=sub-discount+ship;
 if(!lines.length)return `<section class="wrap center" style="padding:70px 18px"><div style="font-size:3rem">🧺</div><h1>Your basket is empty</h1><p class="muted">Beautiful handmade things are waiting.</p><a class="btn" href="shop.html">Browse the marketplace</a></section>`;
 return `<section class="wrap"><p class="eyebrow">Checkout</p><h1>Your basket</h1><div class="two">
 <div>${lines.map(l=>`<div class="card" style="margin-bottom:14px"><div class="pad row"><img src="images/${l.p.img}.jpg" style="width:96px;height:76px;object-fit:cover;border-radius:12px" alt="">
 <div style="flex:1"><h3 style="margin:0"><a href="product.html?id=${l.p.id}" style="color:var(--ink)">${esc(l.p.name)}</a></h3>
 <p class="small muted">by ${esc(makerOf(l.p.maker).name)} · ${l.p.ready?`ships in ${l.p.days}d`:`made to order, ${l.p.days}d`}${l.pers?`<br>Personalization: “${esc(l.pers)}”`:""}${l.gift?"<br>Gift wrap & note included":""}</p>
 <span class="qty"><button data-q="-1" data-key="${esc(l.key)}">−</button><b>${l.qty}</b><button data-q="1" data-key="${esc(l.key)}">+</button></span>
 <button class="iconbtn" data-remove="${esc(l.key)}">Remove</button></div>
 <b class="price">${money(l.line)}</b></div></div>`).join("")}
 <form class="panel" id="promoForm"><label>Promo code</label><div class="row"><input name="code" placeholder="Try HANDMADE10" style="flex:1" value="${esc(promo)}"><button class="btn small">Apply</button></div>
 <p class="small muted">HANDMADE10 = 10% off orders over $60. Free shipping over $75.</p></form></div>
 <form class="panel" id="orderForm"><h2>Delivery & payment</h2>
 <label>Full name</label><input name="name" required value="${esc(user()?.name||"")}">
 <label>Email</label><input name="email" type="email" required value="${esc(user()?.email||"")}">
 <label>Address</label><input name="address" required placeholder="Street, city, postcode, country">
 <label>Delivery speed</label><select name="speed" id="speed"><option value="0">Standard tracked (3–7 days after dispatch)</option><option value="12">Express courier (+$12)</option></select>
 <label>Card number</label><input name="card" required inputmode="numeric" placeholder="4242 4242 4242 4242" pattern="[0-9 ]{15,23}">
 <div class="two"><div><label>Expiry</label><input name="exp" required placeholder="MM/YY" pattern="[0-9]{2}/[0-9]{2}"></div>
 <div><label>CVC</label><input name="cvc" required inputmode="numeric" pattern="[0-9]{3,4}" placeholder="123"></div></div>
 <table style="margin-top:16px"><tr><th>Subtotal</th><td>${money(sub)}</td></tr>
 ${discount?`<tr><th>Promo HANDMADE10</th><td>−${money(discount)}</td></tr>`:""}
 <tr><th>Shipping</th><td>${ship===0?"Free":money(ship)}</td></tr>
 <tr><th>Express</th><td id="expressOut">$0.00</td></tr>
 <tr><th>Total</th><td><b class="price" id="totalOut">${money(total)}</b></td></tr></table>
 <p class="small muted">You'll earn <b>${Math.floor(total)} CraftCoins</b> with this order (100 coins = $5 off).</p>
 <button class="btn" style="width:100%">Place order · <span id="btnTotal">${money(total)}</span></button>
 <p class="small muted center">Makers are paid when your order ships. 30-day returns on ready-to-ship pieces.</p></form>
 </div></section>`;
}
function bindCheckout(){
 const{lines,sub}=cartTotals();if(!lines.length)return;
 const promo=store.get("promo","");const discount=promo==="HANDMADE10"&&sub>=60?sub*.1:0;
 const ship=sub-discount>=75?0:6.95;const base=sub-discount+ship;
 $$("[data-q]").forEach(b=>b.onclick=()=>{let cart=store.get("cart",[]);const it=cart.find(c=>c.key===b.dataset.key);if(it){it.qty+=+b.dataset.q;if(it.qty<1)cart=cart.filter(c=>c.key!==b.dataset.key)}store.set("cart",cart);render()});
 $$("[data-remove]").forEach(b=>b.onclick=()=>{store.set("cart",store.get("cart",[]).filter(c=>c.key!==b.dataset.remove));toast("Removed from basket.");render()});
 $("#promoForm").addEventListener("submit",e=>{e.preventDefault();const code=new FormData(e.target).get("code").trim().toUpperCase();
  if(code==="HANDMADE10"){store.set("promo",code);toast(sub>=60?"Promo applied — 10% off.":"Code saved; it applies once your basket reaches $60.")}else{store.set("promo","");toast("That code isn't valid.",1)}render()});
 $("#speed").addEventListener("change",e=>{const ex=+e.target.value;$("#expressOut").textContent=money(ex);$("#totalOut").textContent=money(base+ex);$("#btnTotal").textContent=money(base+ex)});
 $("#orderForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);
  const ex=+f.get("speed");const total=base+ex;
  const orders=store.get("orders",[]);const num="CR-"+Math.floor(100000+Math.random()*900000);
  orders.unshift({num,date:new Date().toISOString().slice(0,10),total,items:lines.map(l=>({name:l.p.name,qty:l.qty,pers:l.pers,maker:makerOf(l.p.maker).name})),status:"Confirmed — makers notified",coins:Math.floor(total)});
  store.set("orders",orders);store.set("cart",[]);store.set("promo","");
  store.set("coins",store.get("coins",0)+Math.floor(total));
  modal(`<div class="center"><div style="font-size:3rem">✿</div><h2>Order ${num} confirmed</h2>
  <p>Thank you, ${esc(f.get("name").split(" ")[0])}. Your makers have been notified and a receipt is on its way to ${esc(f.get("email"))}.</p>
  <p><b>${money(total)}</b> · earned ${Math.floor(total)} CraftCoins</p>
  <div class="row" style="justify-content:center"><a class="btn" href="dashboard.html#orders">Track in dashboard</a><a class="btn ghost" href="shop.html">Keep browsing</a></div></div>`);
  refreshChrome()});
}
function authPage(mode){
 const isLogin=mode==="login";
 return `<section class="wrap" style="max-width:520px;padding-top:56px"><div class="panel">
 <div class="center"><div style="font-size:2.4rem">✿</div><h1 style="font-size:2rem">${isLogin?"Welcome back":"Join Craftora"}</h1>
 <p class="muted">${isLogin?"Sign in to track orders, message makers and manage your shop.":"Buy handmade, follow makers, or open your own shop — one account for everything."}</p></div>
 <form id="authForm">
 ${isLogin?"":`<label>Your name</label><input name="name" required minlength="2" placeholder="Full name">`}
 <label>Email</label><input name="email" type="email" required placeholder="you@example.com">
 <label>Password</label><input name="password" type="password" required minlength="6" placeholder="At least 6 characters">
 ${isLogin?"":`<label class="check" style="margin-top:14px"><input type="checkbox" name="maker"> I make things and may open a shop</label>`}
 <button class="btn" style="width:100%;margin-top:18px">${isLogin?"Sign in":"Create account"}</button></form>
 <p class="center small" style="margin-top:16px">${isLogin?`New here? <a href="signup.html">Create an account</a> · <a href="forgot.html">Forgot password?</a>`:`Already have an account? <a href="login.html">Sign in</a>`}</p>
 </div></section>`;
}
function bindAuth(mode){
 $("#authForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);
  const email=f.get("email").trim().toLowerCase(),pw=f.get("password");let users=store.get("users",{});
  if(mode==="signup"){
   if(users[email]){toast("An account with that email already exists — sign in instead.",1);return}
   users[email]={name:f.get("name").trim(),email,pw:hash(email+":"+pw),maker:!!f.get("maker")};
   store.set("users",users);store.set("session",{name:users[email].name,email});
   toast(`Welcome to Craftora, ${users[email].name.split(" ")[0]}!`);setTimeout(()=>location.href="dashboard.html",800);
  }else{
   const u=users[email];
   if(!u||u.pw!==hash(email+":"+pw)){toast("Email or password doesn't match our records.",1);return}
   store.set("session",{name:u.name,email});toast(`Welcome back, ${u.name.split(" ")[0]}!`);setTimeout(()=>location.href="dashboard.html",800);
  }});
}
function pageForgot(){
 return `<section class="wrap" style="max-width:520px;padding-top:56px"><div class="panel center">
 <div style="font-size:2.4rem">✉</div><h1 style="font-size:2rem">Reset your password</h1>
 <p class="muted">Enter your account email and we'll send a secure reset link.</p>
 <form id="forgotForm" style="text-align:left"><label>Email</label><input name="email" type="email" required placeholder="you@example.com">
 <button class="btn" style="width:100%;margin-top:16px">Send reset link</button></form>
 <p class="small" style="margin-top:14px"><a href="login.html">Back to sign in</a></p></div></section>`;
}
function bindForgot(){$("#forgotForm").addEventListener("submit",e=>{e.preventDefault();const email=new FormData(e.target).get("email");
 modal(`<div class="center"><div style="font-size:2.6rem">✉</div><h2>Check your inbox</h2><p>If an account exists for <b>${esc(email)}</b>, a password reset link is on its way. It expires in 60 minutes.</p><button class="btn" onclick="closeModal()">Done</button></div>`)})}
function pageDashboard(){
 const u=user();
 if(!u)return `<section class="wrap center" style="padding:70px 18px"><h1>Your Craftora account</h1><p class="muted">Sign in to see orders, favourites, messages and your shop.</p><div class="row" style="justify-content:center"><a class="btn" href="login.html">Sign in</a><a class="btn ghost" href="signup.html">Create account</a></div></section>`;
 const orders=store.get("orders",[]),wish=store.get("wish",[]).map(prodOf).filter(Boolean),
 following=store.get("following",[]),msgs=store.get("messages",[]),custom=store.get("custom",[]),
 mine=store.get("listings",[]),coins=store.get("coins",0);
 const tab=(location.hash||"#orders").slice(1);
 const tabs=[["orders",`Orders (${orders.length})`],["wishlist",`Favourites (${wish.length})`],["following",`Following (${following.length})`],["messages",`Messages (${msgs.length})`],["custom",`Custom (${custom.length})`],["shop",`My shop (${mine.length})`]];
 let body="";
 if(tab==="orders")body=orders.length?orders.map(o=>`<div class="card" style="margin-bottom:14px"><div class="pad"><div class="spread"><b>${o.num}</b><span class="badge">${esc(o.status)}</span></div>
  <p class="small muted">${o.date} · ${money(o.total)} · +${o.coins} CraftCoins</p>
  ${o.items.map(i=>`<p style="margin:4px 0">• ${esc(i.name)} × ${i.qty} <span class="muted small">from ${esc(i.maker)}${i.pers?` · “${esc(i.pers)}”`:""}</span></p>`).join("")}
  <button class="btn small ghost" data-reorder="${o.num}">Buy again</button></div></div>`).join("")
  :`<div class="panel center"><p>No orders yet.</p><a class="btn" href="shop.html">Find something handmade</a></div>`;
 if(tab==="wishlist")body=wish.length?`<div class="grid">${wish.map(card).join("")}</div>`:`<div class="panel center"><p>No favourites saved yet — tap ♥ on any piece.</p><a class="btn" href="shop.html">Browse</a></div>`;
 if(tab==="following")body=following.length?`<div class="grid3">${following.map(id=>{const m=makerOf(id);const newest=PRODUCTS.find(p=>p.maker===id);
   return `<div class="card"><img class="thumb" src="images/${m.img}.jpg" alt=""><div class="pad"><h3><a href="maker.html?id=${id}" style="color:var(--ink)">${esc(m.name)}</a></h3>
   <p class="small muted">${esc(m.place)} · ${m.sales.toLocaleString()} sales</p>${newest?`<p class="small">Latest: <a href="product.html?id=${newest.id}">${esc(newest.name)}</a></p>`:""}
   <button class="btn small ghost" data-act="follow" data-id="${id}">Unfollow</button></div></div>`}).join("")}</div>`
  :`<div class="panel center"><p>You aren't following any makers yet.</p><a class="btn" href="makers.html">Meet the makers</a></div>`;
 if(tab==="messages")body=msgs.length?msgs.map(m=>`<div class="card" style="margin-bottom:14px"><div class="pad">
  <b>${esc(makerOf(m.maker).name)}</b> <span class="small muted">about ${esc(m.product)} · ${m.date}</span>
  <p>“${esc(m.text)}”</p><div class="panel" style="background:var(--sage2)"><b>Maker's reply:</b> ${esc(m.reply)}</div></div></div>`).join("")
  :`<div class="panel center"><p>No messages yet. Ask a maker about sizing, colours or a custom twist from any product page.</p><a class="btn" href="shop.html">Browse pieces</a></div>`;
 if(tab==="custom")body=custom.length?custom.map(c=>`<div class="card" style="margin-bottom:14px"><div class="pad"><div class="spread"><b>${esc(c.cat)} commission</b><span class="badge terra">${esc(c.status)}</span></div>
  <p class="small muted">With ${esc(makerOf(c.maker).name)} · budget $${c.budget} · needed by ${c.by} · ${esc(c.occasion)}</p><p>“${esc(c.desc)}”</p>
  <p class="small">Estimated quote: <b>$${Math.round(c.budget*.8)} – $${Math.round(c.budget*1.2)}</b>. The maker confirms a firm price before you pay.</p></div></div>`).join("")
  :`<div class="panel center"><p>No custom requests yet.</p><a class="btn" href="custom.html">Commission a piece</a></div>`;
 if(tab==="shop")body=mine.length?`<div class="grid">${mine.map(card).join("")}</div><p style="margin-top:18px"><a class="btn" href="sell.html">List another piece</a></p>`
  :`<div class="panel center"><p>You haven't opened a shop yet. Your first 20 listings are free.</p><a class="btn" href="sell.html">Open your shop</a></div>`;
 return `<section class="wrap"><div class="spread"><div><p class="eyebrow">Your account</p><h1>Hello, ${esc(u.name.split(" ")[0])}</h1>
 <p class="muted">${esc(u.email)}${u.shop?` · Shop: <b>${esc(u.shop)}</b>`:""}</p></div>
 <button class="btn ghost" data-act="logout">Sign out</button></div>
 <div class="three" style="margin:20px 0">
 <div class="panel"><div class="kpi">${orders.length}</div><p class="muted">orders placed</p></div>
 <div class="panel"><div class="kpi">${coins}</div><p class="muted">CraftCoins (${money(coins/20)} value · 100 = $5 off)</p><div class="progress"><i style="width:${coins%100}%"></i></div></div>
 <div class="panel"><div class="kpi">${following.length}</div><p class="muted">makers followed</p></div></div>
 <div class="tabs">${tabs.map(t=>`<a class="chip ${tab===t[0]?"on":""}" href="dashboard.html#${t[0]}">${t[1]}</a>`).join("")}</div>
 ${body}</section>`;
}
function bindDashboard(){
 $$("[data-reorder]").forEach(b=>b.onclick=()=>{const o=store.get("orders",[]).find(x=>x.num===b.dataset.reorder);
  o.items.forEach(i=>{const p=allProducts().find(x=>x.name===i.name);if(p)addToCart(p.id,i.qty,i.pers||"",false)});
  toast("Added to your basket — review and check out when ready.")});
}
function pageAbout(){return `<section class="wrap"><div class="two" style="align-items:center"><div>
 <p class="eyebrow">Our story</p><h1>A marketplace that knows its makers by name</h1>
 <p>Craftora began in 2019 as a weekend craft fair with 34 stalls. Today 12,400 independent artisans sell here — but every shop is still reviewed by a person, every fee is published, and every order tells you exactly whose hands made it.</p>
 <p>We believe objects should carry their making with them: the slight wobble in a thrown mug, the signature stitch in a basket, the note tucked into the parcel. That is what you are buying here, and it is why our buyers come back.</p>
 <div class="stats"><div><b>12,400</b><span class="muted small">maker shops</span></div><div><b>318k</b><span class="muted small">five-star reviews</span></div><div><b>93.5%</b><span class="muted small">of each sale to the maker</span></div></div>
 </div><img src="images/6634269.jpg" alt="Weaver working at a loom" style="border-radius:22px;aspect-ratio:4/3;object-fit:cover;width:100%"></div>
 <div class="three" style="margin-top:40px">${[["Verified handmade","Human review of every shop; factory goods and resellers are removed. If it is listed here, a person made it."],["Fair fees, always","6.5% when you sell, $0.20 per listing after your first 20 free. No advertising tolls, no surprise charges."],["Plastic-free by default","Makers ship in paper, wool and mushroom packaging. 94% of Craftora parcels are fully compostable."]].map(x=>`<div class="panel"><h3>${x[0]}</h3><p class="muted">${x[1]}</p></div>`).join("")}</div>
 <div class="panel center" style="margin-top:28px"><h2>Come and meet them</h2><p class="muted">Browse the makers, follow your favourites, or commission something that exists only for you.</p>
 <div class="row" style="justify-content:center"><a class="btn" href="makers.html">Meet the makers</a><a class="btn ghost" href="custom.html">Custom orders</a></div></div></section>`}
function pageContact(){return `<section class="wrap"><p class="eyebrow">We're here to help</p><h1>Contact Craftora</h1>
 <div class="two"><form class="panel" id="contactForm"><label>Your name</label><input name="name" required>
 <label>Email</label><input name="email" type="email" required>
 <label>Topic</label><select name="topic"><option>An order</option><option>Custom commission</option><option>Selling on Craftora</option><option>Returns</option><option>Something else</option></select>
 <label>Message</label><textarea name="msg" rows="5" required minlength="10"></textarea>
 <button class="btn" style="margin-top:16px">Send message</button><p class="small muted">We reply within one working day, Mon–Fri 9am–6pm.</p></form>
 <div><div class="panel"><h3>Other ways to reach us</h3>
 <p>✉ hello@craftora.example</p><p>☎ +44 20 7946 0958</p><p>⌂ Craftora Marketplace Ltd, 14 Artisan Row, London</p></div>
 <img src="images/4219650.jpg" alt="Hands weaving on a loom" style="border-radius:22px;aspect-ratio:16/9;object-fit:cover;width:100%;margin-top:20px"></div></div></section>`}
function bindContact(){$("#contactForm").addEventListener("submit",e=>{e.preventDefault();e.target.reset();toast("Message sent — we'll reply within one working day.")})}
function pageFaq(){const faqs=[
["How do I know items are really handmade?","Every shop is reviewed by our team before opening, and makers must show their process. We remove resellers and factory-made goods, and buyers can report anything that doesn't look handmade."],
["What's the difference between ready to ship and made to order?","Ready-to-ship pieces exist now and dispatch within the days shown. Made-to-order pieces are crafted after you order — the listing shows how long making takes, and personalization is usually available."],
["How much is shipping, and how long does it take?","Shipping is $6.95 flat, free on orders over $75, with tracked delivery 3–7 days after dispatch. Express courier is available at checkout for $12."],
["Can I return a personalized piece?","Personalized and made-to-order pieces can't be returned for change of mind, but if anything arrives faulty or not as described, the maker will remake or refund it. Ready-to-ship pieces have 30-day returns."],
["What are CraftCoins?","You earn 1 coin per $1 spent. Every 100 coins is worth $5 off a future order, applied automatically at checkout when you choose."],
["How do custom orders work?","Describe what you imagine on the custom orders page with a budget and date. A maker replies within 48 hours with a firm quote; you only pay when you approve it, and funds are held until your piece ships."],
["What does it cost to sell on Craftora?","Your first 20 listings are free, then $0.20 per listing. When you sell, we take 6.5% — you keep 93.5%. Payouts land every Friday."],
["Can I message a maker before buying?","Yes — use 'Message the maker' on any product page to ask about sizing, colours or a custom twist. Replies appear in your dashboard, usually within a day."]];
 return `<section class="wrap" style="max-width:860px"><p class="eyebrow">Help centre</p><h1>Frequently asked questions</h1>
 ${faqs.map(f=>`<details><summary>${f[0]}</summary><p class="muted">${f[1]}</p></details>`).join("")}
 <div class="panel center" style="margin-top:26px"><h3>Still stuck?</h3><p class="muted">Our support team includes former makers — we get it.</p><a class="btn" href="contact.html">Contact us</a></div></section>`}
const PAGES={index:[pageHome,bindHome],shop:[pageShop,bindShop],product:[pageProduct,bindProduct],makers:[pageMakers],maker:[pageMaker],custom:[pageCustom,bindCustom],sell:[pageSell,bindSell],gift:[pageGift,bindGift],checkout:[pageCheckout,bindCheckout],login:[()=>authPage("login"),()=>bindAuth("login")],signup:[()=>authPage("signup"),()=>bindAuth("signup")],forgot:[pageForgot,bindForgot],dashboard:[pageDashboard,bindDashboard],about:[pageAbout],contact:[pageContact,bindContact],faq:[pageFaq]};
function render(){
 applyTheme();const page=document.body.dataset.page;const[fn,bind]=PAGES[page]||PAGES.index;
 $("#app").innerHTML=header(page+".html")+`<main>${fn()}</main>`+footer();
 if(bind)bind();
}
window.addEventListener("hashchange",()=>{if(document.body.dataset.page==="dashboard")render()});
render();

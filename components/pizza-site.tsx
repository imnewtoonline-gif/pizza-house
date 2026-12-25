"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ArrowRight, Check, Clock3, Heart, MapPin, Menu, Minus, Plus, ShoppingBag, Star, X } from "lucide-react";

type Pizza = { id:number; name:string; description:string; price:number; category:string; tag?:string; image:string };
const pizzas:Pizza[] = [
 {id:1,name:"Margherita",description:"San Marzano tomato, fresh mozzarella, basil & extra virgin olive oil.",price:299,category:"Classic",tag:"Bestseller",image:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900&q=85"},
 {id:2,name:"Garden Party",description:"Roasted peppers, mushrooms, olives, onion & creamy mozzarella.",price:349,category:"Veg",image:"https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=900&q=85"},
 {id:3,name:"Smoky BBQ",description:"Smoky barbecue sauce, grilled chicken, red onion & coriander.",price:429,category:"Signature",tag:"Fan favourite",image:"https://images.unsplash.com/photo-1628840042765-356cda07504e?w=900&q=85"},
 {id:4,name:"Four Cheese",description:"Mozzarella, parmesan, cheddar & blue cheese with a honey drizzle.",price:399,category:"Veg",image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&q=85"},
 {id:5,name:"Pepperoni Party",description:"Classic pepperoni, bubbling mozzarella & slow-cooked tomato sauce.",price:449,category:"Signature",tag:"Popular",image:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900&q=85"},
 {id:6,name:"Spicy Paneer",description:"Tandoori paneer, peppers, red onion, chilli flakes & mint yoghurt.",price:379,category:"Veg",image:"https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=900&q=85"}
];
const money=(n:number)=>"₹"+n.toLocaleString("en-IN");

export default function PizzaSite(){
 const router=useRouter();
 const signOut=async()=>{const supabase=createClient();await supabase.auth.signOut();router.replace("/login");router.refresh();};
 const [menuItems,setMenuItems]=useState<Pizza[]>(pizzas);
 useEffect(()=>{let active=true;fetch("/api/menu").then(r=>r.json()).then(data=>{if(active&&Array.isArray(data.items)&&data.items.length){setMenuItems(data.items.map((item:any)=>({id:Number(item.id),name:item.name,description:item.description,price:Number(item.price),category:item.category,tag:item.tag||undefined,image:item.image})));}}).catch(()=>{});return()=>{active=false;};},[]);
 const [cart,setCart]=useState<Record<number,number>>({});
 const [filter,setFilter]=useState("All");
 const [cartOpen,setCartOpen]=useState(false);
 const [mobileOpen,setMobileOpen]=useState(false);
 const [orderSent,setOrderSent]=useState(false);
 const visible=useMemo(()=>filter==="All"?menuItems:menuItems.filter(p=>p.category===filter),[filter,menuItems]);
 const count=Object.values(cart).reduce((a,b)=>a+b,0);
 const total=menuItems.reduce((s,p)=>s+p.price*(cart[p.id]||0),0);
 const add=(id:number)=>setCart(old=>({...old,[id]:(old[id]||0)+1}));
 const change=(id:number,d:number)=>setCart(old=>({...old,[id]:Math.max(0,(old[id]||0)+d)}));
 const scrollMenu=()=>document.getElementById("menu")?.scrollIntoView({behavior:"smooth"});
 return <main>
  <div className="announcement">A little slice of happiness, delivered to your door. <span>Free delivery on orders above ₹599</span></div>
  <header className="header">
   <a className="brand" href="#"><span className="brand-mark">P<span>H</span></span><span className="brand-name">pizza<span>house</span><small>GOOD FOOD. GOOD MOOD.</small></span></a>
   <nav className={mobileOpen?"nav nav-open":"nav"}><a href="#menu" onClick={()=>setMobileOpen(false)}>Our menu</a><a href="#story" onClick={()=>setMobileOpen(false)}>Our story</a><a href="#visit" onClick={()=>setMobileOpen(false)}>Find us</a></nav>
   <div className="header-actions"><button className="signout-button" onClick={signOut} aria-label="Sign out"><span>Sign out</span></button><button className="cart-button" onClick={()=>setCartOpen(true)}><ShoppingBag size={17}/><span>My order</span><b>{count}</b></button><button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen?<X/>:<Menu/>}</button></div>
  </header>
  <section className="hero">
   <div className="hero-copy"><div className="eyebrow"><span/> FRESH FROM OUR OVEN</div><h1>Good things<br/>come in <em>pizza</em><br/>slices.</h1><p>Hand-stretched dough, the freshest ingredients, and a whole lot of love. Your next favourite slice is right here.</p><div className="hero-actions"><button className="primary-button" onClick={scrollMenu}>Explore the menu <ArrowRight size={17}/></button><div className="rating"><span className="stars">★★★★★</span><small>Loved by pizza people</small></div></div><div className="hero-note"><span className="note-icon"><Clock3 size={17}/></span><span><b>Made fresh, always</b><small>Good pizza takes a little time.</small></span></div></div>
   <div className="hero-visual"><div className="hero-photo"><img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&q=90" alt="Freshly baked pizza topped with cheese and basil"/></div><div className="hero-sticker"><span>MADE WITH</span><b>♥</b><span>LOVE & CHEESE</span></div><div className="floating-label"><span>01</span><div><b>Freshly baked</b><small>Never ever boring.</small></div></div></div>
  </section>
  <section className="benefits"><div><span>✳</span><b>Fresh ingredients</b><small>Only the good stuff</small></div><div><span>⌁</span><b>Dough made daily</b><small>Our secret is no secret</small></div><div><span>♡</span><b>Made with love</b><small>Every single order</small></div><div><span>♧</span><b>At your doorstep</b><small>Hot & ready to enjoy</small></div></section>
  <section className="menu-section" id="menu"><div className="section-heading"><div><div className="eyebrow"><span/> THE GOOD STUFF</div><h2>Meet your <em>new</em><br/>favourite pizza.</h2></div><p>From the classics you know to the flavours you didn't know you needed. There's a slice for every kind of day.</p></div>
   <div className="menu-toolbar"><div className="filters">{["All",...Array.from(new Set(menuItems.map(p=>p.category)))].map(f=><button key={f} className={filter===f?"filter active":"filter"} onClick={()=>setFilter(f)}>{f}</button>)}</div><span className="menu-count">{visible.length} delicious options</span></div>
   <div className="pizza-grid">{visible.map(p=><article className="pizza-card" key={p.id}><div className="pizza-image"><img src={p.image} alt={p.name}/>{p.tag&&<span className="pizza-tag">{p.tag}</span>}<button className="wish" aria-label={"Add "+p.name+" to favourites"}><Heart size={17}/></button></div><div className="pizza-info"><div className="pizza-meta"><span>{p.category}</span><span><Star size={12} fill="currentColor"/> 4.9</span></div><div className="pizza-title-row"><h3>{p.name}</h3><b>{money(p.price)}</b></div><p>{p.description}</p><button className="add-button" onClick={()=>add(p.id)}>{cart[p.id]?<><Check size={16}/> Added · {cart[p.id]}</>:<><Plus size={16}/> Add to order</>}</button></div></article>)}</div>
  </section>
  <section className="story-section" id="story"><div className="story-image"><img src="https://images.unsplash.com/photo-1579751626657-72bc17010498?w=1000&q=85" alt="Pizza being prepared with fresh ingredients"/><div className="story-stamp">A SLICE<br/>OF OUR<br/>STORY</div></div><div className="story-copy"><div className="eyebrow"><span/> A LITTLE ABOUT US</div><h2>Not just pizza.<br/><em>Our kind</em> of happy.</h2><p>We believe the best moments happen around a table. That's why we start with dough made fresh every day, top it with ingredients we love, and bake every pizza until it's just right.</p><p>No shortcuts. No fuss. Just really, really good pizza made for sharing (or not — we don't judge).</p><button className="text-button" onClick={scrollMenu}>Find your slice <ArrowRight size={17}/></button></div></section>
  <section className="cta-section"><div className="cta-content"><span className="cta-kicker">YOUR NEXT GOOD MEAL IS CALLING</span><h2>Life's too short<br/>for <em>bad pizza.</em></h2><p>Make tonight a pizza night. We know a place.</p><button className="light-button" onClick={scrollMenu}>Order something lovely <ArrowRight size={17}/></button></div><div className="cta-decoration">PIZZA<br/>IS ALWAYS<br/>A GOOD IDEA<span>✳</span></div></section>
  <footer id="visit"><div className="footer-main"><div><a className="brand footer-brand" href="#"><span className="brand-mark">P<span>H</span></span><span className="brand-name">pizza<span>house</span><small>GOOD FOOD. GOOD MOOD.</small></span></a><p>Good food, good mood, and a little extra cheese. That's the Pizza House promise.</p></div><div><h4>COME SAY HELLO</h4><p><MapPin size={15}/> Hyderabad, Telangana, India</p><p><Clock3 size={15}/> Every day · 11 AM – 11 PM</p></div><div><h4>HAVE A QUESTION?</h4><p>We'd love to hear from you.</p><a href="mailto:hello@pizzahouse.example">hello@pizzahouse.example</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Pizza House. Made with ♥ and extra cheese.</span><span>Freshly made. Happily shared.</span></div></footer>
  {cartOpen&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setCartOpen(false)}}><aside className="cart-drawer"><div className="drawer-head"><div><span className="eyebrow"><span/> YOUR GOOD STUFF</span><h2>Your order <em>({count})</em></h2></div><button className="close-button" onClick={()=>setCartOpen(false)} aria-label="Close cart"><X/></button></div>
   {orderSent?<div className="empty-cart"><div className="empty-icon"><Check size={28}/></div><h3>Looking delicious!</h3><p>This is a demo storefront. Your cart is ready, but online checkout hasn't been connected yet.</p><button className="primary-button" onClick={()=>{setOrderSent(false);setCartOpen(false)}}>Keep browsing</button></div>:count===0?<div className="empty-cart"><div className="empty-icon"><ShoppingBag size={28}/></div><h3>Your cart is feeling lonely.</h3><p>Let's fix that with something cheesy.</p><button className="primary-button" onClick={()=>{setCartOpen(false);scrollMenu()}}>Explore pizzas</button></div>:<><div className="cart-items">{menuItems.filter(p=>cart[p.id]>0).map(p=><div className="cart-item" key={p.id}><img src={p.image} alt=""/><div className="cart-item-info"><b>{p.name}</b><span>{money(p.price)}</span><div className="quantity"><button onClick={()=>change(p.id,-1)} aria-label="Decrease quantity"><Minus size={13}/></button><span>{cart[p.id]}</span><button onClick={()=>change(p.id,1)} aria-label="Increase quantity"><Plus size={13}/></button></div></div><b>{money(p.price*cart[p.id])}</b></div>)}</div><div className="cart-summary"><div><span>Subtotal</span><b>{money(total)}</b></div><div><span>Delivery</span><b>{total>=599?"FREE":"Calculated at checkout"}</b></div><div className="total-row"><span>Total</span><b>{money(total)}</b></div><button className="primary-button checkout-button" onClick={()=>setOrderSent(true)}>Continue <ArrowRight size={17}/></button><small>Demo only · Payment and order submission are not connected.</small></div></>}
  </aside></div>}
 </main>;
}

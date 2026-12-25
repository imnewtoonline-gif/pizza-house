"use client";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
type Item={id:number;name:string;description:string;price:number;category:string;tag:string|null;image:string;is_available:boolean};
const blank={name:"",description:"",price:"",category:"Classic",tag:"",image:"",is_available:true};
const input:React.CSSProperties={width:"100%",boxSizing:"border-box",padding:11,border:"1px solid #ded6cf",borderRadius:8,background:"#fff",color:"#211b17"};
export default function AdminMenu(){
 const router=useRouter();const [items,setItems]=useState<Item[]>([]);const [form,setForm]=useState(blank);const [editing,setEditing]=useState<number|null>(null);const [busy,setBusy]=useState(false);const [notice,setNotice]=useState("");
 async function load(){const r=await fetch("/api/admin/menu");const d=await r.json();if(r.ok)setItems(d.items||[]);else setNotice(d.error||"Could not load menu.");}
 useEffect(()=>{void load();},[]);
 async function save(e:FormEvent){e.preventDefault();setBusy(true);setNotice("");try{const r=await fetch("/api/admin/menu",{method:editing?"PATCH":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...form,price:Number(form.price),id:editing})});const d=await r.json();if(!r.ok)throw new Error(d.error||"Save failed.");setForm(blank);setEditing(null);await load();setNotice("Menu item saved.");}catch(e){setNotice(e instanceof Error?e.message:"Save failed.");}finally{setBusy(false);}}
 async function remove(id:number){if(!confirm("Delete this menu item?"))return;const r=await fetch("/api/admin/menu",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id})});const d=await r.json();if(!r.ok){setNotice(d.error||"Delete failed.");return;}await load();setNotice("Menu item deleted.");}
 async function signOut(){const supabase=createClient();await supabase.auth.signOut();router.replace("/glitch");router.refresh();}
 function edit(item:Item){setEditing(item.id);setForm({name:item.name,description:item.description,price:String(item.price),category:item.category,tag:item.tag||"",image:item.image,is_available:item.is_available});}
 return <main style={{minHeight:"100vh",background:"#f7f2ec",color:"#211b17",padding:24,fontFamily:"Arial,sans-serif"}}><div style={{maxWidth:1100,margin:"0 auto"}}>
 <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:16,flexWrap:"wrap",marginBottom:28}}><div><div style={{color:"#d95b36",fontWeight:700,letterSpacing:2,fontSize:12}}>PIZZA HOUSE · PRIVATE ADMIN</div><h1 style={{fontSize:34,margin:"8px 0"}}>Menu manager</h1><p style={{margin:0,color:"#756b63"}}>Add, edit, hide or remove items from the live storefront.</p></div><button onClick={signOut} style={{padding:"10px 16px",borderRadius:8,border:"1px solid #d8cec5",background:"white",cursor:"pointer"}}>Sign out</button></header>
 <div className="admin-columns"><form onSubmit={save} style={{background:"white",padding:22,borderRadius:14,display:"grid",gap:13,boxShadow:"0 4px 20px #3322110c"}}>
 <h2 style={{margin:0}}>{editing?"Edit menu item":"Add menu item"}</h2>
 <label style={{display:"grid",gap:6}}>Name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} style={input}/></label>
 <label style={{display:"grid",gap:6}}>Description<textarea required value={form.description} onChange={e=>setForm({...form,description:e.target.value})} style={{...input,minHeight:82}}/></label>
 <label style={{display:"grid",gap:6}}>Price (₹)<input required type="number" min="1" step="1" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} style={input}/></label>
 <label style={{display:"grid",gap:6}}>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})} style={input}><option>Classic</option><option>Veg</option><option>Signature</option><option>Drinks</option><option>Sides</option><option>Desserts</option></select></label>
 <label style={{display:"grid",gap:6}}>Badge (optional)<input value={form.tag} onChange={e=>setForm({...form,tag:e.target.value})} style={input}/></label>
 <label style={{display:"grid",gap:6}}>Image URL<input required type="url" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} style={input}/></label>
 <label style={{display:"flex",gap:9,alignItems:"center"}}><input type="checkbox" checked={form.is_available} onChange={e=>setForm({...form,is_available:e.target.checked})}/> Available on storefront</label>
 <button disabled={busy} style={{background:"#e95b35",color:"white",border:0,padding:13,borderRadius:8,fontWeight:700,cursor:"pointer"}}>{busy?"Saving…":editing?"Update item":"Add item"}</button>
 {editing&&<button type="button" onClick={()=>{setEditing(null);setForm(blank)}} style={{padding:10,borderRadius:8,border:"1px solid #ddd",background:"white"}}>Cancel edit</button>}
 {notice&&<p role="status" style={{margin:0,color:"#9b452b"}}>{notice}</p>}</form>
 <section style={{display:"grid",gap:12}}><h2 style={{margin:"0 0 4px"}}>Current menu ({items.length})</h2>{items.map(item=><article key={item.id} style={{background:"white",borderRadius:12,padding:14,display:"flex",gap:12,alignItems:"center",boxShadow:"0 4px 20px #3322110c"}}><img src={item.image} alt="" style={{width:76,height:76,objectFit:"cover",borderRadius:9}}/><div style={{flex:1,minWidth:0}}><b>{item.name}</b><div style={{fontSize:13,color:"#756b63"}}>{item.category} · ₹{item.price} · {item.is_available?"Visible":"Hidden"}</div><p style={{fontSize:12,color:"#756b63",margin:"5px 0 0"}}>{item.description}</p></div><div style={{display:"grid",gap:6}}><button onClick={()=>edit(item)} style={{padding:"7px 10px",border:"1px solid #ddd",background:"white",borderRadius:7}}>Edit</button><button onClick={()=>remove(item.id)} style={{padding:"7px 10px",border:"1px solid #e8c4b9",color:"#a33",background:"white",borderRadius:7}}>Delete</button></div></article>)}</section></div>
 <style>{".admin-columns{display:grid;grid-template-columns:minmax(280px,.85fr) minmax(320px,1.15fr);gap:24px;align-items:start}@media(max-width:760px){.admin-columns{grid-template-columns:1fr}}"}</style>
 </div></main>;
}

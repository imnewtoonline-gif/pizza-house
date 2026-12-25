import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
async function getAdmin() {
  const supabase=await createClient();
  const {data:{user},error}=await supabase.auth.getUser();
  if(error||!user||user.app_metadata?.role!=="admin")return {response:NextResponse.json({error:"Forbidden"},{status:403})} as const;
  return {supabase} as const;
}
export async function GET(){
  const auth=await getAdmin();if("response" in auth)return auth.response;
  const {data,error}=await auth.supabase.from("menu_items").select("*").order("id");
  if(error)return NextResponse.json({error:error.message},{status:500});
  return NextResponse.json({items:data});
}
function parse(body:any){
  return {name:String(body.name||"").trim(),description:String(body.description||"").trim(),price:Number(body.price),category:String(body.category||"").trim(),tag:body.tag?String(body.tag).trim():null,image:String(body.image||"").trim(),is_available:body.is_available!==false};
}
function valid(item:ReturnType<typeof parse>){return !!item.name&&!!item.description&&Number.isFinite(item.price)&&item.price>0&&!!item.category&&/^https?:\/\//i.test(item.image);}
export async function POST(request:NextRequest){
  const auth=await getAdmin();if("response" in auth)return auth.response;
  const item=parse(await request.json());if(!valid(item))return NextResponse.json({error:"Enter valid menu details and an http(s) image URL."},{status:400});
  const {data,error}=await auth.supabase.from("menu_items").insert(item).select().single();
  if(error)return NextResponse.json({error:error.message},{status:500});return NextResponse.json({item:data},{status:201});
}
export async function PATCH(request:NextRequest){
  const auth=await getAdmin();if("response" in auth)return auth.response;
  const body=await request.json();const id=Number(body.id);const item=parse(body);
  if(!Number.isInteger(id)||id<1||!valid(item))return NextResponse.json({error:"Invalid item or menu details."},{status:400});
  const {data,error}=await auth.supabase.from("menu_items").update(item).eq("id",id).select().single();
  if(error)return NextResponse.json({error:error.message},{status:500});return NextResponse.json({item:data});
}
export async function DELETE(request:NextRequest){
  const auth=await getAdmin();if("response" in auth)return auth.response;
  const id=Number((await request.json()).id);if(!Number.isInteger(id)||id<1)return NextResponse.json({error:"Invalid item ID."},{status:400});
  const {error}=await auth.supabase.from("menu_items").delete().eq("id",id);
  if(error)return NextResponse.json({error:error.message},{status:500});return NextResponse.json({ok:true});
}
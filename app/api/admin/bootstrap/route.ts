import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
export async function POST(request: NextRequest) {
  const setupToken=process.env.ADMIN_SETUP_TOKEN;
  const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secret=process.env.SUPABASE_SECRET_KEY;
  if(!setupToken||!url||!secret)return NextResponse.json({error:"Admin bootstrap is not configured. Add the required Cloudflare secrets."},{status:503});
  let body:{email?:string;password?:string;setupToken?:string};
  try{body=await request.json();}catch{return NextResponse.json({error:"Invalid request."},{status:400});}
  if(body.setupToken!==setupToken)return NextResponse.json({error:"Invalid setup secret."},{status:403});
  if(!body.email||!/^\S+@\S+\.\S+$/.test(body.email)||!body.password||body.password.length<10)return NextResponse.json({error:"Enter a valid email and a password of at least 10 characters."},{status:400});
  const admin=createSupabaseClient(url,secret,{auth:{autoRefreshToken:false,persistSession:false}});
  const {data:users,error:listError}=await admin.auth.admin.listUsers({page:1,perPage:1000});
  if(listError)return NextResponse.json({error:"Could not check existing administrators."},{status:500});
  if(users.users.some(user=>user.app_metadata?.role==="admin"))return NextResponse.json({error:"An administrator already exists. First-time setup is closed."},{status:409});
  const {data,error}=await admin.auth.admin.createUser({email:body.email,password:body.password,email_confirm:true,app_metadata:{role:"admin"}});
  if(error||!data.user)return NextResponse.json({error:error?.message||"Could not create administrator."},{status:400});
  return NextResponse.json({ok:true,userId:data.user.id},{status:201});
}
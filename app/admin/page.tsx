 "use client";
import { useEffect,useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { categories,slugify,type NewsArticle } from "@/lib/news";
export default function Admin(){
 const router=useRouter();
 const [session,setSession]=useState<any>(null); const [items,setItems]=useState<NewsArticle[]>([]);
 const [loading,setLoading]=useState(true); const [message,setMessage]=useState("");
 const [editing,setEditing]=useState<string|null>(null);
 const [form,setForm]=useState({title:"",slug:"",summary:"",content:"",category:"मोरङ",location:"",author:"Morang Update",image_url:"",published:true});
 useEffect(()=>{if(!supabase){setLoading(false);return;} supabase.auth.getSession().then(({data})=>{setSession(data.session);setLoading(false);}); const {data:{subscription}}=supabase.auth.onAuthStateChange((_e,s)=>setSession(s)); return()=>subscription.unsubscribe();},[]);
 async function load(){if(!supabase)return;const {data,error}=await supabase.from("news").select("*").order("created_at",{ascending:false});if(error)setMessage(error.message);setItems((data||[]) as NewsArticle[]);}
 useEffect(()=>{if(session)load();},[session]);
 async function login(e:React.FormEvent<HTMLFormElement>){e.preventDefault();if(!supabase)return;const fd=new FormData(e.currentTarget);const {error}=await supabase.auth.signInWithPassword({email:String(fd.get("email")),password:String(fd.get("password"))});setMessage(error?.message||"लगइन भयो।");}
 async function save(e:React.FormEvent){e.preventDefault();if(!supabase)return;const payload={...form,slug:form.slug||slugify(form.title),published_at:form.published?new Date().toISOString():null};let result;if(editing)result=await supabase.from("news").update(payload).eq("id",editing);else result=await supabase.from("news").insert(payload);if(result.error){setMessage(result.error.message);return;}setMessage("समाचार सुरक्षित भयो।");setEditing(null);setForm({title:"",slug:"",summary:"",content:"",category:"मोरङ",location:"",author:"Morang Update",image_url:"",published:true});load();}
 function edit(a:NewsArticle){setEditing(a.id);setForm({title:a.title,slug:a.slug,summary:a.summary,content:a.content,category:a.category,location:a.location||"",author:a.author,image_url:a.image_url||"",published:a.published});window.scrollTo({top:0,behavior:"smooth"});}
 async function remove(id:string){if(!supabase||!confirm("यो समाचार मेटाउने हो?"))return;const {error}=await supabase.from("news").delete().eq("id",id);setMessage(error?.message||"समाचार मेटाइयो।");load();}
 async function upload(file:File){if(!supabase)return;const ext=file.name.split(".").pop()||"jpg";const path=`${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;const {error}=await supabase.storage.from("news-images").upload(path,file,{upsert:false});if(error){setMessage(error.message);return;}const {data}=supabase.storage.from("news-images").getPublicUrl(path);setForm(f=>({...f,image_url:data.publicUrl}));setMessage("तस्बिर अपलोड भयो।");}
 if(loading)return <main className="admin-shell">लोड हुँदैछ…</main>;
 if(!supabase)return <main className="admin-shell"><h1>Admin setup आवश्यक छ</h1><p>पहिले .env.local मा Supabase URL र anon key राख्नुहोस्।</p></main>;
 if(!session)return <main className="admin-shell"><a href="/" className="backlink">← वेबसाइटमा फर्कनुहोस्</a><div className="login-box"><div className="brandmark">MU</div><h1>Admin Login</h1><p>समाचार व्यवस्थापन गर्न लगइन गर्नुहोस्।</p><form onSubmit={login} className="form"><label>Email<input name="email" type="email" required/></label><label>Password<input name="password" type="password" required/></label><button className="primary">लगइन गर्नुहोस्</button></form>{message&&<p className="message">{message}</p>}</div></main>;
 return <main className="admin-shell"><div className="admin-top"><div><a href="/" className="backlink">← वेबसाइट हेर्नुहोस्</a><h1>समाचार व्यवस्थापन</h1></div>
  <button
  className="secondary"
  onClick={async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  }}
>
  Logout
</button>
     </div>
 <section className="editor"><h2>{editing?"समाचार सम्पादन":"नयाँ समाचार प्रकाशित गर्नुहोस्"}</h2><form className="form" onSubmit={save}>
 <label>शीर्षक *<input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label>
 <label>URL Slug (खाली राखे स्वतः बन्छ)<input value={form.slug} onChange={e=>setForm({...form,slug:e.target.value})}/></label>
 <label>छोटो विवरण *<textarea required rows={3} value={form.summary} onChange={e=>setForm({...form,summary:e.target.value})}/></label>
 <label>समाचारको पूरा विवरण *<textarea required rows={10} value={form.content} onChange={e=>setForm({...form,content:e.target.value})}/></label>
 <div className="form-two"><label>वर्ग<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.filter(x=>x!=="सबै समाचार").map(x=><option key={x}>{x}</option>)}</select></label><label>स्थान<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="जस्तै: विराटनगर"/></label></div>
 <label>लेखक<input value={form.author} onChange={e=>setForm({...form,author:e.target.value})}/></label>
 <label>तस्बिर URL<input value={form.image_url} onChange={e=>setForm({...form,image_url:e.target.value})} placeholder="https://..."/></label>
 <label>वा तस्बिर अपलोड गर्नुहोस्<input type="file" accept="image/*" onChange={e=>e.target.files?.[0]&&upload(e.target.files[0])}/></label>
 <label className="check"><input type="checkbox" checked={form.published} onChange={e=>setForm({...form,published:e.target.checked})}/> प्रकाशित गर्ने</label>
 <div className="actions"><button className="primary">{editing?"अपडेट गर्नुहोस्":"समाचार सुरक्षित गर्नुहोस्"}</button>{editing&&<button type="button" className="secondary" onClick={()=>{setEditing(null);setForm({title:"",slug:"",summary:"",content:"",category:"मोरङ",location:"",author:"Morang Update",image_url:"",published:true});}}>रद्द गर्नुहोस्</button>}</div>
 </form>{message&&<p className="message">{message}</p>}</section>
 <section className="manage"><h2>प्रकाशित/ड्राफ्ट समाचार ({items.length})</h2>{items.map(a=><div className="manage-item" key={a.id}><div><b>{a.title}</b><small>{a.category} · {a.published?"प्रकाशित":"ड्राफ्ट"}</small></div><div className="actions"><button className="secondary" onClick={()=>edit(a)}>Edit</button><button className="danger" onClick={()=>remove(a.id)}>Delete</button></div></div>)}</section></main>;
}

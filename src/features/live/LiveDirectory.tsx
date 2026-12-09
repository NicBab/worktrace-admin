"use client";
import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api/api-client";
import { getApiErrorMessage } from "@/lib/api/api-error";
import { usePlatformSession } from "@/features/auth/PlatformSessionProvider";
type Org = {id:string;name:string;slug:string;isActive:boolean;archivedAt:string|null;createdAt:string;_count:{memberships:number;customers:number}};
type User = {id:string;firstName:string;lastName:string;email:string;isActive:boolean;emailVerifiedAt:string|null;memberships:{organizationId:string;role:string;status:string}[]};
type Log = {id:string;action:string;actorUserId:string|null;actorType:string;organizationId:string|null;resourceType:string;resourceId:string|null;outcome:string;createdAt:string};
type Kind = "organizations"|"users"|"audit-logs";
type Result = {page:number;organizations?:Org[];users?:User[];logs?:Log[]};
export function LiveDirectory({kind}:{kind:Kind}) {
 const {session,reloadSession}=usePlatformSession();
 const [page,setPage]=useState(1); const [version,setVersion]=useState(0);
 const [result,setResult]=useState<Result|null>(null); const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
 useEffect(()=>{const controller=new AbortController(); apiRequest<Result>(`/platform-admin/${kind}?page=${page}`,{signal:controller.signal}).then(data=>{if(!controller.signal.aborted)setResult(data);}).catch(e=>{if(!controller.signal.aborted)setError(getApiErrorMessage(e));});return()=>controller.abort();},[kind,page,version]);
 const rows=result?.organizations??result?.users??result?.logs??[];
 function navigate(next:number){setResult(null);setError("");setPage(next);}
 async function toggle(org:Org){if(!window.confirm(`${org.isActive?"Deactivate":"Activate"} ${org.name}?`))return;setBusy(true);setError("");try{await reloadSession();await apiRequest(`/platform-admin/organizations/${encodeURIComponent(org.id)}/status`,{method:"POST",body:{isActive:!org.isActive},refreshOnUnauthorized:false});setResult(null);setVersion(v=>v+1);}catch(e){setError(getApiErrorMessage(e));}finally{setBusy(false);}}
 const cell="px-4 py-3 text-left align-top";
 return <section className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
 <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold">Live {kind.replace("-"," ")}</h2><button className="rounded border px-3 py-2 text-sm" onClick={()=>{setResult(null);setError("");setVersion(v=>v+1);}}>Refresh</button></div>
 {error&&<p role="alert" className="mb-3 text-sm text-red-700">{error}</p>}
 {!result&&!error&&<p>Loading…</p>}{result&&rows.length===0&&<p>No records on this page.</p>}
 {result&&rows.length>0&&<div className="overflow-x-auto"><table className="w-full text-sm"><thead className="bg-zinc-50"><tr>{(kind==="organizations"?["Organization","Status","Members / customers","Action"]:kind==="users"?["User","Status","Memberships"]:["Event","Actor / organization","Resource","Date"]).map(h=><th className={cell} key={h}>{h}</th>)}</tr></thead><tbody>
 {result.organizations?.map(o=><tr className="border-t border-zinc-100" key={o.id}><td className={cell}>{o.name}<div className="text-zinc-500">{o.slug}</div></td><td className={cell}>{o.archivedAt?"Archived":o.isActive?"Active":"Inactive"}</td><td className={cell}>{o._count.memberships} / {o._count.customers}</td><td className={cell}>{session?.platformAdmin.role==="SUPER_ADMIN"&&!o.archivedAt&&<button disabled={busy} className="rounded border px-3 py-1 text-blue-700 disabled:opacity-50" onClick={()=>void toggle(o)}>{o.isActive?"Deactivate":"Activate"}</button>}</td></tr>)}
 {result.users?.map(u=><tr className="border-t border-zinc-100" key={u.id}><td className={cell}>{u.firstName} {u.lastName}<div className="text-zinc-500">{u.email}</div></td><td className={cell}>{u.isActive?"Active":"Disabled"} · {u.emailVerifiedAt?"Verified":"Unverified"}</td><td className={cell}>{u.memberships.map((m,i)=><div key={i}>{m.role} · {m.status}<div className="text-xs text-zinc-500">{m.organizationId}</div></div>)}</td></tr>)}
 {result.logs?.map(l=><tr className="border-t border-zinc-100" key={l.id}><td className={cell}>{l.action}<div>{l.outcome}</div></td><td className={cell}>{l.actorType}<div>{l.actorUserId??"—"}</div><div>{l.organizationId??"—"}</div></td><td className={cell}>{l.resourceType}<div>{l.resourceId??"—"}</div></td><td className={cell}>{new Date(l.createdAt).toLocaleString()}</td></tr>)}
 </tbody></table></div>}
 <div className="mt-4 flex items-center gap-3 text-sm"><button className="rounded border px-3 py-1 disabled:opacity-40" disabled={page===1||busy} onClick={()=>navigate(page-1)}>Previous</button>Page {page}<button className="rounded border px-3 py-1 disabled:opacity-40" disabled={!result||rows.length<50||busy||page>=10000} onClick={()=>navigate(page+1)}>Next</button></div></section>;
}

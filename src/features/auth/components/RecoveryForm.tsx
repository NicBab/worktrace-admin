"use client";
import { useState, type FormEvent } from "react";
import { QRCodeSVG } from "qrcode.react";
import { requestRecoveryEmail, verifyRecoveryEmail, beginSelfRecovery, confirmRecovery, type Replacement } from "../mfa.api";
export function RecoveryForm() {
 const [method,setMethod]=useState<"TOTP"|"RECOVERY"|"EMAIL">("TOTP");
 const [sent,setSent]=useState(false), [code,setCode]=useState(""), [replacement,setReplacement]=useState<Replacement>(), [codes,setCodes]=useState<string[]>(), [busy,setBusy]=useState(false), [error,setError]=useState("");
 async function submit(e:FormEvent<HTMLFormElement>) { e.preventDefault(); if(busy)return; setBusy(true);setError("");try {
 if(replacement){const result=await confirmRecovery(replacement.approval,code);setCodes(result.recoveryCodes);setReplacement(undefined);}
 else if(method==="EMAIL"&&!sent){await requestRecoveryEmail();setSent(true);}
 else {setReplacement(method==="EMAIL"?await verifyRecoveryEmail(code):await beginSelfRecovery(code,method));}
 setCode("");
 }catch{setError("Unable to verify or send recovery code. Check your code or return to sign in if your request expired.");}finally{setBusy(false);}}
 if(codes)return <div className="space-y-4"><h2 className="font-semibold">Authenticator replaced</h2><p>Previous sessions and trusted devices have been revoked. Save these optional backup codes securely.</p><pre className="whitespace-pre-wrap rounded border p-3">{codes.join("\n")}</pre><a className="underline" href="/">Return to sign in</a></div>;
 return <form onSubmit={submit} className="space-y-4"><h2 className="text-lg font-semibold">Recover your account</h2>{error&&<p role="alert">{error}</p>}
 {replacement?<><p>Scan this QR code with your new authenticator, then enter its rotating code.</p><div className="mx-auto w-fit bg-white p-3"><QRCodeSVG value={replacement.uri} size={208} marginSize={4}/></div></>:<><label className="block">Recovery method<select disabled={busy||sent} className="block w-full rounded border bg-transparent p-2" value={method} onChange={e=>{setMethod(e.target.value as typeof method);setCode("");}}><option value="TOTP">Existing authenticator</option><option value="RECOVERY">Backup code</option></select></label>{sent&&<p>Check your verified email for the recovery code.</p>}</>}
 {(replacement||method!=="EMAIL"||sent)&&<label className="block">{replacement?"New authenticator code":"Verification code"}<input className="block w-full rounded border bg-transparent p-3" required autoComplete="one-time-code" value={code} onChange={e=>setCode(e.target.value)} disabled={busy} maxLength={!replacement&&method==="RECOVERY"?35:6} pattern={!replacement&&method==="RECOVERY"?undefined:"[0-9]{6}"}/></label>}
 <button disabled={busy} className="w-full rounded-lg p-3 font-medium bg-orange-500 text-white">{busy?"Please wait…":replacement?"Verify new authenticator":method==="EMAIL"&&!sent?"Send email code":"Continue"}</button><a href="/" className="block text-sm underline">Return to sign in</a></form>;
}

// Stable per pupil + task: never shuffle a choice again after an error or reload.
// Values remain unchanged; only the display order is changed.
export function hashKey(key){let h=2166136261;for(const c of String(key)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
export function shuffled(values,key){const a=[...values];let x=hashKey(key)||1;for(let i=a.length-1;i>0;i--){x^=x<<13;x^=x>>>17;x^=x<<5;const j=(x>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
export function wording(values,key){return values[hashKey(key)%values.length]}
export async function learnerKey(db){try{const {data}=await db.auth.getSession();if(data?.session?.user?.id)return data.session.user.id}catch{}try{const k='iw-choice-order-key';let v=localStorage.getItem(k);if(!v){v=crypto.randomUUID();localStorage.setItem(k,v)}return v}catch{return String(Math.random())}}

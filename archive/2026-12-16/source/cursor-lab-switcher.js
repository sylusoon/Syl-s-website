(function(){const V=window.SylviaCursor&&SylviaCursor.concepts;if(!V)return;
const bar=document.createElement('div');bar.className='cc-lab';
bar.innerHTML='<span>CURSOR</span>'+Object.keys(V).map((k,i)=>`<button type="button" data-k="${k}">${i+1} ${V[k].name}</button>`).join('');
document.body.append(bar);const st=document.createElement('style');
st.textContent='.cc-lab{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:2147483640;display:flex;gap:2px;align-items:center;padding:5px;border:1px solid rgba(196,200,210,.25);border-radius:30px;background:rgba(16,16,20,.85);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:#a7a9b5;white-space:nowrap}.cc-lab span{padding:0 10px;letter-spacing:.18em;font-size:9px}.cc-lab button{padding:8px 11px;border-radius:20px;color:#c4c8d2;font-size:11px}.cc-lab button[aria-pressed=true]{background:#f5f4f0;color:#101014}';
document.head.append(st);
const set=k=>{SylviaCursor.use(k);bar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k))};
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(b)set(b.dataset.k)});
addEventListener('keydown',e=>{const n=+e.key;const ks=Object.keys(V);if(n>=1&&n<=ks.length)set(ks[n-1])});set(Object.keys(V)[0])})();

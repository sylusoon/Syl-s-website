/* Visitor counts through Vercel Web Analytics (free plan: page views only, no UTM or custom events).
   Pages live behind the hash (#/work), which Vercel does not tell apart, so each one is reported as a path (/work).
   A tagged link such as sylusoon.com/?from=acme is reported as /from-acme/work, so its visits show up separately. */
(()=>{
  const tag=(new URLSearchParams(location.search).get('from')||'').toLowerCase().replace(/[^a-z0-9_-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40);
  const page=()=>'/'+[tag&&'from-'+tag,...location.hash.replace(/^#\/?/,'').split(/[/?]/)].filter(Boolean).join('/');
  window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
  window.va('beforeSend',e=>({...e,url:location.origin+page()}));
  let last;
  const view=()=>{
    const path=page();
    if(path===last||/^#\/?soula\b/.test(location.hash))return;   // #/soula only redirects to #/music
    last=path;window.va('pageview',{route:path,path});
  };
  const s=document.createElement('script');
  s.defer=true;s.src='/_vercel/insights/script.js';s.dataset.disableAutoTrack='1';
  document.head.appendChild(s);
  addEventListener('hashchange',view);
  view();

  /* The visit log Sylvia reads at /visits (api/visit.js adds the IP address). One entry per browser tab. */
  try{
    if(sessionStorage.getItem('sl-visit'))return;
    sessionStorage.setItem('sl-visit','1');
  }catch{}
  let ref='';
  try{ref=new URL(document.referrer).hostname}catch{}
  fetch('/api/visit',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},
    body:JSON.stringify({page:location.hash.replace(/^#/,'').split('?')[0]||'/',from:tag,ref:ref===location.hostname?'':ref})}).catch(()=>{});
})();

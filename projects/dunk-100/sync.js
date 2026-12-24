'use strict';
(()=>{
  const badge=document.createElement('button');
  badge.className='text-btn';
  document.querySelector('.footer').prepend(badge);
  const access=KEY+'access.v2';
  const incoming=location.hash.match(/^#sync=([a-f0-9]{64})$/);
  if(incoming) history.replaceState(null,'',location.pathname);
  let token;
  try{token=incoming?.[1]||localStorage.getItem(access);}
  catch{}
  if(!token){
    badge.textContent='仅本机 · 连接同步';
    badge.onclick=()=>{
      const input=prompt('粘贴起跳日记私人同步链接');
      const m=input?.trim().match(/#sync=([a-f0-9]{64})$/);
      if(m){location.hash='sync='+m[1];location.reload();}
    };
    return;
  }
  const keys=['takeoff'];
  for(let i=1;i<=100;i++)keys.push('log.'+i,'session.'+i);
  const localPut=put;
  let timer,busy=false,again=false;
  const stamp=k=>get('stamp.'+k)??get(k)?.updatedAt??0;
  put=(k,v)=>{
    localPut(k,v);
    if(!keys.includes(k))return;
    localPut('stamp.'+k,Math.max(Date.now(),stamp(k)+1));
    badge.textContent='等待同步';
    clearTimeout(timer);
    timer=setTimeout(sync,k.startsWith('session.')?1200:100);
  };
  async function request(patch){
    const res=await fetch('/api/dunk-sync',{
      method:patch?'POST':'GET',cache:'no-store',keepalive:!!patch&&JSON.stringify(patch).length<15000,
      headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
      body:patch?JSON.stringify(patch):undefined,signal:AbortSignal.timeout(20000)
    });
    if(!res.ok)throw Error(String(res.status));
    return res.json();
  }
  async function sync(){
    if(busy){again=true;return;}
    busy=true;
    badge.textContent='同步中…';
    try{
      let remote=await request();
      localStorage.setItem(access,token);
      if(!get('backup.v2'))localPut('backup.v2',Object.fromEntries(keys.filter(k=>get(k)!=null).map(k=>[k,get(k)])));
      const patch={};
      for(const k of keys){
        const at=stamp(k),value=get(k);
        if((value!==null||at>0)&&at>(remote[k]?.at??-1))patch[k]={at,value};
      }
      if(Object.keys(patch).length)remote=await request(patch);
      let changed=false;
      for(const k of keys){
        const r=remote[k];
        if(!r||r.at<stamp(k))continue;
        if(r.at!==stamp(k)||JSON.stringify(get(k))!==JSON.stringify(r.value)){
          localPut(k,r.value);localPut('stamp.'+k,r.at);changed=true;
        }
      }
      if(changed&&!dialog.open)render();
      badge.textContent=canSave?'已同步 · 复制私人链接':'本机存储不可用';
      badge.onclick=async()=>{
        const url=location.origin+location.pathname+'#sync='+token;
        try{await navigator.clipboard.writeText(url);toast('已复制，仅在自己的设备上打开');}
        catch{prompt('私人同步链接，请勿外传',url);}
      };
    }catch(e){
      badge.textContent=e.message==='401'?'链接无效 · 重试':'未同步 · 点击重试';
      badge.onclick=sync;
    }finally{busy=false;if(again){again=false;setTimeout(sync,300);}}
  }
  addEventListener('online',sync);
  document.addEventListener('visibilitychange',sync);
  dialog.addEventListener('close',()=>{render();sync();});
  setInterval(()=>{if(!document.hidden)sync();},20000);
  sync();
})();

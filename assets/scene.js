// 动效只作增强，关闭脚本时页面和相册原图链接仍可使用。
(() => {
  const $ = selector => document.querySelector(selector);
  const root = document.documentElement;
  const motion = $('#motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const opening = $('#opening');
  const replay = $('#replay');
  const key = 'zxc-pixel-2:';
  function setting(name,value) {
    try {
      if (value !== undefined) sessionStorage.setItem(key + name,value);
      return sessionStorage.getItem(key + name);
    } catch { return null; }
  }
  function renderMotion(on){
    root.classList.toggle('still',!on);
    const label=on?'暂停动效':'开启动效';
    motion.setAttribute('aria-label',label);
    motion.title=label;
    motion.querySelector('path').setAttribute('d',on?'M4 3h4v14H4zm8 0h4v14h-4z':'M5 2L18 10 5 18Z');
  }
  let timer;
  function end(){
    if (!opening || opening.hidden) return;
    clearTimeout(timer);
    opening.hidden=true;
    document.body.classList.remove('playing');
  }
  function play(){
    if (!opening || !opening.hidden) return;
    opening.hidden=false;
    document.body.classList.add('playing');
    setting('seen','yes');
    timer=setTimeout(end,1700);
  }
  renderMotion(!reduced.matches && setting('pause')!=='yes');
  motion.hidden=false;
  motion.onclick=()=>{
    const on=root.classList.contains('still');
    setting('pause',on?'no':'yes');
    renderMotion(on);
    end();
  };
  reduced.addEventListener('change',e=>{
    renderMotion(!e.matches && setting('pause')!=='yes');
    if(e.matches) end();
  });
  if (opening){
    replay.hidden=false;
    replay.onclick=play;
    opening.onclick=end;
    document.addEventListener('keydown',e=>{
      if (['Escape','Tab','Enter',' '].includes(e.key) && !opening.hidden) {
        if(e.key!=='Tab')e.preventDefault();
        end();
      }
    });
    window.addEventListener('pagehide',end);
    window.addEventListener('scroll',end,{passive:true});
    if (!location.hash && !root.classList.contains('still') && !setting('seen')) play();
  }
  // 分散的星点和萤火虫，自适应插画的可视区域。
  const scene=$('.scene,.bench');
  if(scene){
    const sky=document.createElement('div');
    sky.className='sky';
    sky.setAttribute('aria-hidden','true');
    for(let i=0;i<27;i++){
      const star=document.createElement('span');
      star.style.cssText='left:'+((i*37+7)%97)+'%;top:'+((i*59+7)%91)+'%;--t:'+(2.8+(i%7)*.7)+'s;animation-delay:-'+i*.73+'s';
      sky.append(star);
    }
    scene.append(sky);
  }
  const copy=$('#copy');
  if(copy){
    let reset;
    copy.hidden=false;
    copy.onclick=async()=>{
      const address=$('#email');
      let ok=false;
      try {await navigator.clipboard.writeText(address.textContent);ok=true}
      catch {
        const range=document.createRange();
        range.selectNodeContents(address);
        const selection=getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        try{ ok=document.execCommand('copy'); } catch {}
        if(ok)selection.removeAllRanges();
      }
      clearTimeout(reset);
      copy.textContent=ok?'已复制':'已选中';
      $('#feedback').textContent=ok?'邮箱地址已复制':'请手动复制选中的邮箱地址';
      $('#feedback').classList.toggle('manual',!ok);
      reset=setTimeout(()=>{copy.textContent='复制邮箱';$('#feedback').textContent=''},2800);
    };
  }
})();
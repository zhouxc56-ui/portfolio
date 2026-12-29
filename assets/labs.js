// 不依赖服务器。关闭 JavaScript 后仍可顺序查看四组实验。
(() => {
  const section = document.querySelector('#labs');
  const choices = [...section.querySelectorAll('.lab-choice')];
  const panels = [...section.querySelectorAll('.lab-case')];
  function select() {
    const index = choices.findIndex(a => a.hash === location.hash);
    const picked = index < 0 ? 0 : index;
    choices.forEach((a,i) => {
      if(i===picked) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
      panels[i].hidden = i!==picked;
    });
    if(index>=0 || location.hash==='#labs') section.scrollIntoView({block:'start'});
  }
  choices.forEach(a => a.addEventListener('click', e => {
    if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if(a.hash===location.hash) {e.preventDefault(); select();}
  }));
  window.addEventListener('hashchange', select);
  window.addEventListener('load', select, {once:true});
  select();
})();
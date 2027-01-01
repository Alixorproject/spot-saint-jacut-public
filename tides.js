// Les positions suivent la course du centre du bouton de 30 px.
function installTides(range, clock, day, spot) {
  const box = document.getElementById('tideMarks');
  let signature = '', buttons = [], start = null;
  function select(button) {
    range.value = button.value;
    range.dispatchEvent(new Event('input',{bubbles:true}));
    highlight();
  }
  function highlight() {
    for (const b of buttons) b.setAttribute('aria-pressed',String(clock.value===b.dataset.time));
    range.setAttribute('aria-valuetext',clock.value);
  }
  function render(events) {
    const key = events.map(e=>(e.high?'H':'B')+Math.min(1439,Math.round(e.t*60))).join(',');
    if (key !== signature) {
      signature = key;
      buttons = events.map(e=>{
        const minute = Math.min(1439,Math.max(0,Math.round(e.t*60)));
        const time = fmtMinutes(minute);
        const b = document.createElement('button');
        b.type='button';
        b.value=String(minute);
        b.dataset.time=time;
        b.style.setProperty('--pos',100*minute/1439+'%');
        b.setAttribute('aria-label',(e.high?'Haute mer à ':'Basse mer à ')+time);
        const name = document.createElement('strong');
        name.textContent=e.high?'HM':'BM';
        b.append(name,document.createTextNode(time));
        b.addEventListener('click',()=>select(b));
        return b;
      });
      const ticks=buttons.map(b=>{
        const tick=document.createElement('i');
        tick.style.left=100*Number(b.value)/1439+'%';
        tick.setAttribute('aria-hidden','true');
        return tick;
      });
      box.replaceChildren(...ticks,...buttons);
    }
    highlight();
  }
  // Un geste de glissement reste libre, seul un appui bref vise un trait.
  range.addEventListener('pointerdown',e=>{start=e.clientX});
  range.addEventListener('pointermove',e=>{
    if(start!==null && Math.abs(e.clientX-start)>6) start=null;
  });
  range.addEventListener('pointercancel',()=>{start=null});
  range.addEventListener('pointerup',e=>{
    const tap=start!==null && Math.abs(e.clientX-start)<=6;
    start=null;
    if(!tap)return;
    const rect=box.getBoundingClientRect();
    const hit=buttons.find(b=>Math.abs(e.clientX-rect.left-rect.width*Number(b.value)/1439)<=12);
    if(hit)select(hit);
  });
  day.addEventListener('input',()=>render([]));
  spot.addEventListener('change',()=>render([]));
  return render;
}

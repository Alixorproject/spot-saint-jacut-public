// La couche Leaflet conserve ses limites et son positionnement pendant les zooms.
const WaterLayer=L.ImageOverlay.extend({
  _initImage(){
    const canvas=this._image=this._url;
    canvas.classList.add('leaflet-image-layer','water-overlay');
    if(this._zoomAnimated)canvas.classList.add('leaflet-zoom-animated');
    canvas.style.zIndex='1'; // Les marqueurs Leaflet restent au premier plan.
    canvas.style.pointerEvents='none';
    canvas.setAttribute('aria-hidden','true');
  }
});

// Le calage des deux baies dépend de la colonne, jamais de la marée.
function waterGrid(s,cfg){
  const wet=new Int32Array(s.w*s.h),bed=new Int16Array(wet.length);
  wet.fill(2147483647);
  for(let x=0;x<s.w;x++){
    let dx=0,dy=0;
    if(cfg){
      const channel='channelX' in cfg;
      const t=Math.max(0,Math.min(1,(x/(s.w-1)-(channel ? 0.40:.324))/(channel ? 0.22:.20)));
      const a=t*t*(3-2*t);
      dx=Math.round((cfg.beachX*(1-a)+(channel?cfg.channelX:cfg.bayX)*a)/20);
      dy=Math.round(-(cfg.beachY*(1-a)+(channel?cfg.channelY:cfg.bayY)*a)/20);
    }
    const sx=x-dx;
    if(sx<0||sx>=s.w)continue;
    for(let y=Math.max(0,dy);y<Math.min(s.h,s.h+dy);y++){
      const i=y*s.w+x,j=(y-dy)*s.w+sx;
      const z=s.elev[j],spill=s.spill[j];
      if(z===NODATA||spill===NODATA)continue;
      wet[i]=Math.max(z,spill);
      bed[i]=z;
    }
  }
  return {wet,bed};
}

function paintWater(s,level,cfg=null){
  const key=JSON.stringify(cfg);
  if(s.gridKey!==key){
    s.grid=waterGrid(s,cfg);
    s.gridKey=key;
    s.lastLevel=null;
  }
  if(s.lastLevel===level)return;
  if(!s.img){
    s.img=s.ctx.createImageData(s.w,s.h);
    s.pixels=new Uint32Array(s.img.data.buffer);
    s.colors=new Uint32Array(new Uint8Array(depthPalette.flatMap(c=>[...c,153])).buffer);
  }
  const {wet,bed}=s.grid,p=s.pixels,c=s.colors;
  for(let i=0;i<p.length;i++){
    if(wet[i]>level){p[i]=0;continue}
    const d=level-bed[i];
    p[i]=c[d<10?0:d<20?1:d<30?2:3];
  }
  s.ctx.putImageData(s.img,0,0);
  if(!s.overlay)s.overlay=new WaterLayer(s.canvas,s.bounds,{interactive:false}).addTo(map);
  s.lastLevel=level;
}

// Les constantes changent avec la date et la station, pas avec le curseur.
const models=new Map();
let modelDay='',prediction=null;
function modelFor(q,station){
  const key=[q.y,q.m,q.d].join('/');
  if(key!==modelDay){models.clear();modelDay=key}
  if(!models.has(station))models.set(station,prepareTide(q.y,q.m,q.d,station));
  return models.get(station);
}
function dailyTides(q,model,offset){
  if(!prediction||prediction.model!==model||prediction.off!==q.off||prediction.offset!==offset){
    prediction={model,off:q.off,offset,ev:findEvents(model,q.off,offset),
      coeffs:tideCoefficientsForDay(q.y,q.m,q.d,q.off)};
  }
  return prediction;
}
let pendingFrame=false;
function update(){
  if(pendingFrame)return;
  pendingFrame=true;
  requestAnimationFrame(()=>{
    pendingFrame=false;
    refreshMap();
  });
}

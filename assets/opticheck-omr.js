/* =========================================================
   Motor OMR de OptiCheck (github.com/opticheck16-a11y/opticheck, index.html)
   Copiado tal cual: lee la «Hoja de respuestas – Modo Cachimbo» (OMR.CACHIMBO_PROFILE).
   Lo usa assets/ficha-optica.js (escáner de Mis simulacros).
   ========================================================= */
(function () {
if (window.OMR) return;
const OMR = (() => {
  const DEFAULT_PROFILE = {cols:4, rows:20, opts:5, x0:0.0558, dx:0.0385, dcol:0.2522, y0:0.0292, dy:0.04938, r:0.0142, aspect:0.7254, vlines:[0,0.2413,0.4916,0.7441,1], hlines:[0,1], ref:'tabla', mk:[0.35769,0.29886,0.96538,0.95131]};

  // Hoja de respuestas Modo Cachimbo (A4 horizontal, una ficha por hoja). Medida sobre el PDF original;
  // 2026-12: recuadro más alto (sube hasta el código del postulante) y burbujas algo más grandes.
  const CACHIMBO_PROFILE = {cols:4, rows:20, opts:5, x0:0.05474, dx:0.03859, dcol:0.2528, y0:0.02721, dy:0.04958, r:0.0152, aspect:0.75745, vlines:[0,0.2417,0.4923,0.7453,1], hlines:[0,1], ref:'tabla', mk:[0.35839,0.27048,0.96455,0.95035]};

  function toGray(img, maxSide){
    const s = Math.min(1, maxSide / Math.max(img.width, img.height));
    const w = Math.round(img.width*s), h = Math.round(img.height*s);
    const c = document.createElement('canvas'); c.width=w; c.height=h;
    const ctx = c.getContext('2d', {willReadFrequently:true});
    ctx.drawImage(img, 0, 0, w, h);
    const d = ctx.getImageData(0,0,w,h).data, g = new Float32Array(w*h);
    for (let i=0,j=0;i<g.length;i++,j+=4) g[i] = 0.299*d[j]+0.587*d[j+1]+0.114*d[j+2];
    return {g, w, h, scale:s, canvas:c};
  }

  // Binarización adaptativa: oscuro si es claramente más oscuro que su vecindario
  function adaptive(g, w, h, win, ratio){
    const I = new Float64Array((w+1)*(h+1));
    for (let y=0;y<h;y++){ let row=0; for (let x=0;x<w;x++){ row+=g[y*w+x]; I[(y+1)*(w+1)+x+1]=I[y*(w+1)+x+1]+row; } }
    const b = new Uint8Array(w*h), r = win>>1;
    for (let y=0;y<h;y++){ const y0=Math.max(0,y-r), y1=Math.min(h,y+r+1);
      for (let x=0;x<w;x++){ const x0=Math.max(0,x-r), x1=Math.min(w,x+r+1);
        const sum=I[y1*(w+1)+x1]-I[y0*(w+1)+x1]-I[y1*(w+1)+x0]+I[y0*(w+1)+x0];
        const mean=sum/((x1-x0)*(y1-y0));
        b[y*w+x] = g[y*w+x] < mean*ratio ? 1 : 0; } }
    return b;
  }

  function components(b, w, h){
    const lab = new Int32Array(w*h), comps=[], stack=new Int32Array(w*h);
    let n=0;
    for (let i=0;i<b.length;i++){ if(!b[i]||lab[i]) continue;
      n++; let sp=0; stack[sp++]=i; lab[i]=n;
      const c={area:0,minx:w,miny:h,maxx:0,maxy:0,sx:0,sy:0,tl:[0,0,1e9],tr:[0,0,-1e9],br:[0,0,-1e9],bl:[0,0,-1e9]};
      while(sp){ const p=stack[--sp], x=p%w, y=(p-x)/w;
        c.area++; c.sx+=x; c.sy+=y;
        if(x<c.minx)c.minx=x; if(x>c.maxx)c.maxx=x; if(y<c.miny)c.miny=y; if(y>c.maxy)c.maxy=y;
        if(x+y<c.tl[2])c.tl=[x,y,x+y]; if(x-y>c.tr[2])c.tr=[x,y,x-y];
        if(x+y>c.br[2])c.br=[x,y,x+y]; if(y-x>c.bl[2])c.bl=[x,y,y-x];
        for(let dy=-1;dy<=1;dy++){ const yy=y+dy; if(yy<0||yy>=h) continue;
          for(let dx=-1;dx<=1;dx++){ const xx=x+dx; if(xx<0||xx>=w) continue;
            const q=yy*w+xx; if(b[q]&&!lab[q]){lab[q]=n;stack[sp++]=q;} } } }
      c.bw=c.maxx-c.minx+1; c.bh=c.maxy-c.miny+1; c.cx=c.sx/c.area; c.cy=c.sy/c.area;
      comps.push(c); }
    return comps;
  }

  function quadArea(q){ let a=0; for(let i=0;i<4;i++){const p=q[i],n=q[(i+1)%4]; a+=p[0]*n[1]-n[0]*p[1];} return Math.abs(a)/2; }

  // Puntaje de alineación: las burbujas deben caer donde dice la plantilla y fuera de la cuadrícula no debe haber burbujas.
  // Se muestrea directamente en la foto (sin enderezarla) para que sea rápido.
  const UNIT=[[0,0],[1,0],[1,1],[0,1]]; let PH_W=0;
  function fitScore(G, corners, P){
    const {g,w,h}=G, m=homography(UNIT, corners);
    const at=(u,v)=>{ const d=m[6]*u+m[7]*v+1, x=(m[0]*u+m[1]*v+m[2])/d, y=(m[3]*u+m[4]*v+m[5])/d;
      const x0=Math.floor(x), y0=Math.floor(y); if(x0<0||y0<0||x0>=w-1||y0>=h-1) return 255;
      const fx=x-x0, fy=y-y0, i=y0*w+x0; return (g[i]*(1-fx)+g[i+1]*fx)*(1-fy)+(g[i+w]*(1-fx)+g[i+w+1]*fx)*fy; };
    const ru=P.r*0.85, rv=P.r*0.85/P.aspect;
    let real=0,n=0,ph=0,k=0;
    for (let c=0;c<P.cols;c++) for (let o=0;o<P.opts;o++) for (let r=-1;r<=P.rows;r++){
      const u=P.x0+c*P.dcol+o*P.dx, v=P.y0+r*P.dy;
      let s=at(u,v); for(let a=0;a<12;a++){const t=a/12*Math.PI*2; s+=at(u+Math.cos(t)*ru, v+Math.sin(t)*rv);}
      const val=(at(u-P.dx/2,v)+at(u+P.dx/2,v))/2 - s/13;
      if (r<0||r>=P.rows){ ph+=Math.max(0,val); k++; } else { real+=val; n++; } }
    return (real/n - PH_W*ph/k)/255;
  }
  // Ajuste por líneas: busca los bordes del recuadro y las divisiones de columna (líneas finas oscuras)
  function lineFit(G, quad, P, m){
    const W=800, H=Math.round(W*P.aspect), sx=W/(1+2*m), sy=H/(1+2*m);
    const ext=[[-m,-m],[1+m,-m],[1+m,1+m],[-m,1+m]], hq=homography(UNIT, quad);
    const map=(u,v)=>{ const d=hq[6]*u+hq[7]*v+1; return [(hq[0]*u+hq[1]*v+hq[2])/d,(hq[3]*u+hq[4]*v+hq[5])/d]; };
    const R=warpGray(G, ext.map(p=>map(p[0],p[1])), W, H, 1).g;
    const X=u=>(u+m)*sx, Y=v=>(v+m)*sy, k=3;
    const ridge=(prof)=>prof.map((v,i)=>{ const a=prof[i-k], b=prof[i+k]; return (a==null||b==null)?0:Math.max(0,(a+b)/2-v); });
    const fit=(prof, lines, lim)=>{ const rp=ridge(prof), n=prof.length; let best={s:-1};
      const val=x=>{ x=Math.round(x); let mx=0; for(let d=-1;d<=1;d++){ const v=rp[x+d]; if(v>mx) mx=v; } return mx; };
      for (let sc=0.9;sc<=1.1;sc+=0.004) for (let off=-lim;off<=lim;off+=0.0015){
        let s=0; for (const l of lines){ const x=(off+l*sc+m)*(n/(1+2*m)); if(x<1||x>=n-1){s-=50;continue;} s+=val(x); }
        if (s>best.s) best={s,off,sc}; }
      return best; };
    // perfiles: columnas (para líneas verticales) en mitad superior e inferior; filas en mitad izquierda y derecha
    const colProf=(v0,v1)=>{ const p=new Array(W).fill(0), y0=Math.round(Y(v0)), y1=Math.round(Y(v1));
      for (let y=y0;y<y1;y++) for (let x=0;x<W;x++) p[x]+=R[y*W+x]; return p.map(v=>v/(y1-y0)); };
    const rowProf=(u0,u1)=>{ const p=new Array(H).fill(0), x0=Math.round(X(u0)), x1=Math.round(X(u1));
      for (let y=0;y<H;y++){ let s=0; for (let x=x0;x<x1;x++) s+=R[y*W+x]; p[y]=s/(x1-x0); } return p; };
    const vt=fit(colProf(0.08,0.42),P.vlines,m*0.9), vb=fit(colProf(0.58,0.92),P.vlines,m*0.9);
    const hl=fit(rowProf(0.06,0.44),P.hlines,m*0.9), hr=fit(rowProf(0.56,0.94),P.hlines,m*0.9);
    // líneas: izquierda/derecha pasan por (u,0.25) y (u,0.75); arriba/abajo por (0.25,v) y (0.75,v)
    const L=[[vt.off,0.25],[vb.off,0.75]], Rr=[[vt.off+vt.sc,0.25],[vb.off+vb.sc,0.75]];
    const T=[[0.25,hl.off],[0.75,hr.off]], B=[[0.25,hl.off+hl.sc],[0.75,hr.off+hr.sc]];
    const inter=(p1,p2,p3,p4)=>{ const d=(p1[0]-p2[0])*(p3[1]-p4[1])-(p1[1]-p2[1])*(p3[0]-p4[0]);
      const a=p1[0]*p2[1]-p1[1]*p2[0], b=p3[0]*p4[1]-p3[1]*p4[0];
      return [(a*(p3[0]-p4[0])-(p1[0]-p2[0])*b)/d,(a*(p3[1]-p4[1])-(p1[1]-p2[1])*b)/d]; };
    const cu=[inter(...L,...T),inter(...Rr,...T),inter(...Rr,...B),inter(...L,...B)];
    return {quad:cu.map(p=>map(p[0],p[1])), strength:(vt.s+vb.s)/(2*P.vlines.length)+(hl.s+hr.s)/(2*P.hlines.length)};
  }
  function refine(G, corners, P, useLines){
    let cur=corners.map(p=>p.slice()), strength=0;
    if (useLines && P.vlines && P.hlines){
      for (const m of [0.07,0.03]){ const r=lineFit(G,cur,P,m); cur=r.quad; strength=r.strength; } }
    let best=fitScore(G,cur,P);
    const span=Math.hypot(cur[1][0]-cur[0][0],cur[1][1]-cur[0][1]);
    const tryQ=t=>{ const s=fitScore(G,t,P); if(s>best){best=s;cur=t;return true;} return false; };
    const DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
    for (const st of [0.003,0.0015,0.0007]){ const d=st*span; let it=0, improved=true;
      while (improved && it++<6){ improved=false;
        for (let i=0;i<4;i++) for (const [dx,dy] of DIRS)
          if (tryQ(cur.map((p,j)=>j===i?[p[0]+dx*d,p[1]+dy*d]:p.slice()))) improved=true; } }
    return {corners:cur, score:best, strength};
  }

  // Devuelve {corners:[[x,y]x4] en coords de la imagen original, mode, score}
  function detect(img, P){
    P = P || DEFAULT_PROFILE;
    const G = toGray(img, 1000), {g,w,h} = G;
    const md = Math.min(w,h), imgA = w*h; let cands=[];
    for (const ratio of [0.8, 0.9]){
    const b = adaptive(g, w, h, (Math.round(md/10)|1), ratio);
    const comps = components(b, w, h);
    // 1) Cuatro cuadros negros (marcadores), más grandes que una burbuja
    const sq = comps.filter(c => { const ar=c.bw/c.bh, s=Math.max(c.bw,c.bh);
      if (!(ar>0.6 && ar<1.7 && s>md*0.018 && s<md*0.12)) return false;
      const qa=quadArea([c.tl,c.tr,c.br,c.bl]); return qa>c.bw*c.bh*0.45 && c.area>qa*0.85 && c.area<qa*1.25; });
    if (sq.length>=4){
      const pick=(f)=>sq.reduce((a,c)=>f(c)<f(a)?c:a);
      const q=[pick(c=>c.cx+c.cy), pick(c=>-(c.cx-c.cy)), pick(c=>-(c.cx+c.cy)), pick(c=>-(c.cy-c.cx))];
      const sz=q.map(c=>c.area);
      if (new Set(q).size===4 && Math.max(...sz)/Math.min(...sz)<2.2 && quadArea(q.map(c=>[c.cx,c.cy]))>imgA*0.12)
        for (let rot=0; rot<4; rot++){ // la foto puede venir girada: se prueban los 4 giros
          const mq=[0,1,2,3].map(i=>{ const c=q[(i+rot)%4]; return [c.cx,c.cy]; });
          if (P.mk && P.ref!=='marcadores'){ // ficha OptiCheck: el recuadro está en una posición fija respecto a los 4 cuadros
            const m=homography([[0,0],[1,0],[1,1],[0,1]], mq), at=(u,v)=>{ const d=m[6]*u+m[7]*v+1; return [(m[0]*u+m[1]*v+m[2])/d,(m[3]*u+m[4]*v+m[5])/d]; };
            const [u0,v0,u1,v1]=P.mk; cands.push({mode:'marcadores', grp:'m'+ratio, q:[at(u0,v0),at(u1,v0),at(u1,v1),at(u0,v1)], lf:true});
          } else cands.push({mode:'marcadores', grp:'m'+ratio, q:mq}); }
    }
    // 2) Recuadro de respuestas: componente grande y hueco (borde + divisiones)
    const hollow=[];
    for (const c of comps){ const ba=c.bw*c.bh;
      if (ba<imgA*0.06 || c.area/ba>0.5) continue;
      const q=[c.tl,c.tr,c.br,c.bl].map(p=>[p[0],p[1]]), qa=quadArea(q);
      if (qa<ba*0.5) continue; hollow.push({mode:'tabla', q, qa}); }
    hollow.sort((a,b)=>b.qa-a.qa);
    hollow.slice(0,4).forEach((hq,hi)=>{ for (let rot=0; rot<4; rot++) cands.push({mode:'tabla', grp:'h'+ratio+'.'+hi, qa:hq.qa, q:[0,1,2,3].map(i=>hq.q[(i+rot)%4])}); });
    }
    // descarta giros imposibles antes del ajuste fino (es lo más lento)
    cands.forEach(c=>c.pre=fitScore(G,c.q,P));
    const keep=new Set(); const groups={};
    cands.forEach(c=>{ const k=c.grp; (groups[k]=groups[k]||[]).push(c); });
    Object.values(groups).forEach(g=>{ g.sort((a,b)=>b.pre-a.pre); keep.add(g[0]); });
    cands = cands.filter(c=>keep.has(c));
    let best=null;
    for (const c of cands){ const r=refine(G,c.q,P,c.lf || (c.mode==='tabla' && P.ref!=='marcadores')); c.r=r; c.s=r.score; if(!best||c.s>best.s) best=c; }
    detect.last=cands;
    if (!best || best.s<0.07) return {mode:'manual', score:best?best.s:0, corners:[[.15,.2],[.85,.2],[.85,.8],[.15,.8]].map(p=>[p[0]*img.width,p[1]*img.height])};
    const r=best.r;
    return {mode:best.mode, score:r.score, corners:r.corners.map(p=>[p[0]/G.scale,p[1]/G.scale])};
  }
  function refineCorners(img, corners, P){
    const G=toGray(img,1000), q=corners.map(p=>[p[0]*G.scale,p[1]*G.scale]);
    const before=fitScore(G,q,P), r=refine(G, q, P, P.ref!=='marcadores');
    if (r.score<=before) return {score:before, corners};
    return {score:r.score, corners:r.corners.map(p=>[p[0]/G.scale,p[1]/G.scale])};
  }

  // Homografía que lleva (0,0),(W,0),(W,H),(0,H) a las esquinas
  function homography(src, dst){
    const A=[], B=[];
    for(let i=0;i<4;i++){ const [x,y]=src[i],[X,Y]=dst[i];
      A.push([x,y,1,0,0,0,-X*x,-X*y]); B.push(X); A.push([0,0,0,x,y,1,-Y*x,-Y*y]); B.push(Y); }
    for(let i=0;i<8;i++){ let p=i; for(let r=i+1;r<8;r++) if(Math.abs(A[r][i])>Math.abs(A[p][i])) p=r;
      [A[i],A[p]]=[A[p],A[i]]; [B[i],B[p]]=[B[p],B[i]];
      for(let r=0;r<8;r++){ if(r===i) continue; const f=A[r][i]/A[i][i];
        for(let c=i;c<8;c++) A[r][c]-=f*A[i][c]; B[r]-=f*B[i]; } }
    return B.map((v,i)=>v/A[i][i]);
  }

  function warpGray(G, corners, W, H, cs){
    const {g,w,h}=G, s=cs==null?G.scale:cs;
    const m = homography([[0,0],[W,0],[W,H],[0,H]], corners.map(p=>[p[0]*s,p[1]*s]));
    const out = new Float32Array(W*H);
    for (let y=0;y<H;y++) for (let x=0;x<W;x++){
      const d=m[6]*x+m[7]*y+1, u=(m[0]*x+m[1]*y+m[2])/d, v=(m[3]*x+m[4]*y+m[5])/d;
      const x0=Math.floor(u), y0=Math.floor(v);
      if (x0<0||y0<0||x0>=w-1||y0>=h-1){ out[y*W+x]=255; continue; }
      const fx=u-x0, fy=v-y0, i=y0*w+x0;
      out[y*W+x]=(g[i]*(1-fx)+g[i+1]*fx)*(1-fy)+(g[i+w]*(1-fx)+g[i+w+1]*fx)*fy; }
    return {g:out, W, H};
  }
  function warp(img, corners, W, H){ return warpGray(toGray(img, 2400), corners, W, H); }

  function centers(P, W, H){
    const list=[];
    for (let c=0;c<P.cols;c++) for (let r=0;r<P.rows;r++){
      const row=[]; for (let o=0;o<P.opts;o++) row.push([(P.x0+c*P.dcol+o*P.dx)*W, (P.y0+r*P.dy)*H]);
      list.push(row); }
    return list;
  }

  function otsu(vals){
    let best=0.45, bv=-1;
    for (let t=0.15;t<=0.75;t+=0.01){ let n0=0,n1=0,s0=0,s1=0;
      for (const v of vals){ if(v<t){n0++;s0+=v}else{n1++;s1+=v} }
      if(!n0||!n1) continue; const m0=s0/n0,m1=s1/n1, bvar=n0*n1*(m0-m1)*(m0-m1);
      if (bvar>bv){bv=bvar;best=t;} }
    return best;
  }

  function read(wp, P){
    const {g,W,H}=wp, rr=P.r*W, C=centers(P,W,H), scores=[];
    for (const row of C){ const rs=[];
      for (const [cx,cy] of row){
        const ring=[];
        for (let a=0;a<32;a++){ const t=a/32*Math.PI*2;
          for (const k of [1.3,1.5]){ const x=Math.round(cx+Math.cos(t)*rr*k), y=Math.round(cy+Math.sin(t)*rr*k);
            if (x>=0&&y>=0&&x<W&&y<H) ring.push(g[y*W+x]); } }
        ring.sort((a,b)=>a-b); const bg=ring[Math.floor(ring.length*0.8)]||255;
        let n=0,dark=0; const ri=rr*0.72;
        for (let y=Math.floor(cy-ri);y<=cy+ri;y++) for (let x=Math.floor(cx-ri);x<=cx+ri;x++){
          if ((x-cx)**2+(y-cy)**2>ri*ri || x<0||y<0||x>=W||y>=H) continue;
          n++; dark+=Math.max(0, Math.min(1, (bg-g[y*W+x])/(bg*0.7))); }
        rs.push(n?dark/n:0); }
      scores.push(rs); }
    const all=scores.flat(), sorted=[...all].sort((a,b)=>b-a);
    let T = otsu(all); T = Math.min(0.5, Math.max(0.25, T));
    if (sorted[Math.floor(all.length*0.05)] < 0.25) T = 0.4;
    const answers=[], flags=[];
    for (const rs of scores){
      const marked=[]; rs.forEach((v,i)=>{ if(v>=T) marked.push(i); });
      const mx=Math.max(...rs);
      if (marked.length===1){ answers.push('ABCDEFGH'[marked[0]]); flags.push(mx<T+0.08?'weak':''); }
      else if (marked.length>1){ answers.push('*'); flags.push('multi'); }
      else { answers.push(''); flags.push(mx>T*0.6?'weak':''); }
    }
    return {answers, flags, scores, T, C, rr};
  }

  return {DEFAULT_PROFILE, CACHIMBO_PROFILE, detect, refineCorners, warp, read, centers, _:{toGray,adaptive,components,fitScore,setPH:v=>PH_W=v}};
})();
window.OMR = OMR;
})();

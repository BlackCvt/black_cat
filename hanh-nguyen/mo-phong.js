/* ===== Mô phỏng dáng chân mày trên ảnh ===== */
{
const cv = document.getElementById("cv"), ctx = cv.getContext("2d");
const STYLES = { "Hairstroke 0.16":"hair", "Phun shading":"shade", "Kết hợp sợi + shading":"combo" };
// a: vị trí đỉnh (0-1), r: độ nhô đỉnh, drop: đuôi hạ so với đỉnh, k: độ cong đuôi, th: độ dày
const BUILTIN = {
  "Ngang Hàn Quốc":   { a:.72, r:.025, drop:.05, k:2.2, th:.17 },
  "Cong nhẹ tự nhiên":{ a:.66, r:.075, drop:.11, k:1.6, th:.15 },
  "Lượn sắc sảo":     { a:.68, r:.13,  drop:.16, k:1.15, th:.14 },
  "Vòng cung mềm":    { a:.52, r:.10,  drop:.13, k:1.9, th:.14 }
};
let SHAPES = { ...BUILTIN };
let COLORS = { "Nâu tây":"#7a5236", "Nâu socola":"#553627", "Xám khói":"#57514d", "Nâu đen":"#33261f" };
const SAMPLE = { src:"assets/hairstroke-truoc.jpg", cx:444, cy:419, gap:57, len:176, roll:-3.2, zoom:1.45, thick:1, dark:.85 };
const st = { style:"Hairstroke 0.16", shape:"Cong nhẹ tự nhiên", color:"Nâu socola", showBrow:true, ...SAMPLE };
const img = new Image();

function rng(seed){ return ()=>{ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function hexA(hex,a){ const n=parseInt(hex.slice(1),16); return `rgba(${n>>16},${n>>8&255},${n&255},${a})`; }

function view(){
  const W=img.naturalWidth, H=img.naturalHeight;
  let vw=W/st.zoom, vh=vw*cv.height/cv.width;
  if(vh>H){ vh=H; vw=vh*cv.width/cv.height; }
  const x=Math.min(Math.max(st.cx-vw/2,0),Math.max(W-vw,0)), y=Math.min(Math.max(st.cy+st.len*.12-vh/2,0),Math.max(H-vh,0));
  return { x, y, s:cv.width/vw };
}
/* Dáng mày bằng ảnh PNG (tải lên từ trang quản trị) */
function tinted(sh){
  const col=COLORS[st.color]||"#553627";
  if(!sh.to_mau) return sh.img;
  sh.cache=sh.cache||{};
  if(sh.cache[col]) return sh.cache[col];
  const im=sh.img, k=Math.min(1,900/im.naturalWidth), w=Math.max(1,Math.round(im.naturalWidth*k)), h=Math.max(1,Math.round(im.naturalHeight*k));
  const c=document.createElement("canvas"); c.width=w; c.height=h; const x=c.getContext("2d");
  x.drawImage(im,0,0,w,h);
  try{
    const d=x.getImageData(0,0,w,h), p=d.data, n=parseInt(col.slice(1),16), cr=n>>16, cg=n>>8&255, cb=n&255;
    let max=0; const m=new Float32Array(w*h);
    for(let i=0;i<m.length;i++){ const j=i*4, lum=(.299*p[j]+.587*p[j+1]+.114*p[j+2])/255; m[i]=(p[j+3]/255)*(1-lum); if(m[i]>max) max=m[i]; }
    const s=max>0?1/max:1;
    for(let i=0;i<m.length;i++){ const j=i*4; p[j]=cr; p[j+1]=cg; p[j+2]=cb; p[j+3]=Math.min(255,m[i]*s*255); }
    x.putImageData(d,0,0);
  }catch(_){ return sh.img; }
  return (sh.cache[col]=c);
}
function pngBrow(side, v){
  const sh=SHAPES[st.shape], im=sh.img;
  if(!im || !im.naturalWidth) return;
  if(sh.doi && side<0) return;
  const src=tinted(sh), rad=st.roll*Math.PI/180, ratio=im.naturalHeight/im.naturalWidth;
  ctx.save(); ctx.globalCompositeOperation="multiply";
  const paint=a=>{ ctx.globalAlpha=a;
    if(sh.doi){ const W=(2*st.gap+2*st.len)*v.s, H=W*ratio*st.thick; ctx.drawImage(src,-W/2,-H/2,W,H); }
    else { const L=st.len*v.s, H=L*ratio*st.thick; ctx.drawImage(src,0,-H/2,L,H); } };
  if(sh.doi){ ctx.translate((st.cx-v.x)*v.s,(st.cy-v.y)*v.s); ctx.rotate(rad); }
  else { ctx.translate((st.cx-v.x+side*st.gap*Math.cos(rad))*v.s,(st.cy-v.y+side*st.gap*Math.sin(rad))*v.s); ctx.rotate(rad); ctx.scale(side,1); }
  paint(Math.min(1,st.dark)); if(st.dark>1) paint(st.dark-1);
  ctx.restore();
}
function brow(side, v, R){
  if(SHAPES[st.shape].png) return pngBrow(side,v);
  const sh=SHAPES[st.shape], L=st.len*v.s, T=L*sh.th*st.thick, rad=st.roll*Math.PI/180;
  const hx=(st.cx-v.x+side*st.gap*Math.cos(rad))*v.s, hy=(st.cy-v.y+side*st.gap*Math.sin(rad))*v.s;
  const cy=x=> x<=sh.a ? -sh.r*(1-Math.pow(1-x/sh.a,2)) : -sh.r+(sh.r+sh.drop)*Math.pow((x-sh.a)/(1-sh.a),sh.k);
  const w=x=> x<.08 ? .75+3*x : x<=sh.a ? 1 : 1-.82*Math.pow((x-sh.a)/(1-sh.a),1.1);
  const P=(x,y)=>{ const lx=side*x*L, ly=y*L; return [hx+lx*Math.cos(rad)-ly*Math.sin(rad), hy+lx*Math.sin(rad)+ly*Math.cos(rad)]; };
  const at=(x,v2)=>{ const yy=cy(x)+(T/L)*w(x)*v2; return P(x,yy); };
  const col=COLORS[st.color], mode=STYLES[st.style];
  ctx.save(); ctx.globalCompositeOperation="multiply";
  if(mode!=="hair"){
    ctx.beginPath();
    for(let i=0;i<=40;i++){ const [x,y]=at(i/40,-.5); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }
    for(let i=40;i>=0;i--){ const [x,y]=at(i/40,.5); ctx.lineTo(x,y); }
    ctx.closePath();
    const [gx0,gy0]=P(0,0), [gx1,gy1]=P(1,0), g=ctx.createLinearGradient(gx0,gy0,gx1,gy1);
    const head = mode==="combo" ? 0 : .12;
    g.addColorStop(0,hexA(col,head*st.dark)); g.addColorStop(.3,hexA(col,.45*st.dark)); g.addColorStop(.65,hexA(col,.7*st.dark)); g.addColorStop(1,hexA(col,.6*st.dark));
    ctx.filter=`blur(${Math.max(1,L/90)}px)`; ctx.fillStyle=g; ctx.fill(); ctx.filter="none";
    const r2=rng(7+side); ctx.fillStyle=hexA(col,.35*st.dark);
    for(let i=0;i<L*3;i++){ const x=.1+r2()*.9, [px,py]=at(x,r2()-.5); ctx.fillRect(px,py,L/260+.4,L/260+.4); }
  }
  if(mode!=="shade"){
    const n = mode==="combo" ? 90 : 260, maxX = mode==="combo" ? .42 : 1;
    ctx.lineCap="round";
    for(let i=0;i<n;i++){
      const x=Math.pow(R(),.92)*maxX, v2=R()-.5, head=Math.max(0,1-x/.2);
      const dx=.01, tang=Math.atan2(cy(Math.min(x+dx,1))-cy(Math.max(x-dx,0)),2*dx);
      const body=tang-(v2>0? .55 : .12)-R()*.12;
      const ang=head*(-1.1+R()*.22)+(1-head)*body;
      const len=((T/L)*w(x)*(.7+R()*.4)+.01)*(.55+.45*(v2+.5))*(1-.35*head);
      const [x0,y0]=at(x,v2*.92), lx=Math.cos(ang)*len, ly=Math.sin(ang)*len;
      const [x1,y1]=P(x+lx,cy(x)+(T/L)*w(x)*v2*.92+ly), [qx,qy]=P(x+lx*.5+.004,cy(x)+(T/L)*w(x)*v2*.92+ly*.5);
      ctx.strokeStyle=hexA(col,(.5+R()*.4)*st.dark*(x>.85?.75:1));
      ctx.lineWidth=Math.max(.6,L/240)*(1-.3*R());
      ctx.beginPath(); ctx.moveTo(x0,y0); ctx.quadraticCurveTo(qx,qy,x1,y1); ctx.stroke();
    }
  }
  ctx.restore();
}
function draw(){
  if(!img.complete || !img.naturalWidth) return;
  const v=view();
  ctx.clearRect(0,0,cv.width,cv.height);
  ctx.drawImage(img,v.x,v.y,cv.width/v.s,cv.height/v.s,0,0,cv.width,cv.height);
  if(st.showBrow){ const R=rng(42); brow(-1,v,R); brow(1,v,R); }
  document.getElementById("pickText").innerHTML=`Bạn đang chọn: <b>${st.style}</b> · dáng <b>${st.shape}</b> · màu <b>${st.color}</b>`;
  document.querySelectorAll(".studio .chips .chip").forEach(c=>c.setAttribute("aria-pressed", st[c.dataset.k]===c.dataset.v));
  const sc=document.getElementById("styles").closest(".ctrl"); if(sc) sc.style.opacity=SHAPES[st.shape].png?.45:1;
}
function chips(id,key,items,dot){
  const box=document.getElementById(id); box.innerHTML="";
  Object.keys(items).forEach(k=>{
    const b=document.createElement("button"); b.type="button"; b.className="chip"; b.dataset.k=key; b.dataset.v=k;
    b.innerHTML=(dot?`<span class="dot" style="background:${items[k]}"></span>`:"")+k;
    b.onclick=()=>{ st[key]=k; draw(); }; box.appendChild(b);
  });
}
chips("styles","style",STYLES); chips("shapes","shape",SHAPES); chips("colors","color",COLORS,true);

const SL=[["len","Độ dài mày",80,400,1],["thick","Độ dày",.6,1.6,.05],["gap","Khoảng cách 2 đầu mày",20,200,1],["roll","Nghiêng",-15,15,.2],["dark","Độ đậm màu",.4,1.2,.05],["zoom","Phóng to ảnh",1,4,.05]];
const sbox=document.getElementById("sliders");
SL.forEach(([k,lab,mn,mx,stp])=>{
  const l=document.createElement("label"); l.innerHTML=`${lab}<input type="range" min="${mn}" max="${mx}" step="${stp}" data-k="${k}">`;
  const i=l.querySelector("input"); i.oninput=()=>{ st[k]=+i.value; draw(); }; sbox.appendChild(l);
});
function syncSliders(){
  const f=Math.max(img.naturalWidth/900,.4);
  sbox.querySelectorAll("input").forEach(i=>{
    const d=SL.find(s=>s[0]===i.dataset.k);
    if(d[0]==="len"||d[0]==="gap"){ i.min=d[2]*f; i.max=d[3]*f; i.step=f; }
    i.value=st[i.dataset.k];
  });
}

/* Kéo để di chuyển */
let drag=null;
const stage=document.getElementById("stage");
stage.addEventListener("pointerdown",e=>{ drag={x:e.clientX,y:e.clientY}; stage.setPointerCapture(e.pointerId); document.getElementById("dragHint").style.opacity=0; });
stage.addEventListener("pointermove",e=>{
  if(!drag) return; const v=view(), k=cv.width/cv.getBoundingClientRect().width/v.s;
  st.cx+=(e.clientX-drag.x)*k; st.cy+=(e.clientY-drag.y)*k; drag={x:e.clientX,y:e.clientY}; draw();
});
["pointerup","pointercancel"].forEach(t=>stage.addEventListener(t,()=>drag=null));

/* Giữ để xem mày gốc */
const hold=document.getElementById("holdBtn");
const off=()=>{ st.showBrow=false; draw(); }, on=()=>{ st.showBrow=true; draw(); };
hold.addEventListener("pointerdown",off); ["pointerup","pointerleave","pointercancel"].forEach(t=>hold.addEventListener(t,on));
hold.addEventListener("keydown",e=>{ if(e.key===" "||e.key==="Enter"){ e.preventDefault(); off(); } });
hold.addEventListener("keyup",on);

function load(src,preset){
  img.onload=()=>{ Object.assign(st,preset); syncSliders(); draw(); }; img.src=src;
}
document.getElementById("file").addEventListener("change",e=>{
  const f=e.target.files[0]; if(!f) return;
  const url=URL.createObjectURL(f), probe=new Image();
  probe.onload=()=>{
    const W=probe.naturalWidth, H=probe.naturalHeight;
    load(url,{ cx:W/2, cy:H*.4, gap:W*.065, len:W*.2, roll:0, zoom:1.6, thick:1, dark:.85 });
    document.getElementById("stageTag").textContent="Ảnh của bạn";
    document.getElementById("sampleBtn").hidden=false; document.getElementById("privacyNote").hidden=false;
    document.getElementById("adjust").open=true; document.getElementById("dragHint").style.opacity=1;
  };
  probe.src=url;
});
document.getElementById("sampleBtn").onclick=()=>{
  load(SAMPLE.src,SAMPLE); document.getElementById("stageTag").textContent="Ảnh mẫu · khách hàng thật";
  document.getElementById("sampleBtn").hidden=true; document.getElementById("privacyNote").hidden=true; document.getElementById("file").value="";
};

/* Gửi lựa chọn qua Zalo */
document.getElementById("sendPick").onclick=async()=>{
  const msg=`Chào Hanh Nguyen Brows, em muốn tư vấn chân mày: kỹ thuật ${st.style}, dáng ${st.shape}, màu ${st.color}.`;
  const note=document.getElementById("copyNote");
  try{ await navigator.clipboard.writeText(msg); note.textContent="Đã sao chép lời nhắn. Dán vào Zalo và gửi kèm ảnh chính diện của bạn nhé."; }
  catch(_){ note.textContent="Nhắn Zalo "+HN.zaloText()+" nội dung: "+msg; }
  window.open(HN.zaloUrl(),"_blank","noopener");
};
load(SAMPLE.src,SAMPLE);

/* Đọc dáng mày & màu chị Hạnh cài trong trang quản trị */
fetch("content/dang-may.json",{cache:"no-cache"}).then(r=>r.ok?r.json():null).then(d=>{
  if(!d) return;
  const shapes = d.giu_dang_co_san===false ? {} : { ...BUILTIN };
  (d.dang||[]).forEach(x=>{
    if(!x || !x.ten || !x.anh) return;
    const im=new Image(); im.onload=()=>draw(); im.src=HN.src(x.anh);
    shapes[x.ten]={ png:true, img:im, doi:x.kieu==="ca_doi", to_mau:x.to_mau!==false };
  });
  if(Object.keys(shapes).length) SHAPES=shapes;
  const cols={}; (d.mau||[]).forEach(m=>{ if(m && m.ten && /^#[0-9a-f]{6}$/i.test(m.ma_mau||"")) cols[m.ten]=m.ma_mau; });
  if(Object.keys(cols).length) COLORS=cols;
  if(!SHAPES[st.shape] || (d.dang_mac_dinh && SHAPES[d.dang_mac_dinh])) st.shape = SHAPES[d.dang_mac_dinh] ? d.dang_mac_dinh : Object.keys(SHAPES)[0];
  if(!COLORS[st.color]) st.color=Object.keys(COLORS)[0];
  chips("shapes","shape",SHAPES); chips("colors","color",COLORS,true); draw();
}).catch(()=>{});
}

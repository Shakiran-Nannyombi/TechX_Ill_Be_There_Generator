(function(){
var W=1080,H=1350,c=document.getElementById('c'),x=c.getContext('2d');
var NAVY='#034783',OR='#F59E1B',LIGHT='#EDEFEF',WH='#FFFFFF';
var state={img:null,zoom:1,ox:0,oy:0};
var logo=new Image();logo.onload=draw;logo.src='assets/techx_uganda.png';
var partners=new Image();partners.onload=draw;partners.src='assets/partners.png';
function rr(a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}
function background(){
 // deep navy base with a slightly richer corner wash
 var base=x.createLinearGradient(0,0,W,H);
 base.addColorStop(0,'#04528f');base.addColorStop(.45,NAVY);base.addColorStop(1,'#02365f');
 x.fillStyle=base;x.fillRect(0,0,W,H);

 // soft orange glow behind the photo area
 var glow=x.createRadialGradient(W/2,360,40,W/2,420,560);
 glow.addColorStop(0,'rgba(245,158,27,.22)');glow.addColorStop(.55,'rgba(245,158,27,.06)');glow.addColorStop(1,'rgba(3,71,131,0)');
 x.fillStyle=glow;x.fillRect(0,0,W,H);

 // brand sunburst rays (like your partner cards)
 x.save();x.translate(W/2,H/2);x.globalAlpha=.08;
 for(var i=0;i<36;i++){
  var a=(Math.PI*2/36)*i;
  x.rotate(a);
  x.fillStyle=i%2?OR:'#ffffff';
  x.beginPath();x.moveTo(0,0);x.lineTo(14,H);x.lineTo(-14,H);x.closePath();x.fill();
  x.rotate(-a);
 }
 x.restore();

 // delicate concentric rings
 x.save();x.strokeStyle='rgba(255,255,255,.08)';x.lineWidth=2;
 [180,280,400,540,720].forEach(function(r){x.beginPath();x.arc(W/2,390,r,0,Math.PI*2);x.stroke();});
 x.restore();

 // cute soft sparkles / dots
 var dots=[[90,90,5],[160,210,3],[980,120,4],[1010,280,3],[70,480,4],[1020,620,5],[120,980,3],[960,940,4],[180,1240,4],[900,1220,3],[540,70,3],[48,760,3],[1030,1080,3]];
 dots.forEach(function(d,i){
  x.beginPath();x.fillStyle=i%3===0?'rgba(245,158,27,.55)':'rgba(255,255,255,.35)';
  x.arc(d[0],d[1],d[2],0,Math.PI*2);x.fill();
 });

 // tiny plus sparkles (subtle, not sticker-y)
 function spark(cx,cy,s,col){
  x.strokeStyle=col;x.lineWidth=2.5;x.lineCap='round';
  x.beginPath();x.moveTo(cx-s,cy);x.lineTo(cx+s,cy);x.moveTo(cx,cy-s);x.lineTo(cx,cy+s);x.stroke();
 }
 spark(210,140,10,'rgba(255,255,255,.28)');
 spark(870,200,8,'rgba(245,158,27,.4)');
 spark(140,1100,9,'rgba(255,255,255,.22)');
 spark(940,1120,8,'rgba(245,158,27,.35)');

 // soft vignette so content pops
 var vig=x.createRadialGradient(W/2,H/2,420,W/2,H/2,820);
 vig.addColorStop(0,'rgba(0,0,0,0)');vig.addColorStop(1,'rgba(2,30,55,.35)');
 x.fillStyle=vig;x.fillRect(0,0,W,H);
}
function photoBox(px,py,s){
 // clean white frame to match brand cards
 x.save();rr(px-12,py-12,s+24,s+24,56);x.fillStyle=WH;x.fill();x.restore();
 x.save();rr(px,py,s,s,46);x.clip();
 x.fillStyle=LIGHT;x.fillRect(px,py,s,s);
 if(state.img){
  var iw=state.img.width,ih=state.img.height,base=Math.max(s/iw,s/ih),k=base*state.zoom;
  var dw=iw*k,dh=ih*k,cx=px+s/2+state.ox,cy=py+s/2+state.oy;
  var maxx=Math.max(0,(dw-s)/2),maxy=Math.max(0,(dh-s)/2);
  state.ox=Math.max(-maxx,Math.min(maxx,state.ox));state.oy=Math.max(-maxy,Math.min(maxy,state.oy));
  cx=px+s/2+state.ox;cy=py+s/2+state.oy;
  x.drawImage(state.img,cx-dw/2,cy-dh/2,dw,dh);
 } else {
  x.fillStyle=NAVY;x.font='800 40px Montserrat';x.textAlign='center';x.textBaseline='middle';
  x.fillText('Add your photo',px+s/2,py+s/2-14);
  x.font='600 28px Montserrat';x.fillText('Upload on the left',px+s/2,py+s/2+34);
 }
 x.restore();
}
function fit(text,max,size,weight){x.font=weight+' '+size+'px Montserrat';while(x.measureText(text).width>max&&size>26){size-=2;x.font=weight+' '+size+'px Montserrat';}return size;}
function draw(){
 background();
 var s=380,px=(W-s)/2,py=100;
 photoBox(px,py,s);
 // name pill
 var name=(document.getElementById('name').value||'Your Name').trim();
 var sz=fit(name,520,44,800);
 x.font='800 '+sz+'px Montserrat';var tw=Math.min(x.measureText(name).width,520)+90;
 rr(W/2-tw/2,py+s-18,tw,84,42);x.fillStyle=WH;x.fill();
 x.fillStyle=NAVY;x.textAlign='center';x.textBaseline='middle';x.fillText(name,W/2,py+s+24);
 // headline
 x.fillStyle=WH;x.font='800 58px Montserrat';x.textAlign='center';x.textBaseline='alphabetic';
 x.fillText("I'LL BE THERE",W/2,py+s+150);
 // logo
 if(logo.complete&&logo.naturalWidth){var lw=420,lh=lw*logo.naturalHeight/logo.naturalWidth;x.drawImage(logo,W/2-lw/2,py+s+170,lw,lh);}
 // dates
 x.fillStyle=OR;x.font='900 48px Montserrat';x.fillText('10 – 12 DECEMBER 2026',W/2,930);
 x.fillStyle=WH;x.font='700 28px Montserrat';x.fillText('Makerere University, Kampala',W/2,974);
 // day chips
 var days=[].slice.call(document.querySelectorAll('.day:checked')).map(function(d){return d.value;});
 if(days.length){
  x.font='800 24px Montserrat';var gap=14,pad=26,ws=days.map(function(d){return x.measureText(d).width+pad*2;});
  var total=ws.reduce(function(a,b){return a+b;},0)+gap*(days.length-1),cx=W/2-total/2;
  days.forEach(function(d,i){rr(cx,1004,ws[i],50,25);x.fillStyle=OR;x.fill();x.fillStyle=NAVY;x.textAlign='center';x.textBaseline='middle';x.font='800 24px Montserrat';x.fillText(d,cx+ws[i]/2,1030);cx+=ws[i]+gap;});
 }
 // partners before hashtags
 if(partners.complete&&partners.naturalWidth){
  var pw=820,ph=pw*partners.naturalHeight/partners.naturalWidth;
  x.drawImage(partners,W/2-pw/2,1080,pw,ph);
 }
 x.textBaseline='alphabetic';x.fillStyle=WH;x.font='800 26px Montserrat';x.textAlign='center';
 x.fillText('#cstechx  #cssyp  #ieeecs  #techx  #TechXUganda',W/2,1248);
 x.fillStyle='rgba(255,255,255,.72)';x.font='600 20px Montserrat';
 x.fillText('Hosted by the IEEE Computer Society SB Chapter, Makerere University',W/2,1292);
}
function ready(){draw();}
if(document.fonts&&document.fonts.load){Promise.all(['600','700','800','900'].map(function(w){return document.fonts.load(w+' 40px Montserrat');})).then(ready,ready);}else ready();
document.getElementById('name').addEventListener('input',draw);
document.querySelectorAll('.day').forEach(function(e){e.addEventListener('change',draw);});
document.getElementById('zoom').addEventListener('input',function(e){state.zoom=e.target.value/100;draw();});
document.getElementById('photo').addEventListener('change',function(e){var f=e.target.files[0];if(!f)return;var u=URL.createObjectURL(f),im=new Image();im.onload=function(){state.img=im;state.ox=0;state.oy=0;draw();URL.revokeObjectURL(u);};im.src=u;});
var drag=null;
function pt(e){var r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};}
c.addEventListener('pointerdown',function(e){drag=pt(e);c.setPointerCapture(e.pointerId);});
c.addEventListener('pointermove',function(e){if(!drag||!state.img)return;var p=pt(e);state.ox+=p.x-drag.x;state.oy+=p.y-drag.y;drag=p;draw();});
c.addEventListener('pointerup',function(){drag=null;});
c.addEventListener('pointercancel',function(){drag=null;});
function toast(t){var el=document.getElementById('toast');el.textContent=t;setTimeout(function(){el.textContent='';},3000);}
function blob(cb){c.toBlob(cb,'image/png');}
document.getElementById('download').addEventListener('click',function(){blob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='techx-uganda-2026-ill-be-there.png';a.click();toast('Card downloaded');});});
function caption(){var days=[].slice.call(document.querySelectorAll('.day:checked')).map(function(d){return d.value;}).join(', ');return "I'll be at TechX Uganda 2026, 10 to 12 December at Makerere University"+(days?" ("+days+")":"")+". Join me! Register and get updates: https://linktr.ee/techXUganda\n\n#TechXUganda #cstechx #cssyp #ieeecs #techx";}
document.getElementById('copy').addEventListener('click',function(){var t=caption();if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){toast('Caption copied');},function(){toast('Copy not allowed');});}else toast('Copy not supported');});
document.getElementById('share').addEventListener('click',function(){blob(function(b){var f=new File([b],'techx-uganda-2026.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],text:caption()}).catch(function(){});}else{toast('Sharing not supported here. Use Download.');}});});
})();

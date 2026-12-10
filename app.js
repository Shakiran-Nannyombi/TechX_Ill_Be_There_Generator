(function(){
var W=1080,H=1350,c=document.getElementById('c'),x=c.getContext('2d');
var NAVY='#034783',OR='#F59E1B',LIGHT='#EDEFEF',WH='#FFFFFF';
var state={img:null,zoom:1,ox:0,oy:0};
var logo=new Image();logo.onload=draw;logo.src='assets/techx_uganda.png';
var partners=new Image();partners.onload=draw;partners.src='assets/partners.png';
function rr(a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}
function background(){
 x.fillStyle=NAVY;x.fillRect(0,0,W,H);
 // soft sunburst rays (brand texture)
 x.save();x.translate(W/2,H*0.38);
 for(var i=0;i<32;i++){
  var a=(i/32)*Math.PI*2,len=i%2?880:700;
  x.beginPath();x.moveTo(Math.cos(a)*40,Math.sin(a)*40);x.lineTo(Math.cos(a)*len,Math.sin(a)*len);
  x.strokeStyle=i%3===0?'rgba(245,158,27,.12)':'rgba(255,255,255,.055)';
  x.lineWidth=i%2?2.2:1.4;x.stroke();
 }
 x.restore();
 // warm center glow
 var g=x.createRadialGradient(W/2,380,40,W/2,480,680);
 g.addColorStop(0,'rgba(245,158,27,.18)');g.addColorStop(.45,'rgba(77,163,255,.08)');g.addColorStop(1,'rgba(3,71,131,0)');
 x.fillStyle=g;x.fillRect(0,0,W,H);
 // soft corner washes
 var c1=x.createRadialGradient(0,0,0,0,0,420);c1.addColorStop(0,'rgba(77,163,255,.16)');c1.addColorStop(1,'rgba(3,71,131,0)');
 x.fillStyle=c1;x.fillRect(0,0,520,520);
 var c2=x.createRadialGradient(W,H,0,W,H,460);c2.addColorStop(0,'rgba(245,158,27,.14)');c2.addColorStop(1,'rgba(3,71,131,0)');
 x.fillStyle=c2;x.fillRect(W-520,H-520,520,520);
 // cute floating sparkles / orbs
 var orbs=[[160,180,28,.14],[920,210,36,.12],[130,720,22,.1],[980,680,26,.11],[200,1180,18,.12],[880,1220,24,.1],[540,80,14,.16],[70,980,12,.14],[1010,980,14,.12]];
 orbs.forEach(function(o,i){
  var og=x.createRadialGradient(o[0],o[1],0,o[0],o[1],o[2]);
  og.addColorStop(0,i%2?'rgba(245,158,27,'+o[3]+')':'rgba(255,255,255,'+o[3]+')');
  og.addColorStop(1,'rgba(3,71,131,0)');
  x.fillStyle=og;x.beginPath();x.arc(o[0],o[1],o[2],0,7);x.fill();
 });
 // soft speckles
 x.fillStyle='rgba(255,255,255,.08)';
 for(var s=0;s<70;s++){
  var sx=(s*97+40)%W,sy=(s*173+60)%H,sr=1+(s%3);
  x.beginPath();x.arc(sx,sy,sr,0,7);x.fill();
 }
 // thin inner frame
 x.strokeStyle='rgba(255,255,255,.14)';x.lineWidth=3;
 rr(28,28,W-56,H-56,36);x.stroke();
 x.strokeStyle='rgba(245,158,27,.18)';x.lineWidth=1.5;
 rr(40,40,W-80,H-80,30);x.stroke();
}
function photoBox(px,py,s){
 // soft glow behind photo
 var pg=x.createRadialGradient(px+s/2,py+s/2,s*0.2,px+s/2,py+s/2,s*0.85);
 pg.addColorStop(0,'rgba(245,158,27,.28)');pg.addColorStop(1,'rgba(3,71,131,0)');
 x.fillStyle=pg;x.beginPath();x.arc(px+s/2,py+s/2,s*0.85,0,7);x.fill();
 // clean white frame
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

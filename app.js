(function(){
var W=1080,H=1350,c=document.getElementById('c'),x=c.getContext('2d');
var NAVY='#034783',DEEP='#07131D',OR='#F59E1B',SKY='#4DA3FF',MINT='#2E9B5B',LIGHT='#EDEFEF',WH='#FFFFFF';
var state={img:null,zoom:1,ox:0,oy:0};
var logo=new Image();logo.onload=draw;logo.src='assets/techx_uganda.png';
var partners=new Image();partners.onload=draw;partners.src='assets/partners.png';
function rr(a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}
function stroke(col,w){x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';}
function plus(cx,cy,s,col,w,rot){x.save();x.translate(cx,cy);x.rotate(rot||0);stroke(col,w||s*.38);x.beginPath();x.moveTo(-s,0);x.lineTo(s,0);x.moveTo(0,-s);x.lineTo(0,s);x.stroke();x.restore();}
function bigX(cx,cy,s,col,w,rot){x.save();x.translate(cx,cy);x.rotate(rot||0);stroke(col,w||s*.42);x.beginPath();x.moveTo(-s,-s);x.lineTo(s,s);x.moveTo(s,-s);x.lineTo(-s,s);x.stroke();x.restore();}
function hash(cx,cy,s,col,w,rot){x.save();x.translate(cx,cy);x.rotate(rot||0);stroke(col,w||s*.28);x.beginPath();x.moveTo(-s*.28,-s);x.lineTo(-s*.48,s);x.moveTo(s*.48,-s);x.lineTo(s*.28,s);x.moveTo(-s,-s*.32);x.lineTo(s,-s*.32);x.moveTo(-s,s*.32);x.lineTo(s,s*.32);x.stroke();x.restore();}
function brace(cx,cy,s,col,w,rot,dir){x.save();x.translate(cx,cy);x.rotate(rot||0);stroke(col,w||s*.32);var d=dir||1;x.beginPath();x.moveTo(-d*s*.4,-s);x.quadraticCurveTo(d*s*.3,-s,d*s*.3,-s*.35);x.lineTo(d*s*.3,-s*.12);x.quadraticCurveTo(d*s*.3,0,d*s*.75,0);x.quadraticCurveTo(d*s*.3,0,d*s*.3,s*.12);x.lineTo(d*s*.3,s*.35);x.quadraticCurveTo(d*s*.3,s,-d*s*.4,s);x.stroke();x.restore();}
function angle(cx,cy,s,col,w,rot,dir){x.save();x.translate(cx,cy);x.rotate(rot||0);stroke(col,w||s*.38);var d=dir||1;x.beginPath();x.moveTo(-d*s*.55,-s);x.lineTo(d*s*.65,0);x.lineTo(-d*s*.55,s);x.stroke();x.restore();}
function arrow(cx,cy,s,col,w,rot){x.save();x.translate(cx,cy);x.rotate(rot||0);stroke(col,w||s*.34);x.beginPath();x.moveTo(0,-s);x.lineTo(0,s*.35);x.moveTo(-s*.55,s*.05);x.lineTo(0,s*.7);x.lineTo(s*.55,s*.05);x.stroke();x.restore();}
function ring(cx,cy,r,col,w){stroke(col,w||14);x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();}
function blob(cx,cy,r,col){x.fillStyle=col;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();}
function stickers(layer){
 // DevFest-style chunky shapes in TechX colors, layered around the photo
 if(layer===0){
  // behind photo
  hash(210,150,78,OR,26,-.12);
  plus(880,130,70,SKY,28,.2);
  brace(140,360,95,WH,28,.08,1);
  angle(960,340,88,OR,30,-.05,-1);
  bigX(180,560,58,MINT,24,.1);
  ring(920,560,42,WH,16);
  blob(250,250,16,SKY);blob(860,280,14,OR);blob(120,480,12,WH);
  plus(980,700,48,OR,20,-.3);
  hash(100,700,52,SKY,18,.25);
 }
 if(layer===1){
  // overlapping photo edges
  arrow(540,95,58,WH,22,0);
  plus(300,120,42,WH,18,-.35);
  bigX(780,115,46,OR,20,.2);
  brace(930,430,78,SKY,24,.15,-1);
  angle(150,430,72,OR,26,0,1);
  blob(330,490,18,OR);blob(760,500,15,SKY);blob(520,95,10,OR);
  plus(200,250,36,MINT,16,.4);
  hash(900,250,44,WH,16,-.2);
  ring(160,160,28,SKY,12);
  bigX(940,620,40,WH,18,-.15);
  arrow(980,500,40,MINT,16,1.2);
  brace(120,620,60,OR,20,-.2,1);
  blob(100,300,10,OR);blob(990,180,12,WH);blob(70,560,9,SKY);
 }
}
function background(){
 x.fillStyle=DEEP;x.fillRect(0,0,W,H);
 // soft navy wash so it still feels TechX blue
 var wash=x.createRadialGradient(W/2,420,100,W/2,500,780);
 wash.addColorStop(0,'rgba(3,71,131,.55)');wash.addColorStop(1,'rgba(7,19,29,0)');
 x.fillStyle=wash;x.fillRect(0,0,W,H);
}
function photoBox(px,py,s){
 x.save();rr(px,py,s,s,58);x.clip();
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
 // subtle white rim
 x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=4;rr(px,py,s,s,58);x.stroke();
}
function fit(text,max,size,weight){x.font=weight+' '+size+'px Montserrat';while(x.measureText(text).width>max&&size>26){size-=2;x.font=weight+' '+size+'px Montserrat';}return size;}
function draw(){
 background();
 var s=400,px=(W-s)/2,py=150;
 stickers(0);
 photoBox(px,py,s);
 stickers(1);
 // name pill over photo
 var name=(document.getElementById('name').value||'Your Name').trim();
 var sz=fit(name,480,42,800);
 x.font='800 '+sz+'px Montserrat';var tw=Math.min(x.measureText(name).width,480)+88;
 rr(W/2-tw/2,py+s-28,tw,78,39);x.fillStyle=WH;x.fill();
 x.fillStyle=DEEP;x.textAlign='center';x.textBaseline='middle';x.fillText(name,W/2,py+s+11);
 // headline
 x.fillStyle=WH;x.font='800 34px Montserrat';x.textAlign='center';x.textBaseline='alphabetic';
 x.fillText("I'LL BE THERE",W/2,92);
 // logo
 if(logo.complete&&logo.naturalWidth){var lw=400,lh=lw*logo.naturalHeight/logo.naturalWidth;x.drawImage(logo,W/2-lw/2,py+s+70,lw,lh);}
 // dates
 x.fillStyle=OR;x.font='900 44px Montserrat';x.fillText('10 – 12 DECEMBER 2026',W/2,900);
 // location pill
 x.font='700 26px Montserrat';var loc='Makerere University, Kampala',lw2=x.measureText(loc).width+56;
 rr(W/2-lw2/2,922,lw2,52,26);x.strokeStyle=WH;x.lineWidth=3;x.stroke();
 x.fillStyle=WH;x.textBaseline='middle';x.fillText(loc,W/2,948);
 // day chips
 var days=[].slice.call(document.querySelectorAll('.day:checked')).map(function(d){return d.value;});
 if(days.length){
  x.font='800 24px Montserrat';x.textBaseline='middle';var gap=14,pad=26,ws=days.map(function(d){return x.measureText(d).width+pad*2;});
  var total=ws.reduce(function(a,b){return a+b;},0)+gap*(days.length-1),cx=W/2-total/2;
  days.forEach(function(d,i){
   rr(cx,992,ws[i],48,24);x.fillStyle=[OR,SKY][i%2];x.fill();
   x.fillStyle=DEEP;x.font='800 24px Montserrat';x.fillText(d,cx+ws[i]/2,1017);cx+=ws[i]+gap;
  });
 }
 // partners before hashtags
 if(partners.complete&&partners.naturalWidth){
  var pw=800,ph=pw*partners.naturalHeight/partners.naturalWidth;
  x.drawImage(partners,W/2-pw/2,1060,pw,ph);
 }
 x.textBaseline='alphabetic';x.fillStyle=WH;x.font='800 24px Montserrat';x.textAlign='center';
 x.fillText('#cstechx  #cssyp  #ieeecs  #techx  #TechXUganda',W/2,1238);
 x.fillStyle='rgba(255,255,255,.7)';x.font='600 18px Montserrat';
 x.fillText('Hosted by the IEEE Computer Society SB Chapter, Makerere University',W/2,1280);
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
function blobFile(cb){c.toBlob(cb,'image/png');}
document.getElementById('download').addEventListener('click',function(){blobFile(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='techx-uganda-2026-ill-be-there.png';a.click();toast('Card downloaded');});});
function caption(){var days=[].slice.call(document.querySelectorAll('.day:checked')).map(function(d){return d.value;}).join(', ');return "I'll be at TechX Uganda 2026, 10 to 12 December at Makerere University"+(days?" ("+days+")":"")+". Join me! Register and get updates: https://linktr.ee/techXUganda\n\n#TechXUganda #cstechx #cssyp #ieeecs #techx";}
document.getElementById('copy').addEventListener('click',function(){var t=caption();if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){toast('Caption copied');},function(){toast('Copy not allowed');});}else toast('Copy not supported');});
document.getElementById('share').addEventListener('click',function(){blobFile(function(b){var f=new File([b],'techx-uganda-2026.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],text:caption()}).catch(function(){});}else{toast('Sharing not supported here. Use Download.');}});});
})();

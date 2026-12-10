(function(){
var W=1080,H=1350,c=document.getElementById('c'),x=c.getContext('2d');
var NAVY='#034783',DEEP='#06101A',OR='#F59E1B',SKY='#4DA3FF',LIGHT='#EEF2F5',WH='#FFFFFF';
var state={img:null,zoom:1,ox:0,oy:0};
var bg=new Image();bg.onload=draw;bg.src='assets/background.png';
var logo=new Image();logo.onload=draw;logo.src='assets/techx_uganda.png';
var partners=new Image();partners.onload=draw;partners.src='assets/partners.png';

function rr(a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}

function background(){
 x.fillStyle=NAVY;x.fillRect(0,0,W,H);
 if(bg.complete&&bg.naturalWidth){
  // cover-fit the square burst art onto the card
  var iw=bg.naturalWidth,ih=bg.naturalHeight,scale=Math.max(W/iw,H/ih);
  var dw=iw*scale,dh=ih*scale;
  x.drawImage(bg,(W-dw)/2,(H-dh)/2,dw,dh);
 }
}

function photoBox(px,py,s){
 x.save();
 x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=36;x.shadowOffsetY=14;
 rr(px,py,s,s,54);x.fillStyle='#0a1622';x.fill();
 x.restore();
 x.save();rr(px,py,s,s,54);x.clip();
 x.fillStyle=LIGHT;x.fillRect(px,py,s,s);
 if(state.img){
  var iw=state.img.width,ih=state.img.height,base=Math.max(s/iw,s/ih),k=base*state.zoom;
  var dw=iw*k,dh=ih*k;
  var maxx=Math.max(0,(dw-s)/2),maxy=Math.max(0,(dh-s)/2);
  state.ox=Math.max(-maxx,Math.min(maxx,state.ox));
  state.oy=Math.max(-maxy,Math.min(maxy,state.oy));
  var cx=px+s/2+state.ox,cy=py+s/2+state.oy;
  x.drawImage(state.img,cx-dw/2,cy-dh/2,dw,dh);
 } else {
  var eg=x.createLinearGradient(px,py,px+s,py+s);
  eg.addColorStop(0,'#d9e6f2');eg.addColorStop(1,'#f3f6f9');
  x.fillStyle=eg;x.fillRect(px,py,s,s);
  x.fillStyle=NAVY;x.globalAlpha=.9;
  x.font='800 36px Montserrat';x.textAlign='center';x.textBaseline='middle';
  x.fillText('Add your photo',px+s/2,py+s/2-12);
  x.globalAlpha=.55;x.font='600 24px Montserrat';
  x.fillText('Upload on the left',px+s/2,py+s/2+30);
  x.globalAlpha=1;
 }
 x.restore();
 x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=5;rr(px+2,py+2,s-4,s-4,52);x.stroke();
}

function fit(text,max,size,weight){
 x.font=weight+' '+size+'px Montserrat';
 while(x.measureText(text).width>max&&size>24){size-=2;x.font=weight+' '+size+'px Montserrat';}
 return size;
}

function draw(){
 background();

 // bigger photo, fuller card
 var s=440,px=(W-s)/2,py=95;
 photoBox(px,py,s);

 // name pill
 var name=(document.getElementById('name').value||'Your Name').trim();
 var sz=fit(name,520,44,800);
 x.font='800 '+sz+'px Montserrat';
 var tw=Math.min(x.measureText(name).width,520)+92;
 var ny=py+s-26;
 x.save();x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=16;x.shadowOffsetY=6;
 rr(W/2-tw/2,ny,tw,78,39);x.fillStyle=WH;x.fill();
 x.restore();
 x.fillStyle=DEEP;x.textAlign='center';x.textBaseline='middle';
 x.font='800 '+sz+'px Montserrat';
 x.fillText(name,W/2,ny+39);

 // headline
 x.fillStyle=WH;x.font='800 40px Montserrat';x.textAlign='center';x.textBaseline='alphabetic';
 x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=10;x.shadowOffsetY=2;
 x.fillText("I'LL BE THERE",W/2,68);
 x.shadowColor='transparent';x.shadowBlur=0;x.shadowOffsetY=0;

 // logo — larger, closer under the name
 var logoY=ny+92;
 var afterLogo;
 if(logo.complete&&logo.naturalWidth){
  var lw=500,lh=lw*logo.naturalHeight/logo.naturalWidth;
  x.drawImage(logo,W/2-lw/2,logoY,lw,lh);
  afterLogo=logoY+lh+20;
 } else {
  afterLogo=logoY+200;
 }

 x.fillStyle=OR;x.font='900 48px Montserrat';x.textAlign='center';x.textBaseline='alphabetic';
 x.fillText('10 – 12 DECEMBER 2026',W/2,afterLogo);

 x.font='700 28px Montserrat';
 var loc='Makerere University, Kampala';
 var locW=x.measureText(loc).width+60;
 var locY=afterLogo+16;
 rr(W/2-locW/2,locY,locW,52,26);
 x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=3;x.stroke();
 x.fillStyle=WH;x.textBaseline='middle';x.fillText(loc,W/2,locY+26);

 var days=[].slice.call(document.querySelectorAll('.day:checked')).map(function(d){return d.value;});
 var chipBottom=locY+52;
 if(days.length){
  x.font='800 26px Montserrat';
  var gap=14,pad=28,ws=days.map(function(d){return x.measureText(d).width+pad*2;});
  var total=ws.reduce(function(a,b){return a+b;},0)+gap*(days.length-1);
  var cx=W/2-total/2, chipY=locY+68;
  days.forEach(function(d,i){
   rr(cx,chipY,ws[i],52,26);
   x.fillStyle=i%2?SKY:OR;x.fill();
   x.fillStyle=DEEP;x.textAlign='center';x.textBaseline='middle';
   x.font='800 26px Montserrat';
   x.fillText(d,cx+ws[i]/2,chipY+26);
   cx+=ws[i]+gap;
  });
  chipBottom=chipY+52;
 }

 // partners stretch to fill remaining space before footer
 var footerH=110;
 var partnerY=chipBottom+24;
 var partnerMax=H-56-footerH;
 if(partners.complete&&partners.naturalWidth){
  var pw=Math.min(960,W-80);
  var ph=pw*partners.naturalHeight/partners.naturalWidth;
  if(partnerY+ph>partnerMax){var sc=(partnerMax-partnerY)/ph;pw*=sc;ph*=sc;}
  // if there's leftover room, grow partners a bit
  else if(partnerY+ph<partnerMax-20){
   var grow=Math.min(1.15,(partnerMax-20-partnerY)/ph);
   pw*=grow;ph*=grow;
   if(pw>W-80){var sc2=(W-80)/pw;pw*=sc2;ph*=sc2;}
  }
  x.drawImage(partners,W/2-pw/2,partnerY,pw,ph);
  partnerY+=ph;
 }

 x.textBaseline='alphabetic';x.fillStyle=WH;x.font='800 24px Montserrat';x.textAlign='center';
 x.fillText('#cstechx   #cssyp   #ieeecs   #techx   #TechXUganda',W/2,partnerY+40);
 x.fillStyle='rgba(255,255,255,.7)';x.font='600 18px Montserrat';
 x.fillText('Hosted by the IEEE Computer Society SB Chapter, Makerere University',W/2,partnerY+74);
}

function ready(){draw();}
if(document.fonts&&document.fonts.load){
 Promise.all(['600','700','800','900'].map(function(w){return document.fonts.load(w+' 40px Montserrat');})).then(ready,ready);
}else ready();

document.getElementById('name').addEventListener('input',draw);
document.querySelectorAll('.day').forEach(function(e){e.addEventListener('change',draw);});
document.getElementById('zoom').addEventListener('input',function(e){state.zoom=e.target.value/100;draw();});
document.getElementById('photo').addEventListener('change',function(e){
 var f=e.target.files[0];if(!f)return;
 var u=URL.createObjectURL(f),im=new Image();
 im.onload=function(){state.img=im;state.ox=0;state.oy=0;draw();URL.revokeObjectURL(u);};
 im.src=u;
});

var drag=null;
function pt(e){var r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};}
c.addEventListener('pointerdown',function(e){drag=pt(e);c.setPointerCapture(e.pointerId);});
c.addEventListener('pointermove',function(e){if(!drag||!state.img)return;var p=pt(e);state.ox+=p.x-drag.x;state.oy+=p.y-drag.y;drag=p;draw();});
c.addEventListener('pointerup',function(){drag=null;});
c.addEventListener('pointercancel',function(){drag=null;});

function toast(t){var el=document.getElementById('toast');el.textContent=t;setTimeout(function(){el.textContent='';},3000);}
function toBlob(cb){c.toBlob(cb,'image/png');}
document.getElementById('download').addEventListener('click',function(){
 toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='techx-uganda-2026-ill-be-there.png';a.click();toast('Card downloaded');});
});
function caption(){
 var days=[].slice.call(document.querySelectorAll('.day:checked')).map(function(d){return d.value;}).join(', ');
 return "I'll be at TechX Uganda 2026, 10 to 12 December at Makerere University"+(days?" ("+days+")":"")+". Join me! Register and get updates: https://linktr.ee/techXUganda\n\n#TechXUganda #cstechx #cssyp #ieeecs #techx";
}
document.getElementById('copy').addEventListener('click',function(){
 var t=caption();
 if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){toast('Caption copied');},function(){toast('Copy not allowed');});}
 else toast('Copy not supported');
});
document.getElementById('share').addEventListener('click',function(){
 toBlob(function(b){
  var f=new File([b],'techx-uganda-2026.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],text:caption()}).catch(function(){});}
  else toast('Sharing not supported here. Use Download.');
 });
});
})();

(function(){
var W=1080,H=1350,c=document.getElementById('c'),x=c.getContext('2d',{alpha:false});
var NAVY='#034783',DEEP='#06101A',OR='#F59E1B',SKY='#4DA3FF',LIGHT='#EEF2F5',WH='#FFFFFF';
var state={img:null,zoom:1,ox:0,oy:0};
var busy=false;
var bg=new Image();bg.onload=draw;bg.decoding='async';bg.src='assets/background.png';
var logo=new Image();logo.onload=draw;logo.decoding='async';logo.src='assets/techx_uganda.png';
var partners=new Image();partners.onload=draw;partners.decoding='async';partners.src='assets/partners.png';
var isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);

function rr(a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}

function background(){
 x.fillStyle=NAVY;x.fillRect(0,0,W,H);
 if(bg.complete&&bg.naturalWidth){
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
  x.fillText('Choose a photo above',px+s/2,py+s/2+30);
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
 var s=440,px=(W-s)/2,py=95;
 photoBox(px,py,s);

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

 x.fillStyle=WH;x.font='800 40px Montserrat';x.textAlign='center';x.textBaseline='alphabetic';
 x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=10;x.shadowOffsetY=2;
 x.fillText("I'LL BE THERE",W/2,68);
 x.shadowColor='transparent';x.shadowBlur=0;x.shadowOffsetY=0;

 var logoY=ny+92,afterLogo;
 if(logo.complete&&logo.naturalWidth){
  var lw=500,lh=lw*logo.naturalHeight/logo.naturalWidth;
  x.drawImage(logo,W/2-lw/2,logoY,lw,lh);
  afterLogo=logoY+lh+20;
 } else afterLogo=logoY+200;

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
  var cx=W/2-total/2,chipY=locY+68;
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

 var footerH=110,partnerY=chipBottom+24,partnerMax=H-56-footerH;
 if(partners.complete&&partners.naturalWidth){
  var pw=Math.min(960,W-80),ph=pw*partners.naturalHeight/partners.naturalWidth;
  if(partnerY+ph>partnerMax){var sc=(partnerMax-partnerY)/ph;pw*=sc;ph*=sc;}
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

function toast(t){var el=document.getElementById('toast');el.textContent=t;clearTimeout(toast._t);toast._t=setTimeout(function(){el.textContent='';},3500);}
function setBusy(on){
 busy=!!on;
 ['share','download','copy'].forEach(function(id){document.getElementById(id).disabled=!!on;});
}

function downscale(source,maxEdge){
 var w=source.width||source.naturalWidth,h=source.height||source.naturalHeight;
 if(Math.max(w,h)<=maxEdge)return source;
 var scale=maxEdge/Math.max(w,h),dw=Math.round(w*scale),dh=Math.round(h*scale);
 var off=document.createElement('canvas');off.width=dw;off.height=dh;
 off.getContext('2d').drawImage(source,0,0,dw,dh);
 return off;
}

function loadPhoto(file){
 var nameEl=document.getElementById('photo-name');
 nameEl.textContent='Loading photo…';
 setBusy(true);
 function done(img){
  state.img=img;state.ox=0;state.oy=0;state.zoom=1;
  document.getElementById('zoom').value=100;
  draw();setBusy(false);
  nameEl.textContent=file.name||'Photo added';
  toast('Photo ready — drag to adjust');
 }
 function fail(msg){setBusy(false);nameEl.textContent='Try another photo';toast(msg||'Could not read that photo');}

 // Prefer createImageBitmap so phone EXIF orientation is correct
 if(window.createImageBitmap){
  createImageBitmap(file,{imageOrientation:'from-image'}).then(function(bmp){
   done(downscale(bmp,1600));
  }).catch(function(){
   // Fallback for HEIC / older browsers
   var u=URL.createObjectURL(file),im=new Image();
   im.onload=function(){
    try{done(downscale(im,1600));}catch(e){fail('Photo too large for this phone');}
    URL.revokeObjectURL(u);
   };
   im.onerror=function(){URL.revokeObjectURL(u);fail('This phone format may not be supported. Try a JPG or PNG.');};
   im.src=u;
  });
  return;
 }
 var u=URL.createObjectURL(file),im=new Image();
 im.onload=function(){try{done(downscale(im,1600));}catch(e){fail('Photo too large for this phone');}URL.revokeObjectURL(u);};
 im.onerror=function(){URL.revokeObjectURL(u);fail('Could not open that photo');};
 im.src=u;
}

document.getElementById('photo').addEventListener('change',function(e){
 var f=e.target.files&&e.target.files[0];if(!f)return;
 if(!/^image\//.test(f.type)&&!/\.(jpe?g|png|webp|heic|heif|gif)$/i.test(f.name||'')){
  toast('Please choose an image file');return;
 }
 loadPhoto(f);
});

// Touch-safe drag: only capture while moving the photo
var drag=null;
function pt(e){
 var r=c.getBoundingClientRect();
 var clientX=e.clientX,clientY=e.clientY;
 if((clientX==null||clientY==null)&&e.touches&&e.touches[0]){clientX=e.touches[0].clientX;clientY=e.touches[0].clientY;}
 return{x:(clientX-r.left)*W/r.width,y:(clientY-r.top)*H/r.height};
}
c.addEventListener('pointerdown',function(e){
 if(!state.img)return;
 drag=pt(e);
 try{c.setPointerCapture(e.pointerId);}catch(err){}
 c.style.cursor='grabbing';
});
c.addEventListener('pointermove',function(e){
 if(!drag||!state.img)return;
 e.preventDefault();
 var p=pt(e);state.ox+=p.x-drag.x;state.oy+=p.y-drag.y;drag=p;draw();
},{passive:false});
function endDrag(){drag=null;c.style.cursor='grab';}
c.addEventListener('pointerup',endDrag);
c.addEventListener('pointercancel',endDrag);
c.addEventListener('lostpointercapture',endDrag);

function toBlob(cb){
 if(c.toBlob){
  c.toBlob(function(b){if(b)cb(b);else fallback();},'image/png');
 } else fallback();
 function fallback(){
  try{
   var data=c.toDataURL('image/png');
   var bin=atob(data.split(',')[1]),arr=new Uint8Array(bin.length);
   for(var i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);
   cb(new Blob([arr],{type:'image/png'}));
  }catch(e){toast('Could not export card on this phone');setBusy(false);}
 }
}

function makeFile(b){return new File([b],'techx-uganda-2026-ill-be-there.png',{type:'image/png'});}

function canShareFiles(file){
 try{return !!(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]}));}
 catch(e){return false;}
}

document.getElementById('share').addEventListener('click',function(){
 if(busy)return;setBusy(true);
 toBlob(function(b){
  var file=makeFile(b),text=caption();
  if(canShareFiles(file)){
   navigator.share({files:[file],title:"I'll be at TechX Uganda 2026",text:text}).then(function(){
    toast('Shared');setBusy(false);
   }).catch(function(){setBusy(false);});
   return;
  }
  // Fallback: download / open
  saveBlob(b);setBusy(false);
 });
});

function saveBlob(b){
 var url=URL.createObjectURL(b);
 if(isIOS){
  // iOS often blocks <a download>; open image so user can long-press Save
  var w=window.open(url,'_blank');
  if(!w){
   // popup blocked — navigate same tab
   location.href=url;
  }
  toast('Long-press the image → Save Image');
  setTimeout(function(){URL.revokeObjectURL(url);},60000);
  return;
 }
 var a=document.createElement('a');
 a.href=url;a.download='techx-uganda-2026-ill-be-there.png';
 document.body.appendChild(a);a.click();a.remove();
 toast('Card downloaded');
 setTimeout(function(){URL.revokeObjectURL(url);},4000);
}

document.getElementById('download').addEventListener('click',function(){
 if(busy)return;setBusy(true);
 toBlob(function(b){
  // On phones, prefer native share sheet when available
  var file=makeFile(b);
  if(isIOS&&canShareFiles(file)){
   navigator.share({files:[file],title:"I'll be at TechX Uganda 2026"}).then(function(){
    toast('Saved / shared');setBusy(false);
   }).catch(function(){saveBlob(b);setBusy(false);});
   return;
  }
  saveBlob(b);setBusy(false);
 });
});

function caption(){
 var days=[].slice.call(document.querySelectorAll('.day:checked')).map(function(d){return d.value;}).join(', ');
 return "I'll be at TechX Uganda 2026, 10 to 12 December at Makerere University"+(days?" ("+days+")":"")+". Join me! Register and get updates: https://linktr.ee/techXUganda\n\n#TechXUganda #cstechx #cssyp #ieeecs #techx";
}

document.getElementById('copy').addEventListener('click',function(){
 var t=caption();
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(t).then(function(){toast('Caption copied');},function(){fallbackCopy(t);});
 } else fallbackCopy(t);
});

function fallbackCopy(t){
 var ta=document.createElement('textarea');
 ta.value=t;ta.setAttribute('readonly','');
 ta.style.position='fixed';ta.style.top='0';ta.style.left='0';ta.style.opacity='0';
 document.body.appendChild(ta);ta.focus();ta.select();
 try{
  var ok=document.execCommand('copy');
  toast(ok?'Caption copied':'Copy failed — select and copy manually');
 }catch(e){toast('Copy not supported');}
 document.body.removeChild(ta);
}
})();

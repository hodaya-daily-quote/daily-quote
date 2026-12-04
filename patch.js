var HF='"Gveret Levin","Amatic SC",cursive';
(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Gveret+Levin&display=swap';document.head.appendChild(l);var st=document.createElement('style');st.textContent='h2{font-family:'+HF+',sans-serif;font-weight:400;font-size:34px}';document.head.appendChild(st)})();
function block(text,dir,weight,start,minf,maxh){let fs=start,L;for(;fs>=minf;fs-=2){x.font=(dir==='rtl'?`400 ${fs+6}px ${HF}`:`${weight} ${fs}px ${FONT}`);x.direction=dir;L=wrap(text,W-170);if(L.length*fs*1.3<=maxh)break}return{L,fs}}
function draw(){const q=QUOTES[idx],im=bg(q.img);
 x.clearRect(0,0,W,H);x.fillStyle="#223";x.fillRect(0,0,W,H);
 if(im.complete&&im.naturalWidth){const s=Math.max(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;x.drawImage(im,(W-w)/2,(H-h)/2,w,h)}
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"rgba(40,22,36,.42)");g.addColorStop(.5,"rgba(40,22,36,.55)");g.addColorStop(1,"rgba(40,22,36,.62)");x.fillStyle=g;x.fillRect(0,0,W,H);
 x.textAlign="center";x.shadowColor="rgba(0,0,0,.7)";x.shadowBlur=14;
 let A,B;
 if(q.lang==='he'){A=block(q.en,'rtl',700,66,40,780);B=null}else{A=block(q.en,'ltr',700,60,34,560);B=q.he?block(q.he,'rtl',500,42,28,330):null}
 const total=A.L.length*A.fs*1.3+(B?B.L.length*B.fs*1.3+50:0)+90;
 let y=Math.max(150,(H-120-total)/2+A.fs);
 x.fillStyle="#fff";x.font=q.lang==='he'?`400 ${A.fs+6}px ${HF}`:`700 ${A.fs}px ${FONT}`;x.direction=q.lang==='he'?'rtl':'ltr';A.L.forEach(l=>{x.fillText(l,W/2,y);y+=A.fs*1.3});
 if(B){y+=30;x.fillStyle="#ffe9a8";x.font=`400 ${B.fs+6}px ${HF}`;x.direction='rtl';B.L.forEach(l=>{x.fillText(l,W/2,y);y+=B.fs*1.3})}
 y+=40;x.direction=q.lang==="he"?"rtl":"ltr";x.fillStyle="#f2b84b";x.font=`600 36px ${FONT}`;
 x.fillText("— "+q.a+(q.b&&q.lang!=='he'?", "+q.b:""),W/2,y);
 x.shadowBlur=0;
 if(logoOk){const lw=300,lh=lw*logo.height/logo.width;x.drawImage(logo,36,H-lh-34,lw,lh)}
 const c=CREDITS.find(c=>c.i===q.img);if(c){x.font=`400 20px ${FONT}`;x.fillStyle="rgba(255,255,255,.75)";x.textAlign="right";x.direction='ltr';x.fillText("Photo: "+c.artist+" · "+c.lic+" · Wikimedia Commons",W-30,H-24);x.textAlign="center"}
 document.getElementById('src').innerHTML='מקור: <a href="'+q.u+'" target="_blank" rel="noopener">'+q.b+'</a>'}
for(var k in imgs){imgs[k].onload=null;delete imgs[k]}
function bg(i){if(!imgs[i]){const m=new Image();m.crossOrigin='anonymous';m.onload=function(){draw()};m.src=CREDITS.find(c=>c.i===i).url;imgs[i]=m}return imgs[i]}
if(document.fonts&&document.fonts.load){document.fonts.load('40px "Gveret Levin"','אבג').then(function(){draw()},function(){draw()})}
[300,1000,2500,5000].forEach(function(ms){setTimeout(function(){draw()},ms)});
draw();

/* mood buttons: emoji only, word kept as aria-label */
(function(){function f(){document.querySelectorAll('#moods button').forEach(function(b){if(b.dataset.eo)return;var t=b.textContent.trim(),i=t.indexOf(' ');if(i<1)return;b.setAttribute('aria-label',t.slice(i+1));b.title=t.slice(i+1);b.textContent=t.slice(0,i);b.dataset.eo='1'})}new MutationObserver(f).observe(document.documentElement,{childList:true,subtree:true});document.addEventListener('DOMContentLoaded',f);f()})();

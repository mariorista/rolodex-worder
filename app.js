/* ================= STARTING FLAPS =================
   You can edit everything on the page itself: write a sentence in its box, click a flap to change it.
   (Use "Copy settings" at the bottom to get the result as code to paste back here.)
   text = the sentence. "quotes" group words into one flap, words without quotes get a flap each, /" is a quote mark inside a flap.
   Values written here count as set by hand; the Default settings panel only fills in the rest.
   hold = ms this sentence stays on view before the next one falls over it, gap = px between its flaps
   per flap: size (text px), font, weight, italic, underline, strike, color (text), card (flap colour),
   fw / fh (flap width and height in px, independent of the text size; the text only shrinks if it no longer fits inside the flap),
   start (ms before it falls, from when its sentence starts), fall (ms), jiggle (bounce ms, 0 = none)
   a flap's text can also hold [icon:name] and [img:name-or-address] tokens (see "Icons and images" in README.md)
   ================================================== */
var SH="Helvetica Neue, Arial, sans-serif", SG="Georgia, serif", SM="Courier New, monospace";
var SETS=[
 {hold:2600, text:'"***REMOVED***" "?" "it is a ***REMOVED***"', flaps:[
  {text:"***REMOVED***",                 size:44, font:SH, weight:700, italic:false, color:"#f6f3ec", card:"#1c1c20", start:0,    fall:1600, jiggle:700},
  {text:"?",                          size:72, font:SG, weight:700, italic:true,  color:"#1c1c20", card:"#f5c84b", start:700,  fall:1200, jiggle:1100},
  {text:"it is a ***REMOVED***",  size:40, font:SM, weight:700, italic:false, color:"#ffffff", card:"#d9453b", start:1500, fall:1800, jiggle:500}
 ]},
 {hold:2600, flaps:[
  {text:"That helps you summarize videos through their highlights", size:36, font:SH, weight:700, italic:false, color:"#ffffff", card:"#14746f", start:0, fall:1800, jiggle:900}
 ]},
 {hold:2600, flaps:[
  {text:"The same video",             size:44, font:SH, weight:700, italic:false, color:"#f6f3ec", card:"#1c1c20", start:0,    fall:1500, jiggle:700},
  {text:"actual real footage",        size:44, font:SG, weight:700, italic:true,  color:"#1c1c20", card:"#f5c84b", start:900,  fall:1500, jiggle:900}
 ]}
];
var TILT=0;   // tilt of the board around the vertical axis. Negative: the right end comes toward you. Positive: the left end does.
var EYE=50;     // where you look from: 0 = left edge, 50 = straight in front of the middle, 100 = right edge
var HOLD=2600;  // default hold for new sentences
var GAP=10;     // default gap between flaps, px
var START_DEFAULTS={}; // the default settings ("Copy settings" gives you this line too)
var STAGGER=450;// ms between flaps when new flaps are created by writing more words
var ASSETS={};  // images you added in the editor, by name ("Copy settings" gives you this line too). Used in a flap as [img:name]
/* ======================================================== */

var speed=1, token=0, k=1, maxH=0, curIdx=0, openIdx=-1, selFlap=-1, typeTimer=0, paused=false, loopOn=false, lastAll=true, dimAmt=85, anims=[], rows=[], fallen=[], ringN=0, ringsOn=true, hang=0, boardW=0,setK=[],setH=[],boardH=0,axisScale=1,maxSH=0,scrollMode=false,scrollPos=0,scrollTarget=0,scrollStarts=[],scrollTotal=0,scrollRows={},scrollRaf=0,scrollLastT=0,scrollIdleT=0,scrollWinSig="",scrollScale=10,fullFall=true,offPaused=false;
var HANG=18;   // distance from the axis centre to the top edge of a flap when rings are on, px (the rod is 14px from its centre)
var RC=26;     // radius of the ring wire from the axis centre, px. The slot in the flap sits exactly there.
var RS=48, WIRE=5;   // line pieces per ring (drawn on canvas, not in the page), thickness of the wire in px
var CAM=900;    // distance from the eye to the board, px (the stage perspective)
var ringXs=[];  // x of every ring, from the left edge of the board
var stage=document.getElementById("stage"), board=document.getElementById("board"), rod=document.getElementById("rod"), editor=document.getElementById("editor");
var zoneEl=stage.parentElement;   // the sticky stage area: wheel/touch here scrubs in scroll mode
rod.insertAdjacentHTML("afterbegin",'<i class="rd t"></i><i class="rd b"></i>');
var cvBack=document.createElement("canvas"), cvFront=document.createElement("canvas");
cvBack.className=cvFront.className="ringcv";
stage.insertBefore(cvBack,board);stage.appendChild(cvFront);
var meter=document.createElement("span");
meter.style.cssText="position:absolute;visibility:hidden;white-space:nowrap";
board.appendChild(meter);
function div(c){var d=document.createElement("div");d.className=c;return d}
// a timer that stands still while paused
function sleep(ms){return new Promise(function(res){
 var left=ms,last=performance.now();
 function tick(now){
  if(!paused)left-=now-last;
  last=now;
  if(left<=0)res();else requestAnimationFrame(tick);
 }
 requestAnimationFrame(tick);
})}
var pauseBtn=document.getElementById("pause");
function setPaused(p){
 paused=p;
 anims.forEach(function(a){try{if(p)a.pause();else a.play()}catch(e){}});
 Array.prototype.forEach.call(document.querySelectorAll("[data-pause]"),function(b){b.textContent=p?"Resume":"Pause"});
}
function clone(o){return JSON.parse(JSON.stringify(o))}
var NORM_KEYS=["text","size","font","weight","italic","underline","strike","color","card","fw","fh","start","fall","jiggle"];
var FACTORY={text:"",size:44,font:SH,weight:700,italic:false,underline:false,strike:false,color:"#f6f3ec",card:"#1c1c20",fw:0,fh:0,start:0,fall:1500,jiggle:700,stagger:STAGGER,gap:GAP,hold:HOLD};
var DEFAULT=Object.assign({},FACTORY,START_DEFAULTS);   // the live default settings
delete DEFAULT.flapW;delete DEFAULT.flapH;   // older settings used % of the text size; flap size is now in px (0 = fit to the text when it is set)
// manual = which values were set by hand. Values written in the config count as hand-set. Random and Default clear the mark.
/* ---------- icons and images inside a flap ----------
   A flap's text can hold [icon:name] and [img:name] next to ordinary words, e.g. "[icon:star] Favourite". They are drawn at the size of the text.
   A flap that holds only icons / images fills the flap instead. Icons take the text colour. [img:name*2] makes one twice as big.
   An image is the name of an uploaded image (ASSETS), a web address, or a file path. Only these forms are accepted, never raw markup. */
var CIRC="M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0";
var ICONS={   // "f" = solid shape, "s" = line drawing; every path is on a 24 x 24 grid
 star:["f","M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.7L12 17.5l-5.9 3.3 1.3-6.7-4.9-4.6 6.6-.8z"],
 heart:["f","M12 20.7C5.2 15.8 3 12.4 3 9.1 3 6.3 5.1 4.3 7.6 4.3c1.7 0 3.3.9 4.4 2.5 1.1-1.6 2.7-2.5 4.4-2.5 2.5 0 4.6 2 4.6 4.8 0 3.3-2.2 6.7-9 11.6z"],
 bolt:["f","M13.5 2L4.5 13.5h6.2L9.5 22l9-11.5h-6.2z"],
 moon:["f","M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"],
 play:["f","M7 4.5v15l13-7.5z"],
 pause:["f","M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z"],
 check:["s","M4.5 12.5l5 5 10-11"],
 cross:["s","M5.5 5.5l13 13M18.5 5.5l-13 13"],
 plus:["s","M12 4.5v15M4.5 12h15"],
 minus:["s","M4.5 12h15"],
 "arrow-right":["s","M4 12h15M13 6l6 6-6 6"],
 "arrow-left":["s","M20 12H5M11 6l-6 6 6 6"],
 "arrow-up":["s","M12 20V5M6 11l6-6 6 6"],
 "arrow-down":["s","M12 4v15M6 13l6 6 6-6"],
 help:["s",CIRC,"M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.5-1.1 1-1.1 1.8","M12 16.6h.01"],
 info:["s",CIRC,"M12 11v5.5","M12 7.8h.01"],
 warning:["s","M12 3.5l9.5 17h-19z","M12 10v5","M12 17.8h.01"],
 sun:["s","M16 12a4 4 0 1 0-8 0a4 4 0 1 0 8 0","M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"],
 globe:["s",CIRC,"M3 12h18","M12 3c2.8 2.6 4.2 5.6 4.2 9s-1.4 6.4-4.2 9c-2.8-2.6-4.2-5.6-4.2-9S9.2 5.6 12 3z"],
 smile:["s",CIRC,"M8.5 14.5c1 1.5 2.2 2.2 3.5 2.2s2.5-.7 3.5-2.2","M9 9.5h.01","M15 9.5h.01"],
 clock:["s",CIRC,"M12 7v5l3.5 2"],
 home:["s","M3.5 11L12 3.5l8.5 7.5","M5.5 9.5v11h4.5v-6h4v6h4.5v-11"],
 mail:["s","M3 6h18v12H3z","M3.5 7l8.5 6.5L20.5 7"],
 search:["s","M16.5 10.5a6 6 0 1 0-12 0a6 6 0 1 0 12 0","M15 15l5.5 5.5"],
 lock:["s","M5.5 11h13v9.5h-13z","M8.5 11V8a3.5 3.5 0 0 1 7 0v3"],
 user:["s","M15.5 8a3.5 3.5 0 1 0-7 0a3.5 3.5 0 1 0 7 0","M4.5 20.5c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5"],
 bell:["s","M6 17v-6a6 6 0 0 1 12 0v6l1.5 2h-15z","M10 21.5h4"],
 camera:["s","M3 8h4l1.5-2.5h7L17 8h4v12H3z","M16 14a4 4 0 1 0-8 0a4 4 0 1 0 8 0"],
 bookmark:["s","M6 3.5h12v17.5l-6-4.5-6 4.5z"],
 flag:["s","M5.5 21V4","M5.5 4.5h12l-2.5 4 2.5 4h-12"],
 eye:["s","M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z","M15 12a3 3 0 1 0-6 0a3 3 0 1 0 6 0"],
 pin:["s","M12 21.5s-6.5-6-6.5-11.5a6.5 6.5 0 0 1 13 0c0 5.5-6.5 11.5-6.5 11.5z","M14.5 10a2.5 2.5 0 1 0-5 0a2.5 2.5 0 1 0 5 0"],
 chat:["s","M4 5h16v11h-9.5L6 20v-4H4z"],
 code:["s","M8 7l-5 5 5 5","M16 7l5 5-5 5"],
 window:["s","M3 5h18v14H3z","M3 9.5h18"],
 image:["s","M3 5h18v14H3z","M3 16.5l5-5 4 4 3-3 6 5","M9.5 9.2a1.2 1.2 0 1 0-2.4 0a1.2 1.2 0 1 0 2.4 0"]
};
var SVGNS="http://www.w3.org/2000/svg",INLINE_EM=1.2,MAX_SIDE=640;
var MEDIA_TEST=/\[(icon|img|image):/i,IMGINFO={},mediaVer=0,mediaTimer=0;
function iconDef(name){var k=String(name).trim().toLowerCase().replace(/\s+/g,"-");return Object.prototype.hasOwnProperty.call(ICONS,k)?ICONS[k]:null}
// a web address (https), an embedded image, or a plain file path. Anything else (javascript:, blob:, markup...) is refused.
function safeSrc(s){
 s=String(s).trim();
 if(/^data:image\/(png|jpe?g|gif|webp|avif|bmp|svg\+xml)[;,]/i.test(s))return s;
 if(/^https?:\/\//i.test(s))return s;
 if(/^[a-z][a-z0-9+.-]*:/i.test(s)||/^\/\//.test(s)||/[<>"'`\\\s]/.test(s))return "";
 return s;
}
function mediaRef(name){
 if(Object.prototype.hasOwnProperty.call(ASSETS,name))return {key:"a:"+name,src:ASSETS[name]};
 var s=safeSrc(name);return s?{key:"u:"+s,src:s}:null;
}
function imgInfo(ref){
 var i=IMGINFO[ref.key];if(i)return i;
 i=IMGINFO[ref.key]={w:1,h:1,ok:false,done:false};
 var im=new Image();
 im.onload=function(){i.w=im.naturalWidth||1;i.h=im.naturalHeight||1;i.ok=true;i.done=true;mediaReady()};
 im.onerror=function(){i.done=true;mediaReady()};
 im.src=ref.src;return i;
}
// an image finished loading: flaps whose size is "fit to the content" are fitted again, and the board is redrawn
function mediaReady(){
 clearTimeout(mediaTimer);
 mediaTimer=setTimeout(function(){
  mediaVer++;
  SETS.forEach(function(s){s.flaps.forEach(function(f){
   if(!MEDIA_TEST.test(f.text))return;
   if(!f.manual.fw&&DEFAULT.fw<=0)f.fw=defVal(f,"fw");
   if(!f.manual.fh&&DEFAULT.fh<=0)f.fh=defVal(f,"fh");
  })});
  Array.prototype.forEach.call(document.querySelectorAll(".chip"),function(c){if(c.__f)fillChip(c,c.__f)});
  refreshRows();
 },40);
}
// "a [icon:star] b [img:logo*2]" -> [{t:"text"},{t:"icon",name,mult},...]
function mediaParts(text){
 var out=[],last=0,m,mm,name,mult,re=/\/[\[\]]|\[(icon|img|image):([^\]]+)\]/gi;
 while((m=re.exec(text))){
  if(m[0].charAt(0)==="/"){if(m.index>last)out.push({t:"text",s:text.slice(last,m.index)});out.push({t:"text",s:m[0].charAt(1)});last=m.index+2;continue}   // /[ and /] are literal brackets
  if(m.index>last)out.push({t:"text",s:text.slice(last,m.index)});
  name=m[2].trim();mult=1;mm=name.match(/^(.*?)\s*\*\s*(\d+(?:\.\d+)?)$/);
  if(mm){name=mm[1];mult=Math.max(.2,Math.min(10,parseFloat(mm[2])))}
  out.push({t:m[1].toLowerCase()==="icon"?"icon":"img",name:name,mult:mult});
  last=m.index+m[0].length;
 }
 if(last<text.length)out.push({t:"text",s:text.slice(last)});
 return out;
}
function isMediaOnly(ps){var any=false,i;for(i=0;i<ps.length;i++){if(ps[i].t==="text"){if(ps[i].s.trim())return false}else any=true}return any}
function iconSvg(def,em){
 var svg=document.createElementNS(SVGNS,"svg"),fill=def[0]==="f",i,pa;
 svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true");svg.setAttribute("class","mx ic");
 svg.style.width=svg.style.height=em+"em";
 svg.setAttribute("fill",fill?"currentColor":"none");svg.setAttribute("stroke","currentColor");
 svg.setAttribute("stroke-width",fill?"1.2":"2");svg.setAttribute("stroke-linecap","round");svg.setAttribute("stroke-linejoin","round");
 for(i=1;i<def.length;i++){pa=document.createElementNS(SVGNS,"path");pa.setAttribute("d",def[i]);svg.appendChild(pa)}
 return svg;
}
// one icon or image. When only measuring, an empty box of the same size stands in for it.
function mediaEl(p,measure){
 var h=INLINE_EM*p.mult,w=h,def=null,ref=null,info=null,e,broken=false;
 if(p.t==="icon"){def=iconDef(p.name);if(!def)broken=true}
 else{ref=mediaRef(p.name);if(!ref)broken=true;else{info=imgInfo(ref);if(info.ok)w=h*info.w/info.h;else if(info.done)broken=true}}
 if(measure||(!broken&&p.t==="img"&&!info.done)){e=document.createElement("span");e.className="mx";e.style.width=w+"em";e.style.height=h+"em";return e}
 if(broken){e=iconSvg(ICONS.image,h);e.style.opacity=".45";return e}
 if(p.t==="icon")return iconSvg(def,h);
 e=document.createElement("img");e.className="mx";e.src=ref.src;e.alt=p.name;e.draggable=false;
 e.style.width=w+"em";e.style.height=h+"em";return e;
}
// put a flap's text (with its icons and images) into an element
function fillContent(el,text,measure){
 text=text||" ";
 if(!MEDIA_TEST.test(text)){el.textContent=text.replace(/\/([\[\]])/g,"$1");el.classList.remove("mo");el.__ck="";return}
 var key=(measure?"m":"r")+"\u0001"+mediaVer+"\u0001"+text,ps,mo;
 if(el.__ck===key)return;
 el.__ck=key;el.textContent="";
 ps=mediaParts(text);mo=isMediaOnly(ps);el.classList.toggle("mo",mo);
 ps.forEach(function(p){
  if(p.t==="text"){if(!(mo&&!p.s.trim()))el.appendChild(document.createTextNode(p.s))}
  else el.appendChild(mediaEl(p,measure));
 });
}
// names of the images that the sentences actually use (only those are saved by "Copy settings")
function usedAssets(){
 var out={};
 SETS.forEach(function(s){s.flaps.forEach(function(f){mediaParts(f.text).forEach(function(p){if(p.t==="img"&&Object.prototype.hasOwnProperty.call(ASSETS,p.name))out[p.name]=ASSETS[p.name]})})});
 return out;
}
function uniqueAssetName(file){
 var base=String(file||"image").replace(/\.[^.]*$/,"").toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40)||"image",n=base,i=2;
 while(Object.prototype.hasOwnProperty.call(ASSETS,n))n=base+"-"+(i++);
 return n;
}
var lastCsp="";
document.addEventListener("securitypolicyviolation",function(e){lastCsp=e.blockedURI||e.violatedDirective||"blocked"});
// load an address once to see whether it really shows: cb(true) or cb(false, reason in plain words)
function testImage(src,cb){
 var im=new Image();lastCsp="";
 im.onload=function(){cb(true)};
 im.onerror=function(){setTimeout(function(){
  cb(false,lastCsp
   ?"This page is not allowed to show pictures from other websites, so web addresses cannot work here. Upload the picture from your computer instead. (In the downloadable project folder, web addresses work.)"
   :"That image could not be loaded. Check the address, or the website may not let other pages use its pictures. You can save the picture and upload it instead.");
 },60)};
 im.src=src;
}
// an image picked in the editor: made smaller if it is big, then kept inside the settings as text
function addImageFile(file,done){
 if(!/^image\//.test(file.type)){done(null,"That file is not an image.");return}
 var rd=new FileReader();
 rd.onerror=function(){done(null,"The file could not be read.")};
 rd.onload=function(){
  var url=String(rd.result),im=new Image(),name;
  im.onerror=function(){done(null,"That image could not be opened.")};
  im.onload=function(){
   var cv,c,s,w,h,jpg=/jpe?g/.test(file.type),out;
   if(/svg/.test(file.type)){
    if(url.length>400000){done(null,"That SVG is too large (limit about 400 KB).");return}
    out=url;w=im.naturalWidth||100;h=im.naturalHeight||100;
   }else{
    s=Math.min(1,MAX_SIDE/Math.max(im.naturalWidth,im.naturalHeight,1));
    w=Math.max(1,Math.round(im.naturalWidth*s));h=Math.max(1,Math.round(im.naturalHeight*s));
    cv=document.createElement("canvas");cv.width=w;cv.height=h;c=cv.getContext("2d");
    if(jpg){c.fillStyle="#ffffff";c.fillRect(0,0,w,h)}
    c.drawImage(im,0,0,w,h);
    out=jpg?cv.toDataURL("image/jpeg",.86):cv.toDataURL("image/webp",.86);
    if(!jpg&&out.indexOf("data:image/webp")!==0)out=cv.toDataURL("image/png");
   }
   name=uniqueAssetName(file.name);ASSETS[name]=out;
   IMGINFO["a:"+name]={w:w,h:h,ok:true,done:true};
   done(name);
  };
  im.src=url;
 };
 rd.readAsDataURL(file);
}

function norm(f){
 // older settings: flap size was a % of the size fitted to the text. Turn it into px once.
 if(f.flapW!==undefined||f.flapH!==undefined){
  var ft=fitBox(f);
  if(f.fw===undefined&&f.flapW!==undefined)f.fw=Math.round(ft.w*f.flapW/100);
  if(f.fh===undefined&&f.flapH!==undefined)f.fh=Math.round(ft.h*f.flapH/100);
  if(f.manual){if(f.manual.flapW)f.manual.fw=true;if(f.manual.flapH)f.manual.fh=true}
  delete f.flapW;delete f.flapH;
  if(f.manual){delete f.manual.flapW;delete f.manual.flapH}
 }
 if(!f.manual){f.manual={};NORM_KEYS.forEach(function(k){if(k!=="text"&&f[k]!==undefined)f.manual[k]=true})}
 NORM_KEYS.forEach(function(k){if(f[k]===undefined)f[k]=defVal(f,k,0)});
}
// the flap size that fits the text at its current text size and font: width = text + padding, height = 2.6 x text size
function fitBox(f){return {w:Math.round(cardWidth(f,1)),h:Math.round(f.size*2.6)}}
// the default value of one setting for one flap. Flap width / height: the default if one is set, otherwise fitted to the text.
function defVal(f,k,j){
 if(k==="start")return j*DEFAULT.stagger;
 if(k==="fw"||k==="fh")return DEFAULT[k]>0?DEFAULT[k]:fitBox(f)[k==="fw"?"w":"h"];
 return DEFAULT[k];
}
function newFlap(text){var f={manual:{}};NORM_KEYS.forEach(function(k){if(k!=="fw"&&k!=="fh")f[k]=DEFAULT[k]});f.text=text;f.fw=defVal(f,"fw");f.fh=defVal(f,"fh");return f}
// "a b" c d  ->  ["a b","c","d"]   (quotes group words, /" is a literal quote)
function parseSentence(str){
 var out=[],cur="",inQ=false,p,ch;
 function push(){cur=cur.trim();if(cur)out.push(cur);cur=""}
 for(p=0;p<str.length;p++){
  ch=str[p];
  if(ch==="/"&&str[p+1]==='"'){cur+='"';p++;continue}
  if(ch==='"'){push();inQ=!inQ;continue}
  if(!inQ&&/\s/.test(ch)){push();continue}
  cur+=ch;
 }
 push();return out;
}
// plain text lines: a comma ends a flap, a double comma is a literal comma. Everything else is kept as written.
function plainSplit(str){
 var out=[],cur="",p,ch;
 function push(){cur=cur.replace(/\s+/g," ").trim();if(cur)out.push(cur);cur=""}
 for(p=0;p<str.length;p++){
  ch=str[p];
  if(ch===","&&str[p+1]===","){cur+=",";p++;continue}
  if(ch===","){push();continue}
  cur+=ch;
 }
 push();return out;
}
function serialize(flaps){return flaps.map(function(f){return '"'+f.text.replace(/"/g,'/"')+'"'}).join(" ")}
// new list of flaps for the written parts; flaps that are still there keep their style
function reconcile(old,parts){
 var n=old.length,m=parts.length,L=[],i,j;
 for(i=0;i<=n;i++){L.push([]);for(j=0;j<=m;j++)L[i].push(0)}
 for(i=n-1;i>=0;i--)for(j=m-1;j>=0;j--)L[i][j]=old[i].text===parts[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 var out=[],go=[],gn=[];
 function flush(){
  if(go.length===1&&gn.length>1){   // one flap cut into pieces: share its width in proportion to each piece's text
   var o=go[0],used=0,tot=0,totalW=o.fw,fits=gn.map(function(t){var tf=clone(o);tf.text=t;return cardWidth(tf,1)});
   fits.forEach(function(w){tot+=w});
   gn.forEach(function(t,x){
    var wf=x<gn.length-1?Math.max(20,Math.round(totalW*fits[x]/tot)):Math.max(20,totalW-used);used+=wf;
    var c=x?clone(o):o;c.text=t;c.fw=wf;
    if(x){c.start=out[out.length-1].start+DEFAULT.stagger;delete c.manual.start;if(!o.manual.fw)delete c.manual.fw}
    out.push(c);
   });
  }else if(go.length>1&&gn.length===1){   // pieces joined into one flap: the widths add up, first piece keeps its style
   var m=go[0],sum=0;go.forEach(function(g){sum+=g.fw});
   m.text=gn[0];m.fw=sum;if(!go.every(function(g){return g.manual&&g.manual.fw}))delete m.manual.fw;
   out.push(m);
  }else{
   gn.forEach(function(t,x){
    if(go[x]){var p=go[x];p.text=t;if(!p.manual.fw)p.fw=defVal(p,"fw");out.push(p)}
    else{var tp=out.length?out[out.length-1]:old[0],c=tp?clone(tp):newFlap(t);c.text=t;if(tp){c.start=tp.start+DEFAULT.stagger;delete c.manual.start;delete c.manual.fw;delete c.manual.fh;c.fw=defVal(c,"fw");c.fh=defVal(c,"fh")}out.push(c)}
   });
  }
  go=[];gn=[];
 }
 i=0;j=0;
 while(i<n&&j<m){
  if(old[i].text===parts[j]&&L[i][j]===L[i+1][j+1]+1){flush();out.push(old[i]);i++;j++}
  else if(L[i+1][j]>=L[i][j+1])go.push(old[i++]);
  else gn.push(parts[j++]);
 }
 while(i<n)go.push(old[i++]);while(j<m)gn.push(parts[j++]);
 flush();return out;
}
function prepSet(set){
 set.flaps.forEach(norm);
 if(!set.manual){set.manual={};["gap","hold"].forEach(function(k){if(set[k]!==undefined)set.manual[k]=true})}
 if(set.gap===undefined)set.gap=DEFAULT.gap;if(set.hold===undefined)set.hold=DEFAULT.hold;
 if(typeof set.text!=="string")set.text=serialize(set.flaps);
 else{var pr=parseSentence(set.text);if(pr.length)set.flaps=reconcile(set.flaps,pr)}
}
SETS.forEach(prepSet);
function styleText(el,f,px){
 el.style.fontFamily=f.font;el.style.fontWeight=f.weight;el.style.fontStyle=f.italic?"italic":"normal";
 el.style.textDecoration=(f.underline?"underline ":"")+(f.strike?"line-through":"");
 el.style.fontSize=px+"px";el.style.color=f.color;
}
function cardWidth(f,scale){
 styleText(meter,f,f.size*scale);fillContent(meter,f.text,true);
 return Math.ceil(meter.offsetWidth)+f.size*scale*.9;
}
// size of the flap itself: its own width and height, not tied to the text size
function dims(f,scale){return {w:f.fw*scale,h:f.fh*scale}}
// the text size to draw: the chosen size, made smaller only when the text would not fit inside the flap
function fitPx(f,d,scale){
 var px=f.size*scale,pad=Math.min(.9*d.h/2.6,d.w*.3);   // side padding follows the flap, not the text size, so a bigger text size never makes the text smaller
 fillContent(meter,f.text,true);
 if(meter.classList.contains("mo")){   // only icons / images: they fill the flap (a margin of 2% all round) instead of following the text size
  styleText(meter,f,100);
  if(meter.offsetWidth>0&&meter.offsetHeight>0)return Math.max(4,100*Math.min(d.w*.96/meter.offsetWidth,d.h*.96/meter.offsetHeight));
  return px;
 }
 styleText(meter,f,px);
 var tw=meter.offsetWidth,th=meter.offsetHeight,sc=1;
 if(tw>0)sc=Math.min(sc,(d.w-pad)/tw);
 if(th>0)sc=Math.min(sc,d.h*.8/th);
 return px*Math.max(.05,sc);
}
/* ---------- board ---------- */
function applySizes(){
 rows.forEach(function(r){
  r.el.style.paddingTop=((maxSH||maxH*k)+hang)+"px";   // every row hangs from the same rod line, whatever its own scale
  r.slots.forEach(function(s){
   var d=dims(s.f,setK[r.i]||1);
   styleText(s.txt,s.f,fitPx(s.f,d,setK[r.i]||1));
   s.el.style.height=d.h+"px";
   s.el.style.width=d.w+"px";
   s.el.style.margin="0 "+(r.set.gap/2*(setK[r.i]||1))+"px";
  });
 });
 if(ringsOn)rows.forEach(placeHoles);
}
// the slot each ring passes through, on both faces of a flap, at the height of the ring wire
function placeHoles(r){
 r.slots.forEach(function(s){
  Array.prototype.forEach.call(s.el.querySelectorAll(".hole"),function(h){h.remove()});
  var l=s.el.offsetLeft,w=s.el.offsetWidth;
  ringXs.forEach(function(x){
   var rel=x-l;
   if(rel<10||rel>w-10)return;
   [["front",s.front],["back",s.back]].forEach(function(pair){
    var h=document.createElement("i");h.className="hole "+pair[0];h.style.left=rel+"px";h.style.width=Math.max(4,13*axisScale)+"px";h.style.height=Math.max(3,8*axisScale)+"px";h.style.marginLeft=(-Math.max(4,13*axisScale)/2)+"px";var ht=Math.max(1,(RC-HANG)*axisScale-4);if(pair[0]==="front")h.style.top=ht+"px";else h.style.bottom=ht+"px";
    pair[1].insertBefore(h,pair[1].firstChild);
   });
  });
 });
}
function layout(){
 board.appendChild(rod);
 board.style.transform="rotateY("+TILT+"deg)";
 stage.style.perspectiveOrigin=EYE+"% 10%";
 var widest=0;maxH=0;setK=[];setH=[];
 SETS.forEach(function(set,i){
  var t=0,mh=0;set.flaps.forEach(function(f){var d=dims(f,1);t+=d.w+set.gap;mh=Math.max(mh,d.h)});
  setH[i]=mh;maxH=Math.max(maxH,mh);widest=Math.max(widest,Math.min(t,window.innerWidth-48));
  setK[i]=Math.min(1,(window.innerWidth-48)/Math.max(1,t));
 });
 k=1;
 // the angle swings one end toward you and makes it bigger: shrink every sentence by the same extra factor until both ends of the axis stay on screen
 var avail=(document.documentElement.clientWidth-16)/2;
 while(k>.12&&extent(Math.ceil(widest*k)+36)>avail)k*=.97;
 SETS.forEach(function(set,i){setK[i]*=k});
 maxSH=0;var minSH=1e9;SETS.forEach(function(set,i){var sh=setH[i]*setK[i];maxSH=Math.max(maxSH,sh);minSH=Math.min(minSH,sh)});
 boardW=Math.ceil(widest*k);
 axisScale=Math.max(.15,Math.min(k,.5*minSH/(ringsOn?28:16)));
 hang=ringsOn?HANG*axisScale:0;
 board.style.setProperty("--hang",hang+"px");
 board.style.setProperty("--rest",ringsOn?"186deg":"180deg");   // with rings the flaps lean back a little while they wait
 board.classList.toggle("rings",ringsOn);
 board.style.width=boardW+"px";
 boardH=2*maxSH+hang;board.style.height=boardH+"px";
 rod.classList.toggle("classic",!ringsOn);
 rod.style.height=((ringsOn?28:16)*axisScale)+"px";
 rod.style.setProperty("--rr",((ringsOn?14:8)*axisScale)+"px");
 rod.style.left=(-((ringsOn?18:12)*axisScale))+"px";
 rod.style.right=(-((ringsOn?18:12)*axisScale))+"px";
 rod.style.top=(maxSH-(ringsOn?14:8)*axisScale)+"px";
 // follow the angle: the shadow of the rod slides with the light
 rod.style.setProperty("--shx",(-TILT*.1).toFixed(1)+"px");
 // the end that comes toward you gets taller too: leave room for it above and below
 var Tr=TILT*Math.PI/180,zn=Math.abs((boardW/2+18)*Math.sin(Tr)),mag=CAM/Math.max(200,CAM-zn);
 stage.style.margin=Math.round(Math.max(0,(mag-1)*boardH/2))+"px 0";
 buildRings();
 applySizes();
}
// how far from the middle of the page the axis (with its end balls) reaches once it is turned and seen in perspective
function extent(W){
 var T=TILT*Math.PI/180,ex=(EYE/100-.5)*W,m=0;
 [-1,1].forEach(function(sd){var x=sd*(W/2+22),xw=x*Math.cos(T),zw=-x*Math.sin(T),d=Math.max(200,CAM-zw);m=Math.max(m,Math.abs(ex+(xw-ex)*CAM/d))});
 return m;
}
// rings: about one every 75px along the whole axis, the first and last close to the ends
function buildRings(){
 var n=ringsOn?Math.max(6,Math.min(18,Math.round(boardW/75)+1)):0,ex=(ringsOn?18:12)*axisScale,rodW=boardW+2*ex;
 ringN=n;ringXs=[];
  for(var j=0;j<n;j++)ringXs.push(-ex+(8+84*j/(n-1))/100*rodW);
 drawRings();
}
function sizeCanvas(c,x0,y0,w,h){
 var d=window.devicePixelRatio||1,x;
 c.style.left=x0+"px";c.style.top=y0+"px";c.style.width=w+"px";c.style.height=h+"px";
 c.width=Math.max(1,Math.round(w*d));c.height=Math.max(1,Math.round(h*d));
 x=c.getContext("2d");x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);x.lineCap="round";return x;
}
function mixHex(a,b,t){
 var r=[1,3,5].map(function(o){var x=parseInt(a.substr(o,2),16),y=parseInt(b.substr(o,2),16);return Math.round(x+(y-x)*t)});
 return "rgb("+r[0]+","+r[1]+","+r[2]+")";
}
// Everything on the axis is placed in the board's own 3D frame, turned by the tilt and seen through the same perspective as the board,
// then drawn on two flat canvases. Every ring is a circle of radius RC around the axis, standing across it: the half behind the axis
// goes under the board, the half in front over it. Each end ball is a real sphere whose centre lies on the axis line just past the rod end:
// it moves, grows and shrinks with the tilt like the rod does, and the rod runs into it.
function drawRings(){
 var H=boardH||2*maxH*k+hang,T=TILT*Math.PI/180,cT=Math.cos(T),sT=Math.sin(T),ox=EYE/100*boardW,oy=.1*H,q,m,bb={x0:0,y0:0,x1:boardW,y1:H};
 function proj(x,y,z){
  var xr=x*cT+z*sT,zr=-x*sT+z*cT,s=CAM/Math.max(200,CAM-zr);
  return {x:ox+(boardW/2+xr-ox)*s,y:oy+(H/2+y-oy)*s,s:s};
 }
 function grow(x,y,r){bb.x0=Math.min(bb.x0,x-r);bb.x1=Math.max(bb.x1,x+r);bb.y0=Math.min(bb.y0,y-r);bb.y1=Math.max(bb.y1,y+r)}
 var ay=-hang/2;   // the axis, relative to the middle of the board
 // the loops of wire
 var loops=[];
 if(ringsOn&&ringN)for(q=0;q<ringN;q++){
  var bx=ringXs[q]-boardW/2,pts=[];
  for(m=0;m<=RS;m++){
   var am=m/RS*2*Math.PI,pp=proj(bx,ay-RC*axisScale*Math.cos(am),RC*axisScale*Math.sin(am));
   pts.push(pp);grow(pp.x,pp.y,WIRE*axisScale*pp.s);
  }
  loops.push(pts);
 }
 // the balls: one on each end of the axis. The rod runs into the sphere, so the sphere is cut where the rod's own surface meets it.
 var rodR=(ringsOn?14:8)*axisScale,ballR=(ringsOn?20:11)*axisScale,endX=(ringsOn?18:12)*axisScale,cd=Math.sqrt(ballR*ballR-rodR*rodR),balls=[];
 [-1,1].forEach(function(sd){
  var xc=(sd<0?-endX:boardW+endX)-boardW/2,c=proj(xc,ay,0),ct=proj(xc-sd*cd,ay,0),r=ballR*c.s;
  var dx=ct.x-c.x,dy=ct.y-c.y,dl=Math.sqrt(dx*dx+dy*dy)||1;
  balls.push({c:c,r:r,ix:dx/dl,iy:dy/dl,ct:ct});grow(c.x,c.y,r+6);
 });
 var x0=Math.floor(bb.x0)-6,y0=Math.floor(bb.y0)-6,cw=Math.ceil(bb.x1-bb.x0)+12,ch=Math.ceil(bb.y1-bb.y0)+12;
 var cb=sizeCanvas(cvBack,x0,y0,cw,ch),cf=sizeCanvas(cvFront,x0,y0,cw,ch);
 loops.forEach(function(pts){
  [[2,"#2c2f35",1],[1,"#aab0b8",.72],[0,"#ffffff",.26]].forEach(function(pass){
   for(m=0;m<RS;m++){
    var sa=Math.sin((m+.5)/RS*2*Math.PI),d=Math.max(0,Math.min(1,.5-.5*sa))*.5;
    var ctx=sa>0?cf:cb,a=pts[m],b=pts[m+1];
    ctx.strokeStyle=mixHex(pass[1],"#080a0e",d);
    ctx.globalAlpha=pass[0]===0?.85:1;
    ctx.lineWidth=WIRE*axisScale*(a.s+b.s)/2*pass[2];
    ctx.beginPath();ctx.moveTo(a.x-x0,a.y-y0);ctx.lineTo(b.x-x0,b.y-y0);ctx.stroke();
   }
  });
 });
 cb.globalAlpha=1;cf.globalAlpha=1;
 balls.forEach(function(bl){
  var cx=bl.c.x-x0,cy=bl.c.y-y0,px=-bl.iy,py=bl.ix,tx=bl.ct.x-x0,ty=bl.ct.y-y0,B=bl.r*4,dpr=window.devicePixelRatio||1,g;
  cf.save();
  // keep only the side of the sphere that faces away from the rod: beyond the line where the rod's surface meets it
  cf.beginPath();
  cf.moveTo(tx+px*B,ty+py*B);cf.lineTo(tx-px*B,ty-py*B);cf.lineTo(tx-px*B-bl.ix*B,ty-py*B-bl.iy*B);cf.lineTo(tx+px*B-bl.ix*B,ty+py*B-bl.iy*B);cf.closePath();cf.clip();
  g=cf.createRadialGradient(cx-.3*bl.r,cy-.4*bl.r,0,cx-.3*bl.r,cy-.4*bl.r,1.9*bl.r);
  g.addColorStop(0,"#ffffff");g.addColorStop(.28,"#d4d7dc");g.addColorStop(.65,"#8b8f96");g.addColorStop(1,"#555860");
  cf.fillStyle=g;cf.shadowColor="rgba(0,0,0,.4)";cf.shadowBlur=4*dpr;cf.shadowOffsetY=2*dpr;
  cf.beginPath();cf.arc(cx,cy,bl.r,0,2*Math.PI);cf.fill();
  // where the rod goes into the ball the sphere is shaded, so the two read as one piece
  cf.shadowColor="transparent";
  g=cf.createLinearGradient(tx,ty,tx-bl.ix*bl.r*.7,ty-bl.iy*bl.r*.7);
  g.addColorStop(0,"rgba(18,20,26,.42)");g.addColorStop(1,"rgba(18,20,26,0)");
  cf.fillStyle=g;cf.beginPath();cf.arc(cx,cy,bl.r,0,2*Math.PI);cf.fill();
  cf.restore();
 });
}

// live update of what is already on the board (text, colours, size...)
function refreshRows(){
 rows.forEach(function(r){r.slots.forEach(function(s){fillContent(s.txt,s.f.text);s.el.style.setProperty("--c",s.f.card)})});
 layout();
}

// a set of flaps standing up above the axis, back side to us. "behind" = placed under that row, hidden until the flaps in front of it fall away
function buildRow(i,behind){
 var el=div("row");
 var list=SETS[i].flaps.map(function(f){
  var slot=div("slot"),flap=div("flap"),front=div("face front"),back=div("face back"),shade=div("shade"),veil=div("veil");
  slot.style.setProperty("--c",f.card);
  var t=document.createElement("span");fillContent(t,f.text);front.appendChild(t);front.appendChild(shade);front.appendChild(veil);
  flap.appendChild(front);flap.appendChild(back);slot.appendChild(flap);el.appendChild(slot);
  return {f:f,el:slot,flap:flap,front:front,back:back,shade:shade,veil:veil,txt:t};
 });
 board.insertBefore(el,behind||rod);
 var r={el:el,slots:list,i:i,set:SETS[i]};rows.push(r);
 applySizes();
 var rm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(!scrollMode)list.forEach(function(s){
  var eb=s.back.animate([{opacity:0},{opacity:1}],{duration:900*speed,easing:"cubic-bezier(0.42,0,0.58,1)"});s.enterB=eb;anims.push(eb);eb.finished.catch(function(){}).then(function(){anims=anims.filter(function(x){return x!==eb})});
  if(!rm){var ea=s.flap.animate([{transform:"rotateX("+(ringsOn?210:204)+"deg)"},{transform:"rotateX("+(ringsOn?186:180)+"deg)"}],{duration:900*speed,easing:"cubic-bezier(0.23,1,0.32,1)"});s.enter=ea;anims.push(ea);ea.finished.catch(function(){}).then(function(){anims=anims.filter(function(x){return x!==ea})})}
 });
 return r;
}
function fadeRow(r){rows=rows.filter(function(x){return x!==r});var a=r.el.animate([{opacity:1},{opacity:0}],{duration:1700*speed,easing:"linear",fill:"forwards"});anims.push(a);a.finished.catch(function(){}).then(function(){try{r.el.remove()}catch(e){}anims=anims.filter(function(x){return x!==a})})}
// earlier fallen sentences are veiled in grey; the latest one stays as it is. Strength comes from the slider.
function applyDim(){
 var a=dimAmt/100*.8;
 fallen.forEach(function(r,x){
  var depth=fallen.length-x,v=depth===1?a*.85:a;   // counted from the sentence now falling: earlier ones start dimming with its first flap
  r.slots.forEach(function(sl){sl.veil.style.opacity=v});
 });
}

async function fall(s){
 var fl=Math.max(50,s.f.fall), jg=Math.max(0,s.f.jiggle), total=fl+jg, p=fl/total;
 var frames,rest=ringsOn?186:180;
 if(jg>0){
  var r=1-p;
  frames=[
   {transform:"rotateX("+rest+"deg)",easing:"cubic-bezier(.4,0,.8,.55)",offset:0},
   {transform:"rotateX(0deg)",easing:"ease-out",offset:p},
   {transform:"rotateX(12deg)",easing:"ease-in",offset:p+.3*r},
   {transform:"rotateX(0deg)",easing:"ease-out",offset:p+.6*r},
   {transform:"rotateX(3deg)",easing:"ease-in",offset:p+.8*r},
   {transform:"rotateX(0deg)",offset:1}
  ];
 }else{
  frames=[{transform:"rotateX("+rest+"deg)",easing:"cubic-bezier(.4,0,.8,.55)"},{transform:"rotateX(0deg)"}];
 }
 if(s.enter){try{s.enter.cancel()}catch(e){}anims=anims.filter(function(x){return x!==s.enter})}if(s.enterB){try{s.enterB.cancel()}catch(e){}anims=anims.filter(function(x){return x!==s.enterB})}
 var D=total*speed;
 var a=s.flap.animate(frames,{duration:D,fill:"both"});
 var b=fullFall?null:s.shade.animate([{opacity:.75},{opacity:0,offset:p},{opacity:0}],{duration:D,fill:"both"});
 var c=fullFall?null:s.front.animate([{opacity:0},{opacity:0,offset:p*.55},{opacity:1,offset:p},{opacity:1}],{duration:D});
 anims.push(a);if(b)anims.push(b);if(c)anims.push(c);
 await a.finished.catch(function(){});
 try{a.commitStyles();a.cancel();b.cancel();c.cancel()}catch(e){}   // keep the landed look as plain styles
 anims=anims.filter(function(x){return x!==a&&x!==b&&x!==c});
}

// from = first sentence to play. all = go on through the following sentences (Replay all); otherwise just that sentence.
// Three sentences always wait, standing behind each other above the axis. The last three that fell stay on view
// (the latest in front, the two before it dimmed); anything older fades away. Without "Loop sentences" the
// last sentence simply stays down when it has landed.
async function cycle(from,all){
 if(scrollMode){recomputeScroll();poseScroll(true);return}   // scroll mode owns the board; structural changes just re-pose it
 var my=++token;
 lastAll=!!all;
 setPaused(false);
 if(rows.length){await Promise.all(rows.map(function(r){var a=r.el.animate([{opacity:1},{opacity:0}],{duration:250*speed,easing:"cubic-bezier(0.23,1,0.32,1)",fill:"forwards"});anims.push(a);return a.finished.catch(function(){})}));if(my!==token)return;anims=[]}
 rows.forEach(function(r){r.el.remove()});rows=[];fallen=[];
 var i=typeof from==="number"&&from>=0&&from<SETS.length?from:0;
 var cur=buildRow(i),queue=[];
 function enqueue(){   // another sentence behind the farthest one standing
  var far=queue.length?queue[queue.length-1]:cur;
  if(!(loopOn||(all&&far.i<SETS.length-1)))return false;
  queue.push(buildRow((far.i+1)%SETS.length,far.el));
  return true;
 }
 while(queue.length<2&&enqueue());
 await sleep(900*speed);
 while(my===token){
  curIdx=cur.i;markPlaying();
  enqueue();    // a replacement is already waiting behind the others while this one falls
    await Promise.all(cur.slots.map(function(s){
   return sleep(s.f.start*speed).then(function(){return my===token&&fall(s)}).then(function(){if(s===cur.slots[0])applyDim()});   // earlier sentences start dimming once this sentence's first flap has landed
  }));
  if(my!==token)return;
  // landed: in front of the older fallen ones, behind the sets still standing. Fallen sets never move.
  board.insertBefore(cur.el,queue.length?queue[queue.length-1].el:rod);
  fallen.push(cur);
  while(fallen.length>3)fadeRow(fallen.shift());
  if(!queue.length)return;          // finished: everything stays down
  var hold=cur.set.hold;
  cur=queue.shift();
  await sleep(hold*speed);
 }
}

/* ---------- scroll mode: progress-driven playback (wheel/touch scrub, 5s idle resumes auto-advance) ---------- */
function recomputeScroll(){
 scrollStarts=[];scrollTotal=0;
 SETS.forEach(function(s){scrollStarts.push(scrollTotal);var m=0;s.flaps.forEach(function(f){m=Math.max(m,f.start+f.fall)});scrollTotal+=m});   // no hold dead travel while scrubbing
 if(scrollTotal>0){scrollPos=Math.max(0,Math.min(scrollTotal,scrollPos));scrollTarget=scrollPos}
}
function scrollAngle(u,f){
 return (ringsOn?186:180)*(1-u);   // straight rest->0 while scrubbing: no bounce dead travel
}
function poseScroll(force){
 if(!scrollTotal||!SETS.length)return;
 var N=SETS.length,frac=Math.min(scrollTotal,Math.max(0,scrollPos)),ci=0;
 while(ci<N-1&&frac>=scrollStarts[ci+1])ci++;
 var curAbs=ci,spanCi=(ci+1<N?scrollStarts[ci+1]:scrollTotal)-scrollStarts[ci],frac01=Math.min(1,Math.max(0,(frac-scrollStarts[ci])/Math.max(1,spanCi)));
 function extStart(k){return scrollStarts[k]}
 var want=[],k;
 for(k=Math.max(0,curAbs-4);k<=Math.min(N-1,curAbs+2);k++)want.push(k);
 var sig=want.map(function(k){return k+":"+SETS[k].flaps.length}).join(",");
 if(force||sig!==scrollWinSig){
  scrollWinSig=sig;
  Object.keys(scrollRows).forEach(function(kk){var k2=+kk;if(want.indexOf(k2)<0||scrollRows[k2].slots.length!==SETS[k2].flaps.length){var r=scrollRows[k2];r.el.remove();rows=rows.filter(function(x){return x!==r});delete scrollRows[k2]}});
  want.forEach(function(k2){if(!scrollRows[k2]){scrollRows[k2]=buildRow(k2);scrollRows[k2].slots.forEach(function(s){s.veil.style.transition="none"})}});
  [curAbs-4,curAbs-3,curAbs-2,curAbs-1,curAbs+2,curAbs+1,curAbs].forEach(function(k2){if(scrollRows[k2])board.insertBefore(scrollRows[k2].el,rod)});
 }
 var aDim=dimAmt/100*.8,curRowL=scrollRows[curAbs],curLanded=false;
 if(curRowL){var ff0=curRowL.slots[0].f;curLanded=(scrollPos-extStart(curAbs))>=ff0.start+ff0.fall}
 Object.keys(scrollRows).forEach(function(kk){
  var k2=+kk,r=scrollRows[k2],local=scrollPos-extStart(k2);
  r.el.style.opacity=k2===curAbs-4?(1-frac01).toFixed(3):"";
  var depth=k2<curAbs?curAbs-k2-(curLanded?0:1):-1;   // dimming shifts only after the current sentence's first flap has landed   // counted from the sentence now falling, as in applyDim
  r.slots.forEach(function(s){
   var f=s.f,u=f.fall>0?Math.min(1,Math.max(0,(local-f.start)/f.fall)):(local>=f.start?1:0);
   s.flap.style.transform="rotateX("+scrollAngle(u,f)+"deg)";
   s.shade.style.opacity=fullFall?0:(0.75*(1-u)).toFixed(3);
   s.front.style.opacity=fullFall?1:u<.55?0:u<1?((u-.55)/.45).toFixed(3):1;
   if(k2===curAbs+2)s.back.style.opacity=(.35+.65*frac01).toFixed(3);
   s.veil.style.opacity=depth<=0?0:depth===1?aDim*.85:aDim;
  });
 });
 if(curAbs!==curIdx){curIdx=curAbs;markPlaying()}
}
function scrollLoop(ts){
 if(!scrollMode||offPaused){scrollRaf=0;return}
 var dt=Math.min(100,ts-(scrollLastT||ts));scrollLastT=ts;
 if(!paused&&ts-scrollIdleT>5000)scrollTarget=Math.min(scrollTotal,scrollTarget+dt/speed);   // auto-advance stops on the last sentence
 scrollPos=scrollTarget;   // direct: pose follows scroll input on the very next frame, no lag
 poseScroll();
 scrollRaf=requestAnimationFrame(scrollLoop);
}
function applyScrollDelta(d){
 if(scrollTotal<=0)return;
 scrollTarget+=d;
 if(scrollTarget>=scrollTotal||scrollTarget<0){scrollTarget=((scrollTarget%scrollTotal)+scrollTotal)%scrollTotal;scrollPos=scrollTarget}   // past either end wraps, keeping the excess (forward: restart at beginning; backward: rewind from the end)
 scrollIdleT=performance.now();
}
function setScrollMode(on){
 scrollMode=on;if(modeBtn)modeBtn.classList.toggle("add",on);zoneEl.classList.toggle("scrolling",on);
 if(on){
  recomputeScroll();
  scrollPos=scrollTarget=scrollStarts.length&&curIdx<SETS.length?scrollStarts[curIdx]:0;
  scrollIdleT=-10000;scrollLastT=0;token++;
  rows.forEach(function(r){r.el.remove()});rows=[];fallen=[];scrollRows={};scrollWinSig="";
  poseScroll(true);
  cancelAnimationFrame(scrollRaf);scrollRaf=requestAnimationFrame(scrollLoop);
 }else{
  cancelAnimationFrame(scrollRaf);scrollRaf=0;scrollRows={};
  cycle(curIdx,lastAll);
 }
}

/* ---------- editor ---------- */
function mk(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function btn(label,fn,cls,title,off){
 var b=mk("button","sbtn"+(cls?" "+cls:""),label);b.type="button";if(title)b.title=title;if(off)b.disabled=true;
 b.onclick=function(e){e.stopPropagation();fn(b)};return b;
}
function field(label,ctrl,wide,hand){var l=mk("label","fld"+(wide?" wide":""));l.appendChild(mk("span",hand?"hand":"",label));l.appendChild(ctrl);return l}
// remember that a value was set by hand, and mark its label
function handMark(o,key,el){
 if(!o.manual)return;
 o.manual[key]=true;
 var l=el.closest?el.closest(".fld"):null,sp=l&&l.querySelector("span");
 if(sp)sp.classList.add("hand");
}
function txt(v,fn){var e=document.createElement("input");e.type="text";e.value=v;e.oninput=function(){fn(this.value)};return e}
function hex(c){return /^#[0-9a-f]{3}$/i.test(c)?"#"+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]:c}
function col(o,key,fn){var e=document.createElement("input");e.type="color";e.value=hex(o[key]);e.oninput=function(){o[key]=this.value;handMark(o,key,e);fn()};return e}
function dd(opts,cur,fn,hand){
 var e=document.createElement("select");
 opts.forEach(function(o){var op=document.createElement("option");op.value=o[0];op.textContent=o[1];e.appendChild(op)});
 e.value=String(cur);e.onchange=function(){if(hand)handMark(hand[0],hand[1],e);fn(this.value)};return e;
}
function chk(label,v,fn,hand){
 var l=mk("label","fld check"),e=document.createElement("input");e.type="checkbox";e.checked=v;
 e.onchange=function(){if(hand)handMark(hand[0],hand[1],e);fn(this.checked)};
 l.appendChild(e);l.appendChild(mk("span",hand&&hand[0].manual&&hand[0].manual[hand[1]]?"hand":"",label));return l;
}
// slider + number box; after(commit): commit is true when the person lets go / confirms
function num(o,key,min,max,step,after){
 var w=mk("div","numwrap"),r=document.createElement("input"),n=document.createElement("input");
 r.type="range";r.min=min;r.max=max;r.step=step;r.value=o[key];
 n.type="number";n.min=min;n.step=step;n.value=o[key];
 function put(v,from){v=+v;if(isNaN(v))return;o[key]=v;handMark(o,key,w);if(from!==r)r.value=v;if(from!==n)n.value=v;after(false)}
 r.oninput=function(){put(this.value,r)};n.oninput=function(){put(this.value,n)};
 r.onchange=n.onchange=function(){after(true)};
 w.appendChild(r);w.appendChild(n);return w;
}
var FONTS=[[SH,"Sans (Helvetica)"],[SG,"Serif (Georgia)"],[SM,"Mono (Courier)"],["Impact, Haettenschweiler, sans-serif","Impact"],["Trebuchet MS, sans-serif","Trebuchet"],["Verdana, sans-serif","Verdana"],["Times New Roman, serif","Times"]];
var WEIGHTS=[["300","Light"],["400","Regular"],["500","Medium"],["700","Bold"],["900","Black"]];

function iconPicker(pick){
 var box=mk("div","ipick");
 Object.keys(ICONS).forEach(function(n){
  var b=mk("button","ibtn");b.type="button";b.title=n;b.setAttribute("aria-label","Add icon "+n);
  b.appendChild(iconSvg(ICONS[n],1.2));b.onclick=function(){pick(n)};box.appendChild(b);
 });
 return box;
}
function fillChip(c,f){
 c.__f=f;fillContent(c,f.text||"\u2026");c.style.background=f.card;c.style.color=f.color;
 c.style.fontFamily=f.font;c.style.fontWeight=f.weight;c.style.fontStyle=f.italic?"italic":"normal";
 c.style.textDecoration=(f.underline?"underline ":"")+(f.strike?"line-through":"");
}
function fillChips(box,set){box.textContent="";set.flaps.forEach(function(f){var c=mk("span","chip");fillChip(c,f);box.appendChild(c)})}
function markPlaying(){
 Array.prototype.forEach.call(editor.querySelectorAll(".set"),function(e){e.classList.toggle("playing",+e.dataset.i===curIdx)});
}
function rnd(a,b){return a+Math.random()*(b-a)}
function rint(a,b,step){step=step||1;return Math.round(rnd(a,b)/step)*step}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function hsl2hex(h,sa,l){
 sa/=100;l/=100;var a=sa*Math.min(l,1-l);
 function c(n){var q=(n+h/30)%12,v=l-a*Math.max(-1,Math.min(q-3,9-q,1));return Math.round(255*v).toString(16).padStart(2,"0")}
 return "#"+c(0)+c(8)+c(4);
}
function lum(h){h=hex(h);return .299*parseInt(h.substr(1,2),16)+.587*parseInt(h.substr(3,2),16)+.114*parseInt(h.substr(5,2),16)}
function inkFor(h){return lum(h)>150?"#1c1c20":"#ffffff"}
function randCard(){return Math.random()<.25?hsl2hex(rint(0,359),rint(65,90),rint(72,84)):hsl2hex(rint(0,359),rint(50,85),rint(28,55))}

// the things that can be randomised or put back to default (key, label)
var FLAP_KEYS=[["color","Text colour"],["card","Flap colour"],["font","Font"],["weight","Weight"],["italic","Italic"],["underline","Underline"],["strike","Strikethrough"],["size","Text size"],["fw","Flap width"],["fh","Flap height"],["start","Start time"],["fall","Fall time"],["jiggle","Bounce length"]];
var SET_KEYS=[["gap","Gap between flaps"],["hold","Time on view"]];
var OPT={random:{},reset:{},apply:{}};   // what is ticked in each list; remembered between uses
FLAP_KEYS.concat(SET_KEYS).forEach(function(x){OPT.random[x[0]]=true;OPT.reset[x[0]]=true;OPT.apply[x[0]]=true});

// random look, kept inside limits so the result stays readable and the motion stays pleasant. o = which items are ticked
function randomFlap(f,o,start){
 if(o.card){var c,n=0;do{c=randCard();n++}while(!o.color&&n<40&&Math.abs(lum(c)-lum(f.color))<110);f.card=c}
 if(o.color)f.color=inkFor(f.card);
 if(o.font)f.font=pick(FONTS)[0];
 if(o.weight)f.weight=+pick(["400","700","900"]);
 if(o.italic)f.italic=Math.random()<.3;
 if(o.underline)f.underline=Math.random()<.2;
 if(o.strike)f.strike=Math.random()<.15;
 if(o.size)f.size=rint(32,64);
 if(o.fw||o.fh){var fb=fitBox(f);if(o.fw)f.fw=Math.round(fb.w*rint(90,130,5)/100);if(o.fh)f.fh=Math.round(fb.h*rint(90,125,5)/100)}
 if(o.start)f.start=start===undefined?rint(0,1800,50):start;
 if(o.fall)f.fall=rint(1000,2200,50);
 if(o.jiggle)f.jiggle=rint(400,1200,50);
 FLAP_KEYS.forEach(function(x){if(o[x[0]])delete f.manual[x[0]]});   // random values are not hand-set
}
function randomSet(set,o){
 var t=0;
 set.flaps.forEach(function(f){randomFlap(f,o,t);t+=rint(250,800,50)});
 if(o.gap){set.gap=rint(6,24);delete set.manual.gap}
 if(o.hold){set.hold=rint(2000,3500,100);delete set.manual.hold}
}
function resetFlap(f,j,o){FLAP_KEYS.forEach(function(x){var key=x[0];if(!o||o[key]){f[key]=defVal(f,key,j);delete f.manual[key]}})}
function resetSet(set,o){
 set.flaps.forEach(function(f,j){resetFlap(f,j,o)});
 if(!o||o.gap){set.gap=DEFAULT.gap;delete set.manual.gap}
 if(!o||o.hold){set.hold=DEFAULT.hold;delete set.manual.hold}
}
// rebuild the editor after a random / default and play the sentence, keeping the scroll position
function refreshAll(i){clearTimeout(typeTimer);var y=window.scrollY;layout();renderEditor();window.scrollTo(0,y);cycle(i)}

function closeMenus(){Array.prototype.forEach.call(document.querySelectorAll(".pop"),function(e){e.hidden=true})}
document.addEventListener("click",closeMenus);
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeMenus()});
// drop-down with a tick list. One click opens the list; a double-click applies right away with the current ticks.
function menu(label,kind,keys,apply,tip){
 var wrap=mk("div","menu"),pop=mk("div","pop"),list=mk("div","popgrid"),head=mk("div","pophead"),boxes=[];
 pop.hidden=true;pop.onclick=function(e){e.stopPropagation()};
 var b=btn(label+" \u25be",function(){
  var was=pop.hidden;closeMenus();
  if(was){
   pop.hidden=false;pop.style.left="";pop.style.right="";
   if(pop.getBoundingClientRect().right>window.innerWidth-8){pop.style.left="auto";pop.style.right="0"}
  }
 },"",tip);
 b.ondblclick=function(e){e.stopPropagation();closeMenus();apply(OPT[kind])};
 function setAll(v){boxes.forEach(function(x){x.checked=v;OPT[kind][x.dataset.key]=v})}
 head.appendChild(mk("span","","Tick what to change"));
 head.appendChild(btn("All",function(){setAll(true)},"mini"));
 head.appendChild(btn("None",function(){setAll(false)},"mini"));
 keys.forEach(function(x){
  var l=mk("label"),cb=document.createElement("input");
  cb.type="checkbox";cb.checked=!!OPT[kind][x[0]];cb.dataset.key=x[0];
  cb.onchange=function(){OPT[kind][x[0]]=this.checked};
  boxes.push(cb);l.appendChild(cb);l.appendChild(mk("span","",x[1]));list.appendChild(l);
 });
 pop.appendChild(head);pop.appendChild(list);
 pop.appendChild(btn("Apply",function(){closeMenus();apply(OPT[kind])},"add"));
 pop.appendChild(mk("p","poptip","Tip: double-click the button to apply right away, without opening the list."));
 wrap.appendChild(b);wrap.appendChild(pop);return wrap;
}
// ---------- the Default settings controller ----------
var defOpen=false;
function fontOpts(cur){var fo=FONTS.slice();if(!fo.some(function(x){return x[0]===cur}))fo.push([cur,cur.split(",")[0]]);return fo}
// every value that was not set by hand (default, random or never touched) takes the current default
function applyDefaults(o){
 SETS.forEach(function(set){
  set.flaps.forEach(function(f,j){FLAP_KEYS.forEach(function(x){var k=x[0];if(o[k]&&!f.manual[k])f[k]=defVal(f,k,j)})});
  if(o.gap&&!set.manual.gap)set.gap=DEFAULT.gap;
  if(o.hold&&!set.manual.hold)set.hold=DEFAULT.hold;
 });
}
function afterDefaults(){var y=window.scrollY;clearTimeout(typeTimer);layout();renderEditor();window.scrollTo(0,y);cycle(0,true)}
function renderDefaults(){
 var box=document.getElementById("defaults"),none=function(){};
 box.textContent="";box.className="set"+(defOpen?" open":"");
 var head=mk("div","sethead");
 head.onclick=function(){closeMenus();defOpen=!defOpen;renderDefaults()};
 head.appendChild(mk("strong","","Default settings"));
 head.appendChild(mk("span","poptip","Used for everything you have not set by hand"));
 box.appendChild(head);
 if(!defOpen)return;
 var body=mk("div","setbody"),g=mk("div","grid");
 body.appendChild(mk("p","syntax","Choose the defaults here, then apply them. Values you set by hand (marked \u25cf in the flap and sentence settings) are never changed. Everything else follows the defaults, including values that came from Random. The Default buttons on a flap or sentence use these settings too."));
 g.appendChild(mk("div","gh","Text"));
 g.appendChild(field("Font",dd(fontOpts(DEFAULT.font),DEFAULT.font,function(v){DEFAULT.font=v})));
 g.appendChild(field("Weight",dd(WEIGHTS,DEFAULT.weight,function(v){DEFAULT.weight=+v})));
 g.appendChild(field("Text size (px)",num(DEFAULT,"size",12,140,1,none)));
 g.appendChild(chk("Italic",DEFAULT.italic,function(v){DEFAULT.italic=v}));
 g.appendChild(chk("Underline",DEFAULT.underline,function(v){DEFAULT.underline=v}));
 g.appendChild(chk("Strikethrough",DEFAULT.strike,function(v){DEFAULT.strike=v}));
 g.appendChild(mk("div","gh","Flap size"));
 g.appendChild(field("Flap width (px, 0 = fit to the text)",num(DEFAULT,"fw",0,1600,5,none)));
 g.appendChild(field("Flap height (px, 0 = fit to the text)",num(DEFAULT,"fh",0,600,5,none)));
 g.appendChild(mk("div","gh","Colours"));
 g.appendChild(field("Text colour",col(DEFAULT,"color",none)));
 g.appendChild(field("Flap colour",col(DEFAULT,"card",none)));
 g.appendChild(mk("div","gh","Timing"));
 g.appendChild(field("Start delay between flaps (ms)",num(DEFAULT,"stagger",0,2000,50,none)));
 g.appendChild(field("Fall time (ms)",num(DEFAULT,"fall",200,5000,50,none)));
 g.appendChild(field("Bounce length (ms)",num(DEFAULT,"jiggle",0,3000,50,none)));
 g.appendChild(mk("div","gh","Whole sentence"));
 g.appendChild(field("Gap between flaps (px)",num(DEFAULT,"gap",0,80,1,none)));
 g.appendChild(field("Time on view (ms)",num(DEFAULT,"hold",0,10000,100,none)));
 body.appendChild(g);
 var bar=mk("div","bar");bar.style.marginTop="0";
 bar.appendChild(menu("Apply to everything not set by hand","apply",FLAP_KEYS.concat(SET_KEYS),function(o){applyDefaults(o);afterDefaults()},"Fills in every value you did not set by hand, including Random ones"));
 bar.appendChild(btn("Restore factory defaults",function(){Object.assign(DEFAULT,FACTORY);renderDefaults()}));
 body.appendChild(bar);
 box.appendChild(body);
}
function pauseButton(){var b=btn(paused?"Resume":"Pause",function(){setPaused(!paused)},"","Pause or resume the animation");b.dataset.pause="1";return b}

// structure changed (add/remove/move a sentence): rebuild the editor and play that sentence
function structural(i){clearTimeout(typeTimer);selFlap=-1;openIdx=i;layout();renderEditor();cycle(i)}
function blankSet(){var f=newFlap("new sentence");return {hold:DEFAULT.hold,gap:DEFAULT.gap,manual:{},text:serialize([f]),flaps:[f]}}

function flapCard(set,i,f,j,chips,fillSelf){
 var c=mk("div","fcard"),g=mk("div","grid");
 function live(){refreshRows();fillSelf();fillChips(chips,set)}
 function replay(commit){if(commit)cycle(i)}
 var fh=mk("div","fhead");
 fh.appendChild(mk("span","ftitle","Flap "+(j+1)+": "+f.text));
 fh.appendChild(menu("Random flap","random",FLAP_KEYS,function(o){randomFlap(f,o);refreshAll(i)},"Random values for the ticked items"));
 fh.appendChild(menu("Default flap","reset",FLAP_KEYS,function(o){resetFlap(f,j,o);refreshAll(i)},"Back to default for the ticked items"));
 c.appendChild(fh);
 g.appendChild(mk("div","gh","Text"));
 var fonts=FONTS.slice();if(!fonts.some(function(x){return x[0]===f.font}))fonts.push([f.font,f.font.split(",")[0]]);
 g.appendChild(field("Font",dd(fonts,f.font,function(v){f.font=v;live()},[f,"font"]),false,f.manual.font));
 g.appendChild(field("Weight",dd(WEIGHTS,f.weight,function(v){f.weight=+v;live()},[f,"weight"]),false,f.manual.weight));
 g.appendChild(field("Text size (px)",num(f,"size",12,140,1,live),false,f.manual.size));
 g.appendChild(chk("Italic",f.italic,function(v){f.italic=v;live()},[f,"italic"]));
 g.appendChild(chk("Underline",f.underline,function(v){f.underline=v;live()},[f,"underline"]));
 g.appendChild(chk("Strikethrough",f.strike,function(v){f.strike=v;live()},[f,"strike"]));
 g.appendChild(mk("div","gh","Icon or image"));
 var mst=mk("div","syntax","");
 function say(t,bad){mst.textContent=t;mst.style.color=bad?"#c0392b":"";mst.style.fontWeight=bad?"600":""}
 function addToken(tok){
  f.text=(f.text&&!/\s$/.test(f.text)?f.text+" ":f.text||"")+tok;
  if(!f.manual.fw)f.fw=defVal(f,"fw");if(!f.manual.fh)f.fh=defVal(f,"fh");
  set.text=serialize(set.flaps);refreshAll(i);
 }
 g.appendChild(field("Add an icon (in the colour of the text)",iconPicker(function(n){addToken("[icon:"+n+"]")}),true));
 var up=mk("div","upl"),fin=document.createElement("input");
 fin.type="file";fin.accept="image/*,.jpg,.jpeg,.png,.gif,.webp,.svg";
 fin.onchange=function(){var fl=fin.files&&fin.files[0];if(!fl)return;say("Adding\u2026");addImageFile(fl,function(name,err){if(err){say(err,true);return}addToken("[img:"+name+"]")})};
 up.appendChild(fin);
 g.appendChild(field("Add an image from your computer",up,true));
 var wa=mk("div","upl"),win=document.createElement("input");
 win.type="text";win.placeholder="images/logo.png  or  https://...";win.spellcheck=false;
 function addAddress(){
  var v=win.value.trim().replace(/^[\s"'\u201c\u201d\u2018\u2019]+|[\s"'\u201c\u201d\u2018\u2019]+$/g,"").replace(/ /g,"%20");   // quotes around a pasted address are ignored
  if(!v)return;
  if(!safeSrc(v)||/[\]*]/.test(v)){say("That is not an address this page can use. Use a web address starting with https:// or a file path.",true);return}
  say("Checking the image\u2026");
  testImage(v,function(ok,why){if(ok){say("");win.value="";addToken("[img:"+v+"]")}else say(why,true)});
 }
 win.onkeydown=function(e){if(e.key==="Enter"){e.preventDefault();addAddress()}};
 wa.appendChild(win);
 wa.appendChild(btn("Add",addAddress));
 g.appendChild(field("Or add an image by web address or file path",wa,true));
 mst.style.gridColumn="1 / -1";g.appendChild(mst);
 g.appendChild(mk("div","gh","Flap size"));
 g.appendChild(field("Flap width (px)",num(f,"fw",20,1600,5,live),false,f.manual.fw));
 g.appendChild(field("Flap height (px)",num(f,"fh",20,600,5,live),false,f.manual.fh));
 g.appendChild(mk("div","gh","Colours"));
 g.appendChild(field("Text colour",col(f,"color",live),false,f.manual.color));
 g.appendChild(field("Flap colour",col(f,"card",live),false,f.manual.card));
 g.appendChild(mk("div","gh","Timing"));
 var s1=field("Starts after (ms)",num(f,"start",0,8000,50,replay),false,f.manual.start);s1.title="Delay before this flap starts falling, counted from when its sentence starts";
 g.appendChild(s1);
 g.appendChild(field("Fall time (ms)",num(f,"fall",200,5000,50,replay),false,f.manual.fall));
 g.appendChild(field("Bounce length (ms)",num(f,"jiggle",0,3000,50,replay),false,f.manual.jiggle));
 c.appendChild(g);
 return c;
}

// the flaps of one sentence as individual clickable words; the clicked one opens its settings
function renderFlapArea(fa,set,i,chips){
 fa.textContent="";
 fa.appendChild(mk("div","gh","Flaps: click one to change it"));
 var row=mk("div","chips big"),els=[];
 set.flaps.forEach(function(f,j){
  var c=mk("button","chip"+(j===selFlap?" sel":""));c.type="button";fillChip(c,f);els.push(c);
  c.onclick=function(){selFlap=selFlap===j?-1:j;renderFlapArea(fa,set,i,chips)};
  row.appendChild(c);
 });
 fa.appendChild(row);
 if(selFlap>=0&&selFlap<set.flaps.length){
  var f=set.flaps[selFlap],j2=selFlap;
  fa.appendChild(flapCard(set,i,f,j2,chips,function(){fillChip(els[j2],f)}));
 }
}

function setBody(set,i,chips){
 var body=mk("div","setbody"),fa=mk("div","fa");
 var ta=document.createElement("textarea");ta.rows=2;ta.spellcheck=false;ta.value=set.text;
 ta.oninput=function(){
  set.text=this.value;
  var parts=parseSentence(this.value);
  if(!parts.length)return;
  set.flaps=reconcile(set.flaps,parts);
  if(selFlap>=set.flaps.length)selFlap=-1;
  renderFlapArea(fa,set,i,chips);fillChips(chips,set);refreshRows();
  clearTimeout(typeTimer);typeTimer=setTimeout(function(){layout();cycle(i)},700);   // plays when you pause typing
 };
 var wrap=mk("div","bar");wrap.style.flexDirection="column";wrap.style.gap=".4rem";
 wrap.appendChild(field("Sentence",ta,true));
 wrap.appendChild(mk("p","syntax",'Put "quotes" around words that share one flap. Words without quotes get a flap each. Use /" for a quote mark inside a flap.'));
 body.appendChild(wrap);
 renderFlapArea(fa,set,i,chips);
 body.appendChild(fa);
 var sg=mk("div","grid");
 sg.appendChild(mk("div","gh","Whole sentence"));
 sg.appendChild(field("Gap between flaps (px)",num(set,"gap",0,80,1,function(){layout()}),false,set.manual.gap));
 sg.appendChild(field("Stays on view before the next one falls (ms)",num(set,"hold",0,10000,100,function(){}),false,set.manual.hold));
 body.appendChild(sg);
 var sb=mk("div","bar");
 sb.style.marginTop="0";
 var allKeys=FLAP_KEYS.concat(SET_KEYS);
 sb.appendChild(menu("Random sentence","random",allKeys,function(o){randomSet(set,o);refreshAll(i)},"Random values for the ticked items, on every flap of this sentence"));
 sb.appendChild(menu("Default sentence","reset",allKeys,function(o){resetSet(set,o);refreshAll(i)},"Back to default for the ticked items, on every flap of this sentence"));
 body.appendChild(sb);
 return body;
}

function renderEditor(){
 editor.textContent="";
 editor.appendChild(mk("p","hint","Click a sentence to open it. Write it in the box and the quotes decide how it is divided into flaps."));
 SETS.forEach(function(set,i){
  var card=mk("div","set"+(i===openIdx?" open":"")),head=mk("div","sethead"),chips=mk("div","chips"),acts=mk("div","acts");
  card.dataset.i=i;fillChips(chips,set);
  head.onclick=function(){clearTimeout(typeTimer);selFlap=-1;if(openIdx===i){openIdx=-1;renderEditor()}else{openIdx=i;renderEditor();cycle(i)}};
  acts.appendChild(btn("\u25b6 Play",function(){clearTimeout(typeTimer);cycle(i)},"","Play this sentence"));
  acts.appendChild(pauseButton());
  acts.appendChild(btn("\u2191",function(){var t=SETS[i];SETS[i]=SETS[i-1];SETS[i-1]=t;structural(openIdx===i?i-1:i-1)},"","Move up",i===0));
  acts.appendChild(btn("\u2193",function(){var t=SETS[i];SETS[i]=SETS[i+1];SETS[i+1]=t;structural(i+1)},"","Move down",i===SETS.length-1));
  acts.appendChild(btn("+",function(){SETS.splice(i+1,0,blankSet());structural(i+1)},"","Insert a new sentence after this one"));
  acts.appendChild(btn("Copy",function(){SETS.splice(i+1,0,clone(set));structural(i+1)},"","Duplicate this sentence"));
  acts.appendChild(btn("Remove",function(){SETS.splice(i,1);structural(Math.min(i,SETS.length-1))},"","Delete this sentence",SETS.length===1));
  head.appendChild(mk("span","num",String(i+1)));head.appendChild(chips);head.appendChild(acts);
  card.appendChild(head);
  if(i===openIdx)card.appendChild(setBody(set,i,chips));
  editor.appendChild(card);
 });
 var foot=mk("div","bar");
 foot.appendChild(btn("+ Add sentence",function(){SETS.push(blankSet());structural(SETS.length-1)},"add","Add a new sentence at the end"));
 var cb=btn("Copy settings",function(){copyConfig(cb)},"","Copy the sentences and the default settings as code to paste over SETS and START_DEFAULTS at the top");
 foot.appendChild(cb);
 foot.appendChild(btn("Import sentences\u2026",function(){importOpen=!importOpen;importMsg=[];renderEditor()},importOpen?"add":"","Add many sentences at once from a block of text"));
 editor.appendChild(foot);
 if(importOpen)editor.appendChild(renderImport());
 markPlaying();
}
/* ---------- import a batch of sentences ---------- */
var importOpen=false,importText="",importWords="words",importRandom=false,importMsg=[];
var IMPORT_EXAMPLE='# one sentence per line. "quotes" join words into one flap, words without quotes get a flap each\n'+
 '"***REMOVED***" "?" "it is a ***REMOVED***"\n'+
 '"Fast" "and" "simple" | hold=3000 gap=14\n'+
 '* card=#14746f color=#ffffff font=serif italic\n'+
 '"Lines under a star line share its settings"\n'+
 '"This one has its own colour" | card=#d9453b size=50';
var IMPORT_RANGE={size:[8,300],weight:[100,900],fw:[20,1600],fh:[20,600],start:[0,20000],fall:[100,10000],jiggle:[0,5000],stagger:[0,5000],hold:[0,60000],gap:[0,200]};
var IMPORT_ALIAS={colour:"color",ink:"color",bg:"card",background:"card",width:"fw",height:"fh",bounce:"jiggle",delay:"start",fontsize:"size",strikethrough:"strike"};
var importCtx=document.createElement("canvas").getContext("2d");
// any CSS colour (name, #rgb, rgb()) -> #rrggbb, or null if it is not a colour
function toHex(v){
 var probe="#010203",r,m;
 importCtx.fillStyle=probe;importCtx.fillStyle=String(v);r=importCtx.fillStyle;
 if(r===probe&&String(v).replace(/\s/g,"").toLowerCase()!==probe)return null;
 if(r.charAt(0)==="#")return r;
 m=r.match(/\d+(\.\d+)?/g);if(!m||m.length<3)return null;
 return "#"+m.slice(0,3).map(function(x){var h=Math.round(+x).toString(16);return h.length<2?"0"+h:h}).join("");
}
function toFont(v){
 if(/[;{}<>]/.test(v)||!v.trim())return null;
 var m={sans:SH,helvetica:SH,arial:SH,serif:SG,georgia:SG,mono:SM,monospace:SM,courier:SM,impact:FONTS[3][0],trebuchet:FONTS[4][0],verdana:FONTS[5][0],times:FONTS[6][0]};
 return m[v.trim().toLowerCase()]||v.trim();
}
function clampNum(key,n){var r=IMPORT_RANGE[key];return Math.max(r[0],Math.min(r[1],Math.round(n)))}
// "size=50 card=#d9453b italic font=\"Times New Roman\""  ->  {size:50, card:"#d9453b", italic:true, font:"Times New Roman, serif"...}
function parseSettings(str,ln,warn){
 var o={},re=/([A-Za-z]+)\s*[=:]\s*("[^"]*"|'[^']*'|[^\s]+)|([A-Za-z]+)/g,m,key,val,n,c,f;
 while((m=re.exec(str))){
  if(m[1]){key=m[1];val=m[2].replace(/^["']|["']$/g,"")}else{key=m[3];val=true}
  key=key.toLowerCase();key=IMPORT_ALIAS[key]||key;
  if(key==="bold"&&val===true){o.weight=700;continue}
  if(key==="normal"&&val===true){o.weight=400;o.italic=false;o.underline=false;o.strike=false;continue}
  if(key==="italic"){o.italic=val===true||!/^(0|no|false|off|normal)$/i.test(val);continue}
  if(key==="underline"){o.underline=val===true||!/^(0|no|false|off|normal)$/i.test(val);continue}
  if(key==="strike"){o.strike=val===true||!/^(0|no|false|off|normal)$/i.test(val);continue}
  if(key==="color"||key==="card"){
   c=val===true?null:toHex(val);
   if(c)o[key]=c;else warn.push("Line "+ln+": "+key+" needs a colour, skipped");
   continue;
  }
  if(key==="font"){
   f=val===true?null:toFont(val);
   if(f)o.font=f;else warn.push("Line "+ln+": font needs a name, skipped");
   continue;
  }
  if(key==="weight"&&/^(bold|normal)$/i.test(val)){o.weight=/^bold$/i.test(val)?700:400;continue}
  if(IMPORT_RANGE[key]){
   n=val===true?NaN:parseFloat(val);
   if(isFinite(n))o[key]=key==="weight"?Math.round(clampNum(key,n)/100)*100:clampNum(key,n);
   else warn.push("Line "+ln+": "+key+" needs a number, skipped");
   continue;
  }
  warn.push("Line "+ln+": unknown setting \""+key+"\", ignored");
 }
 return o;
}
// the first | that is not inside "quotes" splits the sentence from its settings
function splitLine(line){
 var inQ=false,p,ch;
 for(p=0;p<line.length;p++){
  ch=line.charAt(p);
  if(ch==="/"&&line.charAt(p+1)==='"'){p++;continue}
  if(ch==='"'){inQ=!inQ;continue}
  if(ch==="|"&&!inQ)return [line.slice(0,p),line.slice(p+1)];
 }
 return [line,""];
}
// one sentence from its words and settings
function buildSet(parts,o,random){
 var set={hold:DEFAULT.hold,gap:DEFAULT.gap,manual:{},flaps:[]};
 var st=o.stagger!==undefined?o.stagger:DEFAULT.stagger,refit=!!(o.font||o.size||o.weight||o.italic!==undefined);
 parts.forEach(function(t,j){set.flaps.push(newFlap(t));set.flaps[j].start=(o.start||0)+j*st});
 if(random)randomSet(set,{card:1,color:1,font:1,weight:1,italic:1,underline:1,strike:1,size:1,fw:1,fh:1});   // a random look; timing stays on the defaults
 set.flaps.forEach(function(f,j){
  ["size","font","weight","italic","underline","strike","color","card","fall","jiggle"].forEach(function(key){if(o[key]!==undefined){f[key]=o[key];f.manual[key]=true}});
  if(o.start!==undefined||o.stagger!==undefined)f.manual.start=true;
  if(refit&&o.fw===undefined)f.fw=defVal(f,"fw");
  if(refit&&o.fh===undefined)f.fh=defVal(f,"fh");
  if(o.fw!==undefined){f.fw=o.fw;f.manual.fw=true}
  if(o.fh!==undefined){f.fh=o.fh;f.manual.fh=true}
 });
 ["hold","gap"].forEach(function(key){if(o[key]!==undefined){set[key]=o[key];set.manual[key]=true}});
 set.text=serialize(set.flaps);
 return set;
}
// code made by "Copy settings" (or just the list of sentences): keep only what is valid
function cleanFlap(f){
 var o={},c;
 if(!f||typeof f!=="object"||typeof f.text!=="string"||!f.text)return null;
 o.text=f.text;
 ["size","weight","fw","fh","start","fall","jiggle","flapW","flapH"].forEach(function(k){if(typeof f[k]==="number"&&isFinite(f[k]))o[k]=f[k]});
 if(typeof f.font==="string"&&toFont(f.font))o.font=f.font;
 if(typeof f.italic==="boolean")o.italic=f.italic;
 if(typeof f.underline==="boolean")o.underline=f.underline;
 if(typeof f.strike==="boolean")o.strike=f.strike;
 ["color","card"].forEach(function(k){if(typeof f[k]==="string"&&(c=toHex(f[k])))o[k]=c});
 if(f.manual&&typeof f.manual==="object"){o.manual={};Object.keys(f.manual).forEach(function(k){if(f.manual[k]===true&&(NORM_KEYS.indexOf(k)>=0||k==="flapW"||k==="flapH"))o.manual[k]=true})}
 return o;
}
function cleanSet(s){
 if(!s||typeof s!=="object")return null;
 var o={flaps:[]};
 if(typeof s.hold==="number"&&isFinite(s.hold))o.hold=clampNum("hold",s.hold);
 if(typeof s.gap==="number"&&isFinite(s.gap))o.gap=clampNum("gap",s.gap);
 if(typeof s.text==="string")o.text=s.text;
 if(Array.isArray(s.flaps))s.flaps.forEach(function(f){var c=cleanFlap(f);if(c)o.flaps.push(c)});
 if(!o.flaps.length){
  var pr=typeof s.text==="string"?parseSentence(s.text):[];
  if(!pr.length)return null;
  o.flaps=pr.map(function(t){return {text:t}});delete o.text;
 }
 if(s.manual&&typeof s.manual==="object"){o.manual={};["gap","hold"].forEach(function(k){if(s.manual[k]===true)o.manual[k]=true})}
 return o;
}
function cleanDefaults(d){
 var o={},c;
 if(!d||typeof d!=="object")return o;
 Object.keys(FACTORY).forEach(function(k){
  var v=d[k];
  if(k==="text"||v===undefined)return;
  if(typeof FACTORY[k]==="number"){if(typeof v==="number"&&isFinite(v))o[k]=v}
  else if(typeof FACTORY[k]==="boolean"){if(typeof v==="boolean")o[k]=v}
  else if(k==="font"){if(typeof v==="string"&&toFont(v))o[k]=v}
  else if(typeof v==="string"&&(c=toHex(v)))o[k]=c;
 });
 return o;
}
function cleanAssets(o){
 var out={};
 if(!o||typeof o!=="object")return out;
 Object.keys(o).forEach(function(k){if(/^[\w-]{1,60}$/.test(k)&&typeof o[k]==="string"&&/^data:image\//i.test(o[k])&&safeSrc(o[k]))out[k]=o[k]});
 return out;
}
function parseConfigBlock(t,res){
 var re=/(?:^|\n)\s*var\s+(SETS|START_DEFAULTS|ASSETS)\s*=/g,m,marks=[],chunks={},a,d,as;
 try{
  if(/^\s*var\s/.test(t)){
   while((m=re.exec(t)))marks.push({name:m[1],from:m.index+m[0].length,at:m.index});
   marks.forEach(function(k,n){chunks[k.name]=t.slice(k.from,n+1<marks.length?marks[n+1].at:t.length).trim().replace(/;\s*$/,"")});
   if(!chunks.SETS)throw new Error("no var SETS");
   a=JSON.parse(chunks.SETS);
   if(chunks.START_DEFAULTS)d=JSON.parse(chunks.START_DEFAULTS);
   if(chunks.ASSETS)as=JSON.parse(chunks.ASSETS);
  }else a=JSON.parse(t);
 }catch(e){
  res.warn.push("The settings code could not be read ("+e.message+"). Paste it exactly as \"Copy settings\" made it.");return res;
 }
 if(!Array.isArray(a)){res.warn.push("The settings code has no list of sentences.");return res}
 a.forEach(function(s,i){var c=cleanSet(s);if(c)res.sets.push(c);else res.warn.push("Sentence "+(i+1)+" in the code has no usable text, skipped")});
 if(d)res.defaults=cleanDefaults(d);
 if(as)res.assets=cleanAssets(as);
 return res;
}
function parseBatch(text){
 var res={sets:[],warn:[],defaults:null},t=text.trim(),shared={};
 if(!t)return res;
 if(/^var\s+SETS\s*=/.test(t)||(t.charAt(0)==="["&&t.charAt(t.length-1)==="]"&&/^\[\s*[\[{]/.test(t)))return parseConfigBlock(t,res);
 text.split(/\r?\n/).forEach(function(raw,idx){
  var ln=idx+1,line=raw.trim(),sp,sent,own,parts,plain=importWords==="plain";
  if(!line)return;
  if(plain){   // plain text: the whole line is literal (no comments, settings or quote grouping); commas split flaps
   parts=plainSplit(line).map(function(t){return t.replace(/\[(?=(icon|img|image):)/gi,"/[")});   // token-shaped brackets stay literal text
   own={};
  }else{
   if(line.charAt(0)==="#"||line.slice(0,2)==="//")return;
   if(line.charAt(0)==="*"){shared=parseSettings(line.slice(1),ln,res.warn);return}   // a star line replaces the shared settings; a lone * clears them
   sp=splitLine(line);sent=sp[0].trim();
   own=sp[1].trim()?parseSettings(sp[1],ln,res.warn):{};
   parts=parseSentence(sent);
   if(importWords==="line"&&sent.indexOf('"')<0&&parts.length>1)parts=[sent.replace(/\s+/g," ")];
  }
  if(!parts.length){res.warn.push("Line "+ln+": no words, skipped");return}
  parts.forEach(function(w){mediaParts(w).forEach(function(p){
   if(p.t==="icon"&&!iconDef(p.name))res.warn.push("Line "+ln+": unknown icon \""+p.name+"\" (see the list in the flap settings)");
   if(p.t==="img"&&!mediaRef(p.name))res.warn.push("Line "+ln+": image \""+p.name+"\" is not an allowed address");
  })});
  res.sets.push(buildSet(parts,plain?{}:Object.assign({},shared,own),importRandom));
 });
 return res;
}
function runImport(replace){
 var r=parseBatch(importText),first,nFlaps=0;
 importMsg=r.warn.slice();
 if(!r.sets.length){if(!r.warn.length)importMsg.unshift("Nothing to import. Write one sentence per line, or paste the code from \"Copy settings\".");renderEditor();return}
 if(r.assets){
  if(replace)Object.keys(ASSETS).forEach(function(k){delete ASSETS[k]});
  Object.keys(r.assets).forEach(function(k){
   if(!Object.prototype.hasOwnProperty.call(ASSETS,k))ASSETS[k]=r.assets[k];
   else if(ASSETS[k]!==r.assets[k])importMsg.push("The image \""+k+"\" already exists with different content. The existing one was kept.");
  });
 }
  if(r.assets){mediaVer++;Object.keys(r.assets).forEach(function(k){delete IMGINFO["a:"+k]});}
 if(replace){
  SETS.length=0;
  if(r.defaults){Object.assign(DEFAULT,FACTORY,r.defaults)}
 }else if(r.defaults)importMsg.push("The default settings in the code were not applied. Use \"Replace all sentences\" to apply them too.");
 first=SETS.length;
 r.sets.forEach(function(s){prepSet(s);nFlaps+=s.flaps.length;SETS.push(s)});
 importMsg.unshift((replace?"Replaced everything with ":"Added ")+r.sets.length+" sentence"+(r.sets.length===1?"":"s")+" ("+nFlaps+" flap"+(nFlaps===1?"":"s")+").");
 importText="";
 structural(first);
}
function renderImport(){
 var card=mk("div","set open imp"),head=mk("div","sethead"),acts=mk("div","acts"),body=mk("div","setbody");
 head.style.cursor="default";
 head.appendChild(mk("strong",null,"Import sentences"));
 acts.style.marginLeft="auto";
 acts.appendChild(btn("Close",function(){importOpen=false;importMsg=[];renderEditor()}));
 head.appendChild(acts);card.appendChild(head);
 body.appendChild(mk("p","syntax",'One sentence per line, written like the sentence box: "quotes" join words into one flap. After a | you can add settings for that line. A line that starts with * sets shared settings for the lines below it. Lines that start with # are notes.'));
 body.appendChild(mk("p","syntax","Settings: size, font (sans, serif, mono or a font name), weight, italic, underline, strike, color, card (flap colour), fw and fh (flap width and height, px), fall, jiggle, start, stagger (ms between flaps), hold and gap (for the whole sentence). Anything you leave out follows the Default settings."));
 body.appendChild(mk("p","syntax","Icons and images go inside the quotes: [icon:star], [icon:heart], [img:logo.png] or [img:https://example.com/a.png]. Add [icon:star] next to words, or on its own for a flap that shows only the icon. Upload images from a flap's settings."));
 body.appendChild(mk("p","syntax","Plain text mode: each line is a sentence, and each comma-separated part is a flap. Write a comma twice (,,) to keep one inside a flap. Everything else is literal, quotes, pipes, # and * included, and [icon:star] written as text stays text. Do not add escapes yourself in this mode; the app handles quotes."));
 body.appendChild(mk("p","syntax",'You can also paste the code made by "Copy settings". "Replace all sentences" then restores the default settings and the images from it too.'));
 var ex=mk("pre","ex",IMPORT_EXAMPLE),ta=document.createElement("textarea");
 ta.rows=9;ta.spellcheck=false;ta.value=importText;ta.placeholder="Write or paste your sentences here";
 ta.oninput=function(){importText=this.value};
 var tools=mk("div","bar");tools.style.marginTop="0";
 tools.appendChild(btn("Use this example",function(){importText=IMPORT_EXAMPLE;ta.value=importText}));
 body.appendChild(ex);body.appendChild(tools);
 body.appendChild(field("Sentences and settings",ta,true));
 var opts=mk("div","grid"),sel=document.createElement("select");
 [["words","A flap for each word"],["line","The whole line in one flap"],["plain","Plain text: commas split flaps"]].forEach(function(x){var o=document.createElement("option");o.value=x[0];o.textContent=x[1];sel.appendChild(o)});
 sel.value=importWords;sel.onchange=function(){importWords=this.value};
 opts.appendChild(field("How each line becomes flaps",sel));
 var l=mk("label","fld check"),cb=document.createElement("input");
 cb.type="checkbox";cb.checked=importRandom;cb.onchange=function(){importRandom=this.checked};
 l.appendChild(cb);l.appendChild(document.createTextNode("Give every sentence a random look"));opts.appendChild(l);
 body.appendChild(opts);
 var go=mk("div","bar");go.style.marginTop="0";
 go.appendChild(btn("Add to the end",function(){runImport(false)},"add"));
 var armed=false,timer=0,rb=btn("Replace all sentences",function(){
  if(!armed){armed=true;rb.textContent="Click again to replace everything";timer=setTimeout(function(){armed=false;rb.textContent="Replace all sentences"},4000);return}
  clearTimeout(timer);runImport(true);
 },"","Delete the current sentences and use these instead");
 go.appendChild(rb);body.appendChild(go);
 importMsg.forEach(function(t){body.appendChild(mk("p","syntax",t))});
 card.appendChild(body);return card;
}

function copyConfig(b){
 var d=clone(DEFAULT);delete d.text;
 var t="var SETS="+JSON.stringify(SETS,null,1)+";\nvar START_DEFAULTS="+JSON.stringify(d)+";",ua=usedAssets();
 if(Object.keys(ua).length)t+="\nvar ASSETS="+JSON.stringify(ua)+";";
 function done(){var o=b.textContent;b.textContent="Copied";setTimeout(function(){b.textContent=o},1200)}
 function fb(){var a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();try{document.execCommand("copy");done()}catch(e){}a.remove()}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,fb);else fb();
}

/* ---------- page controls ---------- */
pauseBtn.onclick=function(){setPaused(!paused)};
// pause while the stage is off screen (embedded pages); never overrides a manual pause
function setOffscreen(off){
 if(off){if(!paused){offPaused=true;setPaused(true)}}
 else if(offPaused){offPaused=false;setPaused(false);if(scrollMode&&!scrollRaf){scrollLastT=0;scrollRaf=requestAnimationFrame(scrollLoop)}}
}
if("IntersectionObserver" in window)new IntersectionObserver(function(es){es.forEach(function(en){setOffscreen(!en.isIntersecting)})},{threshold:0}).observe(stage);
var modeBtn=document.getElementById("modeScroll");
if(modeBtn)modeBtn.onclick=function(){setScrollMode(!scrollMode)};
var gearIn=document.getElementById("scrollGear"),gearOut=document.getElementById("scrollGearV");
if(gearIn){gearIn.oninput=function(){scrollScale=+this.value;gearOut.textContent=scrollScale.toFixed(1)+"×"};gearOut.textContent=scrollScale.toFixed(1)+"×"}
var ffIn=document.getElementById("fullFall");
if(ffIn)ffIn.onchange=function(){fullFall=this.checked;poseScroll(true)};
zoneEl.addEventListener("wheel",function(e){
 if(!scrollMode)setScrollMode(true);   // scrolling over the animation always engages scroll mode
 applyScrollDelta(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?1000:1)*scrollScale);
 e.preventDefault();
},{passive:false});
zoneEl.addEventListener("mouseleave",function(){scrollIdleT=performance.now()});
var touchLastY=0;
zoneEl.addEventListener("touchstart",function(e){touchLastY=e.touches[0].clientY;scrollIdleT=performance.now()},{passive:true});
zoneEl.addEventListener("touchmove",function(e){
 if(!scrollMode)setScrollMode(true);   // a finger swipe over the animation engages scroll mode too
 var y=e.touches[0].clientY;applyScrollDelta((touchLastY-y)*scrollScale);touchLastY=y;e.preventDefault();
},{passive:false});
document.getElementById("loop").onchange=function(){loopOn=this.checked};
function setAxis(on){
 if(ringsOn===on)return;
 ringsOn=on;
 document.getElementById("axRings").classList.toggle("add",on);
 document.getElementById("axClassic").classList.toggle("add",!on);
 layout();cycle(curIdx,lastAll);
}
document.getElementById("axRings").onclick=function(){setAxis(true)};
document.getElementById("axClassic").onclick=function(){setAxis(false)};
document.getElementById("replay").onclick=function(){cycle(0,true)};
document.getElementById("slow").onclick=function(){
 speed=speed===1?3:1;this.classList.toggle("add",speed!==1);cycle(curIdx,lastAll);
};
var dimIn=document.getElementById("dim"), dimOut=document.getElementById("dimv");
dimIn.value=dimAmt;dimOut.textContent=dimAmt+"%";
dimIn.oninput=function(){dimAmt=+this.value;dimOut.textContent=dimAmt+"%";applyDim()};
var tiltIn=document.getElementById("tilt"), tiltOut=document.getElementById("tiltv");
tiltIn.value=TILT;tiltOut.textContent=TILT+"\u00b0";
tiltIn.oninput=function(){TILT=+this.value;tiltOut.textContent=TILT+"\u00b0";layout()};
tiltIn.onchange=function(){cycle(curIdx,lastAll)};
window.addEventListener("resize",layout);
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){layout();renderEditor();renderDefaults();cycle(0,true)});

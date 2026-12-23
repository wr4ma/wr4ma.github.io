// Project data (foto: image data URI)
const projects = [
 {nama:"META-STRIP", jenis:"Image tool", tech:"Metadata cleanup, batch processing, client-side", info:"A browser-based image metadata inspector and cleaner for JPEG, PNG and WebP. Files are processed on your device and never uploaded.", link:"https://wr4ma.my.id/project/unai/"},
 {nama:"TokTokSave", jenis:"Downloader", tech:"HD video, photo slides, MP3 audio, ZIP download", info:"Download TikTok videos and photo slides in HD without a watermark, straight from the browser.", link:"https://wr4ma.my.id/project/tts/"},
 {nama:"Satu Film Lagi (SFL)", jenis:"Movie guide", tech:"Release and story order, ratings, watch time, trailers", info:"An interactive marathon timeline for connected films and TV series, with a watch-time calculator and official trailers.", link:"https://wr4ma.my.id/project/sfl/"},
 {nama:"ModeMager - InDrive", jenis:"Android app", apk:true, tech:"Price, distance and rating filters, floating panel, order history, dark and light theme, Kotlin, Android 8.0+", info:"An Android companion app for inDrive drivers. It uses an Accessibility Service to read on-screen orders, checks them against your filters and acts on the result.", link:"https://github.com/wr4ma/ModeMager-ID/raw/refs/heads/main/released/ModeMager-ID.apk"}
];
const $ = id => document.getElementById(id);
function el(tag, teks, induk){const e=document.createElement(tag);e.textContent=teks;induk.appendChild(e);return e}
function render(){
  projects.forEach((p,n)=>{
    const k=el("button","",$("daftar")); k.className="kartu";
    el("small","-rwxr-xr-x  PID "+(1024+n*37)+"  ["+p.jenis+"]  ONLINE",k);
    el("h2",p.nama,k); el("em","./run --open",k);
    k.onclick=()=>buka(p);
  });
}
render();

const C="#2ff3e0",P="#ff3d9a",A="#ffc857";
const tx=(x,y,s,w,f=C)=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" stroke="none" text-anchor="middle">${w}</text>`;
const art={
 "META-STRIP":`<rect x="36" y="32" width="124" height="96"/><path d="M44 116l34-40 24 26 18-18 32 32" stroke="${P}"/><circle cx="134" cy="56" r="10" stroke="${A}"/>`+["EXIF","XMP","C2PA"].map((w,i)=>tx(240,52+i*34,18,w)+`<path d="M208 ${46+i*34}h64" stroke="${P}"/>`).join(""),
 "TokTokSave":`<rect x="58" y="22" width="70" height="118" rx="12"/><path d="M82 62l28 19-28 19z" fill="${P}" stroke="${P}"/><path d="M200 34v66m-24-24l24 24 24-24M170 122h60" stroke-width="6"/>`+tx(267,62,22,"HD",A)+tx(267,100,18,"MP3",P),
 "Satu Film Lagi (SFL)":`<path d="M24 100h272" stroke="${P}"/>`+[0,1,2,3].map(i=>`<rect x="${28+i*72}" y="34" width="48" height="42"/><path d="M${46+i*72} 46l14 9-14 9z" fill="${C}"/><circle cx="${52+i*72}" cy="100" r="6" fill="${A}" stroke="none"/>`+tx(52+i*72,128,14,"0"+(i+1))).join(""),
 "ModeMager - InDrive":`<circle cx="92" cy="82" r="56" stroke-dasharray="6 5"/><circle cx="92" cy="82" r="28"/><path d="M92 82c-22-26-14-42 0-42s22 16 0 42z" stroke="${P}"/><rect x="176" y="36" width="116" height="38"/><path d="M188 55l8 8 16-16"/>`+tx(252,61,16,"PASSED")+`<rect x="176" y="90" width="116" height="38" stroke="${P}"/><path d="M190 101l16 16m0-16l-16 16" stroke="${P}"/>`+tx(249,115,16,"REJECTED",P)
};
function banner(p){return `<svg viewBox="0 0 320 180" role="img" aria-label="${p.nama} banner" fill="none" stroke="${C}" stroke-width="2">${art[p.nama]||""}${tx(160,165,13,p.nama.toUpperCase(),A)}</svg>`}

let siap=false, timer, apk=false;
function reset(){clearInterval(timer);siap=false;$("muat").hidden=true}
$("m-link").onclick=e=>{
  if(siap) return;
  e.preventDefault();
  if(!$("muat").hidden) return;
  const langkah=apk?["Locating package","Verifying link","Starting download"]:["Connecting to node","Decrypting route","Launching project"];
  const isi=$("muat").querySelector(".bar div");
  let pc=0; $("muat").hidden=false;
  timer=setInterval(()=>{
    pc+=5; isi.style.width=pc+"%";
    $("muat-teks").textContent="> "+langkah[Math.min(2,pc/34|0)]+"... "+pc+"%";
    if(pc>=100){
      clearInterval(timer);
      timer=setTimeout(()=>{
        siap=true; $("m-link").click();
        $("muat-teks").textContent="> Done. Nothing happened? Tap the button again.";
        timer=setTimeout(reset,6000);
      },500);
    }
  },150);
};

function buka(p){
  reset(); apk=!!p.apk;
  $("m-judul").textContent=p.nama; $("m-info").textContent=p.info; $("m-tech").textContent=""; p.tech.split(", ").forEach(f=>el("span",f,$("m-tech")));
  $("m-link").textContent=p.apk?"Download APK":"Open project"; $("m-link").hidden=!p.link; if(p.link) $("m-link").href=p.link;
  $("foto").innerHTML=banner(p);
  $("modal").showModal();
  requestAnimationFrame(()=>requestAnimationFrame(()=>$("modal").classList.add("tampil")));
}
function tutupKartu(){reset();const m=$("modal");m.classList.add("keluar");setTimeout(()=>{m.close();m.classList.remove("tampil","keluar")},390)}
$("tutup").onclick=tutupKartu;
$("modal").oncancel=e=>{e.preventDefault();tutupKartu()};
$("modal").onclick=e=>{if(e.target===$("modal"))tutupKartu()};

// latar hujan ASCII
const c=$("bg"), x=c.getContext("2d"), huruf="01<>[]{}/\\|#$%&*+=-";
let tetes=[];
function ukur(){c.width=innerWidth;c.height=innerHeight;tetes=Array.from({length:Math.ceil(c.width/16)},()=>Math.random()*c.height/16)}
function hujan(){
  x.fillStyle="rgba(13,8,33,.15)";x.fillRect(0,0,c.width,c.height);
  x.font="15px monospace";
  tetes.forEach((y,i)=>{
    x.fillStyle=i%7?"#2ff3e0":"#ff3d9a";
    x.fillText(huruf[Math.random()*huruf.length|0],i*16,y*16);
    tetes[i]=y*16>c.height&&Math.random()>.97?0:y+1;
  });
}
addEventListener("resize",ukur); ukur();
if(matchMedia("(prefers-reduced-motion:reduce)").matches){for(let f=0;f<30;f++)hujan()}
else setInterval(hujan,70);

const baris=["> BIOS v4.7.2 :: cold boot initiated","> CPU cores 0-15 ............ [OK]","> memory check 65536 MB ..... [OK]","> mounting /dev/wil/projects  [OK]","> loading kernel modules: gfx, net, crypto","> handshake TLS 1.3 :: AES-256-GCM","> resolving node wr4ma.my.id","> decrypting project index 0x7F3A9C","> indexing META-STRIP ....... [OK]","> indexing TokTokSave ....... [OK]","> indexing Satu Film Lagi ... [OK]","> indexing ModeMager ........ [OK]","> compiling ASCII shaders","> calibrating neon interface","> ACCESS GRANTED. Welcome, visitor."];
let n=0;
const tutup=()=>{clearInterval(t);$("boot").classList.add("selesai")};
const t=setInterval(()=>{
  if(n===baris.length) return tutup();
  $("log").textContent=baris.slice(Math.max(0,++n-4),n).join("\n");
  const pc=Math.round(n*100/baris.length);
  $("isi-bar").style.width=pc+"%"; $("persen").textContent=pc+"%";
},260);
$("lewati").onclick=tutup;

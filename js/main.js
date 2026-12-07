var R=document.documentElement;
function dark(){var t=R.getAttribute("data-theme");return t?t==="dark":matchMedia("(prefers-color-scheme:dark)").matches}
document.getElementById("sw").onclick=function(){var n=dark()?"light":"dark";R.setAttribute("data-theme",n);try{localStorage.setItem("th",n)}catch(e){}bnr()};
try{var s=localStorage.getItem("th");if(s)R.setAttribute("data-theme",s)}catch(e){}
var bn=document.getElementById("bn"),DK=bn.src,LT=null,cur="";
function bnr(){var w=dark()?"d":"l";if(w===cur)return;var first=!cur;cur=w;
if(w==="l"&&!LT){var s=new TextDecoder().decode(Uint8Array.from(atob(DK.split(",")[1]),function(c){return c.charCodeAt(0)}));
[["#e3e8ee","#1c1a16"],["#0a0e14","#fffaf0"],["#0c131a","#fbf4e2"],["#080d13","#efe3c6"],["#101c25","#fffaf0"],["#1b2b35","#f0e4c8"],["#20323c","#f6ecd3"],["#172832","#fdf7e8"],["#a8bdc4","#a89b7c"],["#b8c9ce","#a89b7c"],["#c0d0d5","#a89b7c"],["#9aafc0","#5a5139"],["#718596","#6a604d"],["#75b6a3","#2f7d4f"],["#548c7b","#2f7d4f"],["#d9a880","#d6361f"]].forEach(function(p){s=s.split(p[0]).join(p[1])});
LT="data:image/svg+xml;base64,"+btoa(unescape(encodeURIComponent(s)))}
var src=w==="l"?LT:DK;if(first){bn.src=src;return}
bn.style.opacity=0;setTimeout(function(){bn.src=src;bn.style.opacity=1},250)}
bnr();try{matchMedia("(prefers-color-scheme:dark)").addEventListener("change",bnr)}catch(e){}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
document.querySelectorAll("[data-n]").forEach(function(c){var n=+c.dataset.n,i=0,sf=c.dataset.s||"";var k=setInterval(function(){i++;n=+c.dataset.n;if(i>n)i=n;c.textContent=i+(i>=n?sf:"");if(i>=n)clearInterval(k)},n>8?90:220)});
var _x=function(e){e.preventDefault();var v=function(i){return document.getElementById(i).value};
location.href="mailto:shubham.gupta.stack@gmail.com?subject="+encodeURIComponent("Portfolio message from "+v("fn"))+"&body="+encodeURIComponent(v("fm")+"\n\n"+v("fn")+" ("+v("fe")+")")};
(function(){var p=document.querySelector(".pjs"),c=p.children,n=c.length,i=0,t=0,D=9500,dots=document.getElementById("dots"),pb=document.getElementById("pb"),still=matchMedia("(prefers-reduced-motion:reduce)").matches,to;
for(var k=0;k<n;k++){(function(k){var b=document.createElement("button");b.setAttribute("aria-label","Project "+(k+1));b.onclick=function(){go(k,1)};dots.appendChild(b)})(k)}
function w(){return c[0].offsetWidth+24}
function ui(){[].forEach.call(dots.children,function(b,k){b.className=k===i?"on":""});pb.style.transition="none";pb.style.width="0";void pb.offsetWidth;if(t){pb.style.transition="width "+D+"ms linear";pb.style.width="100%"}}
function stop(){clearInterval(t);t=0;ui()}
function run(){if(still)return;clearInterval(t);t=setInterval(function(){go(i+1)},D);ui()}
function go(k,u){i=(k+n)%n;p.scrollTo({left:i*w(),behavior:"smooth"});ui();if(u)run()}
document.getElementById("pv").onclick=function(){go(i-1,1)};document.getElementById("nx").onclick=function(){go(i+1,1)};
p.addEventListener("scroll",function(){clearTimeout(to);to=setTimeout(function(){var j=Math.round(p.scrollLeft/w());if(j!==i){i=j;ui()}},140)});
p.onmouseenter=stop;p.onmouseleave=run;p.addEventListener("touchstart",stop,{passive:true});p.addEventListener("touchend",run,{passive:true});
window.addEventListener("resize",function(){p.scrollTo({left:i*w()})});
new IntersectionObserver(function(es){es[0].isIntersecting?run():stop()},{threshold:.3}).observe(p);ui()})();
document.querySelectorAll(".tabs button").forEach(function(b,k){b.onclick=function(){var pj=b.closest(".pj"),im=pj.querySelectorAll(".shot img"),bs=pj.querySelectorAll(".tabs button"),j=[].indexOf.call(bs,b);im.forEach(function(x,q){x.className=q===j?"on":""});bs.forEach(function(x,q){x.className=q===j?"on":""})}});
var lb=document.createElement("div");lb.id="lb";lb.innerHTML="<img alt=''>";document.body.appendChild(lb);
document.querySelectorAll(".shot img").forEach(function(x){x.onclick=function(){lb.firstChild.src=x.src;lb.firstChild.alt=x.alt;lb.className="on"}});
lb.onclick=function(){lb.className=""};document.addEventListener("keydown",function(e){if(e.key==="Escape")lb.className=""});

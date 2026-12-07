(function(){var U="sg2403gupta",SKIP={"sg2403gupta":1,"shubham-gupta-portfolio":1,"telecom-customer-churn-analysis":1,"recruitment-workforce-mis-excel":1,"globalstore-sales-profitability-analytics":1};
var g=document.getElementById("ghg"),mb=document.getElementById("ghmore");if(mb&&g)mb.onclick=function(){var c=g.classList.toggle("col");mb.textContent=c?"Show more projects ↓":"Show fewer ↑"};if(!g||!window.fetch)return;
fetch("https://api.github.com/users/"+U+"/repos?per_page=100&sort=pushed").then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(a){
var l=a.filter(function(r){return !r.fork&&!SKIP[String(r.name).toLowerCase()]&&String(r.html_url).indexOf("https://")===0});
if(!l.length)return;g.textContent="";
l.forEach(function(r){var c=document.createElement("a");c.className="cs gh";c.href=r.html_url;c.target="_blank";c.rel="noopener";
var b=document.createElement("b");b.textContent=String(r.name).replace(/[-_]+/g," ");c.appendChild(b);
if(r.description){var p=document.createElement("p");p.textContent=r.description;c.appendChild(p)}
var m=document.createElement("small");m.textContent="Updated "+new Date(r.pushed_at).toLocaleDateString("en",{month:"short",year:"numeric"})+" ↗";c.appendChild(m);g.appendChild(c)});
if(mb)mb.style.display=l.length>4?"":"none";var sp=document.getElementById("stp");if(sp){var o=+sp.dataset.n,dn=+sp.textContent>=o;sp.dataset.n=l.length+3;if(dn)sp.textContent=l.length+3}var s=document.getElementById("ghsub");if(s)s.textContent="Live from GitHub, newest first."}).catch(function(){})})();

const base={pieces:0,sante:100,max:100,force:1,maisons:0,sauves:0};
let s={...base};
try{s={...base,...JSON.parse(localStorage.getItem('chasseur'))}}catch(e){}
const $=id=>document.getElementById(id);
function save(){try{localStorage.setItem('chasseur',JSON.stringify(s))}catch(e){}}
function stats(){if($('stats'))$('stats').textContent=`Santé ${Math.ceil(s.sante)}/${s.max} | Pièces ${s.pieces} | Force ${s.force} | Maisons ${s.maisons} | Sauvés ${s.sauves}`}
function achat(id,prix,effet){const b=$(id);if(!b)return;b.onclick=()=>{
  if(s.pieces<prix){$('message').textContent='Pas assez de pièces.';return}
  s.pieces-=prix;effet();save();stats();$('message').textContent='Réussi !'}}
achat('maison',30,()=>s.maisons++);
achat('force',20,()=>s.force++);
achat('refuge',25,()=>{s.max+=20;s.sante+=20});
achat('viande',10,()=>s.sante=Math.min(s.max,s.sante+30));
achat('villageois',40,()=>s.sauves++);
if($('jouer'))$('jouer').onclick=()=>location.href='dashboard.html';
stats();
const c=$('jeu');
if(c){
  const g=c.getContext('2d'),im=n=>{const i=new Image();i.src=`../images/image${n}.png`;return i};
  const I=[0,1,2,3,4,5,6,7,8,9,10].map(n=>n&&im(n));
  const h={x:180,y:210},but={x:180,y:210};
  const spawn=()=>({x:Math.random()*360,y:Math.random()<.5?-30:450,vie:3,type:Math.random()<.7?3:6});
  let ennemis=[spawn()],t=0;
  c.onpointerdown=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*360/r.width,y=(e.clientY-r.top)*420/r.height;
    const m=ennemis.find(d=>Math.hypot(d.x-x,d.y-y)<35&&Math.hypot(d.x-h.x,d.y-h.y)<90);
    if(m){m.vie-=s.force;if(m.vie<=0){s.pieces+=10;ennemis.splice(ennemis.indexOf(m),1);save()}}
    else{but.x=x;but.y=y}};
  const pose=(n,x,y,w=48)=>g.drawImage(I[n],x-w/2,y-w/2,w,w);
  function va(o,b,v){const d=Math.hypot(b.x-o.x,b.y-o.y);if(d>v){o.x+=(b.x-o.x)/d*v;o.y+=(b.y-o.y)/d*v}}
  setInterval(()=>{
    va(h,but,3);
    if(++t%100==0&&ennemis.length<5)ennemis.push(spawn());
    for(const d of ennemis){va(d,h,.8);if(Math.hypot(d.x-h.x,d.y-h.y)<30)s.sante-=.2}
    if(s.sante<=0){s.sante=s.max;ennemis=[];but.x=h.x=180;but.y=h.y=210;$('message').textContent='Tu es tombé... recommence !';save()}
    if(t%50==0)save();
    g.clearRect(0,0,360,420);
    [[40,60],[320,90],[50,360],[310,350]].forEach(p=>pose(4,...p,70));
    pose(2,180,50,70);
    for(let i=0;i<Math.min(s.maisons,5);i++)pose(10,60+i*60,400,44);
    pose(1,h.x,h.y);ennemis.forEach(d=>pose(d.type,d.x,d.y));stats();
  },30);
}

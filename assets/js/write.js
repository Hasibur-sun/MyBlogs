const $=s=>document.querySelector(s), f=$('#f'), frame=$('#p'), KEY='blog-draft';
const val=n=>(f.elements[n].value||'').trim();
const slugify=t=>t.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f'’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,70).replace(/-+$/,'');
let fontChosen=false;

const slug=()=>val('slug')||slugify(val('title'));
const link=()=>BLOG.base+(slug()||'your-post')+'/';
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const tags=()=>val('tags').split(',').map(t=>t.trim()).filter(Boolean);
const imgSrc=v=>!v?'':v.includes('://')?v:BLOG.img+v;

function postText(){
  const q=JSON.stringify, L=['---','title: '+q(val('title')),'summary: '+q(val('summary')),'look: '+val('look'),'font: '+val('font')];
  if(tags().length) L.push('tags: ['+tags().map(q).join(', ')+']');
  if(val('image')) L.push('image: '+q(val('image')),'image_alt: '+q(val('image_alt')));
  return L.join('\n')+'\n---\n\n'+f.elements.body.value.trim()+'\n';
}

function render(){
  const d=frame.contentDocument, main=d&&d.querySelector('#text');
  $('#link').textContent=link();
  if(!main) return;
  const look=val('look');
  d.body.className=`look-${look} font-${val('font')}`;
  d.querySelector('h1').textContent=val('title')||'Your title';
  d.querySelector('.summary').textContent=val('summary');
  d.querySelector('.tags').textContent=tags().join(', ');
  const lead=d.querySelector('.lead'), img=lead.querySelector('img'), src=imgSrc(val('image'));
  if(img.getAttribute('src')!==src) img.setAttribute('src',src);
  img.alt=val('image_alt');
  lead.hidden=!src;
  lead.remove();
  main.innerHTML=marked.parse(f.elements.body.value||'Your article will appear here as you write.');
  if(look==='editorial'){
    // same placement rule as the published page
    const kids=[...main.children]; let end=kids.findIndex(k=>k.tagName==='H2'); if(end<0) end=kids.length;
    const open=kids.slice(0,end), words=open.map(k=>k.textContent).join(' ').split(/\s+/).length;
    let at=Math.floor((open.length+1)*.6);
    if(at<1||words<170||open.some(k=>k.tagName!=='P')) at=end;
    main.insertBefore(lead,kids[at]||null);
  } else main.before(lead);
}

function save(){
  const o={}; for(const n of ['title','summary','tags','image','image_alt','body','slug','look','font']) o[n]=f.elements[n].value;
  o.fontChosen=fontChosen;
  try{localStorage.setItem(KEY,JSON.stringify(o));$('#saved').textContent='Draft saved in this browser'}catch{}
}
function load(){
  try{const o=JSON.parse(localStorage.getItem(KEY)||'null'); if(!o) return;
    fontChosen=o.fontChosen; for(const n in o) if(f.elements[n]) f.elements[n].value=o[n];
  }catch{}
}
let t; f.addEventListener('input',e=>{
  if(e.target.name==='font') fontChosen=true;
  if(e.target.name==='look'&&!fontChosen) f.elements.font.value=e.target.dataset.font;
  render(); clearTimeout(t); t=setTimeout(save,400);
});
document.querySelectorAll('[data-w]').forEach(b=>b.addEventListener('click',()=>{
  const a=f.elements.body,s=a.selectionStart,e=a.selectionEnd,sel=a.value.slice(s,e),w=b.dataset.w;
  let out,pos;
  if(w.includes('|')){const [x,y]=w.split('|');out=x+sel+y;pos=s+x.length+sel.length}
  else{const pre=s===0||a.value.slice(0,s).endsWith('\n\n')?'':a.value[s-1]==='\n'?'\n':'\n\n';out=pre+w+sel;pos=s+out.length}
  a.setRangeText(out,s,e,'end');a.focus();a.setSelectionRange(pos,pos);a.dispatchEvent(new Event('input',{bubbles:true}));
}));
async function copy(text,done){
  try{await navigator.clipboard.writeText(text);$('#note').textContent=done;return true}
  catch{$('#note').textContent='Your browser blocked copying. Allow clipboard access and try again.';return false}
}
const ready=()=>{
  const el=f.elements.slug; el.setCustomValidity('');
  if(!val('title')) return f.reportValidity();
  if(!slug()) el.setCustomValidity('Type a short link name in English letters, like my-first-post');
  else if(BLOG.taken.includes(slug())) el.setCustomValidity('This name is used by the site itself. Pick another.');
  return f.reportValidity();
};
f.elements.slug.addEventListener('input',e=>e.target.setCustomValidity(''));
$('#copylink').onclick=()=>ready()&&copy(link(),'Link copied. It works once the post is published.');
$('#copypost').onclick=()=>ready()&&copy(postText(),'Post text copied.');
f.addEventListener('submit',async e=>{
  e.preventDefault(); if(!ready()) return;
  const text=postText(), base=`https://github.com/${BLOG.repo}/new/main?filename=${encodeURIComponent(`_posts/${today()}-${slug()}.md`)}`;
  const full=base+'&value='+encodeURIComponent(text), fits=full.length<7000;
  const win=window.open('about:blank','_blank');
  const ok=await copy(text,fits?'GitHub is open with your post filled in. Press Commit changes there. If the box is empty, paste: the text is already copied.':'GitHub is open. This post is long, so paste it into the big box there (it is already copied), then press Commit changes.');
  if(!ok&&!fits) $('#note').textContent='Press Copy post text, then paste it into the big box on GitHub.';
  const url=fits?full:base; if(win){win.opener=null;win.location=url}else location.href=url;
});
$('#clear').onclick=()=>{if(confirm('Clear everything you have typed here? Published posts are not affected.')){try{localStorage.removeItem(KEY)}catch{} fontChosen=false;f.reset();render();$('#saved').textContent=''}};
function fit(){
  const phone=$('[data-size=phone]').getAttribute('aria-pressed')==='true', st=$('.stage'), w=phone?390:1240, k=Math.min(1,st.clientWidth/w);
  Object.assign(frame.style,{width:w+'px',height:st.clientHeight/k+'px',transform:`scale(${k})`,marginLeft:Math.max(0,(st.clientWidth-w*k)/2)+'px'});
}
document.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-size]').forEach(x=>x.setAttribute('aria-pressed',x===b));fit()});
addEventListener('resize',fit); frame.addEventListener('load',render); load(); fit(); render();

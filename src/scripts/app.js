const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const links=[...document.querySelectorAll('nav [data-lesson]')];
const ids=links.map(a=>a.dataset.lesson);
function doneList(){const stored=read('db-lab-done',[]);return Array.isArray(stored)?[...new Set(stored.filter(id=>ids.includes(id)))]:[]}
function progress(){const done=doneList();const el=document.querySelector('#progress');if(el)el.textContent='Tiến độ: '+done.length+'/'+ids.length+' bài';const fill=document.querySelector('#progress-fill');if(fill)fill.style.width=(ids.length?100*done.length/ids.length:0)+'%';links.forEach(a=>{a.querySelector('[data-done]').textContent=done.includes(a.dataset.lesson)?'✓':''});document.querySelectorAll('[data-complete]').forEach(b=>{const checked=done.includes(b.dataset.complete);b.textContent=checked?'✓ Đã học (bấm để bỏ đánh dấu)':'Đánh dấu đã học';b.setAttribute('aria-pressed',String(checked))})}
document.documentElement.classList.toggle('light',Boolean(read('db-lab-light',false)));
document.querySelector('#theme')?.addEventListener('click',()=>save('db-lab-light',document.documentElement.classList.toggle('light')));
document.querySelectorAll('[data-complete]').forEach(b=>b.addEventListener('click',()=>{const d=new Set(doneList());d.has(b.dataset.complete)?d.delete(b.dataset.complete):d.add(b.dataset.complete);save('db-lab-done',[...d]);progress()}));progress();
document.querySelectorAll('.quiz').forEach(q=>q.addEventListener('change',e=>{if(e.target.type!=='radio')return;const ok=e.target.value===q.dataset.correct;const out=q.querySelector('output');out.textContent=(ok?'Chính xác! ':'Chưa đúng. ')+q.dataset.why;out.classList.toggle('wrong',!ok)}));
document.querySelectorAll('pre').forEach(p=>{const b=document.createElement('button');b.type='button';b.textContent='Sao chép code';p.before(b);b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(p.innerText);b.textContent='Đã sao chép'}catch{b.textContent='Hãy chọn và sao chép thủ công'}})});
const toc=document.querySelector('#toc-links');if(toc){document.querySelectorAll('main section').forEach((s,i)=>{const h=s.querySelector('h2');if(!h)return;s.id ||= 'section-'+(i+1);const a=document.createElement('a');a.href='#'+s.id;a.textContent=h.textContent;toc.append(a)})}

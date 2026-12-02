
// Mobile menu
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
if(toggle){toggle.addEventListener('click',()=>{const o=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',o)});}

// Library search + subject filter
const search=document.getElementById('search'),subject=document.getElementById('subject');
function filterLibrary(){
  const q=(search.value||'').toLowerCase(),s=subject.value;let shown=0;
  document.querySelectorAll('#libTable tbody tr').forEach(r=>{
    const ok=r.textContent.toLowerCase().includes(q)&&(!s||r.dataset.cat===s);
    r.style.display=ok?'':'none';if(ok)shown++;});
  document.getElementById('noResults').hidden=shown>0;
}
if(search){search.addEventListener('input',filterLibrary);subject.addEventListener('change',filterLibrary);}

// Student quiz
const quiz=document.getElementById('quiz');
if(quiz){quiz.addEventListener('submit',e=>{e.preventDefault();
  const ans={q1:'b',q2:'a',q3:'b'};let score=0;
  for(const k in ans){const c=quiz.querySelector(`input[name="${k}"]:checked`);if(c&&c.value===ans[k])score++;}
  const out=document.getElementById('quizResult');
  out.textContent=`You scored ${score} out of 3. `+(score===3?'Excellent work!':'Review the video and try again.');
  out.className='result '+(score===3?'ok':'bad');});}

// Contact form validation
const form=document.getElementById('contactForm');
if(form){form.addEventListener('submit',e=>{e.preventDefault();
  let valid=true;
  ['fullName','role','topic','message'].forEach(id=>{
    const el=form.elements[id],err=form.querySelector(`[data-for="${id}"]`);
    if(!el.value.trim()){err.textContent='This field is required.';valid=false;}else err.textContent='';});
  const st=document.getElementById('formStatus');
  if(valid){
    // Demo only: a real portal would send this to a server. Here it is kept in the browser.
    try{const all=JSON.parse(localStorage.getItem('hubMessages')||'[]');
      all.push({name:form.fullName.value,role:form.role.value,topic:form.topic.value,message:form.message.value,date:new Date().toISOString()});
      localStorage.setItem('hubMessages',JSON.stringify(all));}catch(_){}
    st.textContent=`Thank you, ${form.fullName.value}. Your message has been submitted.`;st.className='result ok';form.reset();
  }else{st.textContent='Please correct the highlighted fields.';st.className='result bad';}
});}

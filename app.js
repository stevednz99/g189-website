(function(){
  var t=document.querySelector('.nav__toggle'),l=document.getElementById('navlinks');
  t.addEventListener('click',function(){var o=l.classList.toggle('open');t.setAttribute('aria-expanded',o)});
  l.addEventListener('click',function(e){if(e.target.tagName==='A'){l.classList.remove('open');t.setAttribute('aria-expanded','false')}});

  var sel=document.getElementById('optionSelect');
  document.querySelectorAll('[data-option]').forEach(function(b){
    b.addEventListener('click',function(){sel.value=b.getAttribute('data-option')});
  });

  var f=document.getElementById('enquiryForm'),err=document.getElementById('formErr'),ok=document.getElementById('formOk');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var n=f.name.value.trim(),em=f.email.value.trim(),valid=true;
    f.name.setAttribute('aria-invalid',!n);
    var emOk=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em);
    f.email.setAttribute('aria-invalid',!emOk);
    if(!n||!emOk){err.hidden=false;ok.hidden=true;(n?f.email:f.name).focus();return}
    err.hidden=true;
    var body='Name: '+n+'\nEmail: '+em+'\nPhone: '+f.phone.value+'\nCompany: '+f.company.value+'\nCourse option: '+f.option.value+'\nDelivery: '+f.delivery.value+'\nLocation: '+f.location.value+'\nNumber of people: '+f.people.value+'\n\n'+f.message.value;
    var href='mailto:info@g189.com.au?subject='+encodeURIComponent('G189 enquiry – '+f.option.value)+'&body='+encodeURIComponent(body);
    ok.hidden=false;
    try{window.top.location.href=href}catch(x){window.location.href=href}
  });
  document.getElementById('yr').textContent=new Date().getFullYear();
})();

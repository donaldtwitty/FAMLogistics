const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
  navigation.classList.toggle('open', !open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
}));
document.addEventListener('keydown', e => {
  if(e.key==='Escape' && navigation.classList.contains('open')) {
    navigation.classList.remove('open');
    menu.setAttribute('aria-expanded','false');
    menu.focus();
  }
});
document.querySelector('.print-button').addEventListener('click',()=>{
  document.body.classList.add('print-capability');
  window.print();
  document.body.classList.remove('print-capability');
});
document.querySelector('#quote-form').addEventListener('submit',e=>{
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const subject = 'Medical courier quote request: '+data.get('service');
  const body = ['Hello FAM Logistics,','', 'I would like to discuss a quote for medical courier services.','','Name: '+data.get('name'),'Organization: '+(data.get('organization')||'Not provided'),'Email: '+data.get('email'),'Service: '+data.get('service'),'','Delivery needs:',data.get('details'),'','Thank you.'].join('\n');
  document.querySelector('.form-feedback').hidden=false;
  window.location.href='mailto:info@famlogistics.us?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
});
document.querySelector('#year').textContent=new Date().getFullYear();

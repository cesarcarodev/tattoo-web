function goTo(id){document.getElementById(id).scrollIntoView({behavior:'smooth'});}
function toggleMenu(){
  document.getElementById('ham').classList.toggle('open');
  document.getElementById('mobile-menu').classList.toggle('open');
}
function enviarCita(){
  const n=document.getElementById('res-nombre').value;
  const t=document.getElementById('res-tel').value;
  const f=document.getElementById('res-fecha').value;
  if(!n||!t||!f){alert('Completa nombre, teléfono y fecha.');return;}
  document.getElementById('success-msg').style.display='block';
  document.querySelector('.btn-submit').style.display='none';
}

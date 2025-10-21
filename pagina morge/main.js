document.addEventListener('DOMContentLoaded',()=>{
  // Año dinámico en el footer
  document.getElementById('year').textContent=new Date().getFullYear();

  // Botón leer más en noticias
  document.querySelectorAll('.more').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const body=btn.nextElementSibling;
      const open=btn.getAttribute('aria-expanded')==='true';
      btn.setAttribute('aria-expanded',!open);
      body.hidden=open;
      btn.textContent=open?'Leer más':'Cerrar';
    });
  });

  // Validación simple del formulario
  const form=document.getElementById('contact-form');
  const status=document.getElementById('form-status');
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const name=form.name.value.trim(),
          email=form.email.value.trim(),
          msg=form.message.value.trim();
    if(!name||!email||!msg){
      status.textContent='Por favor completa todos los campos.';
      return;
    }
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){
      status.textContent='Correo inválido.';
      return;
    }
    status.textContent='Mensaje enviado (demo).';
    form.reset();
  });
});

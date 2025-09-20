document.addEventListener('DOMContentLoaded', function(){
  // nav toggles
  var toggle = document.getElementById('nav-toggle');
  var toggle2 = document.getElementById('nav-toggle-2');
  var toggle3 = document.getElementById('nav-toggle-3');
  function toggleNav(){
    var nav = document.getElementById('main-nav');
    if(nav.style.display === 'block') nav.style.display = '';
    else nav.style.display = 'block';
  }
  if(toggle) toggle.addEventListener('click', toggleNav);
  if(toggle2) toggle2.addEventListener('click', toggleNav);
  if(toggle3) toggle3.addEventListener('click', toggleNav);

  // simple contact form handler — local only (no server)
  function handleForm(id, resultId){
    var form = document.getElementById(id);
    if(!form) return;
    var result = document.getElementById(resultId);
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var data = new FormData(form);
      var name = data.get('name') || 'Friend';
      // show a friendly message — in a real site you'd POST to an API
      result.textContent = 'Thanks, ' + name + '! Message received.';
      form.reset();
      setTimeout(function(){ result.textContent = ''; }, 4000);
    });
  }

  handleForm('contact-form','contact-result');
  handleForm('contact-form-2','contact-result-2');
  handleForm('contact-form-3','contact-result-3');
});

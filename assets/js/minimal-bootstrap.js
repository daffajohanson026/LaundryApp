// Minimal JS to replace Bootstrap bundle features used in the app
(function(){
  function onReady(fn){ if(document.readyState!='loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  onReady(function(){
    document.body.addEventListener('click', function(e){
      var t = e.target;
      // collapse toggles
      var collapseToggle = t.closest('[data-toggle="collapse"]');
      if(collapseToggle){
        e.preventDefault();
        var sel = collapseToggle.getAttribute('data-target') || collapseToggle.getAttribute('href');
        if(sel){
          try{
            var el = document.querySelector(sel);
            if(el){ el.classList.toggle('show'); }
          }catch(err){}
        }
        return;
      }
      // modal open
      var modalToggle = t.closest('[data-toggle="modal"]');
      if(modalToggle){
        e.preventDefault();
        var sel = modalToggle.getAttribute('data-target') || modalToggle.getAttribute('href');
        if(sel){
          var modal = document.querySelector(sel);
          if(modal){ showModal(modal); }
        }
        return;
      }
      // dismiss elements (modal, alert)
      var dismiss = t.closest('[data-dismiss]');
      if(dismiss){
        var what = dismiss.getAttribute('data-dismiss');
        if(what=='modal'){
          var modal = t.closest('.modal'); if(modal) hideModal(modal);
        }else if(what=='alert'){
          var alert = t.closest('.alert'); if(alert) alert.parentNode.removeChild(alert);
        }
        return;
      }
    });

    // navbar toggler behavior (target #navbarCollapse used in templates)
    document.body.addEventListener('click', function(e){
      var t = e.target.closest('.navbar-toggler');
      if(!t) return;
      var target = t.getAttribute('data-target');
      if(target){
        var el = document.querySelector(target);
        if(el) el.classList.toggle('show');
      }
    });

    function showModal(modal){
      // create backdrop
      var backdrop = document.createElement('div'); backdrop.className='modal-backdrop';
      document.body.appendChild(backdrop);
      modal.classList.add('show');
      // focus first input
      var input = modal.querySelector('input,button,select,textarea'); if(input) input.focus();
    }
    function hideModal(modal){
      modal.classList.remove('show');
      var backdrop = document.querySelector('.modal-backdrop'); if(backdrop) backdrop.parentNode.removeChild(backdrop);
    }

  });
})();

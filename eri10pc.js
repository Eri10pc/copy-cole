javascript:(function(){
  const allowNormalBehavior = function(e){
    e.stopImmediatePropagation();
    return true;
  };

  /* Array de eventos comumente bloqueados */
  const events = ['copy', 'paste', 'cut', 'contextmenu', 'selectstart', 'dragstart'];

  events.forEach(eventType => {
    document.addEventListener(eventType, allowNormalBehavior, true);
  });

  /* Mensagem no console do DevTools */
  console.log(
    '%cFeito por eri10pc',
    'color:#0ff;background:#111;font-size:18px;font-weight:bold;padding:6px 12px;border-radius:6px;'
  );

  /* Aviso visual rápido na tela (toast) */
  const toast = document.createElement('div');
  toast.textContent = 'Feito por eri10pc';
  toast.style.position = 'fixed';
  toast.style.bottom = '20px';
  toast.style.right = '20px';
  toast.style.zIndex = '2147483647';
  toast.style.background = '#111';
  toast.style.color = '#0ff';
  toast.style.padding = '10px 18px';
  toast.style.borderRadius = '8px';
  toast.style.fontFamily = 'Arial, sans-serif';
  toast.style.fontSize = '14px';
  toast.style.fontWeight = 'bold';
  toast.style.boxShadow = '0 2px 10px rgba(0,0,0,0.4)';
  toast.style.opacity = '0';
  toast.style.transition = 'opacity 0.3s ease';

  document.body.appendChild(toast);
  requestAnimationFrame(() => { toast.style.opacity = '1'; });

  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
})();

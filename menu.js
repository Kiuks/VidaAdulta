// Menú común de VidaAdulta [K 26-11]: cualquier botón con el atributo data-apps (en la barra inferior de cada módulo)
// abre esta hoja para saltar a otro módulo. Módulo nuevo = una línea más en MODULOS.
(function () {
  const actual = (location.pathname.match(/\/(AhorrosTest|Ahorros|Tareas|InversionesTest|Inversiones)\//) || [])[1];
  const enTest = /Test$/i.test(actual || '');
  function verInv() {
    if (actual === 'InversionesTest' || actual === 'Inversiones') return true;
    try {
      if (localStorage.getItem('test-va-inv-v1') || localStorage.getItem('va-inv-v1')) return true;
      const ahT = JSON.parse(localStorage.getItem('test-va-ahorros-v1') || 'null');
      if (ahT && ahT.verAvanzado) return true;
      const ah = JSON.parse(localStorage.getItem('va-ahorros-v1') || 'null');
      if (ah && ah.verAvanzado) return true;
    } catch (e) {}
    return false;
  }
  const MODULOS = [
    { nombre: enTest ? 'AhorrosTest' : 'Ahorros', icono: '💰', ruta: enTest ? 'AhorrosTest' : 'Ahorros' },
    { nombre: 'Tareas', icono: '☑️', ruta: 'Tareas' }
  ];
  if (verInv()) {
    MODULOS.push({ nombre: 'InversionesTest', icono: '📈', ruta: 'InversionesTest' });
  }
  const st = document.createElement('style');
  st.textContent = `#vaMenu{position:fixed;inset:0;background:#0006;display:none;align-items:flex-end;justify-content:center;z-index:1000}
#vaMenu.on{display:flex}
#vaMenu .hoja{background:#fff;width:100%;max-width:560px;border-radius:18px 18px 0 0;padding:14px 14px calc(20px + env(safe-area-inset-bottom));font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
#vaMenu .cab{display:flex;align-items:center;margin-bottom:12px;color:#0c3a6d;font-weight:700;font-size:17px}
#vaMenu .cab span{flex:1}
#vaMenu .cab button{border:0;background:#eef2f7;border-radius:50%;width:34px;height:34px;font-size:16px;color:#0c3a6d}
#vaMenu .rej{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
#vaMenu a{display:flex;flex-direction:column;align-items:center;gap:6px;padding:16px 6px;border-radius:14px;background:#f3f6fa;color:#0c3a6d;text-decoration:none;font-size:15px}
#vaMenu a b{font-size:30px;font-weight:normal}
#vaMenu a.on{outline:2px solid #174d8a;background:#e6effa}`;
  document.head.appendChild(st);
  const m = document.createElement('div');
  m.id = 'vaMenu';
  m.innerHTML = `<div class="hoja"><div class="cab"><span>VidaAdulta</span><button type="button" aria-label="Cerrar">✕</button></div><div class="rej">${
    MODULOS.map(x => `<a href="../${x.ruta}/"${x.ruta === actual ? ' class="on"' : ''}><b>${x.icono}</b>${x.nombre}</a>`).join('')}</div></div>`;
  const montar = () => document.body.appendChild(m);
  if (document.body) montar(); else document.addEventListener('DOMContentLoaded', montar);
  const cerrar = () => m.classList.remove('on');
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('.cab button')) cerrar(); });
  m.addEventListener('click', e => { const a = e.target.closest('a'); if (a && a.classList.contains('on')) { e.preventDefault(); cerrar(); } });
  document.addEventListener('click', e => { if (e.target.closest('[data-apps]')) m.classList.add('on'); });
})();

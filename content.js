// --- Sblocca click destro ---
document.addEventListener('contextmenu', e => e.stopPropagation(), true);
document.oncontextmenu = null;

// --- Sblocca selezione e copia ---
['copy', 'cut', 'paste', 'selectstart', 'mousedown', 'mouseup', 'keydown', 'contextmenu']
.forEach(eventType => {
  document.addEventListener(eventType, e => e.stopPropagation(), true);
});

for (const el of document.querySelectorAll('*')) {
  el.oncopy = el.oncut = el.onpaste = el.onselectstart = el.oncontextmenu = el.onkeydown = null;
  el.style.userSelect = 'text';
  el.style.webkitUserSelect = 'text';
  el.style.msUserSelect = 'text';
}

console.log("✅ Tasto destro, copia e selezione testo riabilitati da estensione Chrome.");


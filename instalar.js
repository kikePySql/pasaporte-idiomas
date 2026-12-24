// el navegador avisa que se puede instalar apenas abre la página: se guarda aquí, antes de que cargue lo demás
window.INSTALAR = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.INSTALAR = e; dispatchEvent(new Event('instalable')); });

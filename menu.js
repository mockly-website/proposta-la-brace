// Piatti: il nome si evidenzia e la foto si apre sotto
document.querySelectorAll('.piatto button').forEach((b) => {
  const foto = document.getElementById(b.getAttribute('aria-controls'));
  const testo = b.querySelector('.vedi-testo');
  b.addEventListener('click', () => {
    const apri = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', apri);
    foto.classList.toggle('su', apri);
    foto.inert = !apri;
    testo.textContent = apri ? 'Chiudi la foto' : 'Vedi il piatto';
  });
});

// Portate: le freccine raccolgono i piatti sotto il titolo e li riaprono
document.querySelectorAll('.portata h2 button').forEach((b) => {
  const lista = document.getElementById(b.getAttribute('aria-controls'));
  b.addEventListener('click', () => {
    const chiudi = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', !chiudi);
    lista.classList.toggle('raccolta', chiudi);
    lista.inert = chiudi;
  });
});

// Arrivando da una foto della pagina principale, il suo piatto è già aperto
const scelto = location.hash && document.querySelector(`.piatto${location.hash} button[aria-expanded=false]`);
if (scelto) scelto.click();

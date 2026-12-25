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
document.querySelectorAll('.portata h3 button').forEach((b) => {
  const lista = document.getElementById(b.getAttribute('aria-controls'));
  b.addEventListener('click', () => {
    const chiudi = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', !chiudi);
    lista.classList.toggle('raccolta', chiudi);
    lista.inert = chiudi;
  });
});

// Indice: si chiude anche toccando fuori dal disco
const indice = document.querySelector('.indice');
document.querySelector('.apri-indice').addEventListener('click', () => indice.showModal());
indice.addEventListener('click', (e) => { if (e.target === indice) indice.close(); });
indice.querySelector('.chiudi').addEventListener('click', () => indice.close());
indice.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => indice.close()));

// Indice: si chiude anche toccando fuori dal disco
const indice = document.querySelector('.indice');
document.querySelector('.apri-indice').addEventListener('click', () => indice.showModal());
indice.addEventListener('click', (e) => { if (e.target === indice) indice.close(); });
indice.querySelector('.chiudi').addEventListener('click', () => indice.close());
indice.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => indice.close()));

// Richiesta di un tavolo: calendario di cinque settimane, poi il messaggio WhatsApp già scritto
const WHATSAPP = '393807410486';
// Da domenica (0) a sabato: orari da confermare con il ristorante
const APERTO = { pranzo: [0, 3, 4, 5, 6], cena: [0, 2, 3, 4, 5, 6] };
const FINE = { pranzo: 15, cena: 23 };
const SETTIMANE = 5;
const modulo = document.querySelector('.richiesta');
const calendario = modulo.querySelector('.calendario');
const pasto = modulo.querySelector('.pasto');
const riepilogo = modulo.querySelector('.riepilogo');
const ora = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Rome' }));
const oggi = new Date(ora.getFullYear(), ora.getMonth(), ora.getDate());
const scrivi = (d, opzioni) => d.toLocaleDateString('it-IT', opzioni);
const maiuscola = (t) => t[0].toUpperCase() + t.slice(1);
const pastiDi = (d) => Object.keys(APERTO).filter((p) => APERTO[p].includes(d.getDay()) && d >= oggi && (d > oggi || ora.getHours() < FINE[p]));

const lunedi = new Date(oggi.getFullYear(), oggi.getMonth(), oggi.getDate() - ((oggi.getDay() + 6) % 7));
if (oggi.getDay() === 0 && !pastiDi(oggi).length) lunedi.setDate(lunedi.getDate() + 7);
let meseScritto = -1;
for (let i = 0; i < SETTIMANE * 7; i += 1) {
  const d = new Date(lunedi.getFullYear(), lunedi.getMonth(), lunedi.getDate() + i);
  const pasti = pastiDi(d);
  const cella = document.createElement(pasti.length ? 'label' : 'div');
  if (d >= oggi) {
    const giorno = scrivi(d, { weekday: 'long', day: 'numeric', month: 'long' });
    const mese = d.getMonth() !== meseScritto ? `<small>${scrivi(d, { month: 'short' })}</small>` : '';
    meseScritto = d.getMonth();
    cella.innerHTML = pasti.length
      ? `<input type="radio" name="giorno" value="${giorno}" data-pasti="${pasti}" aria-label="${giorno}"><span>${d.getDate()}</span>${mese}`
      : `<span>${d.getDate()}</span>${mese}`;
    if (!pasti.length) cella.className = 'no';
  }
  calendario.append(cella);
}
modulo.hidden = false;

let persone = 2;
const quanti = () => (persone === 1 ? '1 persona' : `${persone} persone`);
const meno = modulo.querySelector('.meno');
const piu = modulo.querySelector('.piu');
function cambia(di) {
  persone += di;
  modulo.querySelector('output').textContent = quanti();
  meno.disabled = persone === 1;
  piu.disabled = persone === 20;
  aggiorna();
}
meno.addEventListener('click', () => cambia(-1));
piu.addEventListener('click', () => cambia(1));

function leggi() {
  const f = new FormData(modulo);
  return { giorno: f.get('giorno'), pasto: f.get('pasto'), nome: f.get('nome').trim(), note: f.get('note').trim() };
}
function aggiorna() {
  const r = leggi();
  riepilogo.textContent = r.giorno && r.pasto ? `${maiuscola(r.giorno)}, a ${r.pasto}, ${quanti()}` : '';
}
calendario.addEventListener('change', (e) => {
  const pasti = e.target.dataset.pasti.split(',');
  pasto.hidden = false;
  pasto.querySelector('legend').textContent = maiuscola(e.target.value);
  pasto.querySelectorAll('input').forEach((p) => {
    const si = pasti.includes(p.value);
    p.closest('label').hidden = !si;
    if (!si) p.checked = false;
    if (pasti.length === 1 && si) p.checked = true;
  });
});
modulo.addEventListener('input', aggiorna);
modulo.addEventListener('change', aggiorna);
modulo.addEventListener('submit', (e) => {
  e.preventDefault();
  const r = leggi();
  const manca = [[r.giorno, 'Scegli il giorno', '[name=giorno]'], [r.pasto, 'Scegli pranzo o cena', '[name=pasto]'], [r.nome, 'Scrivi il nome', '#nome']].find((m) => !m[0]);
  if (manca) {
    riepilogo.textContent = manca[1];
    const campo = modulo.querySelector(manca[2]);
    campo.focus({ preventScroll: true });
    (campo.closest('fieldset') || campo.closest('.campo')).scrollIntoView({ block: 'center' });
    return;
  }
  const testo = ['Buongiorno, vorrei prenotare un tavolo a La Brace.', `Quando: ${r.giorno}, a ${r.pasto}`, `Persone: ${persone}`, `Nome: ${r.nome}`, r.note && `Note: ${r.note}`, 'Mi confermate se c\'è posto?'].filter(Boolean).join('\n');
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(testo)}`, '_blank', 'noopener');
});

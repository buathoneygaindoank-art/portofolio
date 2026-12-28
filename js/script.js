const GOATCOUNTER_CODE = ''; // isi kode situs GoatCounter Anda, mis. 'shandyvf'
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
$('#year').textContent = new Date().getFullYear();
const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => {
  e.target.style.transitionDelay = i * 90 + 'ms'; e.target.classList.add('in'); io.unobserve(e.target);
}), { threshold: .1 });
$$('.rise,.clip').forEach(el => io.observe(el));
const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting &&
  $$('#links a').forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id))), { rootMargin: '-45% 0px -50%' });
$$('main section').forEach(s => spy.observe(s));
const menu = $('#menu'), links = $('#links');
const setMenu = o => { links.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); };
menu.onclick = () => setMenu(!links.classList.contains('open'));
links.onclick = () => setMenu(false);
const box = $('#box');
$$('.certs button').forEach(b => b.onclick = () => {
  const i = b.querySelector('img'), big = box.querySelector('img');
  big.src = i.src; big.alt = i.alt; box.showModal();
});
box.onclick = e => e.target === box && box.close();
if (GOATCOUNTER_CODE) {
  const base = `https://${GOATCOUNTER_CODE}.goatcounter.com`;
  const s = document.createElement('script');
  s.async = true; s.src = 'https://gc.zgo.at/count.js'; s.dataset.goatcounter = base + '/count';
  document.body.append(s);
  fetch(base + '/counter/TOTAL.json').then(r => r.ok ? r.json() : Promise.reject())
    .then(d => { $('#visits').textContent = `Visits: ${d.count}`; $('#visits').hidden = false; }).catch(() => {});
}
// Pengunjung bulan berjalan: hitungan dimulai dari tanggal 1, jadi otomatis "reset" tiap bulan
if (GOATCOUNTER_CODE) {
  const now = new Date();
  const start = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
  const label = now.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  fetch(`https://${GOATCOUNTER_CODE}.goatcounter.com/counter/TOTAL.json?start=${start}`)
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(d => { $('#month').textContent = `Visitors in ${label}: ${d.count}`; })
    .catch(() => {});
}

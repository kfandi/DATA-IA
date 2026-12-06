// 1. On récupère le bouton
const bouton = document.getElementById('lang');

// 2. On réagit au clic
bouton.addEventListener('click', () => {
  // 3. La balise <html>
  const page = document.documentElement;

  // 4. On bascule entre français et anglais
  page.lang = page.lang === 'fr' ? 'en' : 'fr';

  // 5. Le bouton affiche l'autre langue
  bouton.textContent = page.lang === 'fr' ? 'EN' : 'FR';
});
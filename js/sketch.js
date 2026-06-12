// Toont de gekozen pagina en verbergt de rest.
// "name" komt overeen met het deel achter "page-" in de id, bv. showPage('project-1')
function showPage(name) {
  // Alle pagina's verbergen...
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // ...en alleen de gekozen pagina tonen
  const el = document.getElementById('page-' + name);
  if (el) {
    el.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' }); // start altijd bovenaan
  }

  // Nav-item markeren als actief, afhankelijk van welke pagina getoond wordt
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));

  if (name === 'home')  document.getElementById('nav-work').classList.add('active');
  if (name === 'about') document.getElementById('nav-about').classList.add('active');

  // Alle vier projectpagina's vallen onder "Work" in de navigatie
  if (name === 'project-1' || name === 'project-2' || name === 'project-3' || name === 'project-4') {
    document.getElementById('nav-work').classList.add('active');
  }
}

// Springt naar de about-pagina en scrollt direct door naar het contactblok
// (gebruikt door de "Contact" link in de nav en de contact-knop op de homepage)
function scrollToContact() {
  showPage('about');
  setTimeout(() => {
    const el = document.getElementById('contact-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 50); // korte delay zodat de pagina eerst zichtbaar is voordat er gescrold wordt
}
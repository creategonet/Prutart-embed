<div translate="no">
<div class="navbar-search">
  <!-- Iconița Mobile -->
  <button class="search-icon-mobile" onclick="openMobileSearch()">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.35-4.35"></path>
    </svg>
  </button>
  
  <!-- Desktop Search -->
  <div class="search-desktop">
    <input type="text" id="navSearchInput" placeholder="Caută..." />
    <button onclick="performSearch()">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <path d="m21 21-4.35-4.35"></path>
      </svg>
    </button>
  </div>
</div>

<!-- Overlay Mobile -->
<div id="mobileSearchOverlay" class="mobile-search-overlay">
  <div class="mobile-search-header">
    <input type="text" id="mobileSearchInput" placeholder="Caută..." />
    <button class="close-search" onclick="closeMobileSearch()">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </button>
  </div>
  <div id="mobileSearchResults" class="mobile-search-results"></div>
</div>

<div id="searchDropdown" class="search-dropdown"></div>

<style>
@import url('https://fonts.googleapis.com/css2?family=Platypi:wght@400;600;700&display=swap');

.navbar-search {
  display: inline-flex;
  align-items: center;
  font-family: 'Platypi', serif;
  vertical-align: middle;
}

/* STILURI MOBILE */
.search-icon-mobile {
  display: none;
  background-color: #e95b19; 
  border: none;
  cursor: pointer;
  color: white;
  
  /* Dimensiuni mici, aproape identice cu hamburger-ul */
  width: 22px; 
  height: 22px;
  
  align-items: center;
  justify-content: center;
  border-radius: 3px;
  margin-left: 10px;
  padding: 0;
  transition: background-color 0.3s;
}

.search-icon-mobile:hover {
  background-color: #d14d15;
}

.search-icon-mobile svg {
  display: block;
  width: 12px;
  height: 12px;
}

/* STILURI DESKTOP */
.search-desktop {
  display: flex;
  align-items: center;
  gap: 5px;
}

.search-desktop svg {
  width: 18px;
  height: 18px;
}

#navSearchInput {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  width: 200px; /* Lățime fixă */
  transition: border-color 0.3s;
  font-family: 'Platypi', serif;
}

#navSearchInput:focus {
  outline: none;
  border-color: #e95b19;
}

.search-desktop button {
  padding: 8px 12px;
  background: #e95b19;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s;
}

.search-desktop button:hover {
  background: #d14d15;
}

/* DROPDOWN & OVERLAY */
.search-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  max-width: 400px;
  width: 100%;
  max-height: 400px;
  overflow-y: auto;
  display: none;
  z-index: 9999;
  margin-top: 10px;
  font-family: 'Platypi', serif;
}

.search-dropdown.active {
  display: block;
}

.search-result-item {
  padding: 12px 16px;
  border-bottom: 1px solid #eee;
  cursor: pointer;
  transition: background 0.2s;
}

.search-result-item:hover {
  background: #fff5f0;
}

.search-result-item h4 {
  margin: 0 0 5px 0;
  font-size: 16px;
  font-weight: 600;
  color: #e95b19;
  font-family: 'Platypi', serif;
}

.search-result-item p {
  margin: 0;
  font-size: 13px;
  color: #666;
  font-family: 'Platypi', serif;
}

.search-result-item p strong {
  color: #e95b19;
  font-weight: 600;
}

.no-results {
  padding: 20px;
  text-align: center;
  color: #999;
  font-family: 'Platypi', serif;
}

/* Overlay Mobile */
.mobile-search-overlay {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: white;
  z-index: 99999;
  overflow-y: auto;
  font-family: 'Platypi', serif;
}

.mobile-search-overlay.active {
  display: block;
}

.mobile-search-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px;
  border-bottom: 2px solid #e95b19;
  position: sticky;
  top: 0;
  background: white;
  z-index: 10;
}

#mobileSearchInput {
  flex: 1;
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  font-family: 'Platypi', serif;
}

#mobileSearchInput:focus {
  outline: none;
  border-color: #e95b19;
}

.close-search {
  background: transparent;
  color: #e95b19;
  border: none;
  padding: 5px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-search svg {
  width: 24px;
  height: 24px;
  display: block;
}

.mobile-search-results {
  padding: 10px;
}

.mobile-search-results .search-result-item {
  border: 1px solid #eee;
  border-radius: 4px;
  margin-bottom: 10px;
  padding: 15px;
}

/* RESPONSIVE */
@media (max-width: 767px) {
  .search-icon-mobile {
    display: flex;
  }
  
  .search-desktop {
    display: none;
  }
  
  .search-dropdown {
    display: none !important;
  }
}
</style>

<script>
document.addEventListener('DOMContentLoaded', function() {
    const embeds = document.querySelectorAll('.brz-embed-content');
    embeds.forEach(el => {
      el.setAttribute('translate', 'no');
      el.classList.add('notranslate');
    });
  });
  
const sitePages = [
  // Pagini Generale
  { title: "Muzeul de Istorie și Etnografie Ungheni", url: "/muzeul-de-istorie-si-etnografie-ungheni", content: "Muzeul de Istorie și Etnografie Ungheni" },
  { title: "Egalitate de șanse și nediscriminare, Iași", url: "/egalitate-de-sanse-si-nediscriminare-iasi", content: "Egalitate de șanse și nediscriminare, Iași" },
  { title: "Sculpturi din Ungheni", url: "/sculpturi-din-ungheni", content: "Sculpturi din Ungheni" },
  { title: "Exponate din muzeu", url: "/exponate-din-muzeu", content: "Exponate din muzeu" },
  { title: "Școala de Muzică", url: "/scoala-de-muzica", content: "Școala de Muzică" },
  { title: "Școala de Arte Plastice „Raisa Cojocaru”", url: "/scoala-de-arte-plastice-raisa-cojocaru", content: "Școala de Arte Plastice „Raisa Cojocaru”" },
  { title: "Centrul de Informare Turistică Ungheni", url: "/centrul-de-informare-turistica-ungheni", content: "Centrul de Informare Turistică Ungheni" },
  { title: "Muzeul Municipal Regina Maria Iași", url: "/muzeul-municipal-regina-maria-iasi", content: "Muzeul Municipal Regina Maria Iași" },
  { title: "Centru Cultural Multifuncțional „Regina Maria”", url: "/centru-cultural-multifunctional-regina-maria", content: "Centru Cultural Multifuncțional „Regina Maria”" },
  { title: "Casa limbii române", url: "/casa-limbii-romane", content: "Casa limbii române" },
  { title: "Harta", url: "/harta", content: "Harta" },
  { title: "Anunțuri", url: "/anunturi", content: "Anunțuri" },
  { title: "Newsletter", url: "/newsletter", content: "Newsletter" },
  { title: "Evenimente", url: "/evenimente", content: "Evenimente" },
  { title: "Palatul de cultură", url: "/palatul-de-cultura", content: "Palatul de cultură" },
  { title: "Atelierul „Moștenirea ceramicii”", url: "/atelierul-mostenirea-ceramicii", content: "Atelierul „Moștenirea ceramicii”" },
  { title: "Noutăți", url: "/noutati", content: "Noutăți" },
  { title: "Atelier Arta țeserii scoarței", url: "/atelier-arta-teserii-scoartei", content: "Atelier Arta țeserii scoarței" },
  { title: "Expoziția Dezvoltare durabilă", url: "/expozitia-dezvoltare-durabila", content: "Expoziția Dezvoltare durabilă" },
  { title: "Despre", url: "/despre", content: "Despre" },
  { title: "Contact", url: "/contact", content: "Contact" },
  { title: "Conferința de lansare a proiectului", url: "/conferinta-de-lansare-a-proiectului", content: "Conferința de lansare a proiectului" },
  { title: "Galerie", url: "/galerie", content: "Galerie" },
  
  // Sculpturi și QR Pages (Curățate de duplicate și prefix)
  { title: "Invocare", url: "/invocare", content: "Invocare" },
  { title: "ADN", url: "/adn", content: "ADN" },
  { title: "Somnoroasa De Pe Nor", url: "/somnoroasa-de-pe-nor", content: "Somnoroasa De Pe Nor" },
  { title: "Misterioasele Ierarhii Ale Existenței", url: "/misterioasele-ierarhii-ale-existentei", content: "Misterioasele Ierarhii Ale Existenței" },
  { title: "Altar Pentru Ana", url: "/altar-pentru-ana", content: "Altar Pentru Ana" },
  { title: "De Sânzăiene", url: "/de-sanzaiene", content: "De Sânzăiene" },
  { title: "Sfânta Maria La Templu", url: "/sfanta-maria-la-templu", content: "Sfânta Maria La Templu" },
  { title: "Poartă De Trecere", url: "/poarta-de-trecere", content: "Poartă De Trecere" },
  { title: "Mihai Eminescu", url: "/mihai-eminescu", content: "Mihai Eminescu" },
  { title: "Fertilitate", url: "/fertilitate", content: "Fertilitate" },
  { title: "Așteptare", url: "/asteptare", content: "Așteptare" },
  { title: "Familie", url: "/familie", content: "Familie" },
  { title: "Yin Și Yang", url: "/yin-si-yang", content: "Yin Și Yang" },
  { title: "Strămoșii", url: "/stramosii", content: "Strămoșii" },
  { title: "Mama", url: "/mama", content: "Mama" },
  { title: "Întoarcerea Fiului Rătăcitor", url: "/intoarcerea-fiului-ratacitor", content: "Întoarcerea Fiului Rătăcitor" },
  { title: "Echilibru", url: "/echilibru", content: "Echilibru" },
  { title: "Un Personaj Enigmatic", url: "/un-personaj-enigmatic", content: "Un Personaj Enigmatic" },
  { title: "Ploaie În Luna Lui Martie", url: "/ploaie-in-luna-lui-martie", content: "Ploaie În Luna Lui Martie" },
  { title: "Crezul", url: "/crezul", content: "Crezul" },
  { title: "Troița Martirilor Neamului Românesc", url: "/troita-martirilor-neamului-romanesc", content: "Troița Martirilor Neamului Românesc" },
  { title: "Țărani la Cules Struguri", url: "/tarani-la-cules-struguri", content: "Țărani la Cules Struguri" },
  { title: "Gheorge Asachi", url: "/gheorge-asachi", content: "Gheorge Asachi" },
  { title: "Îngeri Citind", url: "/ingeri-citind", content: "Îngeri Citind" },
  { title: "Bachus", url: "/bachus", content: "Bachus" },
  { title: "Un Personaj Vesel", url: "/un-personaj-vesel", content: "Un Personaj Vesel" },
  { title: "Patriotism", url: "/patriotism", content: "Patriotism" },
  { title: "Isus Christos", url: "/isus-christos", content: "Isus Christos" },
  { title: "La Steaua", url: "/la-steaua", content: "La Steaua" },
  { title: "Clepsidra Eminescu", url: "/clepsidra-eminescu", content: "Clepsidra Eminescu" },
  { title: "Poet", url: "/poet", content: "Poet" },
  { title: "Stigmat", url: "/stigmat", content: "Stigmat" },
  { title: "Dacă Unu și cu Unu", url: "/daca-unu-si-cu-unu", content: "Dacă Unu și cu Unu" },
  { title: "Revelația Sinelui", url: "/revelatia-sinelui", content: "Revelația Sinelui" },
  { title: "Răstignirea Poetului", url: "/rastignirea-poetului", content: "Răstignirea Poetului" },
  { title: "Dor de Întreg", url: "/dor-de-intreg", content: "Dor de Întreg" },
  { title: "La Steaua... Sufletului Românesc", url: "/la-steaua-sufletului-romanesc", content: "La Steaua... Sufletului Românesc" },
  { title: "Glossa", url: "/glossa", content: "Glossa" },
  { title: "Răsărit", url: "/rasarit", content: "Răsărit" },
  { title: "Nod", url: "/nod", content: "Nod" },
  { title: "Pasărea Vultur", url: "/pasarea-vultur", content: "Pasărea Vultur" },
  { title: "Un Dorumetru din care nu Lipsește Nimic", url: "/un-dorumetru-din-care-nu-lipseste-nimic", content: "Un Dorumetru din care nu Lipsește Nimic" },
  { title: "O Nouă Rundă în Istorie", url: "/o-noua-runda-in-istorie", content: "O Nouă Rundă în Istorie" },
  { title: "Femeie - Melc", url: "/femeie-melc", content: "Femeie - Melc" },
  { title: "Trei Surori", url: "/trei-surori", content: "Trei Surori" },
  { title: "Madonă", url: "/madona", content: "Madonă" },
  { title: "Masă Telurică", url: "/masa-telurica", content: "Masă Telurică" },
  { title: "Jertvă, Unire, Mântuire", url: "/jertva-unire-mantuire", content: "Jertvă, Unire, Mântuire" },
  { title: "Împreunări", url: "/impreunari", content: "Împreunări" },
  { title: "Nocturnă", url: "/nocturna", content: "Nocturnă" },
  { title: "Strâmbă Lemne", url: "/stramba-lemne", content: "Strâmbă Lemne" },
  { title: "Brâul Unirii", url: "/braul-unirii", content: "Brâul Unirii" },
  { title: "Inima Muntelui", url: "/inima-muntelui", content: "Inima Muntelui" },
  { title: "Roata Raiului", url: "/roata-raiului", content: "Roata Raiului" },
  { title: "Trânta", url: "/tranta", content: "Trânta" },
  { title: "Fund de Mare", url: "/fund-de-mare", content: "Fund de Mare" },
  { title: "Torro", url: "/torro", content: "Torro" },
  { title: "Visul", url: "/visul", content: "Visul" },
  { title: "Mihai Eminescu și Ion Creangă", url: "/mihai-eminescu-si-ion-creanga", content: "Mihai Eminescu și Ion Creangă" },
  { title: "Troița De La Ungheni", url: "/troita-de-la-ungheni", content: "Troița De La Ungheni" },
  { title: "Povestea Unei Rățuște Mute", url: "/povestea-unei-ratuste-mute", content: "Povestea Unei Rățuște Mute" },
  { title: "Cheie", url: "/cheie", content: "Cheie" },
  { title: "Cucuteni", url: "/cucuteni", content: "Cucuteni" },
  { title: "Cosmos", url: "/cosmos", content: "Cosmos" },
  { title: "Semn Subiectiv", url: "/semn-subiectiv", content: "Semn Subiectiv" },
  { title: "Transcendență", url: "/transcendenta", content: "Transcendență" },
  { title: "Cavalerul Trac", url: "/cavalerul-trac", content: "Cavalerul Trac" },
  { title: "Răsărit De Soare", url: "/rasarit-de-soare", content: "Răsărit De Soare" },
  { title: "Tron Dumnezeesc", url: "/tron-dumnezeesc", content: "Tron Dumnezeesc" },
  { title: "Meditație", url: "/meditatie", content: "Meditație" },
  { title: "Cariatide", url: "/cariatide", content: "Cariatide" },
  { title: "O Mamă Pentru Toată Lumea", url: "/o-mama-pentru-toata-lumea", content: "O Mamă Pentru Toată Lumea" },
  { title: "Molusca", url: "/molusca", content: "Molusca" },
  { title: "Frunze De Dor", url: "/frunze-de-dor", content: "Frunze De Dor" },
  { title: "Cheie De Boltă", url: "/cheie-de-bolta", content: "Cheie De Boltă" },
  { title: "Capricioasa Din Ungheni", url: "/capricioasa-din-ungheni", content: "Capricioasa Din Ungheni" },
  { title: "Spicul Pământului", url: "/spicul-pamantului", content: "Spicul Pământului" },
  { title: "Sculptură contemporană ”Icoană la Fereastră”", url: "/sculptura-contemporana-icoana-la-fereastra", content: "Sculptură contemporană ”Icoană la Fereastră”" },
  { title: "Sculptură Contemporană ”Atavism”", url: "/sculptura-contemporana-atavism", content: "Sculptură Contemporană ”Atavism”" },
  { title: "Sculptură Contemporană ”Întâlnire în Spațiu”", url: "/sculptura-contemporana-intalnire-in-spatiu", content: "Sculptură Contemporană ”Întâlnire în Spațiu”" },
  { title: "Sculptură Contemporană ”Cuplu”", url: "/sculptura-contemporana-cuplu", content: "Sculptură Contemporană ”Cuplu”" },
  { title: "Sculptură contemporană ”Rugăciune”", url: "/sculptura-contemporana-rugaciune", content: "Sculptură contemporană ”Rugăciune”" },
  { title: "Sculptură Contemporană ”Mămăliga”", url: "/sculptura-contemporana-mamaliga", content: "Sculptură Contemporană ”Mămăliga”" },
  { title: "Icoană", url: "/icoana", content: "Icoană" },
  { title: "Icoană ”Sfânta Suferinda Varvara”", url: "/icoana-sfanta-suferinda-varvara", content: "Icoană ”Sfânta Suferinda Varvara”" },
  { title: "Icoană „Maria Magdalena”", url: "/icoana-maria-magdalena", content: "Icoană „Maria Magdalena”" },
  { title: "Isus Răstignit", url: "/isus-rastignit", content: "Isus Răstignit" },
  { title: "Ladă de Zestre", url: "/lada-de-zestre", content: "Ladă de Zestre" },
  { title: "Covor Tradițional Moldovenesc - „Roata Focului”", url: "/covor-traditional-moldovenesc-roata-focului", content: "Covor Tradițional Moldovenesc - „Roata Focului”" },
  { title: "Covor (Cergă) Tradițional Moldovenesc - „Arborele Vieții”", url: "/covor-cerga-traditional-moldovenesc-arborele-vietii", content: "Covor (Cergă) Tradițional Moldovenesc - „Arborele Vieții”" },
  { title: "Covor Tradițional Moldovenesc - „Arborele Vieții”", url: "/covor-traditional-moldovenesc-arborele-vietii", content: "Covor Tradițional Moldovenesc - „Arborele Vieții”" },
  { title: "Covor Tradițional Moldovenesc - „Pasărea Suflet”", url: "/covor-traditional-moldovenesc-pasarea-suflet", content: "Covor Tradițional Moldovenesc - „Pasărea Suflet”" },
  { title: "Vas Ceramic", url: "/vas-ceramic", content: "Vas Ceramic" },
  { title: "Amforă Romană", url: "/amfora-romana", content: "Amforă Romană" },
  { title: "Troiță Comemorativă", url: "/troita-comemorativa", content: "Troiță Comemorativă" },
  { title: "Rugăciune", url: "/rugaciune", content: "Rugăciune" },
  { title: "Gânditorul", url: "/ganditorul", content: "Gânditorul" },
  { title: "Călătorie Prin Labirint", url: "/calatorie-prin-labirint", content: "Călătorie Prin Labirint" },
  { title: "Casă Uitată", url: "/casa-uitata", content: "Casă Uitată" },
  { title: "Monoxilă Barcă", url: "/monoxila-barca", content: "Monoxilă Barcă" },
  { title: "Copacul Cosmic", url: "/copacul-cosmic", content: "Copacul Cosmic" },
  { title: "Porți Spre Infinit", url: "/porti-spre-infinit", content: "Porți Spre Infinit" },
  { title: "Tron Medieval", url: "/tron-medieval", content: "Tron Medieval" },
  { title: "Moldova La Răspântie", url: "/moldova-la-raspantie", content: "Moldova La Răspântie" },
  { title: "Topogan", url: "/topogan", content: "Topogan" },
  { title: "Mâinile Mamei", url: "/mainile-mamei", content: "Mâinile Mamei" },
  { title: "Doisprezece Apostoli", url: "/doisprezece-apostoli", content: "Doisprezece Apostoli" }
];

function openMobileSearch() {
  const overlay = document.getElementById('mobileSearchOverlay');
  const input = document.getElementById('mobileSearchInput');
  if (overlay && input) {
    overlay.classList.add('active');
    setTimeout(() => input.focus(), 100);
    document.body.style.overflow = 'hidden';
  }
}

function closeMobileSearch() {
  const overlay = document.getElementById('mobileSearchOverlay');
  const input = document.getElementById('mobileSearchInput');
  const results = document.getElementById('mobileSearchResults');
  if (overlay) {
    overlay.classList.remove('active');
    if (input) input.value = '';
    if (results) results.innerHTML = '';
    document.body.style.overflow = '';
  }
}

function performSearch() {
  const input = document.getElementById('navSearchInput');
  const dropdown = document.getElementById('searchDropdown');
  if (!input || !dropdown) return;
  
  const query = input.value.toLowerCase().trim();
  if (query.length < 2) {
    dropdown.innerHTML = '<div class="no-results">Introdu cel puțin 2 caractere</div>';
    dropdown.classList.add('active');
    return;
  }
  
  const results = sitePages.filter(page => page.title.toLowerCase().includes(query) || page.content.toLowerCase().includes(query));
  
  if (results.length === 0) {
    dropdown.innerHTML = '<div class="no-results">Nu am găsit rezultate</div>';
    dropdown.classList.add('active');
    return;
  }
  
  let html = '';
  results.forEach(page => {
    html += `<div class="search-result-item" onclick="window.location.href='${page.url}'">
      <h4>${page.title}</h4>
      <p>${getSnippet(page.content, query)}</p>
    </div>`;
  });
  dropdown.innerHTML = html;
  dropdown.classList.add('active');
}

function performMobileSearch() {
  const input = document.getElementById('mobileSearchInput');
  const resultsDiv = document.getElementById('mobileSearchResults');
  if (!input || !resultsDiv) return;
  
  const query = input.value.toLowerCase().trim();
  if (query.length < 2) {
    resultsDiv.innerHTML = '<div class="no-results">Introdu cel puțin 2 caractere</div>';
    return;
  }
  
  const results = sitePages.filter(page => page.title.toLowerCase().includes(query) || page.content.toLowerCase().includes(query));
  
  if (results.length === 0) {
    resultsDiv.innerHTML = '<div class="no-results">Nu am găsit rezultate</div>';
    return;
  }
  
  let html = '';
  results.forEach(page => {
    html += `<div class="search-result-item" onclick="window.location.href='${page.url}'">
      <h4>${page.title}</h4>
      <p>${getSnippet(page.content, query)}</p>
    </div>`;
  });
  resultsDiv.innerHTML = html;
}

function getSnippet(content, query) {
  const index = content.toLowerCase().indexOf(query.toLowerCase());
  if (index === -1) return content.substring(0, 80) + '...';
  const start = Math.max(0, index - 30);
  const end = Math.min(content.length, index + 70);
  return (start > 0 ? '...' : '') + content.substring(start, end) + (end < content.length ? '...' : '');
}

setTimeout(() => {
  const navInput = document.getElementById('navSearchInput');
  if (navInput) {
    navInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') performSearch(); });
    navInput.addEventListener('input', function() { if (this.value.length >= 2) performSearch(); else document.getElementById('searchDropdown').classList.remove('active'); });
  }

  const mobileInput = document.getElementById('mobileSearchInput');
  if (mobileInput) {
    mobileInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') performMobileSearch(); });
    mobileInput.addEventListener('input', function() { if (this.value.length >= 2) performMobileSearch(); else document.getElementById('mobileSearchResults').innerHTML = ''; });
  }

  document.addEventListener('click', (e) => {
    if (window.innerWidth > 767) {
      const searchContainer = document.querySelector('.navbar-search');
      const dropdown = document.getElementById('searchDropdown');
      if (searchContainer && dropdown && !searchContainer.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.remove('active');
      }
    }
  });
}, 500);
</script>
  </div>

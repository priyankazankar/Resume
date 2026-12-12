const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });
  navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
  }));
}

const german = {
  '.nav a': ['Über mich', 'Erfahrung', 'Projekte', 'Publikation'],
  '[data-i18n="contactNav"]': ['Kontakt'],
  '.hero .eyebrow': ['ROBOTIK · KÜNSTLICHE INTELLIGENZ · DATEN'],
  '.hero .intro': ['Ich studiere Robotics and Artificial Intelligence im Master an der Technischen Universität Nürnberg. Ich habe Erfahrung in Business-Analyse, Gesundheitstechnologie, Business Intelligence, SQL und Machine Learning.'],
  '.hero-cta .primary': ['Meine Projekte ansehen <span>↓</span>'],
  '.hero-cta .text': ['E-Mail schreiben <span>↗</span>'],
  '.hero-facts span': ['STUDIUM IN DEUTSCHLAND', 'OFFEN FÜR WERKSTUDENTENSTELLEN IN DEUTSCHLAND'],
  '.image-label span': ['Robotik, KI<br>&amp; praktische Datenarbeit.'],
  '.about .section-kicker': ['<span>01</span> ÜBER MICH'],
  '.about-grid h2': ['Daten<br><em>sinnvoll nutzen.</em>'],
  '.about-copy p': [
    'Ich nutze gern Technologie, um praktische Fragen zu beantworten. Ich habe Erfahrung mit Business-Analyse, SQL-Daten, Dashboards, Datenprüfung und Tests.',
    'In meinen Studienprojekten habe ich mit Machine Learning und Webentwicklung gearbeitet. Ich interessiere mich für Künstliche Intelligenz und Robotik. Ich möchte meine Kenntnisse in diesen Bereichen weiterentwickeln.'
  ],
  '.stats div span': ['EV-Verkaufsdaten<br>analysiert', 'Genauigkeit im<br>EV-Projekt', 'Berufliche Stationen<br>im Datenbereich', 'IEEE-Konferenz-<br>publikation'],
  '.experience .section-kicker': ['<span>02</span> BERUFSERFAHRUNG'],
  '.role-date': ['NOV. 2025 — OKT. 2026', 'JAN. 2025 — JUL. 2025'],
  '.role-chip': ['ABGESCHLOSSEN'],
  '.role ul li': [
    'Ich analysierte Anforderungen von Kunden und dokumentierte die Ergebnisse im Bereich Gesundheitstechnologie.',
    'Ich unterstützte technische Lösungen mit den Plattformen Nova und EBS.',
    'Ich analysierte Daten in Excel für geschäftliche Fragen und Entscheidungen.',
    'Ich führte Unit-Tests und Qualitätsprüfungen durch.',
    'Ich arbeitete mit verschiedenen Teams. Gemeinsam klärten wir Anforderungen, lösten Probleme und verbesserten Abläufe.',
    'Ich erstellte und pflegte Dashboards mit Oracle Business Intelligence (OBIEE).',
    'Ich analysierte Daten mit SQL und verbesserte die Leistung von Abfragen.',
    'Ich unterstützte Abnahmetests, Datenprüfungen und Verbesserungen der BI-Berichte.',
    'Ich arbeitete mit Fachbereichen und Qualitätsteams an Berichten und Datenprüfungen.'
  ],
  '.projects .section-kicker': ['<span>03</span> AUSGEWÄHLTE PROJEKTE'],
  '.projects-intro h2': ['Von Fragen<br>zu <em>praktischen Ideen.</em>'],
  '.projects-intro > p': ['Diese Projekte zeigen, wie ich Daten, Machine Learning und Software nutze, um Probleme zu verstehen und praktische Lösungen zu entwickeln.'],
  '.project-card h3': ['Vorhersage von EV-Verkäufen', 'No-Code-ML-Framework', 'Bibliotheksverwaltung'],
  '.project-summary': [
    'Ich nutzte frühere Verkaufsdaten von Elektrofahrzeugen, um Trends zu untersuchen und Verkäufe vorherzusagen.',
    'Ich entwickelte eine Web-App, mit der Nutzer Machine Learning ohne Programmierung ausprobieren können.',
    'Ich entwickelte eine Web-App zur Verwaltung von Büchern, Nutzern und Ausleihen.'
  ],
  '.project-list li': [
    'Ich analysierte mehr als 10.000 Verkaufsdatensätze zu Elektrofahrzeugen.',
    'Ich bereinigte die Daten, wählte wichtige Merkmale aus und verglich fünf Machine-Learning-Modelle.',
    'Ich wählte Gradient Boosting. Das Modell erreichte eine Genauigkeit von etwa 88 Prozent.',
    'Ich zeigte Datenmuster mit Diagrammen und erklärte die Ergebnisse.',
    'Ich entwickelte die App mit Streamlit und Plotly.',
    'Ich ergänzte den Upload von Datensätzen und die Auswahl von Modellen.',
    'Nutzer können Modelle prüfen, Vorhersagen erstellen und Ergebnisse herunterladen.',
    'Ich gestaltete eine einfache Oberfläche für echte Datensätze.',
    'Ich entwickelte die Anwendung mit Django und MySQL.',
    'Nutzer können Bücher, Konten und Ausleihen verwalten.',
    'Die Anwendung zeigt Fälligkeitstermine und verspätete Rückgaben.'
  ],
  '.education .section-kicker': ['<span>04</span> STUDIUM'],
  '.edu-layout > h2': ['Eine gute Basis<br>für den <em>nächsten Schritt.</em>'],
  '.edu-dates': ['AKTUELL', '2021 — 2025', '2019 — 2021'],
  '.edu-list h3': ['Masterstudium: Robotics and Artificial Intelligence', 'Bachelor of Technology', 'Higher Secondary Certificate'],
  '.edu-list p': [
    'Technische Universität Nürnberg · Deutschland',
    'Computer Engineering · MIT Academy of Engineering, Pune',
    'KTHM College · Nashik'
  ],
  '.edu-list small': ['Kurse: Datenstrukturen, objektorientierte Programmierung, Datenbanken, Machine Learning, Netzwerke, Softwareentwicklung und Datenanalyse'],
  '.publication .section-kicker': ['<span>05</span> PUBLIKATION'],
  '.publication-card .project-kind': ['FORSCHUNG · MACHINE LEARNING'],
  '.publication-card h2': ['Vorhersage von EV-Verkäufen<br><em>mit Machine Learning</em>'],
  '.publication-card > div:nth-child(2) > p:not(.project-kind)': ['Diese Forschungsarbeit untersucht Trends beim Verkauf von Elektrofahrzeugen. Sie umfasst Datenaufbereitung, den Vergleich von Modellen und die Bewertung der Ergebnisse.'],
  '.pub-meta span': ['5. Asian Conference on Innovation in Technology (ASIANCON 2025)', 'Verlag: IEEE'],
  '.skills .section-kicker': ['<span>06</span> KENNTNISSE, SPRACHEN &amp; KONTAKT'],
  '.skills-grid > h2': ['Was ich ins Team<br><em>einbringe.</em>'],
  '.skill-group h3': ['PROGRAMMIERUNG &amp; DATEN', 'WERKZEUGE &amp; TECHNIK', 'SPRACHEN', 'THEMEN'],
  '.contact-card .eyebrow': ['LASS UNS SPRECHEN'],
  '.contact-card h2': ['Fragen oder<br>eine Möglichkeit?'],
  '.contact-card > div > p:last-child': ['Ich suche eine Werkstudentenstelle in Deutschland, besonders in Robotik, KI, Daten oder Software.'],
  '.footer a:last-child': ['Nach oben ↑']
};

const originals = new Map();
function setLanguage(language) {
  document.documentElement.lang = language;
  document.querySelectorAll('.language-button').forEach((button) => {
    const selected = button.dataset.lang === language;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  for (const [selector, values] of Object.entries(german)) {
    const elements = document.querySelectorAll(selector);
    elements.forEach((element, index) => {
      if (!originals.has(element)) originals.set(element, element.innerHTML);
      element.innerHTML = language === 'de' ? (values[index] ?? originals.get(element)) : originals.get(element);
    });
  }
}
document.querySelectorAll('.language-button').forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const sections = [
  ["header", "sections/navbar.html"],
  ["hero-content", "sections/hero.html"],
  ["service-section", "sections/service.html"],
  ["properties-section", "sections/properties.html"],
  ["testimonials", "sections/testimonials.html"],
  ["faq", "sections/faq.html"],
  ["contact", "sections/contact.html"],
];

async function loadSections() {
  for (const [id, file] of sections) {
    const response = await fetch(file);
    const html = await response.text();

    document.getElementById(id).innerHTML = html;
  }
}

loadSections();

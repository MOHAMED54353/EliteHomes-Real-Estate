const sections = [
  ["header", "components/navbar.html"],
  ["hero-content", "sections/hero.html"],
  ["properties-section", "sections/properties.html"],
  ["service-section", "sections/service.html"],
  ["testimonials", "sections/testimonials.html"],
  ["faq", "sections/faq.html"],
  ["contact", "sections/contact.html"],
  ["footer", "components/footer.html"],
];

async function loadSections() {
  for (const [id, file] of sections) {
    const response = await fetch(file);
    const html = await response.text();
    document.getElementById(id).innerHTML = html;
  }
  new bootstrap.ScrollSpy(document.body, { target: "#nav" });
}

loadSections();
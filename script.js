// NovaDigital — fictional practice website. All data below is sample data.
const services = [
  { name: "SEO Audit & Roadmap", category: "seo", desc: "Technical audit, keyword map and a 90-day sample action plan.", price: "From PKR 25,000" },
  { name: "Local SEO Setup", category: "seo", desc: "Google Business Profile, local pages and review workflow (sample).", price: "From PKR 20,000" },
  { name: "Social Media Management", category: "social", desc: "Content calendar, captions and monthly performance report.", price: "From PKR 35,000/mo" },
  { name: "Short Video Content", category: "social", desc: "Reels and shorts planned around your offers and FAQs.", price: "From PKR 30,000/mo" },
  { name: "Meta Ads Campaigns", category: "ads", desc: "Facebook and Instagram ads with landing-page tracking.", price: "From PKR 40,000/mo" },
  { name: "Google Search Ads", category: "ads", desc: "Search campaigns for high-intent buyers in your city.", price: "From PKR 40,000/mo" },
  { name: "WordPress Website", category: "web", desc: "Fast, responsive WordPress or WooCommerce website with basic SEO.", price: "From PKR 80,000" },
  { name: "AI Chatbot & Automation", category: "web", desc: "Website chatbot, lead capture and follow-up automation (sample).", price: "From PKR 45,000" }
];

const grid = document.getElementById("serviceGrid");
const noResults = document.getElementById("noResults");

function renderServices(filter) {
  const items = services.filter(s => filter === "all" || s.category === filter);
  grid.innerHTML = items.map(s => `
    <article class="card">
      <span class="tag">${s.category.toUpperCase()}</span>
      <h3>${s.name}</h3><p>${s.desc}</p><p class="price">${s.price}</p>
    </article>`).join("");
  noResults.classList.toggle("hidden", items.length > 0);
}
renderServices("all");

document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    renderServices(chip.dataset.filter);
  });
});

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("mainNav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

// ROI calculator (practice estimate only)
document.getElementById("roiForm").addEventListener("submit", e => {
  e.preventDefault();
  const budget = Number(document.getElementById("budget").value);
  const orderValue = Number(document.getElementById("orderValue").value);
  const conversion = Number(document.getElementById("conversion").value) / 100;
  const cpc = Number(document.getElementById("cpc").value);
  const result = document.getElementById("roiResult");
  if (!(budget > 0 && orderValue > 0 && conversion > 0 && cpc > 0)) {
    result.style.display = "block";
    result.textContent = "Please enter positive numbers in every field.";
    return;
  }
  const clicks = Math.floor(budget / cpc);
  const conversions = Math.floor(clicks * conversion);
  const revenue = conversions * orderValue;
  const roi = ((revenue - budget) / budget * 100).toFixed(0);
  const fmt = n => "PKR " + n.toLocaleString("en-PK");
  result.style.display = "block";
  result.textContent = `Estimate: ${clicks.toLocaleString()} clicks → about ${conversions.toLocaleString()} conversions → ${fmt(revenue)} revenue on ${fmt(budget)} spend (approx. ${roi}% ROI). Sample estimate only.`;
});

// FAQ accordion
document.querySelectorAll(".faq-q").forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const open = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
});

// Contact form validation (sends nothing)
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const error = document.getElementById("formError");
  const success = document.getElementById("formSuccess");
  error.textContent = ""; success.textContent = "";
  if (name.length < 2) { error.textContent = "Please enter your name."; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { error.textContent = "Please enter a valid email address."; return; }
  success.textContent = `Thanks, ${name}! This is a practice form, so nothing was sent anywhere.`;
  e.target.reset();
});

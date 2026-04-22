// ============================================
// AQUAGEL — Main JS (navigation, shared utils)
// ============================================

document.addEventListener('DOMContentLoaded', function () {

  // ── Mobile menu ──
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
  }

  // ── Search ──
  const navSearchInput = document.getElementById('navSearchInput');
  const navSearchBtn = document.getElementById('navSearchBtn');
  function doSearch() {
    const q = navSearchInput?.value?.trim();
    if (q) window.location.href = `search.html?q=${encodeURIComponent(q)}`;
  }
  navSearchBtn?.addEventListener('click', doSearch);
  navSearchInput?.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });

  // ── Highlight active nav ──
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });

  // ── Scroll animations ──
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.observe').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  // ── Dynamic category dropdown ──
  const catDropdown = document.getElementById('catDropdown');
  if (catDropdown) {
    const cats = getCategories();
    catDropdown.innerHTML = cats.map(c =>
      `<a href="category.html?cat=${c.id}">${c.icon} ${c.name}</a>`
    ).join('');
  }

  // ── Dynamic mobile cat links ──
  const mobileCatLinks = document.getElementById('mobileCatLinks');
  if (mobileCatLinks) {
    const cats = getCategories();
    mobileCatLinks.innerHTML = cats.map(c =>
      `<a href="category.html?cat=${c.id}">${c.icon} ${c.name}</a>`
    ).join('');
  }

  // Inject SEO meta dynamically if on homepage
  if (path === 'index.html' || path === '') {
    const seo = getSEOSettings();
    document.title = seo.homeTitle;
    setMeta('description', seo.homeDesc);
    setMeta('keywords', seo.homeKeywords);
  }
});

function setMeta(name, content) {
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) { el = document.createElement('meta'); el.name = name; document.head.appendChild(el); }
  el.content = content;
}

// ── WhatsApp enquiry ──
function enquireProduct(productName, price) {
  const msg = `Hi Aquagel! 👋 I'm interested in: *${productName}* (${price || ''}). Please send me more details and availability.`;
  const url = `https://wa.me/94771234567?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

// ── Toast ──
function showToast(msg, type = 'success') {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast'; toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = (type === 'success' ? '✅ ' : '❌ ') + msg;
  toast.className = `toast ${type} show`;
  setTimeout(() => toast.classList.remove('show'), 3200);
}

// ── Build product card HTML ──
function buildProductCard(p, cats) {
  const cat = cats.find(c => c.id === p.category);
  return `
    <div class="product-card">
      <a href="product.html?id=${p.id}">
        <div class="product-img-wrapper">
          <img src="${p.imageUrl}" alt="${p.name} - ${cat?.name || ''} educational poster" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=80'">
          ${p.isGiantPoster ? `<div class="product-img-badge"><span class="badge badge-gold">🎨 Giant</span></div>` : ''}
        </div>
      </a>
      <div class="product-info">
        <div class="product-cat">${cat?.icon || ''} ${cat?.name || ''}</div>
        <h3 class="product-name"><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <p class="product-desc">${p.description}</p>
        <div class="product-footer">
          <span class="product-price">${p.price}</span>
          <button class="btn btn-teal btn-sm" onclick="enquireProduct('${p.name}','${p.price}')">Enquire</button>
        </div>
      </div>
    </div>`;
}

// ── FAQ toggle ──
document.addEventListener('click', function(e) {
  const q = e.target.closest('.faq-q');
  if (q) {
    const item = q.closest('.faq-item');
    item.classList.toggle('open');
  }
});

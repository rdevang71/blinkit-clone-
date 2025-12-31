document.addEventListener('DOMContentLoaded', () => {
  const toastEl = document.getElementById('toast');
  const showToast = (msg, ms = 2000) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.style.display = 'block';
    toastEl.style.opacity = '1';
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      toastEl.style.opacity = '0';
      setTimeout(() => (toastEl.style.display = 'none'), 300);
    }, ms);
  };

  // Header buttons
  const headerBtns = document.querySelectorAll('header .headerBtn button');
  if (headerBtns.length >= 1) {
    headerBtns[0].addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Login clicked — implement auth flow');
      console.log('Login clicked');
    });
  }
  if (headerBtns.length >= 2) {
    headerBtns[1].addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Opening cart (demo)');
      console.log('Cart clicked');
    });
  }

  // Search form
  const searchForm = document.querySelector('form.searchBox');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = (searchForm.querySelector('input') || {}).value || '';
      if (!q.trim()) {
        showToast('Please enter a search term');
        return;
      }
      showToast(`Searching for "${q}"`);
      console.log('Search:', q);
    });
  }

  // Category and banner clickable items
  const clickableLists = ['.categoryItems', '.orderBannerItems'];
  clickableLists.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el) => {
      el.style.cursor = 'pointer';
      el.addEventListener('click', () => {
        const img = el.querySelector('img');
        const alt = img ? img.alt || img.src.split('/').pop() : 'category';
        showToast(`Opening ${alt}`);
        console.log('Clicked', sel, alt);
      });
    });
  });

  // Make product cards clickable (show details) and wire ADD buttons
  const cart = { items: [] };
  document.querySelectorAll('.productItems').forEach((card) => {
    card.style.cursor = 'default';
    const titleEl = card.querySelector('.productContent h3');
    const priceEl = card.querySelector('.btn-price-outer b');
    const addBtn = card.querySelector('.btn-price-outer button');

    // Card click shows quick details
    card.addEventListener('click', (e) => {
      // Avoid triggering when ADD button is clicked
      if (e.target.closest('button')) return;
      const title = titleEl ? titleEl.textContent.trim() : 'Product';
      const price = priceEl ? priceEl.textContent.trim() : '';
      showToast(`${title} — ${price}`);
      console.log('Product clicked:', title, price);
    });

    // ADD button
    if (addBtn) {
      addBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const title = titleEl ? titleEl.textContent.trim() : 'Product';
        const price = priceEl ? priceEl.textContent.trim() : '';
        // simple cart push
        cart.items.push({ title, price });
        // feedback UI
        addBtn.disabled = true;
        const origText = addBtn.textContent;
        addBtn.textContent = 'ADDED';
        showToast(`${title} added to cart — ${cart.items.length} item(s)`);
        console.log('Added to cart:', title, price, cart.items.length);
        setTimeout(() => {
          addBtn.disabled = false;
          addBtn.textContent = origText;
        }, 1000);
      });
    }
  });

  // Heading 'see all' links
  document.querySelectorAll('.headingRow a').forEach((a) => {
    a.style.cursor = 'pointer';
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const heading = a.closest('.productSection')?.querySelector('h2')?.textContent || 'Section';
      showToast(`See all: ${heading}`);
      console.log('See all clicked for', heading);
    });
  });

  // Footer useful links and categories
  document.querySelectorAll('footer a').forEach((a) => {
    a.addEventListener('click', (e) => {
      // allow actual external links if filled
      if (a.getAttribute('href')) {
        // if it's empty string, prevent default
        if (a.getAttribute('href').trim() === '') {
          e.preventDefault();
          showToast('Link clicked (demo)');
        }
      }
    });
  });

  // Sample keyboard accessible toggle: press 'c' to open cart (demo)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'c') {
      showToast('Cart shortcut: open cart (demo)');
    }
  });

  console.log('main.js initialized');
});

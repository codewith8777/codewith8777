// ...existing code...
document.addEventListener('DOMContentLoaded', function () {
  const year = document.getElementById('year'); if (year) year.textContent = new Date().getFullYear();

  const cards = Array.from(document.querySelectorAll('.product-card'));

  function applyFilters() {
    const cat = document.getElementById('filter-category')?.value || '';
    const mat = document.getElementById('filter-material')?.value || '';
    const priceRange = parseInt(document.getElementById('filter-price')?.value || '20000', 10);
    const minPrice = parseInt(document.getElementById('min-price')?.value || '0', 10);
    const maxPriceInput = parseInt(document.getElementById('max-price')?.value || priceRange, 10);

    cards.forEach(c => {
      const price = parseInt(c.dataset.price || '0', 10);
      const category = c.dataset.category || '';
      const material = c.dataset.material || '';
      const visible = (cat === '' || category === cat) &&
                      (mat === '' || material === mat) &&
                      (price >= minPrice && price <= maxPriceInput);
      c.style.display = visible ? '' : 'none';
    });
  }

  document.getElementById('apply-filters')?.addEventListener('click', applyFilters);
  document.getElementById('reset-filters')?.addEventListener('click', () => {
    document.getElementById('filter-category').value = '';
    document.getElementById('filter-material').value = '';
    document.getElementById('filter-price').value = 20000;
    document.getElementById('min-price').value = 0;
    document.getElementById('max-price').value = 20000;
    applyFilters();
  });

  // Add-to-cart simple toast
  const toastEl = document.querySelector('.toast');
  const toast = toastEl ? new bootstrap.Toast(toastEl) : null;
  document.querySelectorAll('.add-to-cart').forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Added to cart (demo).'); // replace with real toast if needed
  }));
});
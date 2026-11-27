  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImg");
  const modalDescription = document.getElementById("modalDescription");
  const closeBtn = document.querySelector(".modal-close");
  
  let pricesData = {}; // Store prices data globally

  // Fetch prices and descriptions once
  fetch('assets/config/config-prices.json')
    .then(response => response.json())
    .then(prices => {
      pricesData = prices;
    })
    .catch(err => console.error('Price load error:', err));

  document.querySelectorAll(".menu-card img").forEach(img => {
    img.addEventListener("click", function () {
      modal.style.display = "block";
      modalImg.src = this.src;
      modalImg.alt = this.alt;
      
      // Get the data key from the price element
      const priceEl = this.closest('.menu-card').querySelector('.price');
      const dataKey = priceEl ? priceEl.getAttribute('data-key') : null;
      
      // Display description if available
      if (dataKey && pricesData[dataKey] && pricesData[dataKey].description) {
        const isEnglish = window.location.pathname.includes("-en");
        const description = pricesData[dataKey].description[isEnglish ? 'en' : 'pt'];
        modalDescription.textContent = description;
      } else {
        modalDescription.textContent = '';
      }
    });
  });

  closeBtn.onclick = () => modal.style.display = "none";

  modal.onclick = (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  };

  // Menu Navigation Button Listeners
  document.querySelectorAll('.menu-nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const sectionId = this.getAttribute('data-section');
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

fetch('assets/config/config-prices.json')
  .then(response => response.json())
  .then(prices => {
    const isEnglish = window.location.pathname.includes("-en");
    document.querySelectorAll('.price').forEach(el => {
      const key = el.getAttribute('data-key');
      if (prices[key] && prices[key].price !== undefined) {
        el.textContent = '€' + prices[key].price.toFixed(2);
        // Set the name
        const h3 = el.closest('.menu-card-content').querySelector('h3');
        if (h3 && prices[key].name) {
          h3.textContent = prices[key].name[isEnglish ? 'en' : 'pt'];
        }
      }
    });
  })
  .catch(err => console.error('Price load error:', err));

  
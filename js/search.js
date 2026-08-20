let selectedSeats = "any";
let selectedTypes = [];
let maxPrice = 300;

document.addEventListener("DOMContentLoaded", () => {
  renderCars(carsData);
  setupEventListeners();
});

function renderCars(cars) {
  const container = document.getElementById("cars-grid");
  const countEl = document.getElementById("results-count");
  
  container.innerHTML = "";
  countEl.innerText = `${cars.length} results`;

  cars.forEach(car => {
    const cardHTML = `
      <div class="car-card">
        <div class="car-image">
          <img src="${car.image}" alt="${car.name}">
          <div class="car-price-tag">$${car.price} <small>/ hr</small></div>
        </div>
        <div class="car-body">
          <h3>${car.name}</h3>
          <p style="color: var(--text-secondary); font-size: 12px; margin-top: 4px;">${car.year} • ${car.color}</p>
          <div class="car-specs">
            <span>💺 ${car.seats} seats</span>
            <span>📍 ${car.distance}</span>
            <span>⭐ ${car.rating}</span>
          </div>
          <div class="driver-info">
            <img src="${car.driver.avatar}" class="driver-avatar" alt="${car.driver.name}">
            <div>
              <div style="font-size: 13px; font-weight: bold;">${car.driver.name}</div>
              <div style="font-size: 11px; color: var(--text-secondary);">${car.driver.trips}</div>
            </div>
          </div>
          <div class="card-actions">
            <button class="btn-book" data-car-id="${car.id}">Book Now</button>
          </div>
        </div>
      </div>
    `;
    container.insertAdjacentHTML("beforeend", cardHTML);
  });
}

function setupEventListeners() {
  // Checkbox Filter
  document.querySelectorAll(".filter-type").forEach(checkbox => {
    checkbox.addEventListener("change", () => {
      selectedTypes = Array.from(document.querySelectorAll(".filter-type:checked")).map(cb => cb.value);
      applyFilters();
    });
  });

  // Seats Filter
  document.querySelectorAll(".seat-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      document.querySelectorAll(".seat-btn").forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      selectedSeats = e.target.dataset.seats;
      applyFilters();
    });
  });

  // Price Range
  const priceInput = document.getElementById("price-range");
  priceInput.addEventListener("input", (e) => {
    maxPrice = parseInt(e.target.value);
    document.getElementById("price-value").innerText = `$${maxPrice}`;
    applyFilters();
  });

  // Sort Select Change Event
  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", applyFilters);
  }

  // Reset Filters
  document.getElementById("reset-filters").addEventListener("click", () => {
    selectedSeats = "any";
    selectedTypes = [];
    maxPrice = 300;
    document.querySelectorAll(".filter-type").forEach(cb => cb.checked = false);
    document.querySelectorAll(".seat-btn").forEach(b => b.classList.remove("active"));
    document.querySelector('.seat-btn[data-seats="any"]').classList.add("active");
    priceInput.value = 300;
    document.getElementById("price-value").innerText = "$300";
    if (sortSelect) sortSelect.value = "nearest";
    applyFilters();
  });
}

function applyFilters() {
  let filtered = carsData.filter(car => {
    const matchType = selectedTypes.length === 0 || selectedTypes.includes(car.type);
    const matchPrice = car.price <= maxPrice;
    const matchSeats = selectedSeats === "any" || car.seats >= parseInt(selectedSeats);
    return matchType && matchPrice && matchSeats;
  });

  // Sort Execution
  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) {
    const sortValue = sortSelect.value;
    if (sortValue === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortValue === "nearest") {
      filtered.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
    }
  }

  renderCars(filtered);
}
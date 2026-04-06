class RoleSelector {
  constructor() {
    this.farmerCard = document.querySelector('.farmer-card');
    this.farmerButton = document.querySelector('.farmer-button');
    this.cards = document.querySelectorAll('.role-card:not(.locked)');

    this.setupEventListeners();
  }

  setupEventListeners() {
    // Farmer card click to proceed
    this.farmerButton.addEventListener('click', this.handleFarmerSelect.bind(this));

    // Card selection on click (future enhancement)
    this.cards.forEach((card) => {
      card.addEventListener('click', () => {
        if (card.dataset.role === 'farmer') {
          this.handleFarmerSelect();
        }
      });
    });
  }

  handleFarmerSelect() {
    // Disable button to show loading
    this.farmerButton.disabled = true;
    this.farmerButton.textContent = 'Proceeding...';

    // Simulate backend call
    setTimeout(() => {
      // In production, this would call /api/role/select with role: 'farmer'
      // Then redirect to dashboard
      window.location.href = '/dashboard';
    }, 600);
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  new RoleSelector();
});

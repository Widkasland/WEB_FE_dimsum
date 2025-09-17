function menuApp() {
  return {
    search: '',
    menu: [
      { name: 'Bakso Iga', price: 25000, img: 'assets/img/dimsum.png', description: 'Bakso, Mie Putih, Mie Kuning' },
      { name: 'Lemon Squash', price: 12000, img: 'assets/img/dimsum.png', description: 'Minuman segar' },
      { name: 'Mie Ayam Ceker', price: 18000, img: 'assets/img/dimsum.png', description: 'Mie Ayam dengan Ceker' },
      { name: 'Dimsum', price: 12000, img: 'assets/img/dimsum.png', description: 'Dimsum lezat' },
    ],
    selectedItem: null,
    qty: 1, // Jumlah pemesanan awal
    get filteredMenu() {
      return this.menu.filter(item =>
        item.name.toLowerCase().includes(this.search.toLowerCase())
      );
    },
    selectItem(item) {
      this.selectedItem = item;
      this.qty = 1; // Reset qty tiap buka detail
    },
    addToCart() {
      const item = this.selectedItem;
      let cart = JSON.parse(localStorage.getItem('cart') || '[]');
      let existing = cart.find(i => i.name === item.name);
      if (existing) {
        existing.qty += this.qty;
      } else {
        cart.push({ ...item, qty: this.qty });
      }
      localStorage.setItem('cart', JSON.stringify(cart));
      window.location.href = 'checkout.html';
    },
    increaseQty() {
      this.qty++;
    },
    decreaseQty() {
      if (this.qty > 1) this.qty--;
    }
  };
}

window.menuApp = menuApp;

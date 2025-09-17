function checkoutApp() {
  return {
    cart: JSON.parse(localStorage.getItem('cart') || '[]'),

    get subtotal() {
      return this.cart.reduce((total, item) => total + item.price * item.qty, 0);
    },

    increaseQty(index) {
      this.cart[index].qty++;
      this.saveCart();
    },

    decreaseQty(index) {
      if (this.cart[index].qty > 1) {
        this.cart[index].qty--;
      } else {
        this.cart.splice(index, 1);
      }
      this.saveCart();
    },

    saveCart() {
      localStorage.setItem('cart', JSON.stringify(this.cart));
    }
  }
}

window.checkoutApp = checkoutApp;

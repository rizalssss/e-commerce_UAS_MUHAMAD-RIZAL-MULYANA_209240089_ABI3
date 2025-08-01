document.addEventListener("DOMContentLoaded", function() {

  // Mendapatkan semua tombol 'Tambahkan ke Keranjang'
  // Kode ini sekarang mencari tag 'a' di dalam div dengan kelas 'cart-button'
  const addToCartButtons = document.querySelectorAll('.cart-button a');
  
  const cartIconContainer = document.querySelector('.cart'); // Elemen SVG ikon keranjang

  // Fungsi untuk menambahkan produk ke keranjang
  function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let found = false;

    cart.forEach(item => {
      if (item.name === product.name) {
        item.quantity++;
        found = true;
      }
    });

    if (!found) {
      cart.push(product);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} telah ditambahkan ke keranjang!`);
    updateCartIcon();
  }
  
  // Fungsi untuk memperbarui ikon keranjang (misalnya, jumlah item)
  function updateCartIcon() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    // Anda bisa menambahkan logika di sini untuk menampilkan jumlah item di ikon keranjang
    // Contoh sederhana:
    if (cart.length > 0) {
        // Tampilkan indikator jika keranjang tidak kosong
        console.log(`Keranjang berisi ${cart.length} item.`);
    } else {
        // Sembunyikan indikator jika keranjang kosong
        console.log(`Keranjang kosong.`);
    }
  }

  // Menambahkan event listener ke setiap tombol
  addToCartButtons.forEach(button => {
    button.addEventListener('click', function(event) {
      event.preventDefault(); // Mencegah link ke #
      
      const productCard = button.closest('.product-card');

      if (!productCard) {
        console.error("Elemen '.product-card' tidak ditemukan.");
        return;
      }
      
      // Mengambil detail produk dari struktur HTML
      const productNameElement = productCard.querySelector('.card-title h3 a');
      const productPriceElement = productCard.querySelector('.item-price');

      if (!productNameElement || !productPriceElement) {
        console.error("Nama atau harga produk tidak ditemukan.");
        return;
      }

      const productName = productNameElement.textContent.trim();
      const productPrice = parseFloat(productPriceElement.textContent.replace(/[^0-9,]/g, '').replace(',', '.')) || 0;

      const product = {
        name: productName,
        price: productPrice,
        quantity: 1
      };
      
      addToCart(product);
    });
  });

  // Panggil fungsi ini saat halaman dimuat
  updateCartIcon();
});

const WHATSAPP_NUMBER = "6281234567890";

// DATA PRODUK
const products = [
  {
    id: 1,
    name: "Royal Gold Classic",
    price: 12500000,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700",
    description: "Jam tangan klasik dengan desain elegan."
  },
  {
    id: 2,
    name: "Silver Chronograph",
    price: 8900000,
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700",
    description: "Chronograph premium dengan desain modern."
  },
  {
    id: 3,
    name: "Black Executive",
    price: 15750000,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700",
    description: "Jam tangan hitam dengan karakter eksklusif."
  },
  {
    id: 4,
    name: "Luxury Leather",
    price: 7200000,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700",
    description: "Strap kulit dengan sentuhan klasik."
  },
  {
    id: 5,
    name: "Golden Heritage",
    price: 18500000,
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=700",
    description: "Desain mewah dengan nuansa emas."
  },
  {
    id: 6,
    name: "Premium Silver",
    price: 9900000,
    image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=700",
    description: "Koleksi premium dengan tampilan minimalis."
  }
];

let cart = [];

function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number);
}

// TAMPILKAN PRODUK
function renderProducts() {
  const container = document.getElementById("productList");

  container.innerHTML = products.map(product => `
    <div class="product-card">
      <img src="${product.image}"
           alt="${product.name}"
           loading="lazy"
           onerror="this.src='https://placehold.co/600x400/151515/c6a45c?text=Luxury+Watch'">

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${formatRupiah(product.price)}</p>
        <button onclick="addToCart(${product.id})">
          ADD TO CART
        </button>
      </div>
    </div>
  `).join("");
}

// TAMBAH KERANJANG
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(p => p.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  renderCart();
  alert(product.name + " berhasil ditambahkan!");
}

// TAMPILKAN KERANJANG
function renderCart() {
  const container = document.getElementById("cartItems");

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <strong>${item.name}</strong>
      <br>
      ${formatRupiah(item.price)}
      <br>
      Jumlah: ${item.quantity}
      <button onclick="changeQuantity(${item.id}, -1)">-</button>
      <button onclick="changeQuantity(${item.id}, 1)">+</button>
    </div>
  `).join("") || "<p>Keranjang masih kosong.</p>";

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = formatRupiah(total);
}

// UBAH JUMLAH
function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  renderCart();
}

// BUKA KERANJANG
function toggleCart() {
  document.getElementById("cartOverlay")
    .classList.toggle("active");
}

// CHECKOUT WHATSAPP
function checkout() {
  if (cart.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  let message = "Halo LUXETIME, saya ingin memesan:\n\n";

  cart.forEach(item => {
    message +=
      `- ${item.name}\n` +
      `  Jumlah: ${item.quantity}\n` +
      `  Harga: ${formatRupiah(item.price * item.quantity)}\n\n`;
  });

  message += `Total: ${formatRupiah(total)}\n`;
  message += "\nMohon informasi ketersediaan produk. Terima kasih.";

  const url = "https://wa.me/" +
    WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
}

// KONTAK
function contactUs() {
  window.open(
    "https://wa.me/" + WHATSAPP_NUMBER,
    "_blank"
  );
}

// JALANKAN
renderProducts();
renderCart();

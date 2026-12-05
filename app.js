
// ==========================================
// WS TOPUP - APP.JS
// ==========================================

const ADMIN_WHATSAPP = "6285210898212";
const DANA_NUMBER = "085210898212";

const games = [
  {
    id:"ml",name:"Mobile Legends",subtitle:"Diamond",
short:"ML",className:"cover-ml",
image:"1000259625.webp",
    items:[
      ["86 Diamonds","Rp20.000"],
      ["172 Diamonds","Rp39.000"],
      ["257 Diamonds","Rp58.000"],
      ["344 Diamonds","Rp77.000"],
      ["514 Diamonds","Rp114.000"],
      ["706 Diamonds","Rp154.000"]
    ]
  },
    {
    id:"ff",name:"Free Fire",subtitle:"Diamond",
    short:"FF",className:"cover-ff",
    image:"images.jpeg",
    items:[
      ["70 Diamonds","Rp10.000"],
      ["140 Diamonds","Rp20.000"],
      ["355 Diamonds","Rp49.000"],
      ["720 Diamonds","Rp98.000"],
      ["1.450 Diamonds","Rp195.000"],
      ["2.180 Diamonds","Rp290.000"]
    ]
  },
    {
    id:"pubg",name:"PUBG Mobile",subtitle:"UC",
    short:"P",className:"cover-pubg",
    image:"f3958fd8814bbe41a967f6aaab3ec533396d9b39b9684cb003cdf75461889bdd_600.jpeg",
    items:[
      ["60 UC","Rp16.000"],
      ["325 UC","Rp79.000"],
      ["660 UC","Rp155.000"],
      ["1.800 UC","Rp389.000"],
      ["3.850 UC","Rp779.000"],
      ["8.100 UC","Rp1.550.000"]
    ]
  }
];


let selectedGame = null;
let selectedItem = null;
let cart = [];

const $ = s => document.querySelector(s);
const money = n => "Rp" + n.toLocaleString("id-ID");
const parsePrice = s => Number(s.replace(/[^\d]/g,""));

const toast = msg => {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"),2400);
};

const safe = s => String(s).replace(/[&<>"']/g,c=>({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
}[c]));

// ==========================================
// INFORMASI PEMBAYARAN
// ==========================================



function setupPaymentInfo() {
  const paymentSelect = $("#paymentMethod");
  if (!paymentSelect) return;

  let info = $("#paymentInfo");

  if (!info) {
    info = document.createElement("div");
    info.id = "paymentInfo";
    info.style.cssText = `
      display:none;
      margin-top:12px;
      padding:14px;
      border:1px solid rgba(155,112,255,.35);
      border-radius:12px;
      background:#171c35;
      color:#f7f8ff;
      font-size:13px;
      line-height:1.6;
    `;
    paymentSelect.insertAdjacentElement("afterend", info);
  }

  async function copyPaymentValue(value, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const temp = document.createElement("textarea");
        temp.value = value;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();

        const copied = document.execCommand("copy");
        temp.remove();

        if (!copied) throw new Error("Gagal menyalin");
      }

      toast(label + " berhasil disalin.");
    } catch (error) {
      toast("Tidak bisa menyalin. Silakan salin manual.");
    }
  }

  function addCopyButtons() {
    info.querySelectorAll("[data-copy-value]").forEach(button => {
      button.addEventListener("click", () => {
        copyPaymentValue(
          button.dataset.copyValue,
          button.dataset.copyLabel
        );
      });
    });
  }

  function updatePaymentInfo() {
    const payment = paymentSelect.value;

    if (payment === "QRIS") {
      info.style.display = "block";
      info.innerHTML = `
        <b style="display:block;margin-bottom:10px">
          Pembayaran QRIS WS TOPUP
        </b>

        <img
          src="qris-wstopup.jpg"
          alt="QRIS WS TOPUP"
          style="
            display:block;
            width:100%;
            max-width:280px;
            margin:10px auto;
            border-radius:12px;
            background:white;
            padding:8px;
          "
        >

        <p style="text-align:center;color:#c4c9dc">
          Scan QRIS menggunakan aplikasi pembayaran Anda.
          Periksa nama penerima dan nominal sebelum membayar.
        </p>

        <p style="color:#65e5e2;text-align:center">
          Silakan kirim bukti pembayaran kepada admin WS TOPUP.
        </p>
      `;
    } else if (payment === "DANA") {
      info.style.display = "block";
      info.innerHTML = `
        <b style="display:block;margin-bottom:8px">
          Pembayaran DANA WS TOPUP
        </b>

        <div style="margin-bottom:10px">
          Nomor DANA:
          <strong style="font-size:17px;color:#65e5e2">
            ${DANA_NUMBER}
          </strong>
        </div>

        <button type="button" id="copyDana"
          style="
            padding:10px 14px;
            border:0;
            border-radius:8px;
            background:#65e5e2;
            color:#090b18;
            font-weight:bold;
            cursor:pointer;
          ">
          Salin Nomor DANA
        </button>

        <p style="margin:10px 0 0;color:#c4c9dc">
          Pastikan nama penerima dan jumlah pembayaran benar.
          Konfirmasi kepada admin sebelum membayar.
        </p>
      `;

      $("#copyDana").addEventListener("click", copyDanaNumber);

    } else if (payment === "OVO" || payment === "GoPay") {
      const number = "085210898212";

      info.style.display = "block";
      info.innerHTML = `
        <b style="display:block;margin-bottom:10px">
          Pembayaran ${payment} WS TOPUP
        </b>

        <p>Nomor tujuan:</p>

        <strong style="font-size:19px;color:#65e5e2">
          ${number}
        </strong>

        <br><br>

        <button type="button"
          data-copy-value="${number}"
          data-copy-label="Nomor ${payment}"
          style="
            padding:10px 14px;
            border:0;
            border-radius:8px;
            background:#65e5e2;
            color:#090b18;
            font-weight:bold;
          ">
          Salin Nomor ${payment}
        </button>

        <p style="margin-top:10px;color:#c4c9dc">
          Pastikan nama penerima dan jumlah pembayaran benar.
          Kirim bukti pembayaran kepada admin WS TOPUP.
        </p>
      `;

      addCopyButtons();

    } else if (payment === "Transfer Bank") {
      info.style.display = "block";
      info.innerHTML = `
        <b style="display:block;margin-bottom:12px">
          Transfer Bank WS TOPUP
        </b>

        <div style="margin-bottom:16px">
          <strong style="color:#65e5e2;font-size:16px">
            Bank Syariah Indonesia (BSI)
          </strong>

          <p style="margin:5px 0">
            Nomor rekening: <strong>7315880631</strong>
          </p>

          <p style="margin:5px 0">
            Atas nama: Wahdatul Samawi
          </p>

          <button type="button"
            data-copy-value="7315880631"
            data-copy-label="Nomor rekening BSI"
            style="
              padding:9px 12px;
              border:0;
              border-radius:8px;
              background:#65e5e2;
              color:#090b18;
              font-weight:bold;
            ">
            Salin Rekening BSI
          </button>
        </div>

        <div style="border-top:1px solid #414763;padding-top:12px">
          <strong style="color:#65e5e2;font-size:16px">
            SeaBank
          </strong>

          <p style="margin:5px 0">
            Nomor rekening: <strong>901107491311</strong>
          </p>

          <p style="margin:5px 0">
            Atas nama: Wahdatul Samawi
          </p>

          <button type="button"
            data-copy-value="901107491311"
            data-copy-label="Nomor rekening SeaBank"
            style="
              padding:9px 12px;
              border:0;
              border-radius:8px;
              background:#65e5e2;
              color:#090b18;
              font-weight:bold;
            ">
            Salin Rekening SeaBank
          </button>
        </div>

        <p style="margin-top:12px;color:#c4c9dc">
          Pilih salah satu rekening. Pastikan nama penerima
          dan jumlah pembayaran benar.
        </p>
      `;

      addCopyButtons();

    } else if (payment) {
      info.style.display = "block";
      info.innerHTML = `
        <b>Instruksi Pembayaran ${safe(payment)}</b>
        <p style="margin:6px 0 0;color:#c4c9dc">
          Hubungi admin WS TOPUP untuk instruksi pembayaran
          ${safe(payment)}.
          Jangan membayar sebelum mendapat konfirmasi admin.
        </p>
      `;
    } else {
      info.style.display = "none";
      info.innerHTML = "";
    }
  }

  paymentSelect.addEventListener("change", updatePaymentInfo);
  updatePaymentInfo();
}


async function copyDanaNumber() {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(DANA_NUMBER);
    } else {
      const temp = document.createElement("textarea");
      temp.value = DANA_NUMBER;
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();

      const copied = document.execCommand("copy");
      temp.remove();

      if (!copied) throw new Error("Gagal menyalin");
    }

    toast("Nomor DANA berhasil disalin.");
  } catch (error) {
    toast("Tidak bisa menyalin. Silakan salin manual.");
  }
}

// ==========================================
// DAFTAR GAME
// ==========================================

function renderGames(filter = "") {
  $("#gameGrid").innerHTML = games
    .filter(g => g.name.toLowerCase().includes(filter.toLowerCase()))
    .map(g => `
      <article class="game-card"
        data-game="${g.id}"
        tabindex="0"
        role="button"
        aria-label="Pilih ${g.name}">
        <div class="game-cover ${g.className}">
  ${g.image ? `<img src="${g.image}" alt="${g.name}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;">` : g.short}
</div>
        <div class="game-info">
          <h3>${g.name}</h3>
          <p>${g.subtitle} • ${g.items.length} pilihan</p>
        </div>
        <span class="game-arrow">↗</span>
      </article>
    `).join("") ||
    '<p style="color:#929bb8;font-size:12px">Game tidak ditemukan.</p>';

  document.querySelectorAll(".game-card").forEach(card => {
    const open = () => openProduct(card.dataset.game);
    card.addEventListener("click",open);
    card.addEventListener("keydown",e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

// ==========================================
// PRODUK
// ==========================================

function openProduct(id) {
  selectedGame = games.find(g => g.id === id);
  selectedItem = null;

  $("#modalTitle").textContent = selectedGame.name;
  $("#modalSubtitle").textContent = selectedGame.subtitle;
  $("#modalIcon").textContent = selectedGame.short;

  $("#playerId").value = "";
  $("#serverId").value = "";

  $("#denomGrid").innerHTML = selectedGame.items.map((item,i) => `
    <button class="denom-option" type="button" data-index="${i}">
      <b>${item[0]}</b>
      <small>${item[1]}</small>
    </button>
  `).join("");

  document.querySelectorAll(".denom-option").forEach(btn => {
    btn.addEventListener("click",() => {
      selectedItem = selectedGame.items[Number(btn.dataset.index)];

      document.querySelectorAll(".denom-option")
        .forEach(x => x.classList.remove("selected"));

      btn.classList.add("selected");
    });
  });

  showModal("#productModal");
}

// ==========================================
// MODAL
// ==========================================

function showModal(id) {
  $(id).classList.add("open");
  $(id).setAttribute("aria-hidden","false");
}

function hideModal(id) {
  $(id).classList.remove("open");
  $(id).setAttribute("aria-hidden","true");
}

// ==========================================
// FORM PRODUK
// ==========================================

$("#orderForm").addEventListener("submit",e => {
  e.preventDefault();

  if (!selectedItem) {
    toast("Pilih nominal terlebih dahulu.");
    return;
  }

  const player = $("#playerId").value.trim();
  const server = $("#serverId").value.trim();

  if (!player) {
    toast("Masukkan Player ID terlebih dahulu.");
    return;
  }

  cart.push({
    game:selectedGame.name,
    product:selectedItem[0],
    price:parsePrice(selectedItem[1]),
    priceText:selectedItem[1],
    player,
    server
  });

  renderCart();
  hideModal("#productModal");
  toast("Produk ditambahkan ke keranjang.");
});

// ==========================================
// KERANJANG
// ==========================================

function renderCart() {
  $("#cartCount").textContent = cart.length;

  $("#cartTotal").textContent = money(
    cart.reduce((s,x) => s + x.price,0)
  );

  $("#cartItems").innerHTML = cart.length
    ? cart.map((x,i) => `
      <div class="cart-row">
        <div class="cart-row-main">
          <b>${safe(x.game)} — ${safe(x.product)}</b>
          <small>
            ID: ${safe(x.player)}
            ${x.server ? " • Server: " + safe(x.server) : ""}
          </small>
        </div>
        <strong>${x.priceText}</strong>
        <button class="remove-item"
          data-remove="${i}"
          aria-label="Hapus item">×</button>
      </div>
    `).join("")
    : `
      <div class="empty-cart">
        <span>🛒</span>
        <b>Keranjang masih kosong</b>
        <p>Pilih game dan nominal untuk mulai memesan.</p>
      </div>
    `;

  document.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click",() => {
      cart.splice(Number(btn.dataset.remove),1);
      renderCart();
    });
  });
}

// ==========================================
// BUKA TUTUP KERANJANG
// ==========================================

function openCart() {
  $("#cartDrawer").classList.add("open");
  $("#cartBackdrop").classList.add("open");
  $("#cartDrawer").setAttribute("aria-hidden","false");
}

function closeCart() {
  $("#cartDrawer").classList.remove("open");
  $("#cartBackdrop").classList.remove("open");
  $("#cartDrawer").setAttribute("aria-hidden","true");
}

$("#cartOpen").addEventListener("click",openCart);
$("#cartClose").addEventListener("click",closeCart);
$("#cartBackdrop").addEventListener("click",closeCart);

// ==========================================
// TUTUP MODAL
// ==========================================

document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click",() => {
    hideModal("#" + btn.closest(".modal-backdrop").id);
  });
});

document.querySelectorAll(".modal-backdrop").forEach(bg => {
  bg.addEventListener("click",e => {
    if (e.target === bg) hideModal("#" + bg.id);
  });
});

// ==========================================
// CHECKOUT
// ==========================================

$("#checkoutBtn").addEventListener("click",() => {
  if (!cart.length) {
    toast("Keranjang masih kosong.");
    return;
  }

  closeCart();

  const summary = cart.map((x,i) =>
    `${i+1}. ${x.game} — ${x.product} (${x.priceText})
Player ID: ${x.player}${x.server ? " | Server: " + x.server : ""}`
  ).join("\n\n");

  $("#checkoutSummary").textContent =
    summary + "\n\nSubtotal: " +
    money(cart.reduce((s,x) => s + x.price,0));

  showModal("#checkoutModal");
});

// ==========================================
// KIRIM PESANAN WHATSAPP
// ==========================================

$("#sendOrder").addEventListener("click",() => {
  const name = $("#customerName").value.trim();
  const contact = $("#customerContact").value.trim();
  const payment = $("#paymentMethod").value;

  if (!name || !contact) {
    toast("Lengkapi nama dan nomor WhatsApp.");
    return;
  }

  if (!payment) {
    toast("Pilih metode pembayaran terlebih dahulu.");
    return;
  }

  if (!cart.length) {
    toast("Keranjang kosong.");
    return;
  }

  const detail = cart.map((x,i) =>
    `${i+1}. ${x.game} - ${x.product}
Player ID: ${x.player}${x.server ? " | Server: " + x.server : ""}
Harga contoh: ${x.priceText}`
  ).join("\n\n");

  const subtotal = cart.reduce((s,x) => s + x.price,0);

  
let paymentDetail = "";

if (payment === "QRIS") {
  paymentDetail = "\nPembayaran menggunakan QRIS WS TOPUP.";
} else if (payment === "DANA") {
  paymentDetail = `\nNomor tujuan DANA: ${DANA_NUMBER}`;
} else if (payment === "OVO") {
  paymentDetail = "\nNomor tujuan OVO: 085210898212";
} else if (payment === "GoPay") {
  paymentDetail = "\nNomor tujuan GoPay: 085210898212";
} else if (payment === "Transfer Bank") {
  paymentDetail =
    "\nPilihan rekening transfer:" +
    "\nBSI: 7315880631 a.n. Wahdatul Samawi" +
    "\nSeaBank: 901107491311 a.n. Wahdatul Samawi";
}

paymentDetail += "\nStatus: Menunggu konfirmasi admin.";

  const msg = `Halo admin WS TOPUP!

Nama: ${name}
WhatsApp: ${contact}
Metode Pembayaran: ${payment}${paymentDetail}

${detail}

Subtotal contoh: ${money(subtotal)}

Mohon konfirmasi pesanan dan pembayaran saya.
Saya akan menunggu instruksi admin sebelum melakukan pembayaran.

Terima kasih.`;

  const url =
  `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(msg)}`;

window.location.href = url;
});

// ==========================================
// PENCARIAN
// ==========================================

$("#gameSearch").addEventListener("input",e => {
  renderGames(e.target.value);
});

// ==========================================
// BANTUAN WHATSAPP
// ==========================================

$("#helpWhatsapp").addEventListener("click",e => {
  e.preventDefault();
  window.open(
    `https://wa.me/${ADMIN_WHATSAPP}`,
    "_blank"
  );
});

// ==========================================
// TAMPILAN AWAL
// ==========================================

$("#year").textContent = new Date().getFullYear();

setupPaymentInfo();
renderGames();
renderCart();

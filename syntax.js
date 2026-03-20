/* MENU MOBILE */

const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".nav-menu");

toggle.addEventListener("click", function () {
  menu.classList.toggle("active");
});

/* SCROLL SHOP NOW */

document.getElementById("shopBtn").onclick = function () {
  document.getElementById("products").scrollIntoView({
    behavior: "smooth",
  });
};

/* BUY BUTTON */

const buttons = document.querySelectorAll(".product button");

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    alert("Produk berhasil ditambahkan ke keranjang");
  });
});

/* LIKE COUNTER */

const likes = document.querySelectorAll(".like");

likes.forEach(function (like) {
  like.addEventListener("click", function () {
    let number = parseInt(like.innerText.replace("👍", ""));
    number++;
    like.innerText = "👍 " + number;
  });
});

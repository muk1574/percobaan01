// Fungsi untuk memuat halaman ke area konten
function loadPage(page) {
  fetch(`pages/${page}.html`)
    .then(response => response.text())
    .then(data => {
      document.getElementById("content-area").innerHTML = data;
    })
    .catch(err => {
      document.getElementById("content-area").innerHTML = "<p>Halaman tidak ditemukan.</p>";
    });
}

// Event listener untuk klik menu
document.querySelectorAll(".menu-link").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();

    document.querySelectorAll(".menu-link").forEach(item => item.classList.remove("active"));
    this.classList.add("active");

    const page = this.getAttribute("data-page");
    document.querySelector("header h1").textContent = this.textContent.trim();
    loadPage(page);
  });
});

// Muat halaman default (home)
window.onload = () => {
  loadPage("home");
};

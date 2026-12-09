var detailBerita = document.getElementById("detailBerita");

var params = new URLSearchParams(window.location.search);
var id = params.get("id");

var daftar = JSON.parse(localStorage.getItem("daftarBerita"));

if (daftar == null || daftar[id] == null) {
  detailBerita.innerHTML = "<p>Berita tidak ditemukan, balik ke halaman utama dulu ya.</p>";
} else {
  var berita = daftar[id];

  var tanggal = new Date(berita.publishedAt).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  var penulis = berita.author;
  if (penulis == null) {
    penulis = "-";
  }

  var deskripsi = berita.description;
  if (deskripsi == null) {
    deskripsi = "";
  }

  // hapus tulisan [+123 chars] di akhir content
  var isi = berita.content;
  if (isi == null) {
    isi = "";
  }
  isi = isi.replace(/\[\+\d+ chars\]/, "");

  var html = '<div class="detail">';
  html += "<h2>" + berita.title + "</h2>";
  html += '<p class="info">' + berita.source.name + " | " + tanggal + " | Penulis: " + penulis + "</p>";
  html += '<img src="' + berita.urlToImage + '" alt="gambar berita">';
  html += "<p>" + deskripsi + "</p>";
  html += "<p>" + isi + "</p>";
  html += '<a class="tombol" href="' + berita.url + '" target="_blank">Baca selengkapnya</a>';
  html += "</div>";

  detailBerita.innerHTML = html;
  document.title = berita.title;
}

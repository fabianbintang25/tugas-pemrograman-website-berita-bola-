var API_KEY = ;
var daftarBerita = document.getElementById("daftarBerita");
var pesan = document.getElementById("pesan");
var inputCari = document.getElementById("inputCari");
var tombolCari = document.getElementById("tombolCari");

async function ambilBerita(kataKunci) {
  pesan.innerText = "Loading...";
  daftarBerita.innerHTML = "";

  var query = "football";
  if (kataKunci != "") {
    query = kataKunci + " football";
  }

  var url =
    "https://newsapi.org/v2/everything?q=" + encodeURIComponent(query) +
    "&language=en&sortBy=publishedAt&pageSize=21&apiKey=" + API_KEY;

  try {
    var response = await fetch(url);
    var data = await response.json();
    console.log(data);

    if (data.status != "ok") {
      pesan.innerText = "Gagal ambil data: " + data.message;
      return;
    }

    var hasil = [];
    for (var i = 0; i < data.articles.length; i++) {
      var berita = data.articles[i];
      if (berita.title != "[Removed]" && berita.urlToImage != null) {
        hasil.push(berita);
      }
    }

    if (hasil.length == 0) {
      pesan.innerText = "Berita tidak ditemukan";
      return;
    }

    // disimpan buat dipakai di halaman detail
    localStorage.setItem("daftarBerita", JSON.stringify(hasil));

    pesan.innerText = "";
    tampilkanBerita(hasil);
  } catch (error) {
    console.log(error);
    pesan.innerText = "Terjadi error, cek internet kamu";
  }
}

function tampilkanBerita(hasil) {
  var isiHtml = "";

  for (var i = 0; i < hasil.length; i++) {
    var berita = hasil[i];
    var deskripsi = berita.description;
    if (deskripsi == null) {
      deskripsi = "";
    }

    isiHtml += '<div class="kartu">';
    isiHtml += '<img src="' + berita.urlToImage + '" alt="gambar berita">';
    isiHtml += '<div class="isi">';
    isiHtml += "<h3>" + berita.title + "</h3>";
    isiHtml += '<p class="sumber">' + berita.source.name + "</p>";
    isiHtml += '<p class="deskripsi">' + deskripsi.substring(0, 100) + "...</p>";
    isiHtml += '<a href="detail.html?id=' + i + '">Baca Detail</a>';
    isiHtml += "</div>";
    isiHtml += "</div>";
  }

  daftarBerita.innerHTML = isiHtml;
}

tombolCari.addEventListener("click", function () {
  ambilBerita(inputCari.value);
});

inputCari.addEventListener("keypress", function (e) {
  if (e.key == "Enter") {
    ambilBerita(inputCari.value);
  }
});

ambilBerita("");

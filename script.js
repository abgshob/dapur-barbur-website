
// ==========================================
// 1. MENGHUBUNGKAN FORM PEMESANAN
// ==========================================

const form = document.getElementById("form-pemesanan");

const inputSantuy = document.getElementById("santuy");
const inputBarBar = document.getElementById("barbar");
const inputTempe = document.getElementById("tempe");
const inputWhatsApp = document.getElementById("whatsapp");
const tampilanTotal = document.getElementById("total-harga");
const btnPesan = document.getElementById("btn-pesan");
const pesanError = document.getElementById("pesan-error");

// ==========================================
// 2. MENENTUKAN HARGA PRODUK
// ==========================================

const hargaSantuy = 19000;
const hargaBarBar = 21000;
const hargaTempe = 25000;


// ==========================================
// 3. FORMAT ANGKA MENJADI RUPIAH
// ==========================================

function formatRupiah(angka) {

    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);

}


// ==========================================
// 4. FUNGSI MENGHITUNG TOTAL HARGA
// ==========================================

function hitungTotal() {

    const jumlahSantuy = Number(inputSantuy.value) || 0;
    const jumlahBarBar = Number(inputBarBar.value) || 0;
    const jumlahTempe = Number(inputTempe.value) || 0;

    const subtotalSantuy = jumlahSantuy * hargaSantuy;
    const subtotalBarBar = jumlahBarBar * hargaBarBar;
    const subtotalTempe = jumlahTempe * hargaTempe;

    const total = subtotalSantuy + subtotalBarBar + subtotalTempe;

    tampilanTotal.textContent = formatRupiah(total);

    return total;

}


// ==========================================
// 5. MENGHITUNG OTOMATIS
// ==========================================

inputSantuy.addEventListener("input", hitungTotal);
inputBarBar.addEventListener("input", hitungTotal);
inputTempe.addEventListener("input", hitungTotal);

hitungTotal();

// ==========================================
// 6. VALIDASI NOMOR WHATSAPP
// ==========================================

inputWhatsApp.addEventListener("input", function() {

    this.value = this.value.replace(/[^0-9]/g, "");

    if (this.value.length > 13) {
        this.value = this.value.slice(0, 13);
    }

});

// MENGHAPUS PESAN ERROR OTOMATIS
form.addEventListener("input", function(){
    pesanError.textContent = "";
});

// ==========================================
// 7. MENGIRIM PESANAN KE WHATSAPP
// ==========================================

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Menghapus pesan kesalahan sebelumnya
    pesanError.textContent = "";

    // Mengambil data pelanggan
    const nama = document.getElementById("nama").value.trim();
    const whatsapp = inputWhatsApp.value.trim();
    const catatan = document.getElementById("catatan").value;

    // Mengambil jumlah produk
    const jumlahSantuy = Number(inputSantuy.value) || 0;
    const jumlahBarBar = Number(inputBarBar.value) || 0;
    const jumlahTempe = Number(inputTempe.value) || 0;

    // VALIDASI NAMA
    if (nama.length < 3) {
        pesanError.textContent = "Nama harus diisi minimal 3 karakter!";
        document.getElementById("nama").focus();
        return;
    }

    // VALIDASI NOMOR WHATSAPP
    if (!/^08[0-9]{8,11}$/.test(whatsapp)) {
        pesanError.textContent =
            "Nomor WhatsApp harus diawali 08 dan terdiri dari 10–13 angka!";
        inputWhatsApp.focus();
        return;
    }

    // VALIDASI JUMLAH PRODUK
    if (
        jumlahSantuy < 0 ||
        jumlahBarBar < 0 ||
        jumlahTempe < 0
    ) {
        pesanError.textContent = "Jumlah produk tidak boleh negatif!";
        inputSantuy.focus();
        return;
    }

    // VALIDASI MINIMAL SATU PRODUK
    if (jumlahSantuy + jumlahBarBar + jumlahTempe === 0) {
        pesanError.textContent = "Silakan pilih minimal satu produk!";
        inputSantuy.focus();
        return;
    }

    // MENGUBAH TAMPILAN TOMBOL
    btnPesan.textContent = "Memproses Pesanan...";
    btnPesan.disabled = true;    


    // MENGHITUNG TOTAL PEMBAYARAN
    const total = hitungTotal();

    // MEMBUAT DAFTAR PESANAN
    let daftarPesanan = "";

    if (jumlahSantuy > 0) {
        daftarPesanan +=
            "Sambal Cumi Level Santuy\n" +
            jumlahSantuy + " x " + formatRupiah(hargaSantuy) +
            " = " + formatRupiah(jumlahSantuy * hargaSantuy) + "\n\n";
    }

    if (jumlahBarBar > 0) {
        daftarPesanan +=
            "Sambal Cumi Level BarBar\n" +
            jumlahBarBar + " x " + formatRupiah(hargaBarBar) +
            " = " + formatRupiah(jumlahBarBar * hargaBarBar) + "\n\n";
    }

    if (jumlahTempe > 0) {
        daftarPesanan +=
            "Tempe Kering, Kacang, Teri\n" +
            jumlahTempe + " x " + formatRupiah(hargaTempe) +
            " = " + formatRupiah(jumlahTempe * hargaTempe) + "\n\n";
    }

    // NOMOR WHATSAPP DAPUR BARBUR
    const nomorTujuan = "6285828673257";

    // MEMBUAT PESAN WHATSAPP
    const pesan =
        "Halo Dapur BarBur, saya ingin memesan:\n\n" +
        "Nama: " + nama + "\n" +
        "Nomor WhatsApp: " + whatsapp + "\n\n" +
        "DAFTAR PESANAN:\n\n" +
        daftarPesanan +
        "TOTAL PEMBAYARAN: " + formatRupiah(total) + "\n\n" +
        "Catatan: " + (catatan.trim() || "-");

    // MENGUBAH PESAN MENJADI URL
    const pesanEncoded = encodeURIComponent(pesan);

    const url = "https://wa.me/" + nomorTujuan +
                "?text=" + pesanEncoded;

    // MEMBUKA WHATSAPP
    window.open(url, "_blank");
    btnPesan.textContent = "Pesan melalui WhatsApp";
    btnPesan.disabled = false;

});


// ==========================================
// 8. FITUR BACK TO TOP
// ==========================================

const btnTop = document.getElementById("btnTop");

function tampilkanTombol() {

    if (window.scrollY > 300) {

        btnTop.style.display = "block";

    } else {

        btnTop.style.display = "none";

    }

}

window.addEventListener("scroll", tampilkanTombol);

window.addEventListener("load", tampilkanTombol);

btnTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

const produk = {
  nama: "Kopi Susu",
  hargaSatuan: 20000,
  kategori: "Minuman",
};

let jumlahBeli = 3;
const TARIF_PAJAK = 0.11; // konstanta global pakai UPPER_SNAKE_CASE

const subtotal = produk.hargaSatuan * jumlahBeli;
const pajak = subtotal * TARIF_PAJAK;
const totalAkhir = subtotal + pajak;

console.log("Nama produk:", produk.nama);
console.log("Subtotal:", subtotal);
console.log("Pajak:", pajak);
console.log("Total akhir:", totalAkhir);

// jumlahBeli boleh diubah karena dideklarasikan pakai `let`,
// bukan `const`. const cuma ngunci variabel `produk` (referensinya),
// bukan variabel lain seperti jumlahBeli.
jumlahBeli = 5;

console.log("Tipe data totalAkhir:", typeof totalAkhir);

let stokBarang = "50"; // ini String, bukan Number!
let barangTerjual = 12;

let sisaStok = stokBarang - barangTerjual;
let totalDenganTambahan = stokBarang + barangTerjual;

console.log(sisaStok); // 38
console.log(totalDenganTambahan); // "5012"

let totalDenganTambahan = Number(stokBarang) + barangTerjual; // 62

//Perbedaan perilaku ini murni karena operator - dan + punya aturan konversi tipe data yang berbeda di JavaScript, bukan karena variabelnya berubah

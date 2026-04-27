const daftarJurusan = [
    { nama: "DKV", deskripsi: "Desain Komunikasi Visual", img: "https://assets.kompasiana.com/items/album/2024/05/16/wartawan-6645ff59c57afb2f01489782.jpg?t=o&v=770" },
    { nama: "PPLG", deskripsi: "Pengembangan Perangkat Lunak & Gim", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcmx9nBo_fztmA1Ijim4BNsn0iZiwwHm7uUg&s" },
    { nama: "TATA BUSANA", deskripsi: "Fashion Design", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn-3M-uCZTFxi-ufSFB5U8YLilT0IFk17vCA&s" },
    { nama: "MPLB", deskripsi: "Manajemen Perkantoran & Layanan Bisnis", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2gMPy9CBT1ql9HSrw1Dp3rXhoA0zFGupYtw&s" },
    { nama: "PEMASARAN", deskripsi: "Bisnis Digital & Pemasaran", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCGXK4trq4uBx5-FC3xyfefJJ9pZYsqOpo5g&s" },
    { nama: "BCF", deskripsi: "Broadcasting & Perfilman", img: "https://www.ciputra.ac.id/wp-content/uploads/2023/09/Broadcasting-Artinya-Memahami-Esensi-Penyiaran.jpg" },
    { nama: "AKL", deskripsi: "Akuntansi & Keuangan Lembaga", img: "https://storage.googleapis.com/wpc-storage/jadipcpm.id/2024/11/a55d6217-image.webp" }
];

const container = document.getElementById('jurusan-container');

// Fungsi untuk merender card ke dalam HTML
daftarJurusan.forEach(jurusan => {
    const card = document.createElement('div');
    card.className = 'card';
    
    card.innerHTML = `
        <img src="${jurusan.img}" alt="${jurusan.nama}">
        <h3>${jurusan.nama}</h3>
        <div class="card-footer">${jurusan.deskripsi}</div>
    `;

    // Event Klik sederhana
    card.addEventListener('click', () => {
        alert(`Anda memilih jurusan: ${jurusan.nama}`);
    });

    container.appendChild(card);
});
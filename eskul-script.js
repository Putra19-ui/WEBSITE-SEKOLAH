const dataEskul = [
    { nama: "PMR", img: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=400" },
    { nama: "Sispala", img: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=400" },
    { nama: "PRAMUKA", img: "https://img.antaranews.com/cache/1200x800/2014/08/20140815Presiden-HUT-Pramuka-140814-wsj-6.jpg.webp" },
    { nama: "FUTSAL", img: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=400" },
    { nama: "VOLLEY BALL", img: "https://cdn.britannica.com/81/198481-050-10CED2D9/Gilberto-Godoy-Filho-ball-Brazil-Argentina-volleyball-2007.jpg?w=300" },
    { nama: "GREEN GENERATION", img: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=400" },
    { nama: "IRMA", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgtjeM0T4rVoDm_85-yeuUgiMSE8Ya54WYeQ&s" },
    { nama: "KIR", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqjjTia4L2PS3DnrtKpNd3g4_aXVgMnEycJw&s" },
    { nama: "PASKIBRA", img: "https://cdn.setneg.go.id/_multimedia/photo/20190817/0038WhatsApp_Image_2019-08-17_at_6.48.17_PM_1_.jpeg" },
    { nama: "KESENIAN", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm632BN-zoxzavapsaiV5O4txMMiWO7NJ_Fg&s" }
];  

const container = document.getElementById('eskul-list');

dataEskul.forEach(eskul => {
    const card = document.createElement('div');
    card.className = 'eskul-box';
    
    card.innerHTML = `
        <img src="${eskul.img}" alt="${eskul.nama}">
        <h3>${eskul.nama}</h3>
    `;
    
    card.addEventListener('click', () => {
        alert("Kamu memilih eskul: " + eskul.nama);
    });
    
    container.appendChild(card);
});
function showAlert() {
    alert("Semangat untuk masa depan SMKN 1 Banjar yang maju!");
}

// Efek scroll sederhana untuk navbar
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.backgroundColor = '#1a252f';
    } else {
        nav.style.backgroundColor = '#2c3e50';
    }
});
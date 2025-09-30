const buttonkiri = document.getElementById('Kiri'); 
const buttonkanan = document.getElementById('kanan');
const slider = document.querySelector('.carosel');
const ukuran = document.querySelector('.card');

buttonkanan.addEventListener('click', () => {
    const lebarKartu = ukuran.offsetWidth; 
    const jarak = 30; 

    slider.scrollBy({ 
        left: lebarKartu + jarak, 
        behavior: 'smooth' 
    });
});

buttonkiri.addEventListener('click', () => {
    const lebarKartu = ukuran.offsetWidth;
    const jarak = 30;

    slider.scrollBy({ 
        left: -(lebarKartu + jarak), 
        behavior: 'smooth' 
    });
});
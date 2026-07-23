$(document).ready(function(){
  $('.slider').slick({
    arrows: true,
    dots: true,
    adaptiveHeight: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    speed: 1000,
    initialSlide: 0,
    autoplay: false,
    autoplaySpeed: 1500,
    pauseOnFocus: true,
    pauseOnHover: true,
    pauseOnDotsHover: true,
    swipe: true,
    touchThreshold: 10,
    touchMove: true,
    vertical: false,
    asNavFor: ".sliderbig",
    prevArrow: '<button type="button" class="slick-prev"><img src="images/sl-arrow_l.svg" alt="Назад"></button>',
    nextArrow: '<button type="button" class="slick-next"><img src="images/sl-arrow_r.svg" alt="Вперед"></button>'
  });

  $('.sliderbig').slick({
    arrows: false,
    fade: true,
    slidesToShow: 1,
    asNavFor: ".slider",
  });
  
  console.log('DOM полностью загружен и разобран');
});

// Работа с аудио
const audio = document.getElementById('myAudio2');
const toggleBtn = document.getElementById('audioToggleBtn');

function toggleAudio() {
    if (audio.paused) {
        audio.play().then(() => {
            toggleBtn.classList.add('playing');
        }).catch(e => console.log("Ошибка воспроизведения:", e));
    } else {
        audio.pause();
        toggleBtn.classList.remove('playing');
    }
}

// Автозапуск после первого клика по странице (требование современных браузеров)
document.addEventListener('click', function initAudio() {
    if (audio.paused) {
        audio.play().then(() => {
            toggleBtn.classList.add('playing');
            // Удаляем обработчик после первого успешного клика
            document.removeEventListener('click', initAudio);
        }).catch(e => {
            console.log("Браузер заблокировал автозапуск, ждем клика по кнопке");
        });
    }
}, { once: true });
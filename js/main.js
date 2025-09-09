document.addEventListener('DOMContentLoaded', function ititSlides () {
  document.removeEventListener('DOMContentLoaded', ititSlides);
  const container = document.querySelector('.slide-section');

  if (!container) {
    return;
  }

  const slides = container.querySelectorAll('.slide');
  // const images = container.querySelectorAll('.slide .slide-image');
  const infos = container.querySelectorAll('.slide-info');
  const prevBtn = container.querySelector('.prev');
  const nextBtn = container.querySelector('.next');
  let currentIndex = 0;
  const totalSlides = slides.length;

  // Работа пагинатора
  const paginator = container.querySelector('.paginator');
  const paginatorItem = document.createElement('div');
  paginatorItem.classList.add('paginator-item');

  for (let i = 0; i < totalSlides; i++) {
    const button = paginatorItem.cloneNode(true);
    paginator.appendChild(button);
  }

  const paginatorItems = paginator.querySelectorAll('.paginator-item');

  const clearActiveClassPaginator = () => {
    paginatorItems.forEach(item => item.classList.remove('paginator-item--active'));
  }

  const setActiveClassPaginator = (index) => {
    clearActiveClassPaginator()
    paginatorItems[index].classList.add('paginator-item--active');
  }

  const showSlide = (index) => {
    // images.forEach(img => img.classList.remove('active'));
    slides.forEach(slide => slide.classList.remove('active'));
    infos.forEach(info => info.classList.remove('active'));
    const currentSlide = slides[index];
    const img = currentSlide.querySelector('.slide-image');
    img.classList.add('active');

    currentSlide.classList.add('active');


    infos[index].classList.add('active');

    setActiveClassPaginator(index);
  }

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    showSlide(currentIndex);
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % totalSlides;
    showSlide(currentIndex);
  });

  showSlide(currentIndex);


  paginatorItems.forEach((button, index) => {
    button.addEventListener('click', () => {
      setActiveClassPaginator(index);
      showSlide(index);
    });
  })
});
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const wrapper = document.querySelector('.nav-wrapper');
  const menu = document.querySelector('.main');

  if (menuToggle && menu) {
    menuToggle.addEventListener('click', () => {
      wrapper.classList.toggle('show');
      menu.classList.toggle('main-blur');
    });
  }
});
new AirDatepicker('#calendar', {
    inline: true,  // календарь всегда открыт
    locale: {
      days: ['Воскресенье','Понедельник','Вторник','Среда','Четверг','Пятница','Суббота'],
      daysShort: ['Вс','Пн','Вт','Ср','Чт','Пт','Сб'],
      months: ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'],
      monthsShort: ['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек']
    },
    selectedDates: [new Date()],
    onSelect({date}) {
      document.getElementById("selected-date").textContent =
        date.toLocaleDateString("ru-RU", { day: "numeric", month: "long" });
    }
  }).selectDate(new Date());
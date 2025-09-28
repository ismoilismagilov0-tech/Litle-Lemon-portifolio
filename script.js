// Симулируем "базу данных" бронирований через JSON
let bookings = [];

const form = document.getElementById('bookingForm');
const confirmation = document.getElementById('confirmationMessage');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  // Получаем данные формы
  const bookingData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    date: document.getElementById('date').value,
    time: document.getElementById('time').value,
    guests: document.getElementById('guests').value
  };

  // Добавляем в "базу данных"
  bookings.push(bookingData);

  // Отображаем подтверждение
  confirmation.style.display = 'block';
  confirmation.innerHTML = `
    Спасибо, ${bookingData.name}! <br>
    Ваш столик на ${bookingData.guests} гостей забронирован на ${bookingData.date} в ${bookingData.time}.
  `;

  // Сброс формы
  form.reset();

  // Проверяем JSON в консоли
  console.log("Все бронирования:", JSON.stringify(bookings, null, 2));
});

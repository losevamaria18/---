// Меню
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
        navMenu.classList.toggle('is-open');
    });
}

// Обработка формы
const form = document.querySelector('.form');

if (form) {
    // Ограничение ввода телефона: только цифры и знак +
    const phoneInput = form.elements.phone;
    if (phoneInput) {
        phoneInput.addEventListener('input', function () {
            // Разрешаем только + в начале и цифры
            let value = phoneInput.value;

            // Оставляем первый плюс, если он есть
            const hasPlus = value[0] === '+';
            // Удаляем всё, что не цифра
            value = value.replace(/\D/g, '');
            phoneInput.value = (hasPlus ? '+' : '') + value;
        });
    }

    form.addEventListener('submit', function (event) {
        // 1. Перехват и отмена отправки
        event.preventDefault();

        // 2. Получение данных
        const name = form.elements.name.value.trim();
        const email = form.elements.email.value.trim();
        const phone = form.elements.phone.value.trim();
        const guestsRaw = form.elements.guests.value.trim();
        const message = form.elements.message.value.trim();

        // 2. Валидация
        const errors = [];

        if (!name) {
            errors.push('Введите имя');
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailPattern.test(email)) {
            errors.push('Введите корректный email');
        }

        if (!message) {
            errors.push('Опишите заказ');
        }

        let guests = null;
        if (guestsRaw) {
            guests = Number(guestsRaw);
            if (Number.isNaN(guests) || guests <= 0) {
                errors.push('Количество гостей должно быть положительным числом');
            }
        }

        if (errors.length > 0) {
            alert(errors.join('\n'));
            return; // прерываем обработку, форму не очищаем
        }

        // 3. Формирование объекта
        const order = {
            name: name,
            email: email,
            phone: phone,
            guests: guests,
            message: message,
        };

        console.log('Объект заказа:');
        console.table([order]); // удобная таблица в консоли

        // 4. Очистка формы после успешной отправки
        form.reset();
    });
}


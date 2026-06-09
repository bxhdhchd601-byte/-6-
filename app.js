// Баштапкы базага даталар кошулду (YYYY-MM-DD форматында)
let initialRides = [
    {
        id: 1,
        driverId: "system_danb",
        name: "Адилет",
        phone: "+996 555 111 222",
        from: "Бишкек",
        to: "Ош",
        carModel: "Toyota Alphard",
        carNumber: "01KG555ABC",
        price: "1200",
        date: "2026-06-02", // Бүгүн
        time: "18:30",
        type: "попутка",
        carType: "minivan",
        pickup: "Чогулуу Бишкектин четинде, WhatsApp аркылуу такташат",
        animals: true,
        luggage: true,
        driverAvatar: "",
        seatsCount: 7,
        manualFull: false,
        seats: { front: true, middle: true, rear: [true, false, true] },
        rating: 5.0,   // Наш новый рейтинг по умолчанию
        ratesCount: 1  // Количество оценивших
    },
    {
        id: 2,
        driverId: "system_ulan",
        name: "Улан",
        phone: "+996 700 999 888",
        from: "Бишкек",
        to: "Жалал-Абад",
        carModel: "Toyota Camry 70",
        carNumber: "04KG777AAA",
        price: "2000",
        date: "2026-06-03", // Эртең
        time: "09:00",
        type: "такси",
        carType: "sedan",
        pickup: "Жолугушуучу жерди WhatsApp аркылуу такташабыз",
        animals: false,
        luggage: true,
        driverAvatar: "",
        seatsCount: 4,
        manualFull: false,
        seats: { front: true, middle: true, rear: [true, true, true] },
        rating: 4.8,   // Наш новый рейтинг по умолчанию
        ratesCount: 4  // Количество оценивших
    }
];

let rides = JSON.parse(localStorage.getItem('joldosh_rides')) || initialRides;
let currentRole = 'passenger';
let currentDriverId = JSON.parse(localStorage.getItem('joldosh_driver_id')) || null;
let filterType = 'all';
let searchQuery = '';
let currentTheme = localStorage.getItem('joldosh_theme') || 'dark';
let currentLanguage = localStorage.getItem('joldosh_language') || 'ky';
let authMode = 'register';
let users = JSON.parse(localStorage.getItem('joldosh_users')) || [];
let currentUser = JSON.parse(localStorage.getItem('joldosh_current_user')) || null;

// Антифарм: храним ID поездок, за которые пользователь уже проголосовал
let ratedRides = JSON.parse(localStorage.getItem('joldosh_rated_rides')) || {};

const translations = {
    ky: {
        title: 'ЖОЛДОШ — Шаарлар аралык такси жана попутка',
        tabPassenger: 'Пассажир бөлүмү',
        tabDriver: 'Айдоочу бөлүмү',
        passengerTitle: 'Кайсыл жакка барасыз?',
        searchPlaceholder: 'Шаарды жазыңыз (Бишкек, Ош, Жалал-Абад)...',
        searchButton: 'Издөө',
        filterAll: 'Бардыгы',
        filterMinivan: 'Минивэн',
        filterSedan: 'Легковая',
        driverTitle: 'Жаңы рейс кошуу (Жарыя)',
        driverName: 'Атыңыз',
        driverPhone: 'Телефон номериңиз',
        routeFrom: 'Кайдан (мис: Бишкек)',
        routeTo: 'Кайда (мис: Ош)',
        carModel: 'Машинанын маркасы (Camry 70)',
        carNumber: 'Машинанын номери (01KG777AAA)',
        ridePrice: 'Жолкире баасы (Сом)',
        driverAvatar: 'Сүрөт / аватар (URL)',
        carImg: 'Машинанын сүрөтүнүн шилтемеси (URL)',
        submitForm: 'Жарыяны сайтка чыгаруу',
        pickupLabel: 'Чогулуу/адрес:',
        pickupPlaceholder: 'Жөнөө, чогулуу же маршрут жөнүндө маалымат',
        pickupEmpty: 'Жолугуп же WhatsApp аркылуу такташат',
        animalsLabel: 'Можно с животными',
        baggageLabel: 'Есть место в багажнике',
        seatFrontLabel: 'Переднее сиденье',
        seatMiddleLabel: 'Средний ряд',
        seatRearLabel: 'Задний ряд (3 места)',
        noSeatsButton: 'Мест нет',
        haveSeatsButton: 'Есть место',
        noSeatsLabel: 'Мест нет',
        frontSeatLabel: 'Переднее сиденье',
        middleRowLabel: 'Средний ряд',
        rearRowLabel: 'Задний ряд',
        seatCount4: '4 места',
        seatCount7: '7 мест',
        contactCall: 'Позвонить',
        contactWhatsApp: 'WhatsApp',
        mapTitle: 'Маршрут картасы',
        listTitle: 'Активдүү айдоочулар',
        noRides: 'Учурда ылайыктуу активдүү рейс табылган жок.',
        alertNoOwner: 'Бул орунду айдоочу өзү гана басып толтура алат! Номерге чалып заказ бериңиз.',
        alertAdded: 'Жарыяңыз ийгиликтүү кошулду!',
        ownerSeatText: '👉 <strong>Сиздин машинаңыз:</strong> Орундарды басып толтуруңуз',
        seatsText: 'Бош орундар: <strong>{count}</strong>',
        carLabel: 'Машина:',
        driverLabel: 'Aйдоочу:',
        departLabel: 'Жөнөө убактысы:',
        phoneLabel: 'Тел:',
        todayText: 'Бүгүн',
        tomorrowText: 'Эртең',
        tagSedan: '🚖 Легковая',
        tagMinivan: '🚗 Минивэн',
        authStatusGuest: 'Войдите или зарегистрируйтесь',
        authStatusLoggedIn: 'Вошли как {email}',
        authTabRegister: 'Регистрация',
        authTabLogin: 'У меня есть акк',
        authEmailPlaceholder: 'Email',
        authPasswordPlaceholder: 'Пароль',
        authNamePlaceholder: 'Имя и фамилия',
        authPhonePlaceholder: 'Телефон (опционально)',
        authRegisterButton: 'Зарегистрироваться',
        authLoginButton: 'Войти',
        authLogout: 'Выйти',
        authFillAll: 'Заполните имя, email и пароль',
        authDuplicateUser: 'Пользователь с такими данными уже существует',
        authAlreadyRegistered: 'Пользователь уже зарегистрирован',
        authRegistered: 'Вы зарегистрированы',
        authUserNotFound: 'Пользователь не найден',
        authWrongPassword: 'Неверный пароль',
        authLoggedIn: 'Вы вошли',
        authRequired: 'Сначала войдите, чтобы разместить рейс',
        postedByLabel: 'Опубликовал:'
    },
    ru: {
        title: 'ДРУГ — Междугороднее такси и попутка',
        tabPassenger: 'Пассажир',
        tabDriver: 'Водитель',
        passengerTitle: 'Куда вы едете?',
        searchPlaceholder: 'Введите город (Бишкек, Ош, Жалал-Абад)...',
        searchButton: 'Поиск',
        filterAll: 'Все',
        filterMinivan: 'Минивэн',
        filterSedan: 'Легковая',
        driverTitle: 'Добавить новый рейс',
        driverName: 'Ваше имя',
        driverPhone: 'Номер телефона',
        routeFrom: 'Откуда (например Бишкек)',
        routeTo: 'Куда (например Ош)',
        carModel: 'Марка машины (Camry 70)',
        carNumber: 'Номер машины (01KG777AAA)',
        ridePrice: 'Цена (сом)',
        driverAvatar: 'Ссылка на аватар водителя (URL)',
        carImg: 'Ссылка на фото машины (URL)',
        submitForm: 'Опубликовать рейс',
        pickupLabel: 'Сбор/адрес:',
        pickupPlaceholder: 'Информация о сборе или маршруте',
        pickupEmpty: 'Договорятся по звонку/WhatsApp',
        animalsLabel: 'Можно с животными',
        baggageLabel: 'Есть место в багажнике',
        seatFrontLabel: 'Переднее сиденье',
        seatMiddleLabel: 'Средний ряд',
        seatRearLabel: 'Задний ряд (3 места)',
        noSeatsButton: 'Мест нет',
        haveSeatsButton: 'Есть место',
        noSeatsLabel: 'Мест нет',
        frontSeatLabel: 'Переднее сиденье',
        middleRowLabel: 'Средний ряд',
        rearRowLabel: 'Задний ряд',
        seatCount4: '4 места',
        seatCount7: '7 мест',
        contactCall: 'Позвонить',
        contactWhatsApp: 'WhatsApp',
        mapTitle: 'Карта маршрута',
        listTitle: 'Active drivers',
        noRides: 'Нет подходящих активных рейсов.',
        alertNoOwner: 'Это место может занять только водитель. Позвоните для брони.',
        alertAdded: 'Ваш рейс успешно опубликован!',
        ownerSeatText: '👉 <strong>Ваш автомобиль:</strong> нажмите на места для заполнения',
        seatsText: 'Свободных мест: <strong>{count}</strong>',
        carLabel: 'Машина:',
        driverLabel: 'Водитель:',
        departLabel: 'Время отправления:',
        phoneLabel: 'Телефон:',
        todayText: 'Сегодня',
        tomorrowText: 'Завтра',
        tagSedan: '🚖 Sedan',
        tagMinivan: '🚗 Minivan',
        authStatusGuest: 'Войдите или зарегистрируйтесь',
        authStatusLoggedIn: 'Вошли как {email}',
        authTabRegister: 'Регистрация',
        authTabLogin: 'У меня есть акк',
        authEmailPlaceholder: 'Email',
        authPasswordPlaceholder: 'Пароль',
        authNamePlaceholder: 'Имя и фамилия',
        authPhonePlaceholder: 'Телефон (опционально)',
        authRegisterButton: 'Зарегистрироваться',
        authLoginButton: 'Войти',
        authLogout: 'Выйти',
        authFillAll: 'Заполните имя, email и пароль',
        authDuplicateUser: 'Пользователь с такими данными уже существует',
        authAlreadyRegistered: 'Пользователь уже зарегистрирован',
        authRegistered: 'Вы зарегистрированы',
        authUserNotFound: 'Пользователь не найден',
        authWrongPassword: 'Неверный пароль',
        authLoggedIn: 'Вы вошли',
        authRequired: 'Сначала войдите, чтобы разместить рейс',
        postedByLabel: 'Опубликовал:'
    },
    en: {
        title: 'JOLDOSH — Intercity taxi and rideshare',
        tabPassenger: 'Passenger',
        tabDriver: 'Driver',
        passengerTitle: 'Where are you going?',
        searchPlaceholder: 'Search city (Bishkek, Osh, Jalal-Abad)...',
        searchButton: 'Search',
        filterAll: 'All',
        filterMinivan: 'Minivan',
        filterSedan: 'Sedan',
        driverTitle: 'Add new ride',
        driverName: 'Your name',
        driverPhone: 'Phone number',
        routeFrom: 'From (e.g. Bishkek)',
        routeTo: 'To (e.g. Osh)',
        carModel: 'Car model (Camry 70)',
        carNumber: 'Car plate (01KG777AAA)',
        ridePrice: 'Price (KGS)',
        driverAvatar: 'Driver avatar URL',
        carImg: 'Car photo URL',
        submitForm: 'Publish ride',
        pickupLabel: 'Pickup/info:',
        pickupPlaceholder: 'Pickup point or route details',
        pickupEmpty: 'Will agree by call/WhatsApp',
        animalsLabel: 'Pets allowed',
        baggageLabel: 'Has trunk space',
        seatFrontLabel: 'Front seat',
        seatMiddleLabel: 'Middle row',
        seatRearLabel: 'Rear row (3 seats)',

        noSeatsButton: 'No seats',
        haveSeatsButton: 'Has seats',
        noSeatsLabel: 'No seats left',
        frontSeatLabel: 'Front seat',
        middleRowLabel: 'Middle row',
        rearRowLabel: 'Rear row',
        seatCount4: '4 seats',
        seatCount7: '7 seats',
        contactCall: 'Call',
        contactWhatsApp: 'WhatsApp',
        mapTitle: 'Route map',
        listTitle: 'Active drivers',
        noRides: 'No active rides found.',
        alertNoOwner: 'Only the driver can reserve this seat. Please call to book.',
        alertAdded: 'Your ride has been successfully published!',
        ownerSeatText: '👉 <strong>Your car:</strong> tap seats to fill',
        seatsText: 'Available seats: <strong>{count}</strong>',
        carLabel: 'Car:',
        driverLabel: 'Driver:',
        departLabel: 'Departure:',
        phoneLabel: 'Phone:',
        todayText: 'Today',
        tomorrowText: 'Tomorrow',
        tagSedan: '🚖 Sedan',
        tagMinivan: '🚗 Minivan',
        authStatusGuest: 'Register or login',
        authStatusLoggedIn: 'Logged in as {email}',
        authTabRegister: 'Register',
        authTabLogin: 'I have an account',
        authEmailPlaceholder: 'Email',
        authPasswordPlaceholder: 'Password',
        authNamePlaceholder: 'Name and surname',
        authPhonePlaceholder: 'Phone (optional)',
        authRegisterButton: 'Sign up',
        authLoginButton: 'Login',
        authLogout: 'Logout',
        authFillAll: 'Fill name, email and password',
        authDuplicateUser: 'A user with these details already exists',
        authAlreadyRegistered: 'User already registered',
        authRegistered: 'Registered successfully',
        authUserNotFound: 'User not found',
        authWrongPassword: 'Wrong password',
        authLoggedIn: 'Logged in successfully',
        authRequired: 'Login first to publish a ride',
        postedByLabel: 'Posted by:'
    }
};



let map;
let mapMarkers = [];
let pickupMarker = null;
let tileLayer = null; // Переменная для переключения темы карты

// Новая бесплатная функция инициализации карты взамен старой гугловской
function initGoogleMap() {
    const center = [41.2044, 74.7661]; // Центр Кыргызстана
    
    // Создаем карту Leaflet в блоке <div id="map"></div>
    map = L.map('map', { zoomControl: false }).setView(center, 6);
    L.control.zoom({ position: 'topright' }).addTo(map);

    // ИСПРАВЛЕНО: Ссылки на бесплатные слои теперь правильные и рабочие для обеих тем
    tileLayer = L.tileLayer(currentTheme === 'light'
        ? 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
        : 'https://{s}://{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap &copy; CartoDB'
    }).addTo(map);

    // Клик по карте для водителя (выбор координат сбора)
    map.on('click', event => {
        const lat = event.latlng.lat.toFixed(6);
        const lng = event.latlng.lng.toFixed(6);
        const coords = `${lat}, ${lng}`;
        
        const coordsInput = document.getElementById('pickup-coords');
        if (coordsInput) {
            coordsInput.value = coords;
        }
        
        // Ставим или перемещаем маркер
        if (pickupMarker) {
            pickupMarker.setLatLng(event.latlng);
        } else {
            pickupMarker = L.marker(event.latlng, { title: 'Pickup point' }).addTo(map);
        }
    });

    renderRides();
}

function saveStorage() {
    localStorage.setItem('joldosh_rides', JSON.stringify(rides));
}

function getSeatStatus(ride) {
    if (!ride.seats) return [false, false, false, false, false];
    if (Array.isArray(ride.seats)) {
        return [
            Boolean(ride.seats[0]),
            Boolean(ride.seats[1]),
            Boolean(ride.seats[2]),
            Boolean(ride.seats[3]),
            Boolean(ride.seats[4])
        ];
    }
    return [
        Boolean(ride.seats.front),
        Boolean(ride.seats.middle),
        Boolean(ride.seats.rear?.[0]),
        Boolean(ride.seats.rear?.[1]),
        Boolean(ride.seats.rear?.[2])
    ];
}

function normalizeRideSeats(ride) {
    if (!ride.seats) {
        ride.seats = { front: false, middle: false, rear: [false, false, false] };
        return;
    }
    if (Array.isArray(ride.seats)) {
        ride.seats = {
            front: !!ride.seats[0],
            middle: !!ride.seats[1],
            rear: [!!ride.seats[2], !!ride.seats[3], !!ride.seats[4]]
        };
    }
}

function getAvailableSeatCount(ride) {
    return getSeatStatus(ride).filter(Boolean).length;
}

function getCoordinates(cityName) {
    if (!cityName) return [41.2044, 74.7661];
    const cityKey = cityName.trim().toLowerCase();
    const coords = {
        'бишкек': [42.8746, 74.5698],
        'ош': [40.5139, 72.8161],
        'жалал-абад': [40.9400, 72.7857],
        'нарын': [41.4289, 75.9900],
        'качкар': [42.4910, 78.3930],
        'тарас': [42.5201, 72.2590],
        'баткен': [40.0622, 70.8218],
        'тон': [42.5, 71.7],
        'исп': [42.0, 74.0]
    };
    return coords[cityKey] || [41.2044, 74.7661];
}

function getRideMarkerCoords(ride) {
    const fromCoords = getCoordinates(ride.from);
    const toCoords = getCoordinates(ride.to);
    if (ride.from && ride.to && ride.from.trim().toLowerCase() !== ride.to.trim().toLowerCase()) {
        return [
            (fromCoords[0] + toCoords[0]) / 2,
            (fromCoords[1] + toCoords[1]) / 2
        ];
    }
    return fromCoords;
}

function toggleSeatAvailability(ride, idx) {
    normalizeRideSeats(ride);
    const status = getSeatStatus(ride);
    status[idx] = !status[idx];
    ride.seats = {
        front: status[0],
        middle: status[1],
        rear: [status[2], status[3], status[4]]
    };
}

function isRideExpired(ride, now = new Date()) {
    if (!ride.date || !ride.time) return false;
    const [year, month, day] = ride.date.split('-').map(Number);
    const [hours, minutes] = ride.time.split(':').map(Number);
    const departure = new Date(year, month - 1, day, hours, minutes);
    return departure <= now;
}

function formatDepartureDate(dateStr) {
    const t = translations[currentLanguage];
    if (!dateStr) return t.noRides;
    
    const today = new Date();
    const departureDate = new Date(dateStr);
    
    today.setHours(0,0,0,0);
    departureDate.setHours(0,0,0,0);
    
    const diffTime = departureDate - today;
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return t.todayText;
    if (diffDays === 1) return t.tomorrowText;
    
    const d = new Date(dateStr);
    return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
}


function saveAuthState() {
    localStorage.setItem('joldosh_users', JSON.stringify(users));
    localStorage.setItem('joldosh_current_user', JSON.stringify(currentUser));
}

// ИСПРАВЛЕННАЯ ФУНКЦИЯ: Теперь она корректно сбрасывает ручные inline-стили отображения
function switchAuthMode(mode) {
    authMode = mode;
    
    // Включаем или выключаем активные классы для вкладок
    document.getElementById('auth-register-tab').classList.toggle('active', mode === 'register');
    document.getElementById('auth-login-tab').classList.toggle('active', mode === 'login');
    
    // Убираем жесткое скрытие дисплея, чтобы CSS классы .auth-form.active могли работать
    document.getElementById('register-form').style.display = '';
    document.getElementById('login-form').style.display = '';
    
    document.getElementById('register-form').classList.toggle('active', mode === 'register');
    document.getElementById('login-form').classList.toggle('active', mode === 'login');
}


function updateAuthUI() {
    const t = translations[currentLanguage];
    if (currentUser) {
        document.getElementById('auth-status').textContent = t.authStatusLoggedIn.replace('{email}', currentUser.email);
        document.getElementById('logout-btn').style.display = 'inline-flex';
        
        // Очищаем инлайновые стили дисплея, чтобы управление шло через CSS классы .active
        document.getElementById('register-form').style.display = 'none';
        document.getElementById('login-form').style.display = 'none';
        
        document.getElementById('auth-register-tab').style.display = 'none';
        document.getElementById('auth-login-tab').style.display = 'none';
    } else {
        document.getElementById('auth-status').textContent = t.authStatusGuest;
        document.getElementById('logout-btn').style.display = 'none';
        
        // Возвращаем вкладки переключения на экран при выходе
        document.getElementById('auth-register-tab').style.display = 'inline-flex';
        document.getElementById('auth-login-tab').style.display = 'inline-flex';
        
        // Сбрасываем блокировку инлайновых стилей дисплея
        document.getElementById('register-form').style.display = '';
        document.getElementById('login-form').style.display = '';
        
        switchAuthMode(authMode);
    }
    document.getElementById('auth-register-name').placeholder = t.authNamePlaceholder;
    document.getElementById('auth-register-email').placeholder = t.authEmailPlaceholder;
    document.getElementById('auth-register-password').placeholder = t.authPasswordPlaceholder;
    document.getElementById('auth-register-phone').placeholder = t.authPhonePlaceholder;
    document.getElementById('auth-login-email').placeholder = t.authEmailPlaceholder;
    document.getElementById('auth-login-password').placeholder = t.authPasswordPlaceholder;
    document.getElementById('auth-register-tab').textContent = t.authTabRegister;
    document.getElementById('auth-login-tab').textContent = t.authTabLogin;
    document.querySelector('#register-form button').textContent = t.authRegisterButton;
    document.querySelector('#login-form button').textContent = t.authLoginButton;
    document.getElementById('logout-btn').textContent = t.authLogout;
}

function registerUser(event) {
    event.preventDefault();
    const t = translations[currentLanguage];
    const name = document.getElementById('auth-register-name').value.trim();
    const email = document.getElementById('auth-register-email').value.trim().toLowerCase();
    const password = document.getElementById('auth-register-password').value;
    const phone = document.getElementById('auth-register-phone').value.trim();
    if (!name || !email || !password) {
        alert(t.authFillAll);
        return;
    }
    const normalizedName = name.toLowerCase();
    const duplicate = users.find(u =>
        u.email === email ||
        (phone && u.phone === phone) ||
        (u.name && u.name.toLowerCase() === normalizedName)
    );
    if (duplicate) {
        alert(t.authDuplicateUser);
        return;
    }
    const user = { name, email, password, phone };
    users.push(user);
    currentUser = user;
    saveAuthState();
    updateAuthUI();
    
    // ДОБАВЛЕНИЕ АНИМАЦИИ: мигание карточки золотым при регистрации
    const authCard = document.getElementById('auth-card');
    if (authCard) {
        authCard.classList.add('auth-success-animate');
        setTimeout(() => authCard.classList.remove('auth-success-animate'), 1000);
    }
    
    alert(t.authRegistered);
    renderRides(); // Обновляем список поездок, чтобы подгрузить систему рейтинга для нового юзера
}

function loginUser(event) {
    event.preventDefault();
    const t = translations[currentLanguage];
    const email = document.getElementById('auth-login-email').value.trim().toLowerCase();
    const password = document.getElementById('auth-login-password').value;
    const user = users.find(u => u.email === email);
    if (!user) {
        alert(t.authUserNotFound);
        return;
    }
    if (user.password !== password) {
        alert(t.authWrongPassword);
        return;
    }
    currentUser = user;
    saveAuthState();
    updateAuthUI();
    
    // ДОБАВЛЕНИЕ АНИМАЦИИ: мигание карточки золотым при входе
    const authCard = document.getElementById('auth-card');
    if (authCard) {
        authCard.classList.add('auth-success-animate');
        setTimeout(() => authCard.classList.remove('auth-success-animate'), 1000);
    }
    
    alert(t.authLoggedIn);
    renderRides(); // Обновляем список поездок после успешного входа
}

function logoutUser() {
    currentUser = null;
    saveAuthState();
    
    // Сбрасываем текстовые поля ввода внутри форм
    document.getElementById('register-form').reset();
    document.getElementById('login-form').reset();
    
    // Принудительно возвращаем на вкладку "У меня есть акк"
    authMode = 'login';
    
    updateAuthUI();
    renderRides(); // Обновляем поездки, скрывая возможность голосования
}

function applyTheme() {
    document.body.classList.toggle('theme-light', currentTheme === 'light');
    document.body.classList.toggle('theme-dark', currentTheme === 'dark');
    localStorage.setItem('joldosh_theme', currentTheme);
    document.getElementById('theme-light-btn').classList.toggle('active', currentTheme === 'light');
    document.getElementById('theme-dark-btn').classList.toggle('active', currentTheme === 'dark');
    if (typeof tileLayer !== 'undefined' && tileLayer) {
        tileLayer.setUrl(currentTheme === 'light'
            ? 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
            : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png');
    }
}

window.switchTheme = function(theme) {
    currentTheme = theme;
    applyTheme();
};

window.switchLanguage = function(lang) {
    currentLanguage = lang;
    localStorage.setItem('joldosh_language', currentLanguage);
    document.documentElement.lang = currentLanguage;
    updateLanguageTexts();
    renderRides();
};

function updateLanguageTexts() {
    const t = translations[currentLanguage];
    document.title = t.title;
    document.getElementById('logo-text').textContent = 'ЖОЛДОШ';
    document.getElementById('tab-passenger-btn').textContent = t.tabPassenger;
    document.getElementById('tab-driver-btn').textContent = t.tabDriver;
    document.getElementById('passenger-title').textContent = t.passengerTitle;
    document.getElementById('search-input').placeholder = t.searchPlaceholder;
    document.getElementById('search-btn').textContent = t.searchButton;
    document.getElementById('filter-all-btn').textContent = t.filterAll;
    document.getElementById('filter-poputka-btn').textContent = t.filterMinivan;
    document.getElementById('filter-taxi-btn').textContent = t.filterSedan;
    document.getElementById('driver-title').textContent = t.driverTitle;
    document.getElementById('driver-name').placeholder = t.driverName;
    document.getElementById('driver-phone').placeholder = t.driverPhone;
    document.getElementById('route-from').placeholder = t.routeFrom;
    document.getElementById('route-to').placeholder = t.routeTo;
    document.getElementById('car-model').placeholder = t.carModel;

  document.getElementById('car-number').placeholder = t.carNumber;
    document.getElementById('ride-price').placeholder = t.ridePrice;
    document.getElementById('pickup-note').placeholder = t.pickupPlaceholder;
    document.getElementById('driver-avatar').placeholder = t.driverAvatar;
    document.querySelector('#ride-type option[value="minivan"]').textContent = t.filterMinivan;
    document.querySelector('#ride-type option[value="sedan"]').textContent = t.filterSedan;
    document.querySelector('#car-seats-count option[value="4"]').textContent = t.seatCount4 || '4';
    document.querySelector('#car-seats-count option[value="7"]').textContent = t.seatCount7 || '7';
    document.querySelector('#add-ride-form button[type="submit"]').textContent = t.submitForm;
    document.getElementById('seat-front-label').textContent = t.seatFrontLabel;
    document.getElementById('seat-middle-label').textContent = t.seatMiddleLabel;
    document.getElementById('seat-rear-label').textContent = t.seatRearLabel;
    document.getElementById('ride-animals-label').textContent = t.animalsLabel;
    document.getElementById('ride-luggage-label').textContent = t.baggageLabel;
    document.getElementById('map-title').textContent = t.mapTitle;
    document.getElementById('list-title').textContent = t.listTitle;
    document.getElementById('language-select').value = currentLanguage;
    updateAuthUI();
}

window.switchRole = function(role) {
    currentRole = role;
    document.getElementById('tab-passenger-btn').classList.toggle('active', role === 'passenger');
    document.getElementById('tab-driver-btn').classList.toggle('active', role === 'driver');
    
    document.getElementById('passenger-panel').classList.toggle('active', role === 'passenger');
    document.getElementById('driver-panel').classList.toggle('active', role === 'driver');
    
    // ВАЖНО: блок авторизации оставляем видимым и в режиме пассажира, чтобы они могли логиниться и оценивать
    document.getElementById('auth-card').style.display = 'block';
    
    if (role === 'driver' && !currentDriverId) {
        currentDriverId = 'drv_' + Date.now();
        localStorage.setItem('joldosh_driver_id', JSON.stringify(currentDriverId));
    }
    renderRides();
};


window.switchFilter = function(type, element) {
    filterType = type;
    // Бардык активдүү класстарды өчүрүү
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    // Басылган кнопкага активдүү класс берүү
    element.classList.add('active');
    renderRides();
};

// Тизмени карта менен кошо жаңылоо
function renderRides() {
    const listContainer = document.getElementById('rides-list');
    listContainer.innerHTML = '';
    
    // ИСПРАВЛЕНИЕ: Очистка маркеров под бесплатную карту Leaflet
    mapMarkers.forEach(m => {
        if (map && map.removeLayer) map.removeLayer(m);
    });
    mapMarkers = [];

    const now = new Date();
    const activeRides = rides.filter(ride => !isRideExpired(ride, now) && getAvailableSeatCount(ride) > 0);
    if (activeRides.length !== rides.length) {
        rides = activeRides;
        saveStorage();
    }


   const filtered = rides.filter(ride => {
        const matchSearch = `${ride.from} ${ride.to}`.toLowerCase().includes(searchQuery.toLowerCase());
        const matchType = filterType === 'all' || ride.carType === filterType;
        const availableSeats = getAvailableSeatCount(ride);
        const isOwner = currentRole === 'driver' && currentDriverId === ride.driverId;
        const hasSeats = ((!ride.manualFull && availableSeats > 0) || isOwner);

        return matchSearch && matchType && hasSeats;
    });

    const t = translations[currentLanguage];
    if (filtered.length === 0) {
        listContainer.innerHTML = `<p style="color:var(--text-muted); text-align:center; padding:20px;">${t.noRides}</p>`;
        return;
    }

    filtered.forEach(ride => {
        const isOwner = currentRole === 'driver' && currentDriverId === ride.driverId;
        const availableSeats = getAvailableSeatCount(ride);
        const formattedDate = formatDepartureDate(ride.date);
        const seatInfo = isOwner ? t.ownerSeatText : (ride.manualFull ? t.noSeatsLabel : t.seatsText.replace('{count}', availableSeats));
        const typeLabel = ride.carType === 'sedan' ? t.tagSedan : t.tagMinivan;
        normalizeRideSeats(ride);
        let seatStatus = getSeatStatus(ride);
        if (ride.seatsCount === 4) {
            seatStatus = seatStatus.slice(0, 4);
        }
        const seatTitles = [t.frontSeatLabel, t.middleRowLabel, t.rearRowLabel, t.rearRowLabel, t.rearRowLabel].slice(0, seatStatus.length);

        let seatsHTML = '';
        seatStatus.forEach((isFree, idx) => {
            seatsHTML += `
                <div class="seat-box ${isFree ? '' : 'busy'} ${isOwner ? 'owner-mode' : ''}" 
                     title="${seatTitles[idx]}" onclick="toggleSeat(${ride.id}, ${idx}, ${isOwner})">
                    ${idx + 1}
                </div>
            `;
        });

        const driverAvatar = ride.driverAvatar || "";
        const comfortText = [
            ride.animals ? `🐾 ${t.animalsLabel}` : '',
            ride.luggage ? `🧳 ${t.baggageLabel}` : ''
        ].filter(Boolean).join(' · ');
        const whatsappNumber = ride.phone.replace(/\D/g, '');

        // ИСПРАВЛЕНИЕ: Получаем готовые кнопки рейтинга и защиту от накрутки
        const ratingBoxHTML = typeof getRatingHtml === 'function' ? getRatingHtml(ride) : '';

        const card = document.createElement('div');
        
        // ИСПРАВЛЕНИЕ: Добавили CSS-класс анимации для только что созданного объявления
        card.className = `ride-card ${ride.isNew ? 'new-ride-animate' : ''}`;
        if (ride.isNew) {
            // Отключаем флаг через секунду, чтобы анимация не срабатывала повторно при фильтрах
            setTimeout(() => { 
                ride.isNew = false; 
                if (typeof saveStorage === 'function') saveStorage(); 
            }, 1000);
        }

        card.innerHTML = `
            <div class="card-body">
                <div class="card-details">
                    <div class="card-main-info">
                        <div class="card-route">${ride.from} → ${ride.to}</div>
                        <div class="card-price">${ride.price} сом</div>
                    </div>
                    
                    <!-- ИСПРАВЛЕНИЕ: Добавили строчку вывода рейтинга и звезд на карточку -->
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; gap:10px; flex-wrap:wrap;">
                        <span class="tag tag-${ride.carType}">${typeLabel}</span>
                        <div class="rating-display-container">${ratingBoxHTML}</div>
                    </div>

                    <div class="card-driver">
                        ${driverAvatar ? `<img class="driver-avatar" src="${driverAvatar}" alt="Driver avatar" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">` : '<div class="driver-avatar-fallback">👤</div>'}
                        <div>
                            <div class="info-line"><strong>${t.driverLabel}</strong> ${ride.name}</div>
                            <div class="info-line">${seatInfo}</div>
                        </div>
                    </div>
                    <div class="info-line">🚗 <strong>${t.carLabel}</strong> ${ride.carModel} (<span style="color:var(--yellow)">${ride.carNumber}</span>)</div>
                    <div class="info-line">📍 <strong>${t.pickupLabel}</strong> ${ride.pickup || t.pickupEmpty}</div>
                    <div class="info-line">🕒 <strong>${t.departLabel}</strong> <span style="color:var(--yellow); font-weight:700;">${formattedDate}, ${ride.time}</span></div>
                    <div class="info-line">📞 <strong>${t.phoneLabel}</strong> <a href="tel:${ride.phone}" style="color:var(--yellow); font-weight:700;">${ride.phone}</a></div>
                    ${ride.postedBy ? `<div class="info-line"><strong>${t.postedByLabel}</strong> ${ride.postedBy}</div>` : ''}
                    ${comfortText ? `<div class="info-line">${comfortText}</div>` : ''}
                    ${ride.manualFull ? `<div class="info-line" style="color:var(--yellow); font-weight:700;">${t.noSeatsLabel}</div>` : ''}
                    <div class="contact-row">
                        <a href="tel:${ride.phone}" class="contact-btn">${t.contactCall}</a>
                        <a href="https://wa.me/${whatsappNumber}" class="contact-btn contact-green" target="_blank" rel="noopener">${t.contactWhatsApp}</a>
                        ${isOwner ? `<button type="button" class="secondary-btn" onclick="toggleRideFull(${ride.id})">${ride.manualFull ? t.haveSeatsButton : t.noSeatsButton}</button>` : ''}
                    </div>
                </div>
            </div>
            <div class="seats-layout">
                <div style="font-size:13px; color:var(--text-muted)">${seatInfo}</div>
                <div class="seats-grid">${seatsHTML}</div>
            </div>
        `;
        listContainer.appendChild(card);


     
                if (map && typeof L !== 'undefined') {
            const markerCoords = getRideMarkerCoords(ride);
            const marker = L.marker([markerCoords[0], markerCoords[1]]).addTo(map);
            
            marker.bindPopup(`
                <div style="font-size:14px; color:#111; font-family:sans-serif; padding:5px;">
                    <strong>${ride.name}</strong><br>
                    ${ride.from} → ${ride.to}<br>
                    <strong>${ride.price} сом</strong>
                </div>
            `);
            
            mapMarkers.push(marker);
        }
    });
}

// Орунду башкаруу
window.toggleSeat = function(rideId, seatIdx, isOwner) {
    if (!isOwner) {
        const t = translations[currentLanguage];
        alert(t.alertNoOwner);
        return;
    }
    const ride = rides.find(r => r.id === rideId);
    if (ride) {
        toggleSeatAvailability(ride, seatIdx);
        saveStorage();
        renderRides(); 
    }
};

window.toggleRideFull = function(rideId) {
    const ride = rides.find(r => r.id === rideId);
    if (!ride) return;
    ride.manualFull = !ride.manualFull;
    saveStorage();
    renderRides();
};

document.getElementById('add-ride-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('driver-name').value;
    const phone = document.getElementById('driver-phone').value;
    const from = document.getElementById('route-from').value;
    const to = document.getElementById('route-to').value;
    const carModel = document.getElementById('car-model').value;
    const carNumber = document.getElementById('car-number').value;
    const price = document.getElementById('ride-price').value;
    const date = document.getElementById('departure-date').value; 
    const time = document.getElementById('departure-time').value;
    const carType = document.getElementById('ride-type').value;
    const seatsCount = parseInt(document.getElementById('car-seats-count').value, 10);
    const pickup = document.getElementById('pickup-note').value;
    const animals = document.getElementById('ride-animals').checked;
    const luggage = document.getElementById('ride-luggage').checked;
    const driverAvatar = document.getElementById('driver-avatar').value;
    const seats = {
        front: document.getElementById('seat-front').checked,
        middle: document.getElementById('seat-middle').checked,
        rear: document.getElementById('seat-rear').checked ? [true, true, true] : [false, false, false]
    };

    if (!currentUser) {
        alert(translations[currentLanguage].authRequired);
        return;
    }

    const newRide = {
        id: Date.now(),
        driverId: currentDriverId,
        name, phone, from, to, carModel, carNumber, price, date, time, carType, seatsCount, pickup,
        animals, luggage, driverAvatar, seats,
        manualFull: false,
        postedBy: currentUser.email,
        rating: 5.0, // Новый водитель получает стартовый рейтинг 5.0
        ratesCount: 0, // Изначально оценок от пассажиров нет
        isNew: true // ДОБАВЛЕНИЕ АНИМАЦИИ: помечаем рейс как новый для плавного вылета карточки
    };

    rides.unshift(newRide);
    saveStorage();
    this.reset();
    
    // Жарыя бергенден кийин жүргүнчүлөр бөлүмүнө кайтарып, тизмени жаңылайбыз
    switchRole('passenger');
    alert(translations[currentLanguage].alertAdded || "Жарыяңыз ийгиликтүү кошулду!");
});

// Издөө баскычы
document.getElementById('search-btn').addEventListener('click', () => {
    searchQuery = document.getElementById('search-input').value;
    renderRides();
});

document.addEventListener('DOMContentLoaded', () => {
    updateLanguageTexts();
    applyTheme();
    
    // Автоматически запускаем карту Leaflet, чтобы она отображалась без ошибок Google
    if (typeof initGoogleMap === 'function') {
        initGoogleMap(); 
    } else {
        renderRides();
    }
});

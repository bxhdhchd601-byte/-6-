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
        img: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=400",
        seats: [true, true, true, false, true, true, true]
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
        img: "https://images.unsplash.com/photo-1617469767053-d3b508a0d822?q=80&w=400",
        seats: [true, true, true, true]
    }
];

let rides = JSON.parse(localStorage.getItem('joldosh_rides')) || initialRides;
let currentRole = 'passenger';
let currentDriverId = JSON.parse(localStorage.getItem('joldosh_driver_id')) || null;
let filterType = 'all';
let searchQuery = '';

// Картаны инициализациялоо
const map = L.map('map').setView([41.2044, 74.7661], 6);
L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap'
}).addTo(map);

let mapMarkers = [];

function saveStorage() {
    localStorage.setItem('joldosh_rides', JSON.stringify(rides));
}

// Датаны "Бүгүн", "Эртең" деп сулуулап көрсөтүүчү жардамчы функция
function formatDepartureDate(dateStr) {
    if (!dateStr) return "Күнү белгисиз";
    
    const today = new Date();
    const departureDate = new Date(dateStr);
    
    // Сааттарын нөлгө түшүрөбүз (күндү туура салыштыруу үчүн)
    today.setHours(0,0,0,0);
    departureDate.setHours(0,0,0,0);
    
    const diffTime = departureDate - today;
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Бүгүн";
    if (diffDays === 1) return "Эртең";
    
    // Эгер башка күндөр болсо: DD.MM.YYYY форматында чыгарат
    const d = new Date(dateStr);
    return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
}

// Пассажир же Айдоочу бөлүмүнө өтүү
window.switchRole = function(role) {
    currentRole = role;
    document.getElementById('tab-passenger-btn').classList.toggle('active', role === 'passenger');
    document.getElementById('tab-driver-btn').classList.toggle('active', role === 'driver');
    
    document.getElementById('passenger-panel').classList.toggle('active', role === 'passenger');
    document.getElementById('driver-panel').classList.toggle('active', role === 'driver');
    
    if (role === 'driver' && !currentDriverId) {
        currentDriverId = 'drv_' + Date.now();
        localStorage.setItem('joldosh_driver_id', JSON.stringify(currentDriverId));
    }
    renderRides();
};

// Фильтрлерди алмаштыруу функциясы (ОҢДОЛДУ)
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
    
    mapMarkers.forEach(m => map.removeLayer(m));
    mapMarkers = [];

    // Фильтрлөө жана Орундарды текшерүү (ОҢДОЛДУ)
    const filtered = rides.filter(ride => {
        const matchSearch = `${ride.from} ${ride.to}`.toLowerCase().includes(searchQuery.toLowerCase());
        const matchType = filterType === 'all' || ride.type === filterType;
        
        const availableSeats = ride.seats.filter(s => s === true).length;
        const isOwner = currentRole === 'driver' && currentDriverId === ride.driverId;
        
        // ШАРТ: Бош орун бар болсо же бул машина ушул айдоочунун өзүнүкү болсо тизмеде калат.
        // Эгер орун калбаса, катардагы жүргүнчүлөргө автоматтык түрдө көрүнбөй калат (исчезает).
        const hasSeats = availableSeats > 0 || isOwner;

        return matchSearch && matchType && hasSeats;
    });

    if (filtered.length === 0) {
        listContainer.innerHTML = '<p style="color:#666; text-align:center; padding:20px;">Учурда ылайыктуу активдүү рейс табылган жок.</p>';
        return;
    }

    filtered.forEach(ride => {
        const isOwner = currentRole === 'driver' && currentDriverId === ride.driverId;
        const availableSeats = ride.seats.filter(s => s === true).length;
        const formattedDate = formatDepartureDate(ride.date);

        let seatsHTML = '';
        ride.seats.forEach((isFree, idx) => {
            seatsHTML += `
                <div class="seat-box ${isFree ? '' : 'busy'} ${isOwner ? 'owner-mode' : ''}" 
                     onclick="toggleSeat(${ride.id}, ${idx}, ${isOwner})">
                    ${idx + 1}
                </div>
            `;
        });

        const carImage = ride.img || "";

        const card = document.createElement('div');
        card.className = 'ride-card';
        card.innerHTML = `
            <div class="card-body">
                <div class="car-photo-container" style="display: flex; align-items: center; justify-content: center; background: var(--light-gray); position: relative;">
                    <img src="${carImage}" class="car-photo" alt="Машинанын сүрөтү" 
                         onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="car-fallback-icon" style="display: none; font-size: 42px; width: 100%; height: 100%; align-items: center; justify-content: center; background: #222; border: 1px dashed var(--border); border-radius: 8px;">
                        🚗
                    </div>
                </div>
                
                <div class="card-details">
                    <div class="card-main-info">
                        <div class="card-route">${ride.from} → ${ride.to}</div>
                        <div class="card-price">${ride.price} сом</div>
                    </div>
                    <span class="tag tag-${ride.type}">${ride.type === 'такси' ? '🚖 Кадимки Такси' : '🚗 Профи Попутка'}</span>
                    
                    <div class="info-line">🚗 <strong>Машина:</strong> ${ride.carModel} (<span style="color:var(--yellow)">${ride.carNumber}</span>)</div>
                    <div class="info-line">👤 <strong>Aйдоочу:</strong> ${ride.name}</div>
                    <!-- ДАТА ЖАНА УБАКЫТ ЭМИ ТУУРА ЧЫГАТ -->
                    <div class="info-line">🕒 <strong>Жөнөө убактысы:</strong> <span style="color:var(--yellow); font-weight:700;">${formattedDate}, саат ${ride.time}</span></div>
                    <div class="info-line">📞 <strong>Тел:</strong> <a href="tel:${ride.phone}" style="color:var(--yellow); font-weight:700;">${ride.phone}</a></div>
                </div>
            </div>
            <div class="seats-layout">
                <div style="font-size:13px; color:var(--text-muted)">
                    ${isOwner ? '👉 <strong>Сиздин машинаңыз:</strong> Орундарды басып толтуруңуз' : `Бош орундар: <strong>${availableSeats}</strong>`}
                </div>
                <div class="seats-grid">${seatsHTML}</div>
            </div>
        `;
        listContainer.appendChild(card);

        // Картага маркер кошуу
        const randomLat = 40.5 + Math.random() * 2;
        const randomLng = 72.5 + Math.random() * 2;
        const marker = L.marker([randomLat, randomLng])
            .addTo(map)
            .bindPopup(`<b>${ride.name}</b><br>${ride.from} → ${ride.to}<br>${ride.price} сом`);
        mapMarkers.push(marker);
    });
}

// Орунду башкаруу
window.toggleSeat = function(rideId, seatIdx, isOwner) {
    if (!isOwner) {
        alert("Бул орунду айдоочу өзү гана басып толтура алат! Номерге чалып заказ бериңиз.");
        return;
    }
    const ride = rides.find(r => r.id === rideId);
    if (ride) {
        ride.seats[seatIdx] = !ride.seats[seatIdx];
        saveStorage();
        renderRides(); // Кайра рендер болгондо, эгер орун 0 болуп калса автоматтык түрдө тизмеден жоголот
    }
};

// Жаңы жарыя кошуу (Айдоочу)
document.getElementById('add-ride-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('driver-name').value;
    const phone = document.getElementById('driver-phone').value;
    const from = document.getElementById('route-from').value;
    const to = document.getElementById('route-to').value;
    const carModel = document.getElementById('car-model').value;
    const carNumber = document.getElementById('car-number').value;
    const price = document.getElementById('ride-price').value;
    const date = document.getElementById('departure-date').value; // Жаңы дата талаасы
    const time = document.getElementById('departure-time').value;
    const type = document.getElementById('ride-type').value;
    const seatsCount = parseInt(document.getElementById('car-seats').value);
    const img = document.getElementById('car-img').value;

    const newRide = {
        id: Date.now(),
        driverId: currentDriverId,
        name, phone, from, to, carModel, carNumber, price, date, time, type, img,
        seats: Array(seatsCount).fill(true)
    };

    rides.unshift(newRide);
    saveStorage();
    this.reset();
    
    // Жарыя бергенден кийин жүргүнчүлөр бөлүмүнө кайтарып, тизмени жаңылайбыз
    switchRole('passenger');
    alert("Жарыяңыз ийгиликтүү кошулду!");
});

// Издөө баскычы
document.getElementById('search-btn').addEventListener('click', () => {
    searchQuery = document.getElementById('search-input').value;
    renderRides();
});

// Баштапкы жүктөө
renderRides();
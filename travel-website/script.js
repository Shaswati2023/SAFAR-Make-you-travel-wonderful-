// Data for Cities & Hotels
// Data for Cities & Hotels
const cityData = {
    "Delhi": { lat: 28.6139, lng: 77.2090, code: "DEL" },
    "Mumbai": { lat: 19.0760, lng: 72.8777, code: "BOM" },
    "Bangalore": { lat: 12.9716, lng: 77.5946, code: "BLR" },
    "Chennai": { lat: 13.0827, lng: 80.2707, code: "MAA" },
    "Kolkata": { lat: 22.5726, lng: 88.3639, code: "CCU" },
    "Hyderabad": { lat: 17.3850, lng: 78.4867, code: "HYD" },
    "Pune": { lat: 18.5204, lng: 73.8567, code: "PNQ" },
    "Ahmedabad": { lat: 23.0225, lng: 72.5714, code: "AMD" },
    "Jaipur": { lat: 26.9124, lng: 75.7873, code: "JAI" },
    "Goa": { lat: 15.2993, lng: 74.1240, code: "GOI" },
    "Manali": { lat: 32.2396, lng: 77.1887, code: "KUU" }, // Kullu Manali Airport
    "Kerala": { lat: 10.8505, lng: 76.2711, code: "COK" }, // Kochi
    "Ooty": { lat: 11.4102, lng: 76.6950, code: "CJB" }, // Coimbatore
    "Shimla": { lat: 31.1048, lng: 77.1734, code: "SLV" },
    "Udaipur": { lat: 24.5854, lng: 73.7125, code: "UDR" },
    "Agra": { lat: 27.1767, lng: 78.0081, code: "AGR" },
    "Bhubaneswar": { lat: 20.2961, lng: 85.8245, code: "BBI" },
    "Visakhapatnam": { lat: 17.6868, lng: 83.2185, code: "VTZ" },
    "Coorg": { lat: 12.3375, lng: 75.8069, code: "MYQ" }, // Mysore nearest
    "Leh": { lat: 34.1526, lng: 77.5770, code: "IXL" },
    "Munnar": { lat: 10.0889, lng: 77.0595, code: "COK" }, // Kochi nearest
    "Puri": { lat: 19.8135, lng: 85.8312, code: "BBI" }, // Bhubaneswar nearest
    "Varanasi": { lat: 25.3176, lng: 82.9739, code: "VNS" },
    "Yamunotri": { lat: 31.0100, lng: 78.4600, code: "DED" } // Dehradun nearest
};

const hotelData = {
    "Goa": [
        { name: "Taj Exotica Resort", rating: 4.9, price: "₹18,500", img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=500" },
        { name: "Goa Marriott Resort", rating: 4.7, price: "₹12,000", img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500" },
        { name: "Lemon Tree Amarante", rating: 4.5, price: "₹6,500", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500" }
    ],
    "Jaipur": [
        { name: "Rambagh Palace", rating: 5.0, price: "₹35,000", img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500" },
        { name: "Fairmont Jaipur", rating: 4.8, price: "₹15,000", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500" }
    ],
    // Default fallback
    "default": [
        { name: "Luxury City Stay", rating: 4.5, price: "₹8,000", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500" },
        { name: "Premium Suites", rating: 4.7, price: "₹10,500", img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500" }
    ]
};

document.addEventListener('DOMContentLoaded', () => {

    // --- Search Logic ---
    const searchForm = document.getElementById('search-form');
    const resultPanel = document.getElementById('result-panel');
    const fromInput = document.getElementById('from');
    const toInput = document.getElementById('to');
    const dateInput = document.getElementById('date');

    // MMT Buttons
    const btnGoogleMaps = document.getElementById('btn-google-maps');
    const btnMmtHotels = document.getElementById('btn-mmt-hotels');
    const btnMmtFlights = document.getElementById('btn-mmt-flights');

    // Stats
    const distVal = document.getElementById('dist-val');
    const timeVal = document.getElementById('time-val');
    const hotelList = document.getElementById('hotel-list');

    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const fromCity = fromInput.value;
            const toCity = toInput.value;
            const date = dateInput.value;

            if (!fromCity || !toCity) {
                alert("Please select both valid cities.");
                return;
            }

            // 1. Calculate Distance
            // Normalize inputs to Title Case for matching keys
            const toTitleCase = (str) => {
                return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
            };

            const city1Key = Object.keys(cityData).find(k => k.toLowerCase() === fromCity.toLowerCase());
            const city2Key = Object.keys(cityData).find(k => k.toLowerCase() === toCity.toLowerCase());

            const dist = calculateDistance(city1Key, city2Key);
            if (dist) {
                distVal.innerText = Math.round(dist) + " km";
                // Approx avg speed 60km/h
                const hours = Math.round(dist / 60);
                timeVal.innerText = hours + " hrs";
            } else {
                distVal.innerText = "N/A";
                timeVal.innerText = "N/A";
                // Optional: Alert if city not found
                if (!city1Key || !city2Key) {
                    alert('Could not calculate distance. Please ensure you enter valid cities from our database (e.g., Delhi, Mumbai, Goa).');
                }
            }

            // 2. Setup Links
            // Google Maps
            btnGoogleMaps.onclick = () => {
                window.open(`https://www.google.com/maps/dir/${fromCity}/${toCity}`, '_blank');
            };

            // MMT Hotels
            btnMmtHotels.onclick = () => {
                // MMT uses specific city codes, we will just generic search or use city name
                window.open(`https://www.makemytrip.com/hotels/${toCity.toLowerCase()}-hotels.html`, '_blank');
            };

            // MMT Flights
            btnMmtFlights.onclick = () => {
                if (city1Key && city2Key && date) {
                    const fromCode = cityData[city1Key].code;
                    const toCode = cityData[city2Key].code;

                    // Format date: DD/MM/YYYY
                    const d = new Date(date);
                    const day = String(d.getDate()).padStart(2, '0');
                    const month = String(d.getMonth() + 1).padStart(2, '0');
                    const year = d.getFullYear();
                    const dateStr = `${day}/${month}/${year}`;

                    // Construct MMT deep link
                    // Format: https://www.makemytrip.com/flight/search?itinerary=DEL-BOM-12/12/2025&tripType=O&paxType=A-1_C-0_I-0&intl=false&cabinClass=E
                    const mmtUrl = `https://www.makemytrip.com/flight/search?itinerary=${fromCode}-${toCode}-${dateStr}&tripType=O&paxType=A-1_C-0_I-0&intl=false&cabinClass=E`;
                    window.open(mmtUrl, '_blank');
                } else {
                    // Fallback
                    window.open(`https://www.makemytrip.com/flights/`, '_blank');
                }
            };

            // 3. Populate Hotels
            // Use matched key if available to ensure correct data retrieval, otherwise default to user input or fallback
            const lookupCity = city2Key || "default";
            const hotels = hotelData[lookupCity] || hotelData["default"];
            hotelList.innerHTML = "";
            hotels.forEach(h => {
                const card = `
                    <div class="card">
                        <div class="card-img-container" style="height:180px;">
                            <img src="${h.img}" alt="${h.name}" class="card-img">
                        </div>
                        <div class="card-content" style="padding:15px;">
                            <div class="card-meta">
                                <span class="card-rating"><i class="ri-star-fill"></i> ${h.rating}</span>
                            </div>
                            <h3 style="font-size:1.1rem; margin-bottom:5px;">${h.name}</h3>
                            <div class="card-price" style="font-size:1.1rem;">${h.price} <span style="font-size:0.8rem; color:#888;">/ night</span></div>
                            <button onclick="window.open('https://www.makemytrip.com/hotels/', '_blank')" class="btn btn-outline" style="width:100%; justify-content:center; padding:8px; font-size:0.9rem;">Book on MakeMyTrip</button>
                        </div>
                    </div>
                `;
                hotelList.innerHTML += card;
            });

            // 4. Show Panel & Default to Route
            resultPanel.style.display = 'block';
            resultPanel.scrollIntoView({ behavior: 'smooth' });
            switchTab('route');
        });
    }

    // --- Helper: Haversine Formula ---
    function calculateDistance(city1, city2) {
        if (!city1 || !city2 || !cityData[city1] || !cityData[city2]) return null;

        const R = 6371; // Earth rad in km
        const dLat = (cityData[city2].lat - cityData[city1].lat) * Math.PI / 180;
        const dLon = (cityData[city2].lng - cityData[city1].lng) * Math.PI / 180;

        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(cityData[city1].lat * Math.PI / 180) *
            Math.cos(cityData[city2].lat * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);

        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const distance = R * c;

        // Return calculated distance * road factor approximation (1.2)
        return distance * 1.2;
    }

    // --- Global Tab Switcher ---
    window.switchTab = function (tabName) {
        // Hide all panes
        document.querySelectorAll('.tab-pane').forEach(el => el.style.display = 'none');
        // Show target
        document.getElementById(tabName).style.display = 'block';

        // Update Buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.style.background = 'transparent';
            btn.style.color = 'var(--text-light)';
            btn.style.boxShadow = 'none';
        });

        // Highlight active btn (naive match, usually use event target)
        // Re-finding the button based on click would be better, but this simple loop works if we assume order or pass element
        // Simplifying style reset above for now.

        // Force style active state logic requires referencing the button. 
        // Let's just re-apply style to the clicked button if we add event listener, 
        // but since we use inline onclick, let's just use a simple selector
        const activeBtn = document.querySelector(`button[onclick="switchTab('${tabName}')"]`);
        if (activeBtn) {
            activeBtn.style.background = 'white';
            activeBtn.style.color = 'var(--primary)';
            activeBtn.style.boxShadow = '0 2px 5px rgba(0,0,0,0.05)';
        }
    }

    // --- Existing Feature Preservation ---

    // Dark Mode
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.toggleAttribute('data-theme');
            const isDark = document.body.hasAttribute('data-theme');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            themeToggle.querySelector('i').classList.toggle('ri-sun-line');
            themeToggle.querySelector('i').classList.toggle('ri-moon-line');
        });
        if (localStorage.getItem('theme') === 'dark') {
            document.body.setAttribute('data-theme', 'dark');
            themeToggle.querySelector('i').classList.replace('ri-moon-line', 'ri-sun-line');
        }
    }

    // Sticky Nav
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Reveal
        document.querySelectorAll('.reveal').forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight - 100) el.classList.add('active');
        });

        // Mini Search
        const ms = document.getElementById('mini-search');
        if (ms) {
            if (window.scrollY > 400) ms.classList.add('visible');
            else ms.classList.remove('visible');
        }
    });

    // Chatbot
    const chatToggle = document.getElementById('chat-toggle');
    const chatWindow = document.getElementById('chat-window');
    const chatClose = document.getElementById('chat-close');

    if (chatToggle) {
        chatToggle.onclick = () => { chatWindow.style.display = 'flex'; chatToggle.style.display = 'none'; }
        chatClose.onclick = () => { chatWindow.style.display = 'none'; chatToggle.style.display = 'flex'; }
    }

    // Timer
    const timerEl = document.getElementById('timer');
    if (timerEl) {
        let t = 86400;
        setInterval(() => {
            t--;
            if (t < 0) t = 86400;
            const h = Math.floor(t / 3600);
            const m = Math.floor((t % 3600) / 60);
            const s = t % 60;
            timerEl.innerText = `${h}:${m}:${s}`;
        }, 1000);
    }

    // --- 9. Wishlist Logic (Persistent) ---
    // Moved OUTSIDE timer block so it works everywhere
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');

    // Load saved wishlist
    const savedWishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

    wishlistBtns.forEach(btn => {
        const card = btn.closest('.card');
        const id = card.getAttribute('data-id');

        // Initialize state
        if (id && savedWishlist.includes(id)) {
            btn.classList.add('active');
            const icon = btn.querySelector('i');
            icon.classList.replace('ri-heart-line', 'ri-heart-fill');
            icon.style.color = '#ff4757';
        }

        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation(); // Prevent card click

            const cardId = this.closest('.card').getAttribute('data-id');
            if (!cardId) {
                console.warn("Card has no data-id");
                return;
            }

            this.classList.toggle('active');
            const icon = this.querySelector('i');

            let currentWishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

            if (this.classList.contains('active')) {
                // Save
                icon.classList.replace('ri-heart-line', 'ri-heart-fill');
                icon.style.color = '#ff4757';
                if (!currentWishlist.includes(cardId)) {
                    currentWishlist.push(cardId);
                }
            } else {
                // Remove
                icon.classList.replace('ri-heart-fill', 'ri-heart-line');
                icon.style.color = '#ccc';
                currentWishlist = currentWishlist.filter(item => item !== cardId);
            }

            localStorage.setItem('wishlist', JSON.stringify(currentWishlist));
            console.log("Wishlist updated:", currentWishlist);
        });
    });

    // --- 10. Wishlist Page Rendering ---
    const wishlistContainer = document.getElementById('wishlist-container');
    if (wishlistContainer) {
        // Centralized Tour Data for Wishlist Rendering
        const toursData = {
            "goa": { img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800", title: "Goa, India", price: "₹18,500", meta: "Goa, India", rating: 4.8 },
            "jaipur": { img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800", title: "Jaipur, Rajasthan", price: "₹12,999", meta: "Jaipur, RJ", rating: 4.7 },
            "kerala": { img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800", title: "Kerala Backwaters", price: "₹24,500", meta: "Kerala, KL", rating: 4.9 },
            "dubai": { img: "https://images.unsplash.com/photo-1528702748617-c64d49f918af?w=800", title: "Dubai, UAE", price: "₹45,000", meta: "Dubai, UAE", rating: 4.9 },
            "bali": { img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800", title: "Bali, Indonesia", price: "₹55,000", meta: "Bali, ID", rating: 4.8 },
            "paris": { img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800", title: "Paris, France", price: "₹85,000", meta: "Paris, FR", rating: 4.8 },
            "taj-mahal": { img: "public/tajmahal.jpg", title: "Taj Mahal Tour", price: "₹8,000", meta: "Agra, UP", rating: 4.9 },
            "agra": { img: "public/tajmahal.jpg", title: "Taj Mahal Tour", price: "₹8,000", meta: "Agra, UP", rating: 4.9 },
            "shimla": { img: "public/shimla.jpg", title: "Snowy Peaks", price: "₹14,500", meta: "Shimla, HP", rating: 4.7 },
            "varanasi": { img: "public/Varanasi.jpg", title: "Spiritual Journey", price: "₹10,000", meta: "Varanasi, UP", rating: 4.8 },
            "mumbai": { img: "public/mumbai.jpg", title: "City of Dreams", price: "₹12,000", meta: "Mumbai, MH", rating: 4.6 }
        };

        const saved = JSON.parse(localStorage.getItem('wishlist')) || [];

        if (saved.length === 0) {
            wishlistContainer.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:50px;"><h3>No favorites yet!</h3><p>Go explore and save some destinations.</p><a href="index.html#packages" class="btn btn-primary" style="margin-top:20px;">Explore</a></div>';
        } else {
            wishlistContainer.innerHTML = '';
            saved.forEach(id => {
                const tour = toursData[id];
                if (tour) {
                    const card = `
                        <div class="card reveal active" data-id="${id}">
                            <div class="card-img-container">
                                <img src="${tour.img}" alt="${tour.title}" class="card-img">
                                <div class="wishlist-btn active"><i class="ri-heart-fill" style="color:#ff4757;"></i></div>
                            </div>
                            <div class="card-content">
                                <div class="card-meta">
                                    <span class="card-location"><i class="ri-map-pin-line"></i> ${tour.meta}</span>
                                    <span class="card-rating"><i class="ri-star-fill"></i> ${tour.rating}</span>
                                </div>
                                <h3>${tour.title}</h3>
                                <div class="card-price">${tour.price}</div>
                                <p style="color:var(--text-light); margin-bottom:20px; font-size:0.9rem;">Start your journey to ${tour.title}.</p>
                                <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                                    <a href="tour-details.html?id=${id}" class="btn btn-outline" style="justify-content:center;">Details</a>
                                    <a href="booking.html" class="btn btn-primary" style="justify-content:center;">Book</a>
                                </div>
                            </div>
                        </div>
                    `;
                    wishlistContainer.innerHTML += card;
                }
            });

            // Simple delegation for removing items on the wishlist page
            wishlistContainer.addEventListener('click', function (e) {
                const btn = e.target.closest('.wishlist-btn');
                if (btn) {
                    e.preventDefault();
                    const card = btn.closest('.card');
                    const cardId = card.getAttribute('data-id');

                    // Remove from DOM
                    card.style.opacity = '0';
                    setTimeout(() => card.remove(), 300);

                    // Remove from LocalStorage
                    let list = JSON.parse(localStorage.getItem('wishlist')) || [];
                    list = list.filter(item => item !== cardId);
                    localStorage.setItem('wishlist', JSON.stringify(list));

                    if (list.length === 0) {
                        wishlistContainer.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:50px;"><h3>No favorites yet!</h3><p>Go explore and save some destinations.</p><a href="index.html#packages" class="btn btn-primary" style="margin-top:20px;">Explore</a></div>';
                    }
                }
            });
        }
    }
});

// CarWale Clone Interactivity Script

// 1. CAR DATABASE
const CAR_DATA = {
    "hyundai-creta": {
        id: "hyundai-creta",
        name: "Hyundai Creta",
        price: "₹11.11 Lakh",
        rating: "4.5/5",
        img: "images/cars/creata.avif",
        category: "popular",
        desc: "The Hyundai Creta is India's most popular mid-size SUV, offering premium interiors, high-tech features, and multiple engine options.",
        highlights: ["10.25-inch Connected Screen", "Panoramic Sunroof", "Level 2 ADAS Suite", "Ventilated Front Seats"],
        specs: {
            "Price": "₹11.11 - 20.30 Lakh",
            "Engine / Motor": "1497 cc, Petrol/Diesel",
            "Power": "113 bhp @ 6300 rpm",
            "Transmission": "Manual / Automatic (CVT/DCT)",
            "Mileage / Range": "17.4 - 21.8 kmpl",
            "Fuel Type": "Petrol & Diesel",
            "Seating Capacity": "5 Seater"
        }
    },
    "kia-seltos": {
        id: "kia-seltos",
        name: "Kia Seltos",
        price: "₹11.20 Lakh",
        rating: "4.6/5",
        img: "images/cars/seltos.avif",
        category: "popular",
        desc: "The Seltos is a sporty and premium SUV known for its bold design, cutting-edge technology, and powerful turbocharged engine.",
        highlights: ["Dual-Zone Climate Control", "Smart Cruise Control", "Bose Premium Sound System", "Head Up Display (HUD)"],
        specs: {
            "Price": "₹10.90 - 20.35 Lakh",
            "Engine / Motor": "1482 cc, Petrol/Diesel",
            "Power": "158 bhp @ 5500 rpm",
            "Transmission": "Manual / iMT / Automatic",
            "Mileage / Range": "17.0 - 20.7 kmpl",
            "Fuel Type": "Petrol & Diesel",
            "Seating Capacity": "5 Seater"
        }
    },
    "tata-nexon": {
        id: "tata-nexon",
        name: "Tata Nexon",
        price: "₹8.00 Lakh",
        rating: "4.7/5",
        img: "images/cars/nexon.avif",
        category: "popular",
        desc: "With a 5-star GNCAP safety rating, the Tata Nexon stands as a robust compact SUV packed with safety, modern infotainment, and muscular styling.",
        highlights: ["5-Star Safety Rating (GNCAP)", "360-Degree Camera System", "Sequential LED DRLs", "Harman Kardon Audio"],
        specs: {
            "Price": "₹8.00 - 15.80 Lakh",
            "Engine / Motor": "1199 cc, Turbo Petrol / Diesel",
            "Power": "118 bhp @ 5500 rpm",
            "Transmission": "Manual / AMT / Dual-Clutch (DCA)",
            "Mileage / Range": "17.0 - 23.2 kmpl",
            "Fuel Type": "Petrol, Diesel & CNG",
            "Seating Capacity": "5 Seater"
        }
    },
    "honda-city": {
        id: "honda-city",
        name: "Honda City",
        price: "₹12.30 Lakh",
        rating: "4.6/5",
        img: "images/cars/city.png",
        category: "popular",
        desc: "The Honda City is the quintessential mid-size sedan in India, boasting unparalleled rear-seat comfort, reliability, and smooth performance.",
        highlights: ["Honda Sensing ADAS Suite", "LaneWatch Camera System", "Wireless Apple Carplay / Android Auto", "Premium Leatherette Seats"],
        specs: {
            "Price": "₹11.82 - 16.35 Lakh",
            "Engine / Motor": "1498 cc, i-VTEC Petrol",
            "Power": "119 bhp @ 6600 rpm",
            "Transmission": "6-Speed Manual / CVT",
            "Mileage / Range": "17.8 - 18.4 kmpl",
            "Fuel Type": "Petrol",
            "Seating Capacity": "5 Seater"
        }
    },
    "tata-harrier-ev": {
        id: "tata-harrier-ev",
        name: "Tata Harrier EV",
        price: "Expected ₹28 Lakh",
        rating: "N/A (Upcoming)",
        img: "images/cars/tata-harrier.jpg",
        category: "upcoming",
        desc: "The Tata Harrier EV brings rugged styling and all-wheel-drive capability to the electric segment, promising over 500km of range.",
        highlights: ["AWD Electric Drivetrain", "Dual Motor Setup", "Vehicle-to-Load (V2L) Charging", "12.3-inch Cinematic Display"],
        specs: {
            "Price": "Expected ₹28 Lakh (Launch: Aug 2026)",
            "Engine / Motor": "Dual Electric Motors",
            "Power": "Approx 250 bhp (Estimated)",
            "Transmission": "Single-Speed Automatic",
            "Mileage / Range": "500+ km per charge",
            "Fuel Type": "Electric (EV)",
            "Seating Capacity": "5 Seater"
        }
    },
    "mahindra-xev-7e": {
        id: "mahindra-xev-7e",
        name: "Mahindra XEV 7e",
        price: "Expected ₹24 Lakh",
        rating: "N/A (Upcoming)",
        img: "images/cars/mahindra-xev.jpg",
        category: "upcoming",
        desc: "Mahindra's upcoming flagship electric SUV coupe, featuring radical design and a futuristic triple-screen cockpit layout.",
        highlights: ["Futuristic Triple Screens", "Coupe SUV Styling", "Panoramic Skyroof", "Next-Gen INGLO Architecture"],
        specs: {
            "Price": "Expected ₹24 Lakh (Launch: Sep 2026)",
            "Engine / Motor": "Single / Dual Electric Motors",
            "Power": "285 bhp (Max output)",
            "Transmission": "Single-Speed Automatic",
            "Mileage / Range": "550 km per charge",
            "Fuel Type": "Electric (EV)",
            "Seating Capacity": "5 Seater"
        }
    },
    "kia-clavis-ev": {
        id: "kia-clavis-ev",
        name: "Kia Clavis EV",
        price: "Expected ₹17 Lakh",
        rating: "N/A (Upcoming)",
        img: "images/cars/kia-clavis-ev.webp",
        category: "upcoming",
        desc: "Kia's compact electric SUV focusing on smart packaging, high efficiency, and advanced driver assistance systems.",
        highlights: ["Compact Boxy Stance", "Advanced Level 1 ADAS Suite", "Premium Synthetic Leather", "Dual Screen Instrument Layout"],
        specs: {
            "Price": "Expected ₹17 Lakh (Launch: Oct 2026)",
            "Engine / Motor": "Single Electric Motor",
            "Power": "120 bhp (Estimated)",
            "Transmission": "Single-Speed Automatic",
            "Mileage / Range": "400 km per charge",
            "Fuel Type": "Electric (EV)",
            "Seating Capacity": "5 Seater"
        }
    },
    "mg-cyberster": {
        id: "mg-cyberster",
        name: "MG Cyberster",
        price: "Expected ₹60 Lakh",
        rating: "N/A (Upcoming)",
        img: "images/cars/MG-Cyberster.avif",
        category: "upcoming",
        desc: "An all-electric high-performance roadster by MG with scissor doors, convertible soft-top, and supercar acceleration.",
        highlights: ["Scissor Door Design", "0-100 km/h in 3.2 seconds", "Electric Soft-Top Roof", "Driver-focused Curved Cluster Screen"],
        specs: {
            "Price": "Expected ₹60 Lakh (Launch: Nov 2026)",
            "Engine / Motor": "Dual Electric Motors (AWD)",
            "Power": "536 bhp",
            "Transmission": "Single-Speed Automatic",
            "Mileage / Range": "580 km (NEDC)",
            "Fuel Type": "Electric (EV)",
            "Seating Capacity": "2 Seater"
        }
    },
    "tata-punch-ev": {
        id: "tata-punch-ev",
        name: "Tata Punch EV",
        price: "₹9.99 Lakh",
        rating: "4.5/5",
        img: "images/cars/tata-punch.avif",
        category: "electric",
        desc: "A micro SUV built on Tata's acti.ev platform, combining compact footprint, high ground clearance, and long driving range.",
        highlights: ["Built on acti.ev Platform", "190mm Ground Clearance", "Front Trunk (Frunk)", "Paddle Shifters for Regen Control"],
        specs: {
            "Price": "₹9.99 - 14.29 Lakh",
            "Engine / Motor": "Permanent Magnet Synchronous Motor",
            "Power": "120 bhp",
            "Transmission": "Single-Speed Automatic",
            "Mileage / Range": "421 km per charge",
            "Fuel Type": "Electric (EV)",
            "Seating Capacity": "5 Seater"
        }
    },
    "mg-comet-ev": {
        id: "mg-comet-ev",
        name: "MG Comet EV",
        price: "₹7.98 Lakh",
        rating: "4.2/5",
        img: "images/cars/mg-comet.avif",
        category: "electric",
        desc: "The MG Comet EV is an ultra-compact electric city car designed to navigate tight city streets with ease, offering high tech features in a small footprint.",
        highlights: ["Ultra-tight 4.2m Turning Radius", "Dual 10.25-inch Smart Screens", "Smart Keyless Entry", "Highly Customizable Custom Skins"],
        specs: {
            "Price": "₹6.99 - 9.24 Lakh",
            "Engine / Motor": "Single Electric Motor (RWD)",
            "Power": "41 bhp",
            "Transmission": "Single-Speed Automatic",
            "Mileage / Range": "230 km per charge",
            "Fuel Type": "Electric (EV)",
            "Seating Capacity": "4 Seater"
        }
    },
    "byd-sealion-7": {
        id: "byd-sealion-7",
        name: "BYD Sealion 7",
        price: "₹48.90 Lakh",
        rating: "4.8/5",
        img: "images/cars/sealion-7.avif",
        category: "electric",
        desc: "A sporty and aerodynamically advanced electric SUV coupe utilizing BYD's Blade Battery technology for maximum safety and range.",
        highlights: ["Ultra Safe BYD Blade Battery", "15.6-inch Rotating Screen", "Heads-Up Display (HUD)", "Dynaudio Premium Audio System"],
        specs: {
            "Price": "₹48.90 Lakh",
            "Engine / Motor": "Dual Electric Motors (AWD)",
            "Power": "308 bhp",
            "Transmission": "Single-Speed Automatic",
            "Mileage / Range": "567 km (WLTP)",
            "Fuel Type": "Electric (EV)",
            "Seating Capacity": "5 Seater"
        }
    },
    "mahindra-be-6": {
        id: "mahindra-be-6",
        name: "Mahindra BE 6",
        price: "₹18.90 Lakh",
        rating: "4.6/5",
        img: "images/cars/mahindra-be6.webp",
        category: "electric",
        desc: "A sporty, high-performance electric SUV coupe featuring Mahindra's new BE styling and track-focused dynamics.",
        highlights: ["Distinctive C-Shaped DRLs", "Driver Centric Cockpit", "Performance Mode Selectors", "5-Star Crash Protection Design"],
        specs: {
            "Price": "₹18.90 Lakh",
            "Engine / Motor": "Single Electric Motor (RWD)",
            "Power": "228 bhp",
            "Transmission": "Single-Speed Automatic",
            "Mileage / Range": "682 km (MIDC)",
            "Fuel Type": "Electric (EV)",
            "Seating Capacity": "5 Seater"
        }
    }
};

// 2. STATE MANAGER
let compareList = [];
let currentCity = localStorage.getItem("carwale_selected_city") || "Select City";

// 3. INITIALIZATION & SELECTORS
document.addEventListener("DOMContentLoaded", () => {
    // Theme Switcher Elements
    const darkModeToggle = document.getElementById("darkModeToggle");
    
    // City Modal Elements
    const cityModal = document.getElementById("cityModal");
    const cardCityBtn = document.getElementById("cardCityBtn");
    const locationToggle = document.getElementById("locationToggle");
    const currentCityText = document.getElementById("currentCityText");
    const closeCityModal = document.getElementById("closeCityModal");
    const citySearchInput = document.getElementById("citySearchInput");
    const cityItems = document.querySelectorAll(".city-item");
    
    // Navigation Drawer Elements
    const menuToggle = document.getElementById("menuToggle");
    const closeDrawer = document.getElementById("closeDrawer");
    const mobileDrawer = document.getElementById("mobileDrawer");
    const drawerOverlay = document.getElementById("drawerOverlay");
    const drawerLocationLink = document.getElementById("drawerLocationLink");
    const drawerLoginLink = document.getElementById("drawerLoginLink");

    // Auth Modal Elements
    const loginModal = document.getElementById("loginModal");
    const loginToggle = document.getElementById("loginToggle");
    const closeLoginModal = document.getElementById("closeLoginModal");
    const tabLoginBtn = document.getElementById("tabLoginBtn");
    const tabRegisterBtn = document.getElementById("tabRegisterBtn");
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const authStatus = document.getElementById("authStatus");

    // Spec Modal Elements
    const carDetailsModal = document.getElementById("carDetailsModal");
    const closeDetailsModal = document.getElementById("closeDetailsModal");
    const modalCarName = document.getElementById("modalCarName");
    const modalCarImage = document.getElementById("modalCarImage");
    const modalCarPrice = document.getElementById("modalCarPrice");
    const modalCarRating = document.getElementById("modalCarRating");
    const modalCarDesc = document.getElementById("modalCarDesc");
    const modalCarHighlights = document.getElementById("modalCarHighlights");
    const modalSpecsTable = document.getElementById("modalSpecsTable");
    const specTabBtns = document.querySelectorAll(".spec-tab-btn");
    const specTabContents = document.querySelectorAll(".spec-tab-content");
    const bookingForm = document.getElementById("bookingForm");
    const bookingStatus = document.getElementById("bookingStatus");

    // Compare Elements
    const compareBar = document.getElementById("compareBar");
    const compareCarsList = document.getElementById("compareCarsList");
    const compareBtn = document.getElementById("compareBtn");
    const clearCompareBtn = document.getElementById("clearCompareBtn");
    const compareCheckboxes = document.querySelectorAll(".compare-checkbox");
    const comparisonModal = document.getElementById("comparisonModal");
    const closeCompareModal = document.getElementById("closeCompareModal");
    const comparisonTableContainer = document.getElementById("comparisonTableContainer");

    // Search Autocomplete Elements
    const navSearchInput = document.getElementById("navSearchInput");
    const navSuggestions = document.getElementById("navSuggestions");
    const cardSearchInput = document.getElementById("cardSearchInput");
    const cardSuggestions = document.getElementById("cardSuggestions");

    // Tabs inside Search Card
    const tabNewBtn = document.getElementById("tabNewBtn");
    const tabUsedBtn = document.getElementById("tabUsedBtn");

    // --- 4. THEME SWITCHER LOGIC ---
    const initTheme = () => {
        const savedTheme = localStorage.getItem("carwale_theme");
        if (savedTheme === "dark") {
            document.body.classList.add("dark-theme");
            darkModeToggle.innerText = "light_mode";
        } else {
            document.body.classList.remove("dark-theme");
            darkModeToggle.innerText = "dark_mode";
        }
    };

    darkModeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        const isDark = document.body.classList.contains("dark-theme");
        localStorage.setItem("carwale_theme", isDark ? "dark" : "light");
        darkModeToggle.innerText = isDark ? "light_mode" : "dark_mode";
    });

    initTheme();

    // --- 5. CITY SELECTION MODAL ---
    const updateCityDisplay = (cityName) => {
        currentCity = cityName;
        localStorage.setItem("carwale_selected_city", cityName);
        currentCityText.innerText = cityName;
        drawerLocationLink.innerHTML = `<span class="material-symbols-outlined">location_on</span> ${cityName}`;
    };

    updateCityDisplay(currentCity);

    const openCityModalFunc = () => {
        cityModal.classList.add("active");
        citySearchInput.value = "";
        filterCities("");
        citySearchInput.focus();
    };

    const closeCityModalFunc = () => cityModal.classList.remove("active");

    cardCityBtn.addEventListener("click", openCityModalFunc);
    locationToggle.addEventListener("click", openCityModalFunc);
    closeCityModal.addEventListener("click", closeCityModalFunc);
    
    // Filter cities as typed
    const filterCities = (query) => {
        cityItems.forEach(item => {
            const cityName = item.getAttribute("data-city").toLowerCase();
            if (cityName.includes(query.toLowerCase())) {
                item.style.display = "flex";
            } else {
                item.style.display = "none";
            }
        });
    };

    citySearchInput.addEventListener("input", (e) => filterCities(e.target.value));

    cityItems.forEach(item => {
        item.addEventListener("click", () => {
            const selectedCity = item.getAttribute("data-city");
            updateCityDisplay(selectedCity);
            closeCityModalFunc();
        });
    });

    // --- 6. MOBILE DRAWER SYSTEM ---
    const openMobileDrawer = () => {
        mobileDrawer.classList.add("active");
        drawerOverlay.classList.add("active");
    };

    const closeMobileDrawer = () => {
        mobileDrawer.classList.remove("active");
        drawerOverlay.classList.remove("active");
    };

    menuToggle.addEventListener("click", openMobileDrawer);
    closeDrawer.addEventListener("click", closeMobileDrawer);
    drawerOverlay.addEventListener("click", closeMobileDrawer);
    drawerLocationLink.addEventListener("click", () => {
        closeMobileDrawer();
        openCityModalFunc();
    });
    drawerLoginLink.addEventListener("click", () => {
        closeMobileDrawer();
        openLoginModal();
    });

    // --- 7. AUTH LOGIN & SIGNUP ---
    const openLoginModal = () => {
        loginModal.classList.add("active");
        switchAuthTab("login");
        authStatus.innerText = "";
        authStatus.className = "auth-status";
    };

    const closeLoginModalFunc = () => loginModal.classList.remove("active");

    loginToggle.addEventListener("click", openLoginModal);
    closeLoginModal.addEventListener("click", closeLoginModalFunc);

    const switchAuthTab = (tab) => {
        if (tab === "login") {
            tabLoginBtn.classList.add("active");
            tabRegisterBtn.classList.remove("active");
            loginForm.classList.add("active");
            registerForm.classList.remove("active");
        } else {
            tabLoginBtn.classList.remove("active");
            tabRegisterBtn.classList.add("active");
            loginForm.classList.remove("active");
            registerForm.classList.add("active");
        }
    };

    tabLoginBtn.addEventListener("click", () => switchAuthTab("login"));
    tabRegisterBtn.addEventListener("click", () => switchAuthTab("register"));

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const user = document.getElementById("loginUserEmail").value;
        authStatus.innerText = `Welcome back, ${user}! Logging in...`;
        authStatus.className = "auth-status success";
        setTimeout(() => {
            closeLoginModalFunc();
            loginForm.reset();
        }, 1500);
    });

    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("regName").value;
        authStatus.innerText = `Account created for ${name}! Please login.`;
        authStatus.className = "auth-status success";
        setTimeout(() => {
            switchAuthTab("login");
            registerForm.reset();
        }, 1800);
    });

    // --- 8. AUTOCOMPLETE SEARCH LOGIC ---
    const getSuggestions = (query) => {
        if (!query.trim()) return [];
        return Object.values(CAR_DATA).filter(car => 
            car.name.toLowerCase().includes(query.toLowerCase())
        );
    };

    const renderSuggestions = (list, container) => {
        container.innerHTML = "";
        if (list.length === 0) {
            container.innerHTML = `<div class="no-suggestions">No cars found matching your search</div>`;
            container.classList.add("active");
            return;
        }
        list.forEach(car => {
            const item = document.createElement("div");
            item.className = "suggestion-item";
            item.innerHTML = `
                <img src="${car.img}" alt="${car.name}">
                <div class="suggestion-details">
                    <span class="suggestion-name">${car.name}</span>
                    <span class="suggestion-price">${car.price}</span>
                </div>
            `;
            item.addEventListener("click", () => {
                openSpecsModal(car.id);
                container.classList.remove("active");
                navSearchInput.value = "";
                cardSearchInput.value = "";
            });
            container.appendChild(item);
        });
        container.classList.add("active");
    };

    // Nav Search Handlers
    navSearchInput.addEventListener("input", (e) => {
        const matches = getSuggestions(e.target.value);
        if (e.target.value.trim() === "") {
            navSuggestions.classList.remove("active");
        } else {
            renderSuggestions(matches, navSuggestions);
        }
    });

    // Card Search Handlers
    cardSearchInput.addEventListener("input", (e) => {
        const matches = getSuggestions(e.target.value);
        if (e.target.value.trim() === "") {
            cardSuggestions.classList.remove("active");
        } else {
            renderSuggestions(matches, cardSuggestions);
        }
    });

    // Close suggestions dropdowns when clicking outside
    document.addEventListener("click", (e) => {
        if (!navSearchInput.contains(e.target) && !navSuggestions.contains(e.target)) {
            navSuggestions.classList.remove("active");
        }
        if (!cardSearchInput.contains(e.target) && !cardSuggestions.contains(e.target)) {
            cardSuggestions.classList.remove("active");
        }
    });

    // --- 9. TABS SWITCHER IN HERO CARD ---
    tabNewBtn.addEventListener("click", () => {
        tabNewBtn.classList.add("active");
        tabUsedBtn.classList.remove("active");
    });

    tabUsedBtn.addEventListener("click", () => {
        tabUsedBtn.classList.add("active");
        tabNewBtn.classList.remove("active");
    });

    // --- 10. CAR DETAILS SPECIFICATIONS MODAL ---
    const openSpecsModal = (carId) => {
        const car = CAR_DATA[carId];
        if (!car) return;

        modalCarName.innerText = car.name;
        modalCarImage.src = car.img;
        modalCarImage.alt = car.name;
        modalCarPrice.innerText = car.price;
        modalCarRating.innerHTML = `<span class="material-symbols-outlined" style="color:var(--warning);font-size:18px;">star</span> ${car.rating}`;
        modalCarDesc.innerText = car.desc;

        // Render Highlights
        modalCarHighlights.innerHTML = "";
        car.highlights.forEach(h => {
            const li = document.createElement("li");
            li.innerText = h;
            modalCarHighlights.appendChild(li);
        });

        // Render Specs Table
        modalSpecsTable.innerHTML = "";
        for (const [key, value] of Object.entries(car.specs)) {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td class="spec-name">${key}</td>
                <td class="spec-val">${value}</td>
            `;
            modalSpecsTable.appendChild(tr);
        }

        // Switch to overview tab by default
        switchSpecTab("overview");

        // Clear Booking Status
        bookingStatus.innerText = "";
        bookingStatus.className = "form-status";
        bookingForm.reset();

        carDetailsModal.classList.add("active");
    };

    const closeSpecsModal = () => carDetailsModal.classList.remove("active");

    // Dynamic specs tabs switching
    const switchSpecTab = (tabName) => {
        specTabBtns.forEach(btn => {
            if (btn.getAttribute("data-tab") === tabName) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });

        specTabContents.forEach(content => {
            if (content.id === `tab-${tabName}`) {
                content.classList.add("active");
            } else {
                content.classList.remove("active");
            }
        });
    };

    specTabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            switchSpecTab(btn.getAttribute("data-tab"));
        });
    });

    closeDetailsModal.addEventListener("click", closeSpecsModal);

    // Bind all "View Details" buttons in the grid
    document.querySelectorAll(".view-details-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const carId = btn.getAttribute("data-car-id");
            openSpecsModal(carId);
        });
    });

    // Handle Booking Form Submission
    bookingForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("bookingName").value;
        bookingStatus.innerText = `Thank you, ${name}! Your booking request for ${modalCarName.innerText} has been received. A representative will contact you shortly.`;
        bookingStatus.className = "form-status success";
        setTimeout(() => {
            closeSpecsModal();
            bookingForm.reset();
        }, 3500);
    });

    // --- 11. CAR COMPARISON SYSTEM ---
    const updateCompareBar = () => {
        compareCarsList.innerHTML = "";
        if (compareList.length === 0) {
            compareBar.classList.remove("active");
            return;
        }

        compareList.forEach(car => {
            const item = document.createElement("div");
            item.className = "compare-item";
            item.innerHTML = `
                <img src="${car.img}" alt="${car.name}">
                <span>${car.name}</span>
                <span class="remove-compare" data-car-id="${car.id}">&times;</span>
            `;
            // Remove car on click of X
            item.querySelector(".remove-compare").addEventListener("click", () => {
                removeCarFromComparison(car.id);
            });
            compareCarsList.appendChild(item);
        });

        compareBar.classList.add("active");

        // Enable or disable Compare button based on count (min 2 cars needed to compare)
        if (compareList.length >= 2) {
            compareBtn.removeAttribute("disabled");
            compareBtn.innerText = `Compare Now (${compareList.length}/3)`;
        } else {
            compareBtn.setAttribute("disabled", "true");
            compareBtn.innerText = `Compare Now (${compareList.length}/3)`;
        }
    };

    const removeCarFromComparison = (carId) => {
        compareList = compareList.filter(car => car.id !== carId);
        // Uncheck matching checkbox
        const checkbox = document.querySelector(`.compare-checkbox[data-car-id="${carId}"]`);
        if (checkbox) checkbox.checked = false;
        updateCompareBar();
    };

    const handleCompareCheckboxChange = (checkbox) => {
        const carId = checkbox.getAttribute("data-car-id");
        const carName = checkbox.getAttribute("data-car-name");
        const carPrice = checkbox.getAttribute("data-car-price");
        const carImg = checkbox.getAttribute("data-car-img");

        if (checkbox.checked) {
            if (compareList.length >= 3) {
                alert("You can compare a maximum of 3 cars at a time.");
                checkbox.checked = false;
                return;
            }
            compareList.push({ id: carId, name: carName, price: carPrice, img: carImg });
        } else {
            compareList = compareList.filter(car => car.id !== carId);
        }
        updateCompareBar();
    };

    compareCheckboxes.forEach(checkbox => {
        checkbox.addEventListener("change", () => {
            handleCompareCheckboxChange(checkbox);
        });
    });

    clearCompareBtn.addEventListener("click", () => {
        compareList = [];
        compareCheckboxes.forEach(cb => cb.checked = false);
        updateCompareBar();
    });

    // Comparison Modal Trigger & Side-by-Side Generation
    compareBtn.addEventListener("click", () => {
        if (compareList.length < 2) return;
        renderComparisonTable();
        comparisonModal.classList.add("active");
    });

    closeCompareModal.addEventListener("click", () => {
        comparisonModal.classList.remove("active");
    });

    const renderComparisonTable = () => {
        comparisonTableContainer.innerHTML = "";
        
        // Find all unique specs across selected cars
        const specKeys = new Set();
        compareList.forEach(carItem => {
            const carSpecs = CAR_DATA[carItem.id].specs;
            Object.keys(carSpecs).forEach(key => specKeys.add(key));
        });

        // Start building comparison matrix
        const table = document.createElement("table");
        table.className = "compare-table";

        // Header Row
        let headerHTML = `<tr><th style="text-align: left;">Specifications</th>`;
        compareList.forEach(carItem => {
            const carDetails = CAR_DATA[carItem.id];
            headerHTML += `
                <th>
                    ${carDetails.name}
                    <img src="${carDetails.img}" alt="${carDetails.name}">
                    <span style="display:block;margin-top:8px;color:var(--primary-color);font-weight:700;">${carDetails.price}</span>
                </th>
            `;
        });
        // Fill empty headers if less than 3 cars
        if (compareList.length === 2) {
            headerHTML += `<th style="color:var(--text-light);font-weight:400;vertical-align:middle;">Add another car in checkboxes to compare</th>`;
        }
        headerHTML += `</tr>`;

        let bodyHTML = "";
        specKeys.forEach(specName => {
            // Check if there is a difference in values to highlight differences
            const values = compareList.map(c => CAR_DATA[c.id].specs[specName] || "-");
            const hasDifference = values.some(val => val !== values[0]);
            
            bodyHTML += `<tr class="${hasDifference ? 'highlight-diff' : ''}">`;
            bodyHTML += `<td class="spec-label">${specName}</td>`;
            
            compareList.forEach(carItem => {
                const val = CAR_DATA[carItem.id].specs[specName] || "-";
                bodyHTML += `<td class="spec-value">${val}</td>`;
            });
            
            if (compareList.length === 2) {
                bodyHTML += `<td style="background:var(--bg-color);"></td>`;
            }
            bodyHTML += `</tr>`;
        });

        table.innerHTML = headerHTML + bodyHTML;
        comparisonTableContainer.appendChild(table);
    };

    // Close modals when clicking on their background overlay
    window.addEventListener("click", (e) => {
        if (e.target === cityModal) closeCityModalFunc();
        if (e.target === carDetailsModal) closeSpecsModal();
        if (e.target === comparisonModal) comparisonModal.classList.remove("active");
        if (e.target === loginModal) closeLoginModalFunc();
    });
});

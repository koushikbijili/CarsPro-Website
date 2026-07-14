document.addEventListener("DOMContentLoaded", () => {
    const navSearchInput = document.getElementById("navSearchInput");
    const navSuggestions = document.getElementById("navSuggestions");
    const cardSearchInput = document.getElementById("cardSearchInput");
    const cardSuggestions = document.getElementById("cardSuggestions");

    const getSuggestions = (query, isCardSearch = false) => {
        if (!query.trim()) return [];
        let cars = Object.values(CAR_DATA);
        if (isCardSearch) {
            const tabNewBtn = document.getElementById("tabNewBtn");
            const tabUsedBtn = document.getElementById("tabUsedBtn");
            if (tabNewBtn && tabNewBtn.classList.contains("active")) {
                cars = cars.filter(car => car.category === "new");
            } else if (tabUsedBtn && tabUsedBtn.classList.contains("active")) {
                cars = cars.filter(car => car.category === "used");
            }
        }
        return cars.filter(car => 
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
                if (typeof openSpecsModal === "function") {
                    openSpecsModal(car.id);
                }
                container.classList.remove("active");
                if (navSearchInput) navSearchInput.value = "";
                if (cardSearchInput) cardSearchInput.value = "";
            });
            container.appendChild(item);
        });
        container.classList.add("active");
    };

    // Nav Search Handlers
    if (navSearchInput) {
        navSearchInput.addEventListener("input", (e) => {
            const matches = getSuggestions(e.target.value, false);
            if (e.target.value.trim() === "") {
                navSuggestions.classList.remove("active");
            } else {
                renderSuggestions(matches, navSuggestions);
            }
        });
    }

    // Card Search Handlers
    if (cardSearchInput) {
        cardSearchInput.addEventListener("input", (e) => {
            const matches = getSuggestions(e.target.value, true);
            if (e.target.value.trim() === "") {
                cardSuggestions.classList.remove("active");
            } else {
                renderSuggestions(matches, cardSuggestions);
            }
        });
    }

    // Close suggestions dropdowns when clicking outside
    document.addEventListener("click", (e) => {
        if (!navSearchInput.contains(e.target) && !navSuggestions.contains(e.target)) {
            navSuggestions.classList.remove("active");
        }
        if (!cardSearchInput.contains(e.target) && !cardSuggestions.contains(e.target)) {
            cardSuggestions.classList.remove("active");
        }
    });
});
// js/home.js
document.addEventListener("DOMContentLoaded", () => {
    const tabNewBtn = document.getElementById("tabNewBtn");
    const tabUsedBtn = document.getElementById("tabUsedBtn");
    const carGrid = document.querySelector(".popular .car-grid");

    const renderPopularCars = (category) => {
        if (!carGrid || !window.CAR_DATA) return;
        carGrid.innerHTML = "";

        // Filter window.CAR_DATA based on category
        let cars = Object.values(window.CAR_DATA).filter(car => car.category === category);
        if (category === "new") {
            cars = cars.filter(car => car.type === "popular");
        } else {
            // Get first 4 popular used cars
            cars = cars.slice(0, 4);
        }

        const viewAllPopularBtn = document.getElementById("viewAllPopularBtn");
        if (viewAllPopularBtn) {
            viewAllPopularBtn.href = category === "new" ? "new-cars.html" : "used-cars.html";
        }
        
        cars.forEach(car => {
            const isChecked = (window.compareList && window.compareList.some(item => item.id === car.id)) ? "checked" : "";
            const displayRating = car.rating ? car.rating.split('/')[0] : "4.5";
            const btnText = car.category === "new" ? "View Full Specifications" : "View Full History";

            const card = document.createElement("div");
            card.className = "car-card";
            card.setAttribute("data-car-id", car.id);
            card.innerHTML = `
                <div class="car-image">
                    <img src="${car.img}" alt="${car.name}">
                </div>
                <div class="car-details">
                    <h3>${car.name}</h3>
                    <p class="price">${car.price}</p>
                    <p class="rating">⭐ ${displayRating}/5</p>
                    <div class="compare-container">
                        <label class="compare-label">
                            <input type="checkbox" class="compare-checkbox" data-car-id="${car.id}" data-car-name="${car.name}" data-car-price="${car.price}" data-car-img="${car.img}" ${isChecked}>
                            <span>Compare</span>
                        </label>
                    </div>
                    <button class="view-details-btn" data-car-id="${car.id}">${btnText}</button>
                </div>
            `;
            
            // View Details button click handler
            card.querySelector(".view-details-btn").addEventListener("click", () => {
                if (typeof window.openSpecsModal === "function") {
                    window.openSpecsModal(car.id);
                }
            });

            carGrid.appendChild(card);
        });
    };

    if (tabNewBtn && tabUsedBtn) {
        tabNewBtn.addEventListener("click", () => {
            tabNewBtn.classList.add("active");
            tabUsedBtn.classList.remove("active");
            renderPopularCars("new");
        });

        tabUsedBtn.addEventListener("click", () => {
            tabUsedBtn.classList.add("active");
            tabNewBtn.classList.remove("active");
            renderPopularCars("used");
        });

        // Initial render
        renderPopularCars("new");
    }
});
// js/new-cars.js
window.compareList = window.compareList || [];
window.CAR_DATA = window.CAR_DATA || {};

document.addEventListener("DOMContentLoaded", () => {
    const newCarGrid = document.getElementById("newCarGrid");
    const newCount = document.getElementById("newCount");
    
    const filterCategory = document.getElementById("filterCategory");
    const filterPrice = document.getElementById("filterPrice");

    // Gather cars explicitly designated as showroom fresh
    const getNewShowroomInventory = () => {
        return Object.values(window.CAR_DATA).filter(car => car && car.category === "new");
    };

    // Render loop
    const renderNewInventoryDOM = (inventoryList) => {
        if (!newCarGrid) return;
        newCarGrid.innerHTML = "";
        if (newCount) newCount.innerText = inventoryList.length;

        if (inventoryList.length === 0) {
            newCarGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-secondary);">
                    <span class="material-symbols-outlined" style="font-size: 56px; display: block; margin-bottom: 15px; color: #a0aec0;">search_off</span>
                    <h3 style="font-size: 20px; margin-bottom: 5px;">No New Launches Match Your Selection</h3>
                    <p>Try modifying your sorting parameters above.</p>
                </div>`;
            return;
        }

        inventoryList.forEach(car => {
            const listRef = window.compareList || [];
            const isChecked = listRef.some(item => item.id === car.id) ? "checked" : "";
            const displayRating = car.rating ? car.rating.split('/')[0] : "4.5";

            const cardBlock = document.createElement("div");
            cardBlock.className = "car-card";
            cardBlock.setAttribute("data-car-id", car.id);

            cardBlock.innerHTML = `
                <div class="car-image" style="height: 180px; width: 100%; overflow: hidden; background: #f7fafc; display: flex; align-items: center; justify-content: center;">
                    <img src="${car.img}" alt="" style="width: 100%; height: 100%; object-fit: cover; display: block;">
                </div>
                <div class="car-details" style="padding: 20px;">
                    <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 8px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--text-primary);">${car.name}</h3>
                    <p class="price" style="font-size: 18px; font-weight: 700; color: var(--primary-color); margin-bottom: 8px;">${car.price}</p>
                    <p class="rating" style="display:flex; align-items:center; gap:5px; font-size:13px; color: var(--text-secondary); margin-bottom:15px;">
                        <span class="material-symbols-outlined" style="color:var(--primary-color); font-size:16px;">star</span>
                        <strong>${displayRating}</strong> | ${car.specs["Fuel Type"] || "Showroom Fresh"} · New Launch
                    </p>
                    <div class="compare-container" style="margin-bottom: 15px; padding-top: 10px; border-top: 1px solid var(--border-color);">
                        <label class="compare-label" style="display:flex; align-items:center; gap:8px; font-size:13px; cursor:pointer; color: var(--text-primary);">
                            <input type="checkbox" class="compare-checkbox" data-car-id="${car.id}" data-car-name="${car.name}" data-car-price="${car.price}" data-car-img="${car.img}" ${isChecked}>
                            <span>Compare Showroom Cars</span>
                        </label>
                    </div>
                    <button class="view-details-btn" data-car-id="${car.id}" style="width:100%; padding:10px; background: var(--primary-color); color:var(--text-on-primary, #000); border:none; border-radius:5px; font-weight:500; cursor:pointer; transition: background 0.2s;">View Full Specifications</button>
                </div>
            `;

            cardBlock.querySelector(".view-details-btn").addEventListener("click", () => {
                if (typeof window.openSpecsModal === "function") window.openSpecsModal(car.id);
            });



            newCarGrid.appendChild(cardBlock);
        });
    };

    // Filter pipeline logic
    const handleNewFiltersPipeline = () => {
        let matchingFleet = getNewShowroomInventory();

        const catVal = filterCategory ? filterCategory.value.toLowerCase().trim() : "all";
        const priceLimit = filterPrice ? filterPrice.value : "all";

        // 1. Category Matching Filter (handles 'popular' or 'electric')
        if (catVal !== "all") {
            matchingFleet = matchingFleet.filter(car => {
                if (!car.type) return false;
                return car.type.toLowerCase().trim() === catVal;
            });
        }
        
        // 2. High Stability Price Filtering
        if (priceLimit !== "all") {
            const maxVal = parseFloat(priceLimit);
            matchingFleet = matchingFleet.filter(car => {
                if (!car.price) return false;
                // Clean strings cleanly down to base floats (extracts '11.11' out of '₹ 11.11 Lakh')
                const parsedPrice = parseFloat(car.price.replace(/[^0-9.]/g, ''));
                return !isNaN(parsedPrice) && parsedPrice <= maxVal;
            });
        }

        renderNewInventoryDOM(matchingFleet);
    };

    if (filterCategory) filterCategory.addEventListener("change", handleNewFiltersPipeline);
    if (filterPrice) filterPrice.addEventListener("change", handleNewFiltersPipeline);

    // Initial load execution
    renderNewInventoryDOM(getNewShowroomInventory());
});
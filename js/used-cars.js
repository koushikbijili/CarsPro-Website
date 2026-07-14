// js/used-cars.js
window.compareList = window.compareList || [];

document.addEventListener("DOMContentLoaded", () => {
    const usedCarGrid = document.getElementById("usedCarGrid");
    const stockCount = document.getElementById("stockCount");
    
    // Select Filter Elements
    const filterBrand = document.getElementById("filterBrand");
    const filterBudget = document.getElementById("filterBudget");
    const filterFuel = document.getElementById("filterFuel");
    const filterTransmission = document.getElementById("filterTransmission");
    const resetFiltersBtn = document.getElementById("resetFiltersBtn");

    // Gather used inventory data dynamically from global window scope
    const getUsedInventory = () => {
        if (!window.CAR_DATA) return [];
        return Object.values(window.CAR_DATA).filter(car => car.id.startsWith("used-") || car.category === "used");
    };

    // Render loop
    const renderInventoryDOM = (inventoryList) => {
        if (!usedCarGrid) return;
        usedCarGrid.innerHTML = "";
        if (stockCount) stockCount.innerText = inventoryList.length;

        if (inventoryList.length === 0) {
            usedCarGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-secondary);">
                    <span class="material-symbols-outlined" style="font-size: 56px; display: block; margin-bottom: 15px; color: #a0aec0;">search_off</span>
                    <h3 style="font-size: 20px; margin-bottom: 5px;">No Vehicles Match Your Selection</h3>
                    <p>Try resetting filters or modifying selection criteria rules.</p>
                </div>`;
            return;
        }

        inventoryList.forEach(car => {
            const isChecked = window.compareList.some(item => item.id === car.id) ? "checked" : "";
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
                        <strong>${car.rating.split('/')[0]}</strong> (${car.specs["Year / Model"] || "Certified"}) · ${car.transmission}
                    </p>
                    <div class="compare-container" style="margin-bottom: 15px; padding-top: 10px; border-top: 1px solid var(--border-color);">
                        <label class="compare-label" style="display:flex; align-items:center; gap:8px; font-size:13px; cursor:pointer; color: var(--text-primary);">
                            <input type="checkbox" class="compare-checkbox" data-car-id="${car.id}" data-car-name="${car.name}" data-car-price="${car.price}" data-car-img="${car.img}" ${isChecked}>
                            <span>Compare Pre-Owned</span>
                        </label>
                    </div>
                    <button class="view-details-btn" data-car-id="${car.id}" style="width:100%; padding:10px; background: var(--primary-color); color:var(--text-on-primary, #000); border:none; border-radius:5px; font-weight:500; cursor:pointer; transition: background 0.2s;">View Full History</button>
                </div>
            `;

            // Bind Full History Modals
            cardBlock.querySelector(".view-details-btn").addEventListener("click", () => {
                if (typeof window.openSpecsModal === "function") window.openSpecsModal(car.id);
            });



            usedCarGrid.appendChild(cardBlock);
        });
    };

    // Filter processing pipeline logic
    const handleReactiveFilters = () => {
        let matchingFleet = getUsedInventory();

        const bVal = filterBrand.value;
        const budgetLimit = filterBudget.value;
        const fVal = filterFuel.value;
        const tVal = filterTransmission.value;

        if (bVal !== "all") matchingFleet = matchingFleet.filter(car => car.brand === bVal);
        if (budgetLimit !== "all") matchingFleet = matchingFleet.filter(car => car.budgetMax <= parseInt(budgetLimit));
        if (fVal !== "all") matchingFleet = matchingFleet.filter(car => car.fuel === fVal);
        if (tVal !== "all") matchingFleet = matchingFleet.filter(car => car.transmission === tVal);

        renderInventoryDOM(matchingFleet);
    };

    if (filterBrand) filterBrand.addEventListener("change", handleReactiveFilters);
    if (filterBudget) filterBudget.addEventListener("change", handleReactiveFilters);
    if (filterFuel) filterFuel.addEventListener("change", handleReactiveFilters);
    if (filterTransmission) filterTransmission.addEventListener("change", handleReactiveFilters);

    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener("click", () => {
            filterBrand.value = "all";
            filterBudget.value = "all";
            filterFuel.value = "all";
            filterTransmission.value = "all";
            renderInventoryDOM(getUsedInventory());
        });
    }

    // Read parameter-based brand filtering on load
    const urlParams = new URLSearchParams(window.location.search);
    const brandParam = urlParams.get('brand');
    if (brandParam && filterBrand) {
        const options = Array.from(filterBrand.options).map(o => o.value);
        const match = options.find(o => o.toLowerCase() === brandParam.toLowerCase());
        if (match) {
            filterBrand.value = match;
        }
    }

    handleReactiveFilters();
});

// ==========================================
// MASTER INTEGRATED VALUATION ENGINE LOGIC 
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const valuationModal = document.getElementById("valuationModal");
    const checkValuationBtn = document.getElementById("heroCheckVal");
    const closeValuationModal = document.getElementById("closeValuationModal");
    const valuationForm = document.getElementById("valuationForm");
    const valuationResult = document.getElementById("valuationResult");
    const estimatedPriceSpan = document.getElementById("estimatedPriceSpan");
    const valKms = document.getElementById("valKms");
    const valKmsText = document.getElementById("valKmsText");
    const valBrand = document.getElementById("valBrand");
    const valYear = document.getElementById("valYear");

    const updateRealtimeValuation = () => {
        if (!valBrand || !valYear || !valKms || !estimatedPriceSpan) return;
        
        const brand = valBrand.value;
        const year = parseInt(valYear.value);
        const kms = parseInt(valKms.value);

        if (valKmsText) {
            valKmsText.innerText = `${kms.toLocaleString()} km`;
        }

        let basePrice = 10.0;
        if (brand === "Maruti" || brand === "Honda") basePrice = 7.5;
        if (brand === "Tata" || brand === "Hyundai") basePrice = 12.0;

        let ageDepreciation = 1.0;
        if (year === 2021) ageDepreciation = 0.75;
        if (year === 2019) ageDepreciation = 0.55;
        if (year === 2017) ageDepreciation = 0.40;

        let kmsDepreciation = 0.0;
        if (kms > 80000) kmsDepreciation = 1.5;
        else if (kms > 40000) kmsDepreciation = 0.8;
        else if (kms > 20000) kmsDepreciation = 0.3;

        let finalValue = (basePrice * ageDepreciation) - kmsDepreciation;
        if (finalValue < 2.0) finalValue = 2.45;

        estimatedPriceSpan.innerText = `₹ ${finalValue.toFixed(2)} Lakh`;
        if (valuationResult) valuationResult.style.display = "block";
    };

    if (checkValuationBtn) {
        checkValuationBtn.addEventListener("click", (e) => {
            e.preventDefault();
            if (valuationModal) {
                valuationModal.classList.add("active");
                if (valuationForm) valuationForm.reset();
                updateRealtimeValuation();
            }
        });
    }

    if (closeValuationModal) {
        closeValuationModal.addEventListener("click", () => {
            if (valuationModal) valuationModal.classList.remove("active");
        });
    }

    if (valKms) {
        valKms.addEventListener("input", updateRealtimeValuation);
    }
    if (valBrand) {
        valBrand.addEventListener("change", updateRealtimeValuation);
    }
    if (valYear) {
        valYear.addEventListener("change", updateRealtimeValuation);
    }

    if (valuationForm) {
        valuationForm.addEventListener("submit", (e) => {
            e.preventDefault();
            updateRealtimeValuation();
        });
    }

    window.addEventListener("click", (e) => {
        if (e.target === valuationModal) {
            valuationModal.classList.remove("active");
        }
    });
});
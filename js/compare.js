// EXPOSE TO GLOBAL SCOPE FOR CROSS-FILE LINKAGE
window.compareList = window.compareList || [];
window.updateCompareBar = null;

document.addEventListener("DOMContentLoaded", () => {
    const compareBar = document.getElementById("compareBar");
    const compareCarsList = document.getElementById("compareCarsList");
    const compareBtn = document.getElementById("compareBtn");
    const clearCompareBtn = document.getElementById("clearCompareBtn");
    const compareCheckboxes = document.querySelectorAll(".compare-checkbox");
    const comparisonModal = document.getElementById("comparisonModal");
    const closeCompareModal = document.getElementById("closeCompareModal");
    const comparisonTableContainer = document.getElementById("comparisonTableContainer");

    // Change this line:
    window.updateCompareBar = () => {
        compareCarsList.innerHTML = "";
        if (window.compareList.length === 0) {
            compareBar.classList.remove("active");
            return;
        }
        window.compareList.forEach(car => {
            const item = document.createElement("div");
            item.className = "compare-item";
            item.innerHTML = `
                <img src="${car.img}" alt="${car.name}">
                <span>${car.name}</span>
                <span class="remove-compare" data-car-id="${car.id}">&times;</span>
            `;
            item.querySelector(".remove-compare").addEventListener("click", () => {
                removeCarFromComparison(car.id);
            });
            compareCarsList.appendChild(item);
        });
        compareBar.classList.add("active");
        if (window.compareList.length >= 2) {
            compareBtn.removeAttribute("disabled");
            compareBtn.innerText = `Compare Now (${window.compareList.length}/3)`;
        } else {
            compareBtn.setAttribute("disabled", "true");
            compareBtn.innerText = `Compare Now (${window.compareList.length}/3)`;
        }
    };

    const removeCarFromComparison = (carId) => {
        window.compareList = window.compareList.filter(car => car.id !== carId);
        
        // FIX: Find the checkbox on the page and uncheck it explicitly
        const checkbox = document.querySelector(`.compare-checkbox[data-car-id="${carId}"]`);
        if (checkbox) {
            checkbox.checked = false;
        }
        
        window.updateCompareBar();
    };

    const handleCompareCheckboxChange = (checkbox) => {
        const carId = checkbox.getAttribute("data-car-id");
        const carName = checkbox.getAttribute("data-car-name");
        const carPrice = checkbox.getAttribute("data-car-price");
        const carImg = checkbox.getAttribute("data-car-img");
        if (checkbox.checked) {
            if (window.compareList.length >= 3) {
                alert("You can compare a maximum of 3 cars at a time.");
                checkbox.checked = false;
                return;
            }
            window.compareList.push({ id: carId, name: carName, price: carPrice, img: carImg });
        } else {
            window.compareList = window.compareList.filter(car => car.id !== carId);
        }
        window.updateCompareBar();
    };

    // Use event delegation for compare checkboxes to support dynamically rendered cards
    document.addEventListener("change", (e) => {
        if (e.target && e.target.classList.contains("compare-checkbox")) {
            handleCompareCheckboxChange(e.target);
        }
    });

    clearCompareBtn.addEventListener("click", () => {
        // 1. Clear the global tracking list array
        window.compareList = [];
        
        // 2. FIX: Find ALL checkboxes on the screen and reset them to unchecked
        const allCompareCheckboxes = document.querySelectorAll(".compare-checkbox");
        allCompareCheckboxes.forEach(cb => {
            cb.checked = false;
        });
        
        // 3. Update the tray UI frame
        window.updateCompareBar();
    });;

    compareBtn.addEventListener("click", () => {
        if (window.compareList.length < 2) return;
        renderComparisonTable();
        comparisonModal.classList.add("active");
    });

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
                 
        const specKeys = new Set();
        window.compareList.forEach(carItem => {
            const carSpecs = CAR_DATA[carItem.id].specs;
            Object.keys(carSpecs).forEach(key => specKeys.add(key));
        });
        const table = document.createElement("table");
        table.className = "compare-table";
        let headerHTML = `<tr><th style="text-align: left;">Specifications</th>`;
        window.compareList.forEach(carItem => {
            const carDetails = CAR_DATA[carItem.id];
            headerHTML += `
                <th>
                    ${carDetails.name}
                    <img src="${carDetails.img}" alt="${carDetails.name}">
                    <span style="display:block;margin-top:8px;color:var(--primary-color);font-weight:700;">${carDetails.price}</span>
                </th>
            `;
        });
        if (window.compareList.length === 2) {
            headerHTML += `<th style="color:var(--text-light);font-weight:400;vertical-align:middle;">Add another car in checkboxes to compare</th>`;
        }
        headerHTML += `</tr>`;
        let bodyHTML = "";
        specKeys.forEach(specName => {
            const values = window.compareList.map(c => CAR_DATA[c.id].specs[specName] || "-");
            const hasDifference = values.some(val => val !== values[0]);
                         
            bodyHTML += `<tr class="${hasDifference ? 'highlight-diff' : ''}">`;
            bodyHTML += `<td class="spec-label">${specName}</td>`;
                         
            window.compareList.forEach(carItem => {
                const val = CAR_DATA[carItem.id].specs[specName] || "-";
                bodyHTML += `<td class="spec-value">${val}</td>`;
            });
                         
            if (window.compareList.length === 2) {
                bodyHTML += `<td style="background:var(--bg-color);"></td>`;
            }
            bodyHTML += `</tr>`;
        });
        table.innerHTML = headerHTML + bodyHTML;
        comparisonTableContainer.appendChild(table);
    };
});
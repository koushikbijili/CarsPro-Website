// js/car-details.js
document.addEventListener("DOMContentLoaded", () => {
    const carDetailsModal = document.getElementById("carDetailsModal");
    const closeDetailsModal = document.getElementById("closeDetailsModal");
    
    // Select Modal elements
    const modalCarName = document.getElementById("modalCarName");
    const modalCarImage = document.getElementById("modalCarImage");
    const modalCarPrice = document.getElementById("modalCarPrice");
    const modalCarRating = document.getElementById("modalCarRating");
    const modalCarDesc = document.getElementById("modalCarDesc");
    const modalCarHighlights = document.getElementById("modalCarHighlights");
    const modalSpecsTable = document.getElementById("modalSpecsTable");

    // Global opener function bound to window context scope
    window.openSpecsModal = (carId) => {
        if (!window.CAR_DATA) return;
        const car = window.CAR_DATA[carId];
        if (!car) return;

        // Set structural elements
        if (modalCarName) modalCarName.innerText = car.name;
        if (modalCarPrice) modalCarPrice.innerText = car.price;
        if (modalCarRating) modalCarRating.innerText = car.rating;
        if (modalCarDesc) modalCarDesc.innerText = car.desc || "Verified pre-owned quality inspection complete.";
        
        if (modalCarImage) {
            modalCarImage.src = car.img;
            modalCarImage.alt = ""; 
            modalCarImage.style.width = "100%";
            modalCarImage.style.height = "100%";
            modalCarImage.style.objectFit = "cover";
        }

        // Render Highlights & Dynamic Expanded Vehicle History Report Checklist
        if (modalCarHighlights) {
            // FORCE CLEAN SLATE: Reset any leaky Flexbox layout grid rules coming from CSS
            modalCarHighlights.innerHTML = "";
            modalCarHighlights.style.display = "block"; 
            modalCarHighlights.style.width = "100%";
            modalCarHighlights.style.boxSizing = "border-box";
            
            // 1. Core Feature Highlights (Built using clean, block elements)
            const featureContainer = document.createElement("div");
            featureContainer.style.display = "block";
            featureContainer.style.width = "100%";
            featureContainer.style.marginBottom = "15px";

            if (car.highlights) {
                car.highlights.forEach(hl => {
                    const rowItem = document.createElement("div");
                    rowItem.style.margin = "8px 0";
                    rowItem.style.fontSize = "14px";
                    rowItem.style.color = "var(--text-primary)";
                    rowItem.style.display = "flex";
                    rowItem.style.alignItems = "center";
                    rowItem.style.gap = "10px";
                    rowItem.style.textAlign = "left";
                    rowItem.innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--primary-color); font-size:14px; width:16px; flex-shrink:0; text-align:center;"></i> <span style="flex:1;">${hl}</span>`;
                    featureContainer.appendChild(rowItem);
                });
            }
            modalCarHighlights.appendChild(featureContainer);

            // 2. Deep Pre-Owned Inspection Data (Appears cleanly for Used Cars)
            if (car.category === "used" || carId.startsWith("used-")) {
                
                // Full Width Clean Section Separator
                const divider = document.createElement("div");
                divider.style.margin = "25px 0";
                divider.style.borderTop = "1px solid var(--border-color, #e2e8f0)";
                divider.style.width = "100%";
                modalCarHighlights.appendChild(divider);

                // Section A: Health Grade Summary Premium Card
                const scoreContainer = document.createElement("div");
                scoreContainer.style.background = "var(--bg-secondary, #f7fafc)";
                scoreContainer.style.padding = "16px";
                scoreContainer.style.borderRadius = "8px";
                scoreContainer.style.width = "100%";
                scoreContainer.style.display = "block";
                scoreContainer.style.boxSizing = "border-box";
                scoreContainer.style.marginBottom = "25px";
                scoreContainer.innerHTML = `
                    <div style="display:flex; justify-content:space-between; align-items:center; width:100%; border-bottom:1px solid rgba(0,0,0,0.05); padding-bottom:8px; margin-bottom:8px;">
                        <span style="font-weight:600; color:var(--text-primary, #1a202c); font-size:14px; display:inline-flex; align-items:center; gap:8px;">
                            <i class="fa-solid fa-heart-pulse" style="color:var(--primary-color);"></i> CarsPro Certify Score
                        </span>
                        <span style="background:var(--primary-color); color:var(--text-on-primary, #000); padding:4px 10px; border-radius:4px; font-weight:700; font-size:14px; margin-left:auto; display:inline-block;">9.2 / 10</span>
                    </div>
                    <p style="font-size:13px; color:var(--text-secondary, #4a5568); margin:0; line-height:1.5; text-align:left;">Passed all structural, mechanical, electrical, and legal background verification channels.</p>
                `;
                modalCarHighlights.appendChild(scoreContainer);

                // Section B: Legal & RTO Verification Logs
                const rtoContainer = document.createElement("div");
                rtoContainer.style.width = "100%";
                rtoContainer.style.display = "block";
                rtoContainer.style.marginBottom = "25px";
                
                const historyHeader = document.createElement("h4");
                historyHeader.style.margin = "0 0 12px 0";
                historyHeader.style.padding = "0";
                historyHeader.style.fontSize = "14px";
                historyHeader.style.fontWeight = "600";
                historyHeader.style.color = "var(--primary-color)";
                historyHeader.style.display = "flex";
                historyHeader.style.alignItems = "center";
                historyHeader.style.gap = "8px";
                historyHeader.innerHTML = `<i class="fa-solid fa-paste"></i> Ownership & RTO Verification Logs`;
                rtoContainer.appendChild(historyHeader);

                const rtoLogs = [
                    "Registration Certificate (RC): Original Smart Card Verified & Checked",
                    "Owner Profile: 1st Owner Variant (Individual, Non-Commercial Registry)",
                    "Hypothecation State: Clean Title (No Active Bank Loan or NOC Issued)",
                    "Challan Registry: 0 Active Traffic Violations found across National Databases"
                ];

                rtoLogs.forEach(item => {
                    const rowItem = document.createElement("div");
                    rowItem.style.margin = "10px 0";
                    rowItem.style.padding = "0";
                    rowItem.style.fontSize = "13px";
                    rowItem.style.color = "var(--text-secondary, #4a5568)";
                    rowItem.style.display = "flex";
                    rowItem.style.alignItems = "center";
                    rowItem.style.gap = "10px";
                    rowItem.style.lineHeight = "1.4";
                    rowItem.style.width = "100%";
                    rowItem.style.textAlign = "left";
                    rowItem.innerHTML = `
                        <i class="fa-solid fa-shield-halved" style="color:var(--primary-color); font-size:13px; width:16px; flex-shrink:0; text-align:center;"></i> 
                        <span style="flex:1; text-align:left;">${item}</span>
                    `;
                    rtoContainer.appendChild(rowItem);
                });
                modalCarHighlights.appendChild(rtoContainer);

                // Section C: Comprehensive Multi-Point Checkpoints
                const techContainer = document.createElement("div");
                techContainer.style.width = "100%";
                techContainer.style.display = "block";

                const techHeader = document.createElement("h4");
                techHeader.style.margin = "0 0 12px 0";
                techHeader.style.padding = "0";
                techHeader.style.fontSize = "14px";
                techHeader.style.fontWeight = "600";
                techHeader.style.color = "var(--primary-color)";
                techHeader.style.display = "flex";
                techHeader.style.alignItems = "center";
                techHeader.style.gap = "8px";
                techHeader.innerHTML = `<i class="fa-solid fa-gears"></i> 167-Point Mechanical Checkpoint Breakdown`;
                techContainer.appendChild(techHeader);

                const techLogs = [
                    "Engine Compartment: Compression checks normal, zero active fluid leaks detected.",
                    "Transmission & Clutch: Gear shifting metrics match manufacturer tolerances.",
                    "Suspension & Steering: Bushings intact, link rods tight, performance pristine.",
                    "Air Conditioning System: Compressor operating cleanly, cabin cooling at 4°C parameters.",
                    "Brake & Tyre Wear: Front disc pads at 75% life, all four tyres show even thread depth."
                ];

                techLogs.forEach(item => {
                    const rowItem = document.createElement("div");
                    rowItem.style.margin = "12px 0";
                    rowItem.style.padding = "0";
                    rowItem.style.fontSize = "13px";
                    rowItem.style.color = "var(--text-secondary, #4a5568)";
                    rowItem.style.lineHeight = "1.5";
                    rowItem.style.display = "flex";
                    rowItem.style.alignItems = "flex-start";
                    rowItem.style.gap = "10px";
                    rowItem.style.width = "100%";
                    rowItem.style.textAlign = "left";
                    rowItem.innerHTML = `
                        <i class="fa-solid fa-circle-dot" style="color:var(--text-secondary); font-size:8px; margin-top:5px; width:16px; flex-shrink:0; text-align:center;"></i> 
                        <span style="flex:1; text-align:left;">${item}</span>
                    `;
                    techContainer.appendChild(rowItem);
                });
                modalCarHighlights.appendChild(techContainer);
            }
        }

        // Render Technical Specification Rows Matrix Table
        if (modalSpecsTable) {
            modalSpecsTable.innerHTML = "";
            if (car.specs) {
                Object.entries(car.specs).forEach(([label, value]) => {
                    const row = document.createElement("tr");
                    row.innerHTML = `
                        <td style="padding:10px; font-weight:600; color:var(--text-secondary); border-bottom:1px solid var(--border-color);">${label}</td>
                        <td style="padding:10px; color:var(--text-primary); border-bottom:1px solid var(--border-color);">${value}</td>
                    `;
                    modalSpecsTable.appendChild(row);
                });
            }
        }

        // Activate Modal display configurations
        if (carDetailsModal) carDetailsModal.classList.add("active");
        
        // Default to Overview Tab
        const firstTab = document.querySelector(".spec-tab-btn[data-tab='overview']");
        if (firstTab) firstTab.click();
    };

    // Close Button listener setup mapping
    if (closeDetailsModal) {
        closeDetailsModal.addEventListener("click", () => {
            if (carDetailsModal) carDetailsModal.classList.remove("active");
        });
    }

    // Modal Background Dimmer Closer click listener
    window.addEventListener("click", (e) => {
        if (e.target === carDetailsModal) {
            carDetailsModal.classList.remove("active");
        }
    });

    // Sub-Tab Switcher Controller Engine Implementation
    const tabButtons = document.querySelectorAll(".spec-tab-btn");
    const tabContents = document.querySelectorAll(".spec-tab-content");

    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            tabButtons.forEach(b => b.classList.remove("active"));
            tabContents.forEach(c => c.classList.remove("active"));

            btn.classList.add("active");
            const targetId = `tab-${btn.getAttribute("data-tab")}`;
            const targetContent = document.getElementById(targetId);
            if (targetContent) targetContent.classList.add("active");
        });
    });

    // Handle Booking Form Submission with a premium voucher receipt ticket
    const bookingForm = document.getElementById("bookingForm");
    const bookingStatus = document.getElementById("bookingStatus");

    if (bookingForm) {
        bookingForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("bookingName").value;
            const phone = document.getElementById("bookingPhone").value;
            const email = document.getElementById("bookingEmail").value;
            const carNameText = modalCarName ? modalCarName.innerText : "Your Selected Car";
            
            const voucherId = `CP-${Math.floor(100000 + Math.random() * 900000)}`;
            const appointmentDate = new Date();
            appointmentDate.setDate(appointmentDate.getDate() + 2); // Set appointment 2 days from now
            const dateString = appointmentDate.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
            const selectedCity = localStorage.getItem("carwale_selected_city") || "Mumbai";

            // Render a beautiful, premium printable-style digital voucher ticket
            const tabBooking = document.getElementById("tab-booking");
            if (tabBooking) {
                tabBooking.innerHTML = `
                    <div style="background:#000000; color:#ffffff; border: 2px solid var(--primary-color); border-radius:12px; padding:25px; font-family:monospace; text-align:left; box-shadow:var(--shadow-lg); animation:slideUp 0.4s ease-out; position:relative; overflow:hidden;">
                        <!-- Ticket Punch Holes -->
                        <div style="position:absolute; left:-10px; top:50%; transform:translateY(-50%); width:20px; height:20px; background:var(--surface-color); border-radius:50%; border-right:2px solid var(--primary-color); z-index:10;"></div>
                        <div style="position:absolute; right:-10px; top:50%; transform:translateY(-50%); width:20px; height:20px; background:var(--surface-color); border-radius:50%; border-left:2px solid var(--primary-color); z-index:10;"></div>
                        
                        <div style="text-align:center; border-bottom: 1px dashed var(--primary-color); padding-bottom:15px; margin-bottom:15px;">
                            <h4 style="color:var(--primary-color); font-size:18px; margin:0 0 5px 0; letter-spacing:2px; font-weight:700;">CARSPRO SURE</h4>
                            <span style="font-size:11px; color:rgba(255,255,255,0.6);">TEST DRIVE CONFIRMATION VOUCHER</span>
                        </div>
                        
                        <div style="display:flex; justify-content:space-between; margin-bottom:10px; font-size:12px;">
                            <span style="color:rgba(255,255,255,0.6);">PASSENGER:</span>
                            <strong style="color:#ffffff;">${name.toUpperCase()}</strong>
                        </div>
                        <div style="display:flex; justify-content:space-between; margin-bottom:10px; font-size:12px;">
                            <span style="color:rgba(255,255,255,0.6);">VEHICLE:</span>
                            <strong style="color:var(--primary-color);">${carNameText}</strong>
                        </div>
                        <div style="display:flex; justify-content:space-between; margin-bottom:10px; font-size:12px;">
                            <span style="color:rgba(255,255,255,0.6);">DATE/TIME:</span>
                            <strong style="color:#ffffff;">${dateString} (11:00 AM)</strong>
                        </div>
                        <div style="display:flex; justify-content:space-between; margin-bottom:10px; font-size:12px;">
                            <span style="color:rgba(255,255,255,0.6);">LOCATION:</span>
                            <strong style="color:#ffffff;">CarsPro Authorized Hub, ${selectedCity}</strong>
                        </div>
                        <div style="display:flex; justify-content:space-between; margin-bottom:15px; font-size:12px; border-bottom:1px dashed rgba(255,255,255,0.2); padding-bottom:15px;">
                            <span style="color:rgba(255,255,255,0.6);">VOUCHER ID:</span>
                            <strong style="color:var(--primary-color);">${voucherId}</strong>
                        </div>
                        
                        <div style="text-align:center; padding-top:5px;">
                            <!-- Simulated barcode using styled lines -->
                            <div style="display:inline-flex; gap:2px; height:35px; background:transparent; width:80%; justify-content:center; align-items:stretch; margin-bottom:5px;">
                                <div style="width:2px; background:#fff;"></div>
                                <div style="width:1px; background:#fff;"></div>
                                <div style="width:3px; background:#fff;"></div>
                                <div style="width:1px; background:#fff;"></div>
                                <div style="width:2px; background:#fff;"></div>
                                <div style="width:4px; background:#fff;"></div>
                                <div style="width:1px; background:#fff;"></div>
                                <div style="width:3px; background:#fff;"></div>
                                <div style="width:2px; background:#fff;"></div>
                                <div style="width:1px; background:#fff;"></div>
                                <div style="width:4px; background:#fff;"></div>
                            </div>
                            <div style="font-size:10px; color:rgba(255,255,255,0.5);">PRESENT THIS TICKET AT SHOWROOM</div>
                        </div>
                    </div>
                `;
            }
        });
    }

    // Bind static details buttons dynamically on load (e.g. on the homepage)
    const bindStaticDetailsButtons = () => {
        document.querySelectorAll(".view-details-btn").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                const carId = btn.getAttribute("data-car-id");
                if (carId && typeof window.openSpecsModal === "function") {
                    window.openSpecsModal(carId);
                }
            });
        });
    };
    bindStaticDetailsButtons();
    // Re-bind details buttons in case page content changes dynamically
    setTimeout(bindStaticDetailsButtons, 500);
});
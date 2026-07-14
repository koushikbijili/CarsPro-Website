// js/reviews-news.js
document.addEventListener("DOMContentLoaded", () => {
    const newsStreamContainer = document.getElementById("newsStreamContainer");
    const reviewsStreamContainer = document.getElementById("reviewsStreamContainer");
    
    // Modal Target Elements
    const newsDetailsModal = document.getElementById("newsDetailsModal");
    const closeNewsModal = document.getElementById("closeNewsModal");
    const modalNewsTitle = document.getElementById("modalNewsTitle");
    const modalNewsImg = document.getElementById("modalNewsImg");
    const modalNewsFullBody = document.getElementById("modalNewsFullBody");

    // Comprehensive Mock News Catalog with Full Article Copy Strings
    const NEWS_ARTICLES_MOCK = [
        {
            id: "news-thar-roxx",
            title: "Mahindra Thar ROXX Production Scaled Up to Meet Massive Bookings Demand",
            desc: "Mahindra increases factory production output capacities to slash waiting periods down to manageable levels across Indian metropolitan zones.",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjISJoEwDrlc91V5HL5h14ANE5KWT8rkuwR4H3SdUT9_StabQCq2I3iRs&s=10",
            date: "July 2026",
            fullBody: `
                <p><strong>MUMBAI:</strong> Following an unprecedented surge in digital pre-bookings for the newly launched Thar ROXX 5-door flagship variant, Mahindra & Mahindra has officially configured its manufacturing infrastructure assembly lines to ramp up production outputs by 35% starting this fiscal quarter.</p>
                <p style="margin-top: 12px;">Waiting periods for specific premium automatic diesel variants equipped with panoramic skyroof panels had initially shot up past the 14-month mark in major tier-1 tracking regions like Mumbai, Delhi, and Hyderabad. Company field metrics indicate that the highest demand stems from their advanced safety tech suites.</p>
                <p style="margin-top: 12px; background: var(--bg-secondary); padding: 12px; border-left: 4px solid #ea6100; font-style: italic;">"Our target logistics priority is to accelerate delivery timelines smoothly while executing premium quality checkpoints. The upgraded tooling arrays inside our Chakan factory plant are now operating in optimized multi-shift rotations," an official engineering statement noted.</p>
                <p style="margin-top: 12px;">Pre-owned market indices reflect that this production upgrade will highly normalize used-car valuation matrices, making previous generation models more accessible to entry-level adventure buyers looking for robust off-road structural shell configurations.</p>
            `
        },
        {
            id: "news-swift-cng",
            title: "Maruti Suzuki Swift CNG Launched in India; Offers 25.75 km/kg Mileage",
            desc: "Maruti appends high efficiency CNG options directly to the next-gen hatchback engine line offering standard multi-point safety variables.",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPpObEGAHZDNi8PuM_pm3P9JlmCK3VQv8oY3KJGekkYA&s=10",
            date: "June 2026",
            fullBody: `
                <p><strong>NEW DELHI:</strong> Keeping its fuel-efficiency parameters pinned to the top of entry-level consumer demands, Maruti Suzuki India Limited has officially rolled out the factory-fitted S-CNG models for its next-generation Swift hatchback lineup.</p>
                <p style="margin-top: 12px;">The updated powerplant structure runs on their highly refined Z-Series 1.2-litre multi-point injection engine system. When shifted over to clean bi-fuel energy tracking metrics, it outputs a certified stellar economy of <strong>25.75 km per kilogram</strong> of clean gas weight consumed.</p>
                <p style="margin-top: 12px;">Importantly, Maruti has integrated their signature twin-cylinder tank packaging system right below the luggage deck board floor. This engineering alignment preserves usable cargo boot volume space cleanly, eliminating the classic design drawback found in older aftermarket pre-owned conversion configurations.</p>
            `
        },
        {
            id: "news-honda-warranty",
            title: "Honda Car India Announces Extended 7-Year Unlimited Kilometers Warranty Pack",
            desc: "In an industry-first customer assurance move, Honda expands standard protection warranties to establish higher pre-owned resale security indices.",
            img: "https://cdn-s3.autocarindia.com/legacy/cdni/ExtraImages/20190117055216_Honda-India-lineup-collage.jpg?w=728&q=75",
            date: "June 2026",
            fullBody: `
                <p><strong>BANGALORE:</strong> Shaking up standard industry consumer retention metrics, Honda Cars India has unveiled an unprecedented 'Anytime Warranty' framework program extending coverage out to a comprehensive <strong>7 Years or Unlimited Odometer Kilometers</strong>.</p>
                <p style="margin-top: 12px;">This structural coverage applies across their premium passenger sedan and crossover lines including the Honda City, Elevate, and Amaze variants. The package completely covers critical mechanical engine assemblies, automatic CVT gearbox planetary gears, and safety electronic ECU matrix controllers.</p>
                <p style="margin-top: 12px;">Crucially for pre-owned buyers, this comprehensive coverage is **completely transferable** to subsequent vehicle owners. Automotive retail analytics indicate this strategic framework will immensely bolster the secondary market value records of Honda cars, safeguarding consumer assets from sharp value depreciation loops over long ownership cycles.</p>
            `
        }
    ];

    const REVIEW_SCORECARDS_MOCK = [
        {
            name: "Tata Curvv Coupe SUV Track Review", score: "4.6 / 5",
            verdict: "Radical coupe styling matched with high ground clearance dynamics. Rides brilliantly across broken city tracks.",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCcOXgsj4XgWzOw80_Zs5EJca_fXgyFXr4AMVu4vEDaZ8FcOkXDL48PuOv&s=10"
        },
        {
            name: "Kia Seltos Facelift Long Term Report", score: "4.5 / 5",
            verdict: "6,000 km completed. The turbocharged diesel engine and smooth torque converter deliver excellent performance on high-speed highways.",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4iGzl-jdgfaPP5GpMHez7nN6XK1kWN7ZB8kpeW3Roq1WRMDIVixs2cOSl&s=10"
        }
    ];

    // Render Articles Feed Matrix with Clickable Openers
    const renderNewsArticles = () => {
        if (!newsStreamContainer) return;
        newsStreamContainer.innerHTML = "";

        NEWS_ARTICLES_MOCK.forEach(art => {
            const card = document.createElement("div");
            card.className = "news-row-card";
            card.style.cursor = "pointer"; // Add pointer cursor to show it is interactive
            card.setAttribute("data-news-id", art.id);

            card.innerHTML = `
                <img src="${art.img}" alt="News Headline">
                <div class="news-row-details">
                    <h3 style="transition: color 0.2s;">${art.title}</h3>
                    <p>${art.desc}</p>
                    <span class="meta-date" style="color: var(--text-secondary);"><i class="fa-regular fa-calendar-days"></i> ${art.date} · <span style="color:#0083b0; font-weight:500;">Read Full Story →</span></span>
                </div>
            `;

            // Hover styling feedback loops
            card.addEventListener("mouseenter", () => { card.querySelector("h3").style.color = "#ea6100"; });
            card.addEventListener("mouseleave", () => { card.querySelector("h3").style.color = "var(--text-primary)"; });

            // Bind click event to trigger the Expanded Reader overlay
            card.addEventListener("click", () => {
                if (modalNewsTitle) modalNewsTitle.innerText = art.title;
                if (modalNewsImg) modalNewsImg.src = art.img;
                if (modalNewsFullBody) modalNewsFullBody.innerHTML = art.fullBody;
                
                if (newsDetailsModal) newsDetailsModal.classList.add("active");
            });

            newsStreamContainer.appendChild(card);
        });
    };

    // Render Review Sidebars Cards
    const renderReviewScorecards = () => {
        if (!reviewsStreamContainer) return;
        reviewsStreamContainer.innerHTML = "";

        REVIEW_SCORECARDS_MOCK.forEach(rev => {
            const card = document.createElement("div");
            card.className = "review-aside-card";
            card.innerHTML = `
                <div class="review-aside-img-box">
                    <img src="${rev.img}" alt="Track Test Vehicle">
                    <span class="review-score-badge">${rev.score}</span>
                </div>
                <div class="review-aside-details">
                    <h3>${rev.name}</h3>
                    <p class="review-verdict">${rev.verdict}</p>
                </div>
            `;
            reviewsStreamContainer.appendChild(card);
        });
    };

    // Bind Close Modal events
    if (closeNewsModal) {
        closeNewsModal.addEventListener("click", () => {
            if (newsDetailsModal) newsDetailsModal.classList.remove("active");
        });
    }

    // Bind Background Dimmer click closure
    window.addEventListener("click", (e) => {
        if (e.target === newsDetailsModal) {
            newsDetailsModal.classList.remove("active");
        }
    });

    renderNewsArticles();
    renderReviewScorecards();
});
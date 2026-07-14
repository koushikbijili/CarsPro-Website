// js/car-data.js

// SINGLE UNIFIED DATABASE CONTEXT
window.CAR_DATA = {
    // ==========================================
    // NEW SHOWROOM CARS SECTION (12 VEHICLES)
    // ==========================================
    "hyundai-creta": {
        id: "hyundai-creta", name: "Hyundai Creta", price: "₹ 11.11 Lakh", rating: "4.5/5", 
        img: "https://cdn-s3.autocarindia.com/hyundai/Creta-Electric/500_5172.jpg?w=640://imgd.aeplcdn.com/656x492/cw/ec/41564/Hyundai-Creta-Right-Front-Three-Quarter-168703.jpg?v=202003181242&q=80", 
        category: "new", type: "popular",
        highlights: ["10.25-inch Connected Screen", "Panoramic Sunroof"],
        specs: { "Price": "₹ 11.11 - 20.30 Lakh", "Engine / Motor": "1497 cc, Petrol/Diesel", "Power": "113 bhp", "Transmission": "Manual / Automatic", "Fuel Type": "Petrol & Diesel", "Seating Capacity": "5 Seater" }
    },
    "kia-seltos": {
        id: "kia-seltos", name: "Kia Seltos", price: "₹ 11.20 Lakh", rating: "4.6/5", 
        img: "https://static-cdn.cars24.com/prod/auto-news24-cms/Newsroom/2024/12/31/477ff882-d998-4a38-83c4-9b202cd2517b-2025-kia-seltos-gravity-edition-black-suv-design-kia.jpg?w=356&dpr=2.625&optimize=low&format=auto&quality=50", 
        category: "new", type: "popular",
        highlights: ["Dual-Zone Climate Control", "Bose Sound System"],
        specs: { "Price": "₹ 10.90 - 20.35 Lakh", "Engine / Motor": "1482 cc, Petrol/Diesel", "Power": "158 bhp", "Transmission": "Manual / Automatic", "Fuel Type": "Petrol & Diesel", "Seating Capacity": "5 Seater" }
    },
    "tata-nexon": {
        id: "tata-nexon", name: "Tata Nexon", price: "₹ 8.00 Lakh", rating: "4.7/5", 
        img: "https://imgd.aeplcdn.com/664x374/n/cw/ec/141867/nexon-facelift-exterior-right-front-three-quarter-69.jpeg?isig=0&q=80", 
        category: "new", type: "popular",
        highlights: ["5-Star Safety Rating", "360-Degree Camera"],
        specs: { "Price": "₹ 8.00 - 15.80 Lakh", "Engine / Motor": "1199 cc, Turbo Petrol", "Power": "118 bhp", "Transmission": "Manual / AMT", "Fuel Type": "Petrol, Diesel & CNG", "Seating Capacity": "5 Seater" }
    },
    "honda-city": {
        id: "honda-city", name: "Honda City", price: "₹ 12.30 Lakh", rating: "4.6/5", 
        img: "https://www.carandbike.com/_next/image?url=https%3A%2F%2Fimages.carandbike.com%2Fcms%2Farticles%2F2025%2F6%2F3217478%2Fhonda_city_sport_launched_in_india_at_rs_14_89_lakh_carandbike_1_4c57580bc7.jpg&w=1920&q=90", 
        category: "new", type: "popular",
        highlights: ["Honda Sensing ADAS Suite", "LaneWatch Camera"],
        specs: { "Price": "₹ 11.82 - 16.35 Lakh", "Engine / Motor": "1498 cc, Petrol", "Power": "119 bhp", "Transmission": "6-Speed Manual / CVT", "Fuel Type": "Petrol", "Seating Capacity": "5 Seater" }
    },
    "mahindra-xuv700": {
        id: "mahindra-xuv700", name: "Mahindra XUV700", price: "₹ 13.99 Lakh", rating: "4.7/5", 
        img: "https://imgd.aeplcdn.com/656x492/n/cw/ec/42355/xuv700-exterior-right-front-three-quarter.jpeg?isig=0&q=80", 
        category: "new", type: "popular",
        highlights: ["Dual 10.25-inch Screens", "Level 2 ADAS Suite"],
        specs: { "Price": "₹ 13.99 - 26.99 Lakh", "Engine / Motor": "1997 cc, Turbo Petrol / Diesel", "Power": "197 bhp", "Transmission": "Manual / Automatic", "Fuel Type": "Petrol & Diesel", "Seating Capacity": "5 & 7 Seater" }
    },
    "maruti-grand-vitara": {
        id: "maruti-grand-vitara", name: "Maruti Grand Vitara", price: "₹ 10.99 Lakh", rating: "4.4/5", 
        img: "https://imgd.aeplcdn.com/656x492/n/cw/ec/123185/grand-vitara-exterior-right-front-three-quarter-4.jpeg?isig=0&q=80", 
        category: "new", type: "popular",
        highlights: ["Intelligent Electric Hybrid", "AllGrip AWD Option"],
        specs: { "Price": "₹ 10.99 - 19.99 Lakh", "Engine / Motor": "1490 cc, Hybrid Petrol", "Power": "91 bhp", "Transmission": "Manual / e-CVT", "Fuel Type": "Petrol & Hybrid", "Seating Capacity": "5 Seater" }
    },
    "tata-punch-ev": {
        id: "tata-punch-ev", name: "Tata Punch EV", price: "₹ 10.99 Lakh", rating: "4.6/5", 
        img: "https://www.evoindia.com/h-upload/2026/01/07/465286-updated-img5014.webp", 
        category: "new", type: "electric",
        highlights: ["acti.ev Architecture Platform", "190mm Ground Clearance"],
        specs: { "Price": "₹ 10.99 - 15.49 Lakh", "Engine / Motor": "PMS Motor", "Power": "120 bhp", "Transmission": "Single-Speed Automatic", "Mileage / Range": "421 km Range", "Fuel Type": "Electric", "Seating Capacity": "5 Seater" }
    },
    "mg-comet-ev": {
        id: "mg-comet-ev", name: "MG Comet EV", price: "₹ 6.99 Lakh", rating: "4.2/5", 
        img: "https://www.evoindia.com/evoindia/2023-04/46f853ff-50df-4e20-916c-c1627267be09/Photo_20_04_23__9_36_14_AM__1_.jpg", 
        category: "new", type: "electric",
        highlights: ["Ultra-tight 4.2m Turning Radius", "Dual 10.25-inch Smart Screens"],
        specs: { "Price": "₹ 6.99 - 9.24 Lakh", "Engine / Motor": "Electric Motor", "Power": "41 bhp", "Transmission": "Single-Speed Automatic", "Mileage / Range": "230 km Range", "Fuel Type": "Electric", "Seating Capacity": "4 Seater" }
    },
    "byd-atto-3": {
        id: "byd-atto-3", name: "BYD Atto 3", price: "₹ 24.99 Lakh", rating: "4.8/5", 
        img: "https://esv6hz7yeij.exactdn.com/wp-content/uploads/2025/10/byd-atto-3-chinese-ev-electric-vehicle-front-three-quarter-blue-highway.jpg?strip=all", 
        category: "new", type: "electric",
        highlights: ["Ultra Safe BYD Blade Battery", "12.8-inch Adaptive Rotating Screen"],
        specs: { "Price": "₹ 24.99 - 33.99 Lakh", "Engine / Motor": "Electric Motor", "Power": "201 bhp", "Transmission": "Single-Speed Automatic", "Mileage / Range": "521 km Range", "Fuel Type": "Electric", "Seating Capacity": "5 Seater" }
    },
    "tata-nexon-ev": {
        id: "tata-nexon-ev", name: "Tata Nexon EV", price: "₹ 14.49 Lakh", rating: "4.7/5", 
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkvWzHeXdjxXKrEmdxIzIi8Ebrj9CxwWt2LlxPesh1gWEFm9gtxB8jygE&s=10", 
        category: "new", type: "electric",
        highlights: ["Gen 2 Powertrain Setup", "Vehicle-to-Load (V2L) Charging"],
        specs: { "Price": "₹ 14.49 - 19.29 Lakh", "Engine / Motor": "Liquid-Cooled Motor", "Power": "143 bhp", "Transmission": "Single-Speed Automatic", "Mileage / Range": "465 km Range", "Fuel Type": "Electric", "Seating Capacity": "5 Seater" }
    },
    "mahindra-xuv400": {
        id: "mahindra-xuv400", name: "Mahindra XUV400 EV", price: "₹ 15.49 Lakh", rating: "4.4/5", 
        img: "https://www.team-bhp.com/sites/default/files/styles/check_extra_large_for_review/public/xuv400-ev-1.jpg", 
        category: "new", type: "electric",
        highlights: ["0-100 km/h in 8.3 Seconds", "Pro ECUI Cockpit Layout"],
        specs: { "Price": "₹ 15.49 - 17.69 Lakh", "Engine / Motor": "High-Torque Motor", "Power": "148 bhp", "Transmission": "Single-Speed Automatic", "Mileage / Range": "456 km Range", "Fuel Type": "Electric", "Seating Capacity": "5 Seater" }
    },
    "mg-zs-ev": {
        id: "mg-zs-ev", name: "MG ZS EV", price: "₹ 18.98 Lakh", rating: "4.6/5", 
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTliHQiumLe8uFlT2Lno1K6Igu36rL1TslDSWeicIWMx3lBk_-v_WP4np8&s=10", 
        category: "new", type: "electric",
        highlights: ["50.3 kWh Prismatic Battery", "Panoramic Skyroof Variant"],
        specs: { "Price": "₹ 18.98 - 25.44 Lakh", "Engine / Motor": "Advanced Electric Motor", "Power": "174 bhp", "Transmission": "Single-Speed Automatic", "Mileage / Range": "461 km Range", "Fuel Type": "Electric", "Seating Capacity": "5 Seater" }
    },

    // ==========================================
    // PRE-OWNED USED CARS SECTION (16 VEHICLES)
    // ==========================================
    "used-hyundai-i20": {
        id: "used-hyundai-i20", name: "Hyundai i20 Asta (2021)", price: "₹ 6.45 Lakh", rating: "4.4/5", img: "https://cdn-s3.autocarindia.com/hyundai/i20/_AAB7144.JPG?w=640&q=75", category: "used", brand: "Hyundai", budgetMax: 7, fuel: "Petrol", transmission: "Manual", desc: "Single-owner driven certified Hyundai i20 premium hatchback.", highlights: ["First Owner Driven", "Sunroof Variant"], specs: { "Price": "₹ 6.45 Lakh", "Year / Model": "2021 Model", "Engine": "1197 cc", "Power": "82 bhp", "Transmission": "Manual", "Fuel Type": "Petrol", "Seating Capacity": "5 Seater" }
    },
    "used-tata-harrier": {
        id: "used-tata-harrier", name: "Tata Harrier XZ+ (2022)", price: "₹ 14.80 Lakh", rating: "4.7/5", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUUjzJ0LdMFbhsI0SfeK_Vn1JO34WphKwVOWpNR8Tzx7FUjf3vIxeDj0Q&s=10", category: "used", brand: "Tata", budgetMax: 15, fuel: "Diesel", transmission: "Automatic", desc: "A tough, safe flagship diesel cruiser from Tata Motors.", highlights: ["Kryotec 170 hp", "Panoramic Sky Glass"], specs: { "Price": "₹ 14.80 Lakh", "Year / Model": "2022 Model", "Engine": "1956 cc", "Power": "168 bhp", "Transmission": "Automatic", "Fuel Type": "Diesel", "Seating Capacity": "5 Seater" }
    },
    "used-honda-city": {
        id: "used-honda-city", name: "Honda City V i-VTEC (2020)", price: "₹ 8.10 Lakh", rating: "4.5/5", img: "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/219846/city-facelift-exterior-left-rear-three-quarter.jpeg?isig=0&q=80&q=80", category: "used", brand: "Honda", budgetMax: 10, fuel: "Petrol", transmission: "Manual", desc: "Executive comfort option mid-size sedan with crisp logs.", highlights: ["Full Service Record", "Cruise Mode Functional"], specs: { "Price": "₹ 8.10 Lakh", "Year / Model": "2020 Model", "Engine": "1498 cc", "Power": "119 bhp", "Transmission": "Manual", "Fuel Type": "Petrol", "Seating Capacity": "5 Seater" }
    },
    "used-maruti-swift": {
        id: "used-maruti-swift", name: "Maruti Swift VXI (2019)", price: "₹ 4.95 Lakh", rating: "4.3/5", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTx_8edbetxETpEsD7fAdNikXD7CDBLy-ZTAk26aAMeh0H-DfL9EeQ_tfh4&s=10", category: "used", brand: "Maruti", budgetMax: 5, fuel: "Petrol", transmission: "Manual", desc: "Highly efficient family model hatchback, perfect for city runabouts.", highlights: ["Superb Fuel Economy", "Dual Airbags Included"], specs: { "Price": "₹ 4.95 Lakh", "Year / Model": "2019 Model", "Engine": "1197 cc", "Power": "82 bhp", "Transmission": "Manual", "Fuel Type": "Petrol", "Seating Capacity": "5 Seater" }
    },
    "used-hyundai-creta": {
        id: "used-hyundai-creta", name: "Hyundai Creta SX Diesel (2021)", price: "₹ 12.40 Lakh", rating: "4.6/5", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRor3UBIRBOZ3-PGg9Tpi9iMMeeM1jnO4o3z9JuiZ-avlBXQzFWjUt73l6X&s=10", category: "used", brand: "Hyundai", budgetMax: 15, fuel: "Diesel", transmission: "Manual", desc: "The benchmark mid-size SUV with premium features.", highlights: ["Panoramic Sunroof", "Wireless Charging Bay"], specs: { "Price": "₹ 12.40 Lakh", "Year / Model": "2021 Model", "Engine": "1493 cc", "Power": "113 bhp", "Transmission": "Manual", "Fuel Type": "Diesel", "Seating Capacity": "5 Seater" }
    },
    "used-honda-civic": {
        id: "used-honda-civic", name: "Honda Civic ZX CVT (2020)", price: "₹ 13.95 Lakh", rating: "4.7/5", img: "https://imgd.aeplcdn.com/640X480/vimages/202606/4610560_82019_1781164741285.jpeg?qp=80&fit=true", category: "used", brand: "Honda", budgetMax: 15, fuel: "Petrol", transmission: "Automatic", desc: "Premium executive futuristic sedan with smooth CVT lines.", highlights: ["CVT Paddle Shifters", "LaneWatch System"], specs: { "Price": "₹ 13.95 Lakh", "Year / Model": "2020 Model", "Engine": "1799 cc", "Power": "139 bhp", "Transmission": "Automatic", "Fuel Type": "Petrol", "Seating Capacity": "5 Seater" }
    },
    "used-maruti-baleno": {
        id: "used-maruti-baleno", name: "Maruti Baleno Alpha (2022)", price: "₹ 7.80 Lakh", rating: "4.5/5", img: "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maruti/Baleno/10492/1753944173342/exterior-image-164.jpg", category: "used", brand: "Maruti", budgetMax: 10, fuel: "Petrol", transmission: "Manual", desc: "Top-end premium Maruti hatchback equipped with modern HUD.", highlights: ["Heads-Up Display", "360-Degree Camera"], specs: { "Price": "₹ 7.80 Lakh", "Year / Model": "2022 Model", "Engine": "1197 cc", "Power": "88 bhp", "Transmission": "Manual", "Fuel Type": "Petrol", "Seating Capacity": "5 Seater" }
    },
    "used-tata-nexon": {
        id: "used-tata-nexon", name: "Tata Nexon EV Max (2022)", price: "₹ 13.20 Lakh", rating: "4.8/5", img: "https://www.team-bhp.com/sites/default/files/styles/check_high_res/public/2022-tata-nexon-ev-max-01%20(1).jpg", category: "used", brand: "Tata", budgetMax: 15, fuel: "Electric", transmission: "Automatic", desc: "Zero emission long range configuration pack with robust safety.", highlights: ["Extended Range Pack", "Ventilated Seats"], specs: { "Price": "₹ 13.20 Lakh", "Year / Model": "2022 Model", "Engine": "Electric Motor", "Power": "141 bhp", "Transmission": "Automatic", "Fuel Type": "Electric", "Seating Capacity": "5 Seater" }
    },
    "used-hyundai-verna": {
        id: "used-hyundai-verna", name: "Hyundai Verna Turbo (2020)", price: "₹ 10.90 Lakh", rating: "4.6/5", img: "https://images.autox.com/uploads/2020/08/hyundai-verna-turbo-dct-500x261.jpg", category: "used", brand: "Hyundai", budgetMax: 15, fuel: "Petrol", transmission: "Automatic", desc: "Sporty performance sedan loaded with a quick-shifting 7-speed DCT.", highlights: ["7-Speed DCT Gearbox", "Digital Cockpit Layout"], specs: { "Price": "₹ 10.90 Lakh", "Year / Model": "2020 Model", "Engine": "998 cc, Turbo", "Power": "118 bhp", "Transmission": "Automatic", "Fuel Type": "Petrol", "Seating Capacity": "5 Seater" }
    },
    "used-maruti-brezza": {
        id: "used-maruti-brezza", name: "Maruti Brezza ZXI (2021)", price: "₹ 8.65 Lakh", rating: "4.4/5", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGcw7YKZCjWf_zZhJjkm8JxvD66kv-7aVYTL3h9uByU1drzBTmR-cSZVXd&s=10", category: "used", brand: "Maruti", budgetMax: 10, fuel: "Petrol", transmission: "Manual", desc: "Extremely reliable crossover with high cabin space and great visibility.", highlights: ["Smart Hybrid Tech", "Excellent Resale Value"], specs: { "Price": "₹ 8.65 Lakh", "Year / Model": "2021 Model", "Engine": "1462 cc, Petrol", "Power": "103 bhp", "Transmission": "Manual", "Fuel Type": "Petrol", "Seating Capacity": "5 Seater" }
    },
    "used-honda-amaze": {
        id: "used-honda-amaze", name: "Honda Amaze VX Diesel (2019)", price: "₹ 5.80 Lakh", rating: "4.3/5", img: "https://images.overdrive.in/wp-content/odgallery/2018/05/42218_Honda_Amaze_2018_V_CVT-2018-042_468x263.JPG", category: "used", brand: "Honda", budgetMax: 7, fuel: "Diesel", transmission: "Manual", desc: "Highly practical compact sedan running on a torquey i-DTEC engine loop.", highlights: ["420L Huge Boot space", "Low Maintenance Costs"], specs: { "Price": "₹ 5.80 Lakh", "Year / Model": "2019 Model", "Engine": "1498 cc, Diesel", "Power": "99 bhp", "Transmission": "Manual", "Fuel Type": "Diesel", "Seating Capacity": "5 Seater" }
    },
    "used-tata-tiago": {
        id: "used-tata-tiago", name: "Tata Tiago XZ (2020)", price: "₹ 4.40 Lakh", rating: "4.4/5", img: "https://stimg.cardekho.com/images/expert-review/tata-tiago/20260606_105739/930x620/Tata-Tiago-Petrol-FD-Statics620260606_105739.jpg", category: "used", brand: "Tata", budgetMax: 5, fuel: "Petrol", transmission: "Manual", desc: "Solid build hatchback offering high segment stability and standard safety.", highlights: ["Harman Audio Setup", "4-Star NCAP Safety"], specs: { "Price": "₹ 4.40 Lakh", "Year / Model": "2020 Model", "Engine": "1199 cc, Petrol", "Power": "84 bhp", "Transmission": "Manual", "Fuel Type": "Petrol", "Seating Capacity": "5 Seater" }
    },
    "used-maruti-ertiga": {
        id: "used-maruti-ertiga", name: "Maruti Ertiga ZXI (2021)", price: "₹ 9.25 Lakh", rating: "4.5/5", img: "https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Ertiga/10288/1753866143239/exterior-image-164.jpg?tr=w-360", category: "used", brand: "Maruti", budgetMax: 10, fuel: "Petrol", transmission: "Manual", desc: "Spacious 7-seater MPV perfect for long family tours with roof AC vents.", highlights: ["Spacious 7 Seater", "Roof Mounted AC Vents"], specs: { "Price": "₹ 9.25 Lakh", "Year / Model": "2021 Model", "Engine": "1462 cc, Petrol", "Power": "103 bhp", "Transmission": "Manual", "Fuel Type": "Petrol", "Seating Capacity": "7 Seater" }
    },
    "used-honda-wrv": {
        id: "used-honda-wrv", name: "Honda WR-V VX Diesel (2020)", price: "₹ 7.40 Lakh", rating: "4.4/5", img: "https://stimg2.cardekho.com/images/roadTestimages/userimages/462/Honda.jpg?tr=w-360?tr=w-300", category: "used", brand: "Honda", budgetMax: 10, fuel: "Diesel", transmission: "Manual", desc: "Sunroof variant compact cross-hatch with high ground clearance profile.", highlights: ["Electric Sunroof Fitted", "High Ground Clearance"], specs: { "Price": "₹ 7.40 Lakh", "Year / Model": "2020 Model", "Engine": "1498 cc, Diesel", "Power": "98 bhp", "Transmission": "Manual", "Fuel Type": "Diesel", "Seating Capacity": "5 Seater" }
    },
    "used-tata-altroz": {
        id: "used-tata-altroz", name: "Tata Altroz XZ iTurbo (2021)", price: "₹ 6.95 Lakh", rating: "4.6/5", img: "https://stimg2.cardekho.com/images/roadTestimages/930x620/20210120_094625/706/tata0.jpg?impolicy=resize&imwidth=420", category: "used", brand: "Tata", budgetMax: 7, fuel: "Petrol", transmission: "Manual", desc: "Premium 5-star safety hatchback with a powerful iTurbo engine line.", highlights: ["5-Star Safety Rating", "iTurbo Sport Mode"], specs: { "Price": "₹ 6.95 Lakh", "Year / Model": "2021 Model", "Engine": "1199 cc, Turbo Petrol", "Power": "108 bhp", "Transmission": "Manual", "Fuel Type": "Petrol", "Seating Capacity": "5 Seater" }
    },
    "used-hyundai-tucson": {
        id: "used-hyundai-tucson", name: "Hyundai Tucson 4WD GLS (2020)", price: "₹ 14.95 Lakh", rating: "4.8/5", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8SouIlX6x3vto8NYNax9tqN7aAPELW2P7mukWg49vdtPjRZnkBAjFAoqr&s=10", category: "used", brand: "Hyundai", budgetMax: 15, fuel: "Diesel", transmission: "Automatic", desc: "Luxury premium AWD cruiser offering extreme comfort, safety and immense torque.", highlights: ["Active 4WD Drivetrain", "Premium Powered Tailgate"], specs: { "Price": "₹ 14.95 Lakh", "Year / Model": "2020 Model", "Engine": "1995 cc, Diesel CRDi", "Power": "182 bhp", "Transmission": "Automatic", "Fuel Type": "Diesel", "Seating Capacity": "5 Seater" }
    },
    "used-toyota-fortuner": {
        id: "used-toyota-fortuner", name: "Toyota Fortuner 4x4 MT (2021)", price: "₹ 32.50 Lakh", rating: "4.8/5", 
        img: "images/cars/toyota-fortuner.avif", category: "used", brand: "Toyota", budgetMax: 50, fuel: "Diesel", transmission: "Manual", 
        desc: "Extremely rugged and popular 4x4 SUV with legendary reliability and great road presence.", 
        highlights: ["Active 4x4 Low-Range Transfer Case", "Pristine Leather Interiors"], 
        specs: { "Price": "₹ 32.50 Lakh", "Year / Model": "2021 Model", "Engine": "2755 cc, Diesel", "Power": "201 bhp", "Transmission": "Manual", "Fuel Type": "Diesel", "Seating Capacity": "7 Seater" }
    },
    "used-bmw-3series": {
        id: "used-bmw-3series", name: "BMW 3 Series 320d Luxury Line (2020)", price: "₹ 35.80 Lakh", rating: "4.9/5", 
        img: "images/cars/BMW X5.jpg", category: "used", brand: "BMW", budgetMax: 50, fuel: "Diesel", transmission: "Automatic", 
        desc: "Stunning driver's sedan offering immense mid-range punch, premium features, and sporty handling.", 
        highlights: ["ZF 8-Speed Automatic Gearbox", "Live Cockpit Professional Dashboard"], 
        specs: { "Price": "₹ 35.80 Lakh", "Year / Model": "2020 Model", "Engine": "1995 cc, Diesel TwinPower Turbo", "Power": "188 bhp", "Transmission": "Automatic", "Fuel Type": "Diesel", "Seating Capacity": "5 Seater" }
    },
    "used-audi-a4": {
        id: "used-audi-a4", name: "Audi A4 40 TFSI Premium (2021)", price: "₹ 34.20 Lakh", rating: "4.7/5", 
        img: "images/cars/Audi Q7.jpg", category: "used", brand: "Audi", budgetMax: 50, fuel: "Petrol", transmission: "Automatic", 
        desc: "Sophisticated executive luxury sedan with Audi Virtual Cockpit, sunroof, and comfortable ride.", 
        highlights: ["Audi Virtual Cockpit HUD", "Comfort Suspension Tuning"], 
        specs: { "Price": "₹ 34.20 Lakh", "Year / Model": "2021 Model", "Engine": "1984 cc, Turbo Petrol TFSI", "Power": "190 bhp", "Transmission": "Automatic", "Fuel Type": "Petrol", "Seating Capacity": "5 Seater" }
    },
    // ==========================================
    // EXTRA CARS FOR HOMEPAGE STATIC COMPATIBILITY
    // ==========================================
    "tata-harrier-ev": {
        id: "tata-harrier-ev", name: "Tata Harrier EV", price: "Expected ₹ 28.00 Lakh", rating: "4.7/5", 
        img: "images/cars/tata-harrier.jpg", 
        category: "new", type: "upcoming",
        highlights: ["AWD Electric Drivetrain", "12.3-inch Infotainment Screen"],
        specs: { "Price": "Expected ₹ 28.00 - 32.00 Lakh", "Engine / Motor": "Dual Electric Motors", "Power": "240 bhp", "Transmission": "Single-Speed Automatic", "Fuel Type": "Electric", "Seating Capacity": "5 Seater" }
    },
    "mahindra-xev-7e": {
        id: "mahindra-xev-7e", name: "Mahindra XEV 7e", price: "Expected ₹ 24.00 Lakh", rating: "4.6/5", 
        img: "images/cars/mahindra-xev.jpg", 
        category: "new", type: "upcoming",
        highlights: ["Triple Screen Dashboard Layout", "Advanced Level 2+ ADAS"],
        specs: { "Price": "Expected ₹ 24.00 - 29.00 Lakh", "Engine / Motor": "Electric Motor", "Power": "228 bhp", "Transmission": "Single-Speed Automatic", "Fuel Type": "Electric", "Seating Capacity": "5 Seater" }
    },
    "kia-clavis-ev": {
        id: "kia-clavis-ev", name: "Kia Clavis EV", price: "Expected ₹ 17.00 Lakh", rating: "4.5/5", 
        img: "images/cars/kia-clavis-ev.webp", 
        category: "new", type: "upcoming",
        highlights: ["Segment First Premium Audio", "Ultra Compact City EV"],
        specs: { "Price": "Expected ₹ 17.00 - 22.00 Lakh", "Engine / Motor": "Electric Motor", "Power": "140 bhp", "Transmission": "Single-Speed Automatic", "Fuel Type": "Electric", "Seating Capacity": "5 Seater" }
    },
    "mg-cyberster": {
        id: "mg-cyberster", name: "MG Cyberster", price: "Expected ₹ 60.00 Lakh", rating: "4.9/5", 
        img: "images/cars/MG-Cyberster.avif", 
        category: "new", type: "upcoming",
        highlights: ["Scissor Doors Design", "0-100 km/h in 3.2 Seconds"],
        specs: { "Price": "Expected ₹ 60.00 - 65.00 Lakh", "Engine / Motor": "Dual Electric Motors", "Power": "536 bhp", "Transmission": "Single-Speed Automatic", "Fuel Type": "Electric", "Seating Capacity": "2 Seater" }
    },
    "byd-sealion-7": {
        id: "byd-sealion-7", name: "BYD Sealion 7", price: "₹ 48.90 Lakh", rating: "4.8/5", 
        img: "images/cars/sealion-7.avif", 
        category: "new", type: "electric",
        highlights: ["Blade Battery Technology Pack", "HUD Head-Up Display Integrated"],
        specs: { "Price": "₹ 48.90 - 53.00 Lakh", "Engine / Motor": "Electric Motor", "Power": "313 bhp", "Transmission": "Single-Speed Automatic", "Mileage / Range": "567 km Range", "Fuel Type": "Electric", "Seating Capacity": "5 Seater" }
    },
    "mahindra-be-6": {
        id: "mahindra-be-6", name: "Mahindra BE 6", price: "₹ 18.90 Lakh", rating: "4.6/5", 
        img: "images/cars/mahindra-be6.webp", 
        category: "new", type: "electric",
        highlights: ["Dynamic INGLO Platform Setup", "Fighter-Jet Cabin Interface Layout"],
        specs: { "Price": "₹ 18.90 - 24.00 Lakh", "Engine / Motor": "Electric Motor", "Power": "281 bhp", "Transmission": "Single-Speed Automatic", "Mileage / Range": "682 km Range", "Fuel Type": "Electric", "Seating Capacity": "5 Seater" }
    }
};
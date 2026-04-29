// --- RESTRUCTURED PLANT DATABASE BY LOCATION + SUBCATEGORY ---
const plantsDB = [
    // ===== BALCONY =====
    // Balcony - Flowering
    { id: 'bal_f_1', name: "Marigold", desc: "Bright orange flowers that bloom profusely.", light: "Direct Sun", watering: "Daily", soil: "Well-draining", tips: "Deadhead spent blooms", placement: "Balcony pots", img: "https://images.unsplash.com/photo-1490377345320-503ebc591581?auto=format&fit=crop&q=80&w=600", subcategory: "flowering", loc: "balcony", reason: "Cheerful, drought-tolerant, and repels insects naturally.", lightLevel: "high", careLevel: "medium" },
    { id: 'bal_f_2', name: "Portulaca", desc: "Succulent flowers in vibrant colors.", light: "Full Sun", watering: "Sparingly", soil: "Sandy, well-draining", tips: "Loves heat", placement: "Balcony edge", img: "https://images.unsplash.com/photo-1520763185298-1b434c919abe?auto=format&fit=crop&q=80&w=600", subcategory: "flowering", loc: "balcony", reason: "Extremely heat and drought tolerant, perfect for exposed balconies.", lightLevel: "high", careLevel: "low" },
    { id: 'bal_f_3', name: "Vinca", desc: "Pink, purple, or white flowers all season.", light: "Bright Sun", watering: "Moderate", soil: "Standard potting mix", tips: "Prune to shape", placement: "Balcony pots", img: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=600", subcategory: "flowering", loc: "balcony", reason: "Continuous blooms from summer through fall.", lightLevel: "high", careLevel: "medium" },
    { id: 'bal_f_4', name: "Petunia", desc: "Fast-growing colorful flowers in hanging baskets.", light: "Direct Sun", watering: "Daily in summer", soil: "Rich, well-draining", tips: "Fertilize every 2 weeks", placement: "Hanging baskets", img: "https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&q=80&w=600", subcategory: "flowering", loc: "balcony", reason: "Drapes beautifully and provides constant color.", lightLevel: "high", careLevel: "high" },
    
    // Balcony - Decorative
    { id: 'bal_d_1', name: "Areca Palm", desc: "Feathery tropical fronds.", light: "Bright Indirect", watering: "Keep moist", soil: "Peat-based", tips: "Mist often", placement: "Balcony", img: "https://images.unsplash.com/photo-1517191434949-5e90cd67d2b6?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "balcony", reason: "Adds tropical elegance and acts as natural humidifier.", lightLevel: "medium", careLevel: "medium" },
    { id: 'bal_d_2', name: "Money Plant", desc: "Heart-shaped trailing leaves.", light: "Indirect", watering: "Weekly", soil: "Standard mix", tips: "Can grow in water", placement: "Balcony shelf", img: "https://images.unsplash.com/photo-1620127812932-d04b684074ee?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "balcony", reason: "Symbolizes prosperity and requires minimal care.", lightLevel: "low", careLevel: "low" },
    { id: 'bal_d_3', name: "Spider Plant", desc: "Cascading plantlets from arching leaves.", light: "Bright Indirect", watering: "Weekly", soil: "Loamy soil", tips: "Trim brown tips", placement: "Balcony hanging", img: "https://images.unsplash.com/photo-1616843413587-9e3a37f7bbd8?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "balcony", reason: "Easy to propagate and drapes elegantly over edges.", lightLevel: "medium", careLevel: "low" },
    { id: 'bal_d_4', name: "Aloe Vera", desc: "Thick succulent leaves with gel inside.", light: "Bright", watering: "Every 2 weeks", soil: "Cactus Mix", tips: "Use gel for burns", placement: "Balcony edge", img: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "balcony", reason: "Medicinal, drought-resistant, and looks modern.", lightLevel: "high", careLevel: "low" },

    // ===== BEDROOM =====
    // Bedroom - Decorative (low-maintenance, low light)
    { id: 'bed_d_1', name: "Snake Plant", desc: "Tall architectural leaves with air-purifying power.", light: "Low to Medium", watering: "Every 2-3 weeks", soil: "Cactus Mix", tips: "Do not overwater", placement: "Bedroom corner", img: "https://images.unsplash.com/photo-1599009849206-df6b8156157f?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "bedroom", reason: "Converts CO2 to oxygen at night, perfect for bedrooms.", lightLevel: "low", careLevel: "low" },
    { id: 'bed_d_2', name: "Pothos", desc: "Trailing vine that grows in low light.", light: "Low Light", watering: "Weekly", soil: "Standard mix", tips: "Can grow in water", placement: "Bedroom shelf", img: "https://images.unsplash.com/photo-1620127812932-d04b684074ee?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "bedroom", reason: "Nearly impossible to kill, adapts to any light.", lightLevel: "low", careLevel: "low" },
    { id: 'bed_d_3', name: "ZZ Plant", desc: "Glossy leaflets on upright stems.", light: "Low Light", watering: "Every 2-3 weeks", soil: "Standard mix", tips: "Can tolerate drought", placement: "Bedroom center", img: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "bedroom", reason: "Can survive for months without water in dark rooms.", lightLevel: "low", careLevel: "low" },
    { id: 'bed_d_4', name: "Philodendron", desc: "Heart-shaped leaves that cascade down.", light: "Medium", watering: "Weekly", soil: "Rich potting mix", tips: "Fertilize monthly", placement: "Hanging basket", img: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "bedroom", reason: "Rapid grower that forgives underwatering.", lightLevel: "medium", careLevel: "low" },

    // ===== LIVING ROOM =====
    // Living Room - Decorative (bright indirect, statement plants)
    { id: 'lr_d_1', name: "Monstera", desc: "Large leaves with natural holes.", light: "Medium", watering: "Weekly", soil: "Rich loam", tips: "Provide moss pole", placement: "Living Room corner", img: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "living-room", reason: "Iconic tropical plant that makes a bold statement.", lightLevel: "medium", careLevel: "medium" },
    { id: 'lr_d_2', name: "Fiddle Leaf Fig", desc: "Large dramatic leaves on tall trunk.", light: "Bright Indirect", watering: "Weekly", soil: "Well-draining rich soil", tips: "Wipe leaves gently", placement: "Living Room corner", img: "https://images.unsplash.com/photo-1597055181300-e36239121c21?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "living-room", reason: "Statement piece that fills empty corners with elegance.", lightLevel: "medium", careLevel: "high" },
    { id: 'lr_d_3', name: "Bird of Paradise", desc: "Giant paddle-like leaves.", light: "Bright Direct", watering: "Keep moist", soil: "Rich draining mix", tips: "Needs lots of sun", placement: "Near window", img: "https://images.unsplash.com/photo-1520025983804-944a956d78ad?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "living-room", reason: "Striking verticality gives hotel-lobby elegance.", lightLevel: "high", careLevel: "high" },
    { id: 'lr_d_4', name: "Areca Palm", desc: "Feathery fronds on multiple stems.", light: "Bright Indirect", watering: "Keep moist", soil: "Peat-based", tips: "Mist often", placement: "Living Room", img: "https://images.unsplash.com/photo-1517191434949-5e90cd67d2b6?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "living-room", reason: "Natural humidifier that adds tropical feel.", lightLevel: "medium", careLevel: "medium" },

    // ===== TERRACE =====
    // Terrace - Flowering
    { id: 'ter_f_1', name: "Bougainvillea", desc: "Vibrant paper-like flowers in clusters.", light: "Full Sun", watering: "Deep water weekly", soil: "Well-draining, slightly acidic", tips: "Prune for more flowers", placement: "Terrace railing", img: "https://images.unsplash.com/photo-1416339684178-3a239570f315?auto=format&fit=crop&q=80&w=600", subcategory: "flowering", loc: "terrace", reason: "Brilliant colors and heat-tolerant for exposed terraces.", lightLevel: "high", careLevel: "medium" },
    { id: 'ter_f_2', name: "Zinnia", desc: "Cheerful pompom-like flowers.", light: "Full Sun", watering: "Regular", soil: "Well-draining", tips: "Deadhead often", placement: "Terrace beds", img: "https://images.unsplash.com/photo-1490377345320-503ebc591581?auto=format&fit=crop&q=80&w=600", subcategory: "flowering", loc: "terrace", reason: "Blooms prolifically in hot weather.", lightLevel: "high", careLevel: "medium" },
    { id: 'ter_f_3', name: "Sunflower", desc: "Tall stalks with large golden flowers.", light: "Full Sun", watering: "Deep watering", soil: "Well-draining", tips: "Stake for support", placement: "Terrace corner", img: "https://images.unsplash.com/photo-1597055181300-e36239121c21?auto=format&fit=crop&q=80&w=600", subcategory: "flowering", loc: "terrace", reason: "Bold impact and attracts pollinators.", lightLevel: "high", careLevel: "medium" },
    { id: 'ter_f_4', name: "Cosmos", desc: "Delicate feathery flowers.", light: "Full Sun", watering: "Drought tolerant", soil: "Poor to average soil", tips: "Self-seeds easily", placement: "Terrace areas", img: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=600", subcategory: "flowering", loc: "terrace", reason: "Airy, romantic flowers perfect for exposed spaces.", lightLevel: "high", careLevel: "low" },
    
    // Terrace - Decorative
    { id: 'ter_d_1', name: "Snake Plant", desc: "Tall striped leaves with architectural form.", light: "Low to Bright", watering: "Every 2-3 weeks", soil: "Cactus Mix", tips: "Very hardy", placement: "Terrace corner", img: "https://images.unsplash.com/photo-1599009849206-df6b8156157f?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "terrace", reason: "Extremely heat-tolerant and requires minimal care.", lightLevel: "high", careLevel: "low" },
    { id: 'ter_d_2', name: "Jade Plant", desc: "Thick fleshy leaves on woody stems.", light: "Full Sun", watering: "When dry", soil: "Cactus Mix", tips: "Very long-lived", placement: "Terrace table", img: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "terrace", reason: "Symbolizes luck and thrives in intense heat.", lightLevel: "high", careLevel: "low" },
    { id: 'ter_d_3', name: "Agave", desc: "Spiky gray-green rosette form.", light: "Full Sun", watering: "Drought resistant", soil: "Sandy, well-draining", tips: "Minimal water needed", placement: "Terrace corner", img: "https://images.unsplash.com/photo-1520763185298-1b434c919abe?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "terrace", reason: "Architectural and virtually unkillable.", lightLevel: "high", careLevel: "low" },
    { id: 'ter_d_4', name: "Succulents", desc: "Various fleshy plants in bright colors.", light: "Bright Light", watering: "Sparingly", soil: "Cactus Mix", tips: "Don't overwater", placement: "Terrace surfaces", img: "https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "terrace", reason: "Low-maintenance variety adds visual interest.", lightLevel: "medium", careLevel: "low" },
    
    // Terrace - Edible
    { id: 'ter_e_1', name: "Chilli", desc: "Compact plants bearing spicy peppers.", light: "Full Sun", watering: "Moderate", soil: "Standard vegetable mix", tips: "Tap flowers to pollinate", placement: "Terrace pots", img: "https://images.unsplash.com/photo-1520113824141-9fc7a9be3b34?auto=format&fit=crop&q=80&w=600", subcategory: "edible", loc: "terrace", reason: "High-yielding and brings spice to your kitchen.", lightLevel: "high", careLevel: "medium" },
    { id: 'ter_e_2', name: "Tomato", desc: "Cherry or regular varieties in pots.", light: "Full Sun", watering: "Daily in summer", soil: "Rich compost", tips: "Stake for support", placement: "Sunny terrace", img: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=600", subcategory: "edible", loc: "terrace", reason: "Fresh organic fruits all season long.", lightLevel: "high", careLevel: "high" },
    { id: 'ter_e_3', name: "Spinach", desc: "Nutrient-dense leafy green vegetable.", light: "Bright Sun", watering: "Keep moist", soil: "Nitrogen rich", tips: "Harvest outer leaves", placement: "Terrace pot", img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=600", subcategory: "edible", loc: "terrace", reason: "Quick growing and packed with nutrients.", lightLevel: "medium", careLevel: "medium" },
    { id: 'ter_e_4', name: "Curry Leaves", desc: "Aromatic herb with culinary uses.", light: "Full Sun", watering: "Regular", soil: "Well-draining", tips: "Pinch tops to promote bushiness", placement: "Terrace shelf", img: "https://images.unsplash.com/photo-1628156108169-923f1bd057b5?auto=format&fit=crop&q=80&w=600", subcategory: "edible", loc: "terrace", reason: "Adds authentic flavor to South Indian dishes.", lightLevel: "high", careLevel: "medium" },

    // ===== GARDEN =====
    // Garden - Flowering
    { id: 'gar_f_1', name: "Rose", desc: "Classic fragrant flowers in many colors.", light: "Full Sun", watering: "Regular", soil: "Rich loam", tips: "Prune regularly", placement: "Garden beds", img: "https://images.unsplash.com/photo-1496062031456-07b8f162a322?auto=format&fit=crop&q=80&w=600", subcategory: "flowering", loc: "garden", reason: "Timeless romantic beauty with intoxicating scent.", lightLevel: "high", careLevel: "high" },
    { id: 'gar_f_2', name: "Hibiscus", desc: "Large tropical flowers in vibrant colors.", light: "Full Sun", watering: "Regular watering", soil: "Acidic soil", tips: "Feed monthly", placement: "Garden corners", img: "https://images.unsplash.com/photo-1490377345320-503ebc591581?auto=format&fit=crop&q=80&w=600", subcategory: "flowering", loc: "garden", reason: "Stunning flowers that attract birds and butterflies.", lightLevel: "high", careLevel: "medium" },
    { id: 'gar_f_3', name: "Jasmine", desc: "Fragrant delicate white flowers on climbers.", light: "Bright Indirect", watering: "Keep moist", soil: "Well-draining rich", tips: "Prune after bloom", placement: "Garden fence", img: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=600", subcategory: "flowering", loc: "garden", reason: "Heavenly fragrance and romantic cascading growth.", lightLevel: "high", careLevel: "medium" },
    { id: 'gar_f_4', name: "Chrysanthemum", desc: "Long-lasting pompom flowers.", light: "Full Sun", watering: "Regular", soil: "Well-draining", tips: "Deadhead for longevity", placement: "Garden borders", img: "https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&q=80&w=600", subcategory: "flowering", loc: "garden", reason: "Extended blooming season from fall through winter.", lightLevel: "high", careLevel: "medium" },
    
    // Garden - Decorative
    { id: 'gar_d_1', name: "Croton", desc: "Multi-colored foliage in reds and yellows.", light: "Bright Light", watering: "Keep moist", soil: "Rich soil", tips: "Mist regularly", placement: "Garden area", img: "https://images.unsplash.com/photo-1616843413587-9e3a37f7bbd8?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "garden", reason: "Bold foliage colors transform garden landscapes.", lightLevel: "high", careLevel: "high" },
    { id: 'gar_d_2', name: "Dracaena", desc: "Spiky colorful leaves on tall stems.", light: "Medium Light", watering: "When soil is dry", soil: "Loamy", tips: "Low maintenance", placement: "Garden spots", img: "https://images.unsplash.com/photo-1485900094054-d83eeed7ee66?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "garden", reason: "Architectural plant structure adds definition.", lightLevel: "medium", careLevel: "low" },
    { id: 'gar_d_3', name: "Fern", desc: "Lush green feathery fronds.", light: "Partial Shade", watering: "Keep moist", soil: "Peat-rich", tips: "Mist often", placement: "Shaded garden", img: "https://images.unsplash.com/photo-1453904300235-0f2f60b15b5d?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "garden", reason: "Adds lush greenery to shaded garden areas.", lightLevel: "low", careLevel: "high" },
    { id: 'gar_d_4', name: "Areca Palm", desc: "Tropical feathery fronds.", light: "Bright Indirect", watering: "Keep moist", soil: "Peat-based", tips: "Mist often", placement: "Garden area", img: "https://images.unsplash.com/photo-1517191434949-5e90cd67d2b6?auto=format&fit=crop&q=80&w=600", subcategory: "decorative", loc: "garden", reason: "Adds tropical elegance and acts as humidifier.", lightLevel: "medium", careLevel: "medium" },
    
    // Garden - Edible
    { id: 'gar_e_1', name: "Mint", desc: "Aromatic herb with refreshing leaves.", light: "Partial Sun", watering: "Keep moist", soil: "Rich", tips: "Pinch regularly", placement: "Garden bed", img: "https://images.unsplash.com/photo-1628156108169-923f1bd057b5?auto=format&fit=crop&q=80&w=600", subcategory: "edible", loc: "garden", reason: "Essential for tea and adds freshness to dishes.", lightLevel: "medium", careLevel: "low" },
    { id: 'gar_e_2', name: "Basil", desc: "Fresh culinary herb with aromatic leaves.", light: "Bright Light", watering: "Keep moist", soil: "Rich soil", tips: "Pinch flowers off", placement: "Herb garden", img: "https://images.unsplash.com/photo-1628156108169-923f1bd057b5?auto=format&fit=crop&q=80&w=600", subcategory: "edible", loc: "garden", reason: "Essential for Italian cooking and pesto.", lightLevel: "high", careLevel: "medium" },
    { id: 'gar_e_3', name: "Coriander", desc: "Herb with edible leaves and seeds.", light: "Bright Light", watering: "Keep moist", soil: "Well-draining", tips: "Harvest regularly", placement: "Herb garden", img: "https://images.unsplash.com/photo-1628156108169-923f1bd057b5?auto=format&fit=crop&q=80&w=600", subcategory: "edible", loc: "garden", reason: "Versatile herb for Asian and Indian cooking.", lightLevel: "high", careLevel: "medium" },
    { id: 'gar_e_4', name: "Brinjal", desc: "Purple fruit vegetable plant.", light: "Full Sun", watering: "Regular", soil: "Rich compost", tips: "Stake for support", placement: "Garden beds", img: "https://images.unsplash.com/photo-1520113824141-9fc7a9be3b34?auto=format&fit=crop&q=80&w=600", subcategory: "edible", loc: "garden", reason: "Prolific producer of fresh purple vegetables.", lightLevel: "high", careLevel: "medium" }
];

// Location metadata with realistic notes
const locationNotes = {
    balcony: {
        title: "?? Balcony",
        description: "Partial sunlight + wind exposure",
        tips: "Needs regular watering. Best for flowering and decorative plants."
    },
    bedroom: {
        title: "??? Bedroom",
        description: "Low/indirect light",
        tips: "Use low-maintenance plants that purify air and improve sleep."
    },
    "living-room": {
        title: "??? Living Room",
        description: "Bright indirect light",
        tips: "Suitable for decorative and statement plants that impress."
    },
    terrace: {
        title: "?? Terrace",
        description: "Strong sunlight",
        tips: "Use heat-tolerant plants. Best for flowering, decorative, and edible plants."
    },
    garden: {
        title: "?? Garden",
        description: "Best natural environment",
        tips: "Plants grow larger. Perfect for flowering, decorative, and edible varieties."
    }
};

// Store navigation state in sessionStorage
function setSessionFilter(type, value) {
    sessionStorage.setItem('filterType', type);
    sessionStorage.setItem('filterValue', value);
    window.location.href = 'plants.html';
}

function setSessionLocation(location) {
    sessionStorage.setItem('filterType', 'location');
    sessionStorage.setItem('selectedLocation', location);
    window.location.href = 'subcategory.html';
}

function setSessionSubcategory(subcategory) {
    sessionStorage.setItem('selectedSubcategory', subcategory);
    window.location.href = 'plants.html';
}

function openPlantDetail(plantId) {
    sessionStorage.setItem('selectedPlant', plantId);
    window.location.href = 'plant-detail.html';
}

// Render location cards on discover page
function renderLocationCards() {
    var container = document.getElementById('locationsContainer');
    if (!container) return;
    
    var locations = ['balcony', 'bedroom', 'living-room', 'terrace', 'garden'];
    var html = '';
    
    for (var i = 0; i < locations.length; i++) {
        var loc = locations[i];
        var info = locationNotes[loc];
        html += '<div class="location-card" onclick="setSessionLocation('"'"'' + loc + ''"'"')">';
        html += '<div class="card-icon">' + info.title.split(' ')[0] + '</div>';
        html += '<h3>' + info.title + '</h3>';
        html += '<p class="card-desc">' + info.description + '</p>';
        html += '<p class="card-tips">' + info.tips + '</p>';
        html += '</div>';
    }
    
    container.innerHTML = html;
}

// Render subcategory cards based on selected location
function renderSubcategoryCards() {
    var location = sessionStorage.getItem('selectedLocation');
    var container = document.getElementById('subcategoryContainer');
    if (!container || !location) return;
    
    var locationTitle = locationNotes[location].title;
    
    // Determine available subcategories based on location
    var subcategories = [];
    if (location === 'terrace' || location === 'garden') {
        subcategories = ['flowering', 'decorative', 'edible'];
    } else {
        subcategories = ['flowering', 'decorative'];
    }
    
    var html = '<h2>Select Category for ' + locationTitle + '</h2>';
    html += '<div class="subcategory-grid">';
    
    var icons = {
        'flowering': '??',
        'decorative': '??',
        'edible': '??'
    };
    
    for (var i = 0; i < subcategories.length; i++) {
        var sub = subcategories[i];
        html += '<div class="subcategory-card" onclick="setSessionSubcategory('"'"'' + sub + ''"'"')">';
        html += '<div class="card-icon">' + icons[sub] + '</div>';
        html += '<h3>' + sub.charAt(0).toUpperCase() + sub.slice(1) + '</h3>';
        html += '</div>';
    }
    
    html += '</div>';
    container.innerHTML = html;
}

// // Render plants filtered by location + subcategory, light, or care
function renderFilteredPlants() {
    var container = document.getElementById('plantsContainer');
    if (!container) return;
    
    var filterType = sessionStorage.getItem('filterType');
    var filtered = [];
    var title = "";
    
    if (filterType === 'location') {
        var location = sessionStorage.getItem('selectedLocation');
        var subcategory = sessionStorage.getItem('selectedSubcategory');
        if (!location || !subcategory) return;
        
        for (var i = 0; i < plantsDB.length; i++) {
            if (plantsDB[i].loc === location && plantsDB[i].subcategory === subcategory) {
                filtered.push(plantsDB[i]);
            }
        }
        title = locationNotes[location].title + ' - ' + subcategory.charAt(0).toUpperCase() + subcategory.slice(1);
    } else if (filterType === 'light') {
        var light = sessionStorage.getItem('filterValue');
        if (!light) return;
        for (var i = 0; i < plantsDB.length; i++) {
            if (plantsDB[i].lightLevel === light) {
                filtered.push(plantsDB[i]);
            }
        }
        title = "Light Level: " + light.charAt(0).toUpperCase() + light.slice(1);
    } else if (filterType === 'care') {
        var care = sessionStorage.getItem('filterValue');
        if (!care) return;
        for (var i = 0; i < plantsDB.length; i++) {
            if (plantsDB[i].careLevel === care) {
                filtered.push(plantsDB[i]);
            }
        }
        title = "Care Level: " + care.charAt(0).toUpperCase() + care.slice(1);
    } else {
        return;
    }
    
    var html = '<h1 class="section-title" style="margin-top: 30px;">' + title + '</h1>';
    html += '<div class="plant-grid">';
    
    if (filtered.length === 0) {
        html += '<p style="text-align:center; width:100%; font-size:18px;">No plants found for this selection.</p>';
    } else {
        for (var i = 0; i < filtered.length; i++) {
            var p = filtered[i];
            html += '<div class="plant-card" onclick="openPlantDetail(\'' + p.id + '\')" style="display:flex; flex-direction:column; cursor:pointer;">';
            html += '<img src="' + p.img + '" alt="' + p.name + '" class="plant-img">';
            html += '<div class="plant-info">';
            html += '<h3>' + p.name + '</h3>';
            html += '<p>' + p.desc + '</p>';
            html += '<span class="view-btn">View Care Guide</span>';
            html += '</div>';
            html += '</div>';
        }
    }
    
    html += '</div>';
    container.innerHTML = html;
}

function openPlantDetail(plantId) {
    sessionStorage.setItem('selectedPlant', plantId);
    window.location.href = 'plant-detail.html';
}

// Render plant detail page
function renderPlantDetail() {
    var plantId = sessionStorage.getItem('selectedPlant');
    var container = document.getElementById('plantDetailContainer');
    if (!container || !plantId) return;
    
    var plant = null;
    for (var i = 0; i < plantsDB.length; i++) {
        if (plantsDB[i].id === plantId) {
            plant = plantsDB[i];
            break;
        }
    }
    
    if (!plant) return;
    
    var html = '<a href="javascript:history.back()" style="display: inline-block; margin-bottom: 20px; font-weight: bold; color: var(--primary); padding: 10px 20px; border-radius: 50px; background: rgba(16, 185, 129, 0.1);">← Back to plants</a>';
    html += '<div class="detail-container">';
    html += '<img src="' + plant.img + '" alt="' + plant.name + '" class="detail-image">';
    html += '<div class="detail-content">';
    html += '<h1>' + plant.name + '</h1>';
    html += '<p class="detail-desc">' + plant.desc + '</p>';
    
    html += '<div class="info-box">';
    html += '<h4>💡 Light</h4>';
    html += '<p>' + plant.light + '</p>';
    html += '</div>';
    
    html += '<div class="info-box">';
    html += '<h4>💧 Watering</h4>';
    html += '<p>' + plant.watering + '</p>';
    html += '</div>';
    
    html += '<div class="info-box">';
    html += '<h4>🌱 Soil</h4>';
    html += '<p>' + plant.soil + '</p>';
    html += '</div>';
    
    html += '<div class="info-box">';
    html += '<h4>📍 Placement</h4>';
    html += '<p>' + plant.placement + '</p>';
    html += '</div>';
    
    html += '<div class="info-box">';
    html += '<h4>✨ Care Tips</h4>';
    html += '<p>' + plant.tips + '</p>';
    html += '</div>';
    
    html += '<div class="info-box">';
    html += '<h4>❤️ Why This Plant?</h4>';
    html += '<p>' + plant.reason + '</p>';
    html += '</div>';
    
    html += '</div>'; // close detail-content
    html += '</div>'; // close detail-container
    
    container.innerHTML = html;
}
function renderPlantDetail() {

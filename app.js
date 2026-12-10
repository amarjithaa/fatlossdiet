// Kerala Style Fat Loss Diet Plan Creator - Logic and Data

// ==========================================
// 1. MEALS DATABASE (Traditional Kerala Food)
// ==========================================

const STARCH_DATABASE = {
    puttu: { name: "Wheat/Ragi Puttu", calories: 160, protein: 5.5, carbs: 32, fat: 1, unit: "piece (chiratta size)" },
    idli: { name: "Steamed Idli", calories: 60, protein: 1.8, carbs: 12, fat: 0.1, unit: "piece" },
    appam: { name: "Lace Appam", calories: 80, protein: 1.5, carbs: 16, fat: 0.8, unit: "piece" },
    idiyappam: { name: "Idiyappam", calories: 60, protein: 1.2, carbs: 13, fat: 0.1, unit: "piece" },
    mattaRice: { name: "Cooked Kerala Matta Rice", calories: 160, protein: 3.5, carbs: 35, fat: 0.5, unit: "cup" },
    chapathi: { name: "Wheat Chapathi (no oil)", calories: 80, protein: 3.0, carbs: 17, fat: 0.5, unit: "piece" },
    brokenWheatRice: { name: "Cooked Broken Wheat (Gothambu) Rice", calories: 140, protein: 4.0, carbs: 30, fat: 0.5, unit: "cup" },
    brokenWheatKanji: { name: "Broken Wheat Kanji (gruel)", calories: 95, protein: 2.5, carbs: 20, fat: 0.3, unit: "cup" },
    ragiKanji: { name: "Ragi (Finger Millet) Kanji", calories: 110, protein: 2.2, carbs: 24, fat: 0.6, unit: "cup" },
    oatsKanji: { name: "Oats Kanji (savory)", calories: 100, protein: 3.2, carbs: 18, fat: 1.8, unit: "cup" },
    wheatDosa: { name: "Gothambu (Wheat) Dosa", calories: 90, protein: 2.5, carbs: 19, fat: 0.6, unit: "piece" }
};

const PROTEIN_SIDES_DATABASE = {
    breakfast: {
        vegetarian: [
            { name: "Cherupayar (Green Gram) Curry", calories: 120, protein: 7.0, carbs: 20, fat: 1.2, components: ["1/2 cup Cherupayar curry", "black coffee/tea (no sugar)"] },
            { name: "Sambar & Coconut Chutney", calories: 130, protein: 4.0, carbs: 17, fat: 5.0, components: ["1/2 cup Vegetable Sambar", "1 tbsp Coconut-Mint Chutney", "green tea"] },
            { name: "Veg Stew (light coconut milk)", calories: 120, protein: 2.5, carbs: 13, fat: 6.0, components: ["3/4 cup Vegetable Stew", "black coffee"] },
            { name: "Kadala (Black Chickpea) Curry", calories: 140, protein: 8.0, carbs: 22, fat: 2.2, components: ["1/2 cup Kadala curry", "black tea"] }
        ],
        eggitarian: [
            { name: "Kerala Style Egg Roast", calories: 150, protein: 7.5, carbs: 8, fat: 10.0, components: ["1 Boiled Egg in onion-tomato roast gravy (minimal oil)", "black tea"] },
            { name: "Egg Curry (spiced gravy)", calories: 145, protein: 7.2, carbs: 6, fat: 10.0, components: ["1 Egg in Malabar style thin gravy", "black coffee"] },
            { name: "Boiled Eggs & Sautéed Spinach", calories: 130, protein: 12.0, carbs: 3, fat: 8.0, components: ["2 Egg whites + 1 Whole egg (boiled)", "1/2 cup sautéed local spinach (Cheera)"] },
            { name: "Egg Podimas (Scrambled)", calories: 110, protein: 9.0, carbs: 2.5, fat: 7.5, components: ["1 Whole egg + 1 Egg white scrambled with curry leaves & onions"] }
        ],
        "non-veg": [
            { name: "Malabar Chicken Stew (breast meat)", calories: 180, protein: 16.0, carbs: 7, fat: 9.5, components: ["1 cup Chicken breast stew cooked in light coconut milk", "black tea"] },
            { name: "Kerala Chicken Curry (lean)", calories: 160, protein: 18.0, carbs: 5, fat: 7.0, components: ["100g Chicken breast pieces in local spice gravy", "black coffee"] },
            { name: "Meen Pathiri Curry (Fish Curry)", calories: 120, protein: 15.0, carbs: 4, fat: 5.0, components: ["80g Ayala (Mackerel) in Kudampuli/tamarind gravy", "green tea"] }
        ]
    },
    lunch: {
        vegetarian: [
            { name: "Parippu (Moong Dal) & Cabbage Thoran", calories: 170, protein: 8.5, carbs: 22, fat: 5.5, components: ["1/2 cup Parippu curry", "1/2 cup Cabbage Thoran (minimal coconut)", "1/2 cup spiced buttermilk (Sambharam)"] },
            { name: "Sambar, Curd & Beans Thoran", calories: 180, protein: 7.0, carbs: 23, fat: 6.8, components: ["1/2 cup Sambar", "1/2 cup Beans Thoran", "1/2 cup low fat Curd"] },
            { name: "Erissery & Kovalakkai Mezhukkupuratti", calories: 160, protein: 5.0, carbs: 25, fat: 4.8, components: ["1/2 cup Pumpkin & Red beans Erissery", "1/2 cup Ivy Gourd (Kovalakkai) stir-fry"] },
            { name: "Dal Fry & Bhindi Mezhukkupuratti", calories: 170, protein: 8.0, carbs: 20, fat: 6.5, components: ["1/2 cup yellow dal fry", "1/2 cup Okra (Vendakka) stir-fry"] }
        ],
        eggitarian: [
            { name: "Egg Podimas & Sambar", calories: 200, protein: 11.5, carbs: 12, fat: 12.0, components: ["Scrambled eggs (1 whole + 1 white)", "1/2 cup Sambar", "1/2 cup Ivy Gourd Thoran"] },
            { name: "Egg Roast & Cheera Thoran", calories: 210, protein: 9.5, carbs: 14, fat: 14.0, components: ["1 Egg Roast", "1/2 cup Spinach Thoran", "1/2 cup spiced buttermilk"] }
        ],
        "non-veg": [
            { name: "Kerala Fish Curry & Cabbage Thoran", calories: 190, protein: 20.0, carbs: 8, fat: 8.8, components: ["1 piece Ayala/Sardine in Kudampuli coconut-free gravy", "1/2 cup Cabbage Thoran", "1/2 cup spiced buttermilk (Sambharam)"] },
            { name: "Chicken Curry & Beans Thoran", calories: 230, protein: 24.0, carbs: 9, fat: 10.5, components: ["100g Chicken breast curry (low oil)", "1/2 cup Beans Thoran", "Cucumber Onion Salad"] },
            { name: "Fish Pollichathu & Cheera Thoran", calories: 210, protein: 22.0, carbs: 7, fat: 10.0, components: ["Tilapia/Karimeen fillet baked in banana leaf (1 tsp oil)", "1/2 cup Spinach Thoran"] },
            { name: "Chicken Pepper Roast & Salad", calories: 220, protein: 26.0, carbs: 5, fat: 9.0, components: ["100g Dry Chicken Pepper Roast (breast meat)", "1 cup fresh cucumber, tomato & onion salad"] }
        ]
    },
    dinner: {
        vegetarian: [
            { name: "Cherupayar Thoran & Chammanthi", calories: 160, protein: 8.0, carbs: 22, fat: 4.5, components: ["1/2 cup dry Green Gram (Cherupayar)", "1 tbsp mint-coconut Chammanthi", "1 roasted Papad (not fried)"] },
            { name: "Paneer Bhurji Kerala Style", calories: 220, protein: 13.0, carbs: 5, fat: 16.0, components: ["80g scrambled paneer with curry leaves, ginger & green chillies", "Tomato cucumber salad"] },
            { name: "Kadala Thoran & Moru Curry", calories: 170, protein: 8.5, carbs: 24, fat: 4.0, components: ["1/2 cup boiled Black Chickpea Thoran", "1/2 cup warm Moru (buttermilk) curry"] },
            { name: "Vegetable Kurma (light)", calories: 120, protein: 3.0, carbs: 12, fat: 7.0, components: ["1 cup mixed vegetable kurma cooked in light coconut milk"] }
        ],
        eggitarian: [
            { name: "Egg Podimas & Cucumber Salad", calories: 140, protein: 10.5, carbs: 4, fat: 9.0, components: ["Scrambled eggs (1 whole + 1 white)", "1 cup cucumber salad with lemon-pepper dressing"] },
            { name: "Egg Roast & Tomato Chutney", calories: 160, protein: 8.0, carbs: 10, fat: 10.5, components: ["1 Egg Roast", "1 tbsp spicy tomato chutney"] }
        ],
        "non-veg": [
            { name: "Tawa Grilled Fish & Salad", calories: 160, protein: 22.0, carbs: 3, fat: 7.0, components: ["120g Fish fillet marinated in ginger-chili-turmeric and pan-seared (1 tsp oil)", "1 cup mixed green salad"] },
            { name: "Chicken Pepper Fry & Broccoli", calories: 180, protein: 25.0, carbs: 4, fat: 8.0, components: ["100g pan-tossed dry Chicken Pepper breast", "1/2 cup steamed local greens or broccoli"] },
            { name: "Kozhi Kurumulaku Soup & Toast", calories: 160, protein: 18.0, carbs: 10, fat: 5.0, components: ["1.5 cups Kerala style Chicken Clear Soup with shredded chicken, ginger & black pepper"] },
            { name: "Tawa Fish & Cheera Thoran", calories: 190, protein: 20.0, carbs: 6, fat: 9.5, components: ["1 piece pan-grilled fish (minimal oil)", "1/2 cup Spinach Thoran"] }
        ]
    }
};

// Snack Database (for calorie targets above 1500 kcal)
const SNACKS_DATABASE = [
    { name: "Kachiya Moru (Sambharam) & Roasted Peanuts", calories: 170, protein: 7.0, carbs: 6, fat: 14, components: ["1 glass spiced butter milk (Sambharam)", "30g (handful) dry-roasted unsalted peanuts"] },
    { name: "Boiled Green Gram (Cherupayar)", calories: 110, protein: 7.0, carbs: 20, fat: 0.5, components: ["1/2 cup boiled Cherupayar with a pinch of salt & black pepper", "Black tea"] },
    { name: "Raw Almonds & Green Tea", calories: 120, protein: 4.5, carbs: 4, fat: 10, components: ["15 raw almonds (soaked and peeled)", "1 cup green tea (no sugar)"] },
    { name: "Boiled Kadala (Chickpeas)", calories: 130, protein: 7.5, carbs: 21, fat: 1.5, components: ["1/2 cup boiled black chickpeas", "Black coffee"] },
    { name: "Kozhukattai (Steamed dumpling - low sweet)", calories: 140, protein: 2.5, carbs: 28, fat: 2, components: ["1 small steamed rice dumpling filled with grated coconut & cardamoms"] }
];

// Helper to shuffle array (used for variety in meal plans)
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Days of the week
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// ==========================================
// 2. CALORIE ENGINE & MATICS
// ==========================================

// Mifflin-St Jeor formula
function calculateBMR(gender, age, weight, height) {
    if (gender === "male") {
        return (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        return (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }
}

function calculateBMI(weight, height) {
    const heightInMeters = height / 100;
    return weight / (heightInMeters * heightInMeters);
}

function getBMICategory(bmi) {
    if (bmi < 18.5) return { category: "Underweight", color: "var(--secondary)" };
    if (bmi < 25) return { category: "Healthy Weight", color: "var(--primary)" };
    if (bmi < 30) return { category: "Overweight", color: "var(--secondary)" };
    return { category: "Obese", color: "var(--danger)" };
}

// ==========================================
// 3. MEAL GENERATOR ENGINE
// ==========================================

// This function scales the starch component of a meal to meet the target calories,
// then sums up the macros for a complete meal object.
function scaleAndBuildMeal(mealType, preference, starchKey, proteinSideIndex, targetMealCalories) {
    // 1. Fetch components
    const starchBase = STARCH_DATABASE[starchKey];
    
    // Choose the list based on meal type and preference
    const sideOptions = PROTEIN_SIDES_DATABASE[mealType][preference];
    // If the index is out of bounds, wrap around
    const sideBase = sideOptions[proteinSideIndex % sideOptions.length];
    
    // 2. Calorie math
    const sideCalories = sideBase.calories;
    const remainingCaloriesNeeded = targetMealCalories - sideCalories;
    
    // Starch scaling
    let starchScaleFactor = remainingCaloriesNeeded / starchBase.calories;
    // Set boundaries for scaling (can't have negative starch or ridiculously huge starch portions)
    if (starchScaleFactor < 0.2) starchScaleFactor = 0.2;
    if (starchScaleFactor > 3.0) starchScaleFactor = 3.0;
    
    // 3. Compute final meal nutrition
    const mealCalories = Math.round(sideCalories + (starchBase.calories * starchScaleFactor));
    const mealProtein = (sideBase.protein + (starchBase.protein * starchScaleFactor)).toFixed(1);
    const mealCarbs = (sideBase.carbs + (starchBase.carbs * starchScaleFactor)).toFixed(1);
    const mealFat = (sideBase.fat + (starchBase.fat * starchScaleFactor)).toFixed(1);
    
    // Format portions nicely (e.g. 1.3 pieces -> 1.5 pieces or rounded)
    let formattedStarchPortion = "";
    const scaledQty = starchScaleFactor;
    if (starchBase.unit === "piece" || starchBase.unit.includes("piece")) {
        // Round to nearest 0.5 for real-world cooking
        const roundedQty = Math.max(0.5, Math.round(scaledQty * 2) / 2);
        formattedStarchPortion = `${roundedQty} ${roundedQty === 1 ? 'piece' : 'pieces'} of ${starchBase.name}`;
    } else {
        // Round to nearest 0.25 cup for rice/kanji
        const roundedQty = Math.max(0.25, Math.round(scaledQty * 4) / 4);
        formattedStarchPortion = `${roundedQty} ${roundedQty === 1 ? 'cup' : 'cups'} of ${starchBase.name}`;
    }
    
    // Combine meal descriptions
    const detailedComponents = [
        formattedStarchPortion,
        ...sideBase.components
    ];
    
    return {
        type: mealType,
        name: `${starchBase.name} with ${sideBase.name}`,
        sideName: sideBase.name,
        starchKey: starchKey,
        sideIndex: proteinSideIndex % sideOptions.length,
        components: detailedComponents,
        calories: mealCalories,
        protein: parseFloat(mealProtein),
        carbs: parseFloat(mealCarbs),
        fat: parseFloat(mealFat)
    };
}

// Generate the full 7-day plan
function generateDietPlan(profile) {
    const bmr = calculateBMR(profile.gender, profile.age, profile.weight, profile.height);
    const tdee = Math.round(bmr * parseFloat(profile.activity));
    
    // Calculate raw target calories
    const deficit = parseInt(profile.speed);
    let targetCalories = tdee - deficit;
    
    // Check safety floor
    let isCapped = false;
    const calorieFloor = profile.gender === "female" ? 1200 : 1500;
    if (targetCalories < calorieFloor) {
        targetCalories = calorieFloor;
        isCapped = true;
    }
    
    // Hydration math: ~35ml per kg, adjusted upwards slightly for physical activity
    const activityAdjustment = (parseFloat(profile.activity) - 1.2) * 1.5; // add up to 1L
    const waterLiters = ((profile.weight * 0.033) + activityAdjustment).toFixed(1);
    
    // Distribute calories.
    // If target calories > 1500, we budget 10% for an afternoon snack to aid satiety.
    let hasSnack = targetCalories > 1500;
    let snackCalories = 0;
    let mainCalorieBudget = targetCalories;
    
    if (hasSnack) {
        snackCalories = Math.round(targetCalories * 0.1);
        mainCalorieBudget = targetCalories - snackCalories;
    }
    
    const breakfastBudget = Math.round(mainCalorieBudget * 0.3);
    const lunchBudget = Math.round(mainCalorieBudget * 0.4);
    const dinnerBudget = Math.round(mainCalorieBudget * 0.3);
    
    // Create mapping of starch for variety
    const breakfastStarches = ["puttu", "idli", "appam", "idiyappam", "wheatDosa"];
    const lunchStarches = ["mattaRice", "brokenWheatRice", "chapathi"];
    const dinnerStarches = ["brokenWheatKanji", "chapathi", "oatsKanji", "ragiKanji"];
    
    const weeklySchedule = [];
    
    for (let dayIndex = 0; dayIndex < 7; dayIndex++) {
        // Rotate starches so every day has different combinations
        const bStarch = breakfastStarches[dayIndex % breakfastStarches.length];
        const lStarch = lunchStarches[dayIndex % lunchStarches.length];
        const dStarch = dinnerStarches[dayIndex % dinnerStarches.length];
        
        // Build individual meals
        const breakfast = scaleAndBuildMeal("breakfast", profile.preference, bStarch, dayIndex, breakfastBudget);
        const lunch = scaleAndBuildMeal("lunch", profile.preference, lStarch, dayIndex, lunchBudget);
        const dinner = scaleAndBuildMeal("dinner", profile.preference, dStarch, dayIndex, dinnerBudget);
        
        let snack = null;
        if (hasSnack) {
            // Get snack based on index
            const baseSnack = SNACKS_DATABASE[dayIndex % SNACKS_DATABASE.length];
            snack = {
                type: "snack",
                name: baseSnack.name,
                components: baseSnack.components,
                calories: baseSnack.calories,
                protein: baseSnack.protein,
                carbs: baseSnack.carbs,
                fat: baseSnack.fat
            };
        }
        
        // Total day metrics
        const totalDayCalories = breakfast.calories + lunch.calories + dinner.calories + (snack ? snack.calories : 0);
        const totalDayProtein = (breakfast.protein + lunch.protein + dinner.protein + (snack ? snack.protein : 0)).toFixed(1);
        const totalDayCarbs = (breakfast.carbs + lunch.carbs + dinner.carbs + (snack ? snack.carbs : 0)).toFixed(1);
        const totalDayFat = (breakfast.fat + lunch.fat + dinner.fat + (snack ? snack.fat : 0)).toFixed(1);
        
        weeklySchedule.push({
            dayName: DAYS[dayIndex],
            meals: { breakfast, lunch, dinner, snack },
            nutrition: {
                calories: totalDayCalories,
                protein: parseFloat(totalDayProtein),
                carbs: parseFloat(totalDayCarbs),
                fat: parseFloat(totalDayFat)
            }
        });
    }
    
    const bmi = calculateBMI(profile.weight, profile.height);
    
    return {
        maintenanceCalories: tdee,
        targetCalories: targetCalories,
        waterLiters: parseFloat(waterLiters),
        bmi: parseFloat(bmi.toFixed(1)),
        bmiDetails: getBMICategory(bmi),
        isCalorieCapped: isCapped,
        calorieFloorValue: calorieFloor,
        schedule: weeklySchedule
    };
}

// ==========================================
// 4. APP STATE MANAGEMENT
// ==========================================

const State = {
    profile: {
        gender: "male",
        age: "",
        weight: "",
        height: "",
        preference: "non-veg",
        activity: "1.2",
        speed: "500"
    },
    currentPlan: null,
    activeDayIndex: 0 // Monday
};

// ==========================================
// 5. UI CONTROLLERS & RENDERERS
// ==========================================

// Populate Form from URL Query or LocalStorage
function initAppState() {
    const urlParams = new URLSearchParams(window.location.search);
    const hasUrlParams = urlParams.has("age") && urlParams.has("weight");
    
    let savedProfile = null;
    try {
        savedProfile = JSON.parse(localStorage.getItem("fat_loss_kerala_profile"));
    } catch(e) {
        console.error("Error reading localStorage", e);
    }
    
    // 1. Theme restoration
    const savedTheme = localStorage.getItem("theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", savedTheme);
    
    // 2. Form state restore (URL takes precedence, then localstorage)
    let activeProfile = State.profile;
    
    if (hasUrlParams) {
        activeProfile = {
            gender: urlParams.get("gender") || "male",
            age: urlParams.get("age") || "",
            weight: urlParams.get("weight") || "",
            height: urlParams.get("height") || "",
            preference: urlParams.get("preference") || "non-veg",
            activity: urlParams.get("activity") || "1.2",
            speed: urlParams.get("speed") || "500"
        };
    } else if (savedProfile) {
        activeProfile = savedProfile;
    }
    
    State.profile = activeProfile;
    applyProfileToForm();
    
    // If URL contains params, trigger generator immediately
    if (hasUrlParams) {
        triggerGeneration();
    }
}

function applyProfileToForm() {
    const form = document.getElementById("diet-form");
    if (!form) return;
    
    // Gender
    const maleInput = form.querySelector('input[name="gender"][value="male"]');
    const femaleInput = form.querySelector('input[name="gender"][value="female"]');
    const maleLabel = document.getElementById("gender-male-label");
    const femaleLabel = document.getElementById("gender-female-label");
    
    if (State.profile.gender === "female") {
        femaleInput.checked = true;
        femaleLabel.classList.add("active");
        maleLabel.classList.remove("active");
    } else {
        maleInput.checked = true;
        maleLabel.classList.add("active");
        femaleLabel.classList.remove("active");
    }
    
    // Numerical Inputs
    document.getElementById("age").value = State.profile.age;
    document.getElementById("weight").value = State.profile.weight;
    document.getElementById("height").value = State.profile.height;
    
    // Preferences
    const prefInputs = form.querySelectorAll('input[name="preference"]');
    const labelIdMap = {
        "vegetarian": "pref-veg-label",
        "eggitarian": "pref-eggitarian-label",
        "non-veg": "pref-nonveg-label"
    };
    prefInputs.forEach(input => {
        const labelId = labelIdMap[input.value];
        const label = document.getElementById(labelId);
        if (input.value === State.profile.preference) {
            input.checked = true;
            if (label) label.classList.add("active");
        } else {
            if (label) label.classList.remove("active");
        }
    });
    
    // Activity level cards
    const actInputs = form.querySelectorAll('input[name="activity"]');
    actInputs.forEach(input => {
        const card = input.closest(".option-card");
        if (input.value === State.profile.activity) {
            input.checked = true;
            card.classList.add("active");
        } else {
            card.classList.remove("active");
        }
    });
    
    // Loss speed cards
    const speedInputs = form.querySelectorAll('input[name="speed"]');
    speedInputs.forEach(input => {
        const card = input.closest(".option-card");
        if (input.value === State.profile.speed) {
            input.checked = true;
            card.classList.add("active");
        } else {
            card.classList.remove("active");
        }
    });
}

function updateProfileFromForm() {
    const form = document.getElementById("diet-form");
    
    State.profile.gender = form.querySelector('input[name="gender"]:checked').value;
    State.profile.age = parseInt(document.getElementById("age").value);
    State.profile.weight = parseFloat(document.getElementById("weight").value);
    State.profile.height = parseInt(document.getElementById("height").value);
    State.profile.preference = form.querySelector('input[name="preference"]:checked').value;
    State.profile.activity = form.querySelector('input[name="activity"]:checked').value;
    State.profile.speed = form.querySelector('input[name="speed"]:checked').value;
    
    // Save to local storage
    localStorage.setItem("fat_loss_kerala_profile", JSON.stringify(State.profile));
}

function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });
    document.getElementById(screenId).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function triggerGeneration() {
    showScreen("loading-screen");
    
    // Artificial small delay for aesthetic load effect
    setTimeout(() => {
        try {
            State.currentPlan = generateDietPlan(State.profile);
            renderResults();
            showScreen("results-screen");
        } catch (e) {
            console.error("Error generating plan: ", e);
            alert("Please double check that all inputs are filled correctly.");
            showScreen("setup-screen");
        }
    }, 750);
}

// Render values into screen elements
function renderResults() {
    const plan = State.currentPlan;
    if (!plan) return;
    
    // 1. Bind Stats Dashboard values
    document.getElementById("res-target-calories").innerText = `${plan.targetCalories} kcal`;
    document.getElementById("res-maintenance-cal").innerText = `TDEE: ${plan.maintenanceCalories} kcal`;
    document.getElementById("res-water-intake").innerText = `${plan.waterLiters} Liters`;
    
    document.getElementById("res-bmi").innerText = plan.bmi;
    const bmiBadge = document.getElementById("res-bmi-status");
    bmiBadge.innerText = plan.bmiDetails.category;
    bmiBadge.style.color = plan.bmiDetails.color;
    
    const speedVal = parseInt(State.profile.speed);
    document.getElementById("res-loss-speed").innerText = `${(speedVal / 1000).toFixed(2)} kg/wk`;
    
    // 2. Toggle Safety Floor Warnings
    const safetyWarning = document.getElementById("calorie-floor-alert");
    const floorValue = document.getElementById("safety-floor-value");
    if (plan.isCalorieCapped) {
        floorValue.innerText = plan.calorieFloorValue;
        safetyWarning.style.display = "flex";
    } else {
        safetyWarning.style.display = "none";
    }
    
    // 3. Render 7-day schedule grid
    const weekTabs = document.getElementById("days-tabs-container");
    weekTabs.innerHTML = "";
    
    plan.schedule.forEach((day, index) => {
        const isActive = index === State.activeDayIndex ? "active" : "";
        
        // Formulate preview of meals
        const bName = day.meals.breakfast.starchKey;
        const lName = day.meals.lunch.sideName.split(" ")[0]; // Get first word
        const dName = day.meals.dinner.starchKey.replace("Kanji", "");
        
        const dayCard = document.createElement("div");
        dayCard.className = `day-card ${isActive}`;
        dayCard.setAttribute("data-day-index", index);
        dayCard.innerHTML = `
            <div class="day-header">
                <span class="day-name">${day.dayName.substring(0, 3)}</span>
                <span class="day-calories-badge">${day.nutrition.calories} Cal</span>
            </div>
            <div class="day-summary-meals">
                <div class="day-summary-item"><span>B:</span> ${STARCH_DATABASE[bName].name.split("/")[0]}</div>
                <div class="day-summary-item"><span>L:</span> ${day.meals.lunch.sideName}</div>
                <div class="day-summary-item"><span>D:</span> ${STARCH_DATABASE[day.meals.dinner.starchKey].name}</div>
            </div>
        `;
        
        dayCard.addEventListener("click", () => {
            State.activeDayIndex = index;
            // Update UI tabs state
            document.querySelectorAll(".day-card").forEach(c => c.classList.remove("active"));
            dayCard.classList.add("active");
            // Render active day details
            renderActiveDayDetails();
        });
        
        weekTabs.appendChild(dayCard);
    });
    
    // Render detail viewer and background prints
    renderActiveDayDetails();
    renderPrintableList();
}

function renderActiveDayDetails() {
    const plan = State.currentPlan;
    if (!plan) return;
    
    const day = plan.schedule[State.activeDayIndex];
    
    // Set Header
    document.getElementById("active-day-title").innerHTML = `${day.dayName} <span>Meals</span>`;
    document.getElementById("active-day-calories").innerText = `${day.nutrition.calories} kcal`;
    
    // Build meals container
    const mealsGrid = document.getElementById("active-day-meals");
    mealsGrid.innerHTML = "";
    
    // Breakfast, Lunch, Dinner list
    const mealKeys = ["breakfast", "lunch", "dinner"];
    if (day.meals.snack) mealKeys.push("snack");
    
    mealKeys.forEach(key => {
        const meal = day.meals[key];
        const block = document.createElement("div");
        block.className = "meal-block";
        
        const listItems = meal.components.map(item => `<li>${item}</li>`).join("");
        
        // Show Swap button only for main meals (breakfast, lunch, dinner)
        const canSwap = key !== "snack";
        const swapBtnHtml = canSwap ? `
            <button class="swap-btn" data-meal-type="${key}">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path>
                </svg>
                Swap Starch / Variety
            </button>
        ` : "";
        
        block.innerHTML = `
            <div class="meal-tag">
                <span class="tag-name">${key}</span>
                <span class="meal-calories">${meal.calories} kcal</span>
            </div>
            <h5 class="meal-title">${meal.name}</h5>
            <ul class="meal-components">
                ${listItems}
            </ul>
            <div class="meal-macros">
                <span class="macro-item">P: <span>${meal.protein}g</span></span>
                <span class="macro-item">C: <span>${meal.carbs}g</span></span>
                <span class="macro-item">F: <span>${meal.fat}g</span></span>
            </div>
            ${swapBtnHtml}
        `;
        
        // Swap Event Listener
        if (canSwap) {
            block.querySelector(".swap-btn").addEventListener("click", (e) => {
                triggerSingleMealSwap(key);
            });
        }
        
        mealsGrid.appendChild(block);
    });
}

// Randomly swop the starch item for a meal and recompute portions
function triggerSingleMealSwap(mealType) {
    const plan = State.currentPlan;
    if (!plan) return;
    
    const day = plan.schedule[State.activeDayIndex];
    const currentMeal = day.meals[mealType];
    
    // Choose starch list
    let starches = [];
    if (mealType === "breakfast") starches = ["puttu", "idli", "appam", "idiyappam", "wheatDosa"];
    else if (mealType === "lunch") starches = ["mattaRice", "brokenWheatRice", "chapathi"];
    else if (mealType === "dinner") starches = ["brokenWheatKanji", "chapathi", "oatsKanji", "ragiKanji"];
    
    // Filter out the current starch to guarantee a change
    const filteredStarches = starches.filter(s => s !== currentMeal.starchKey);
    const newStarch = filteredStarches[Math.floor(Math.random() * filteredStarches.length)];
    
    // Determine target budget for this specific meal
    // Calculate the base budget allocating to the meal
    const deficit = parseInt(State.profile.speed);
    let targetCalories = plan.maintenanceCalories - deficit;
    const calorieFloor = State.profile.gender === "female" ? 1200 : 1500;
    if (targetCalories < calorieFloor) targetCalories = calorieFloor;
    
    let mainCalorieBudget = targetCalories;
    if (targetCalories > 1500) {
        mainCalorieBudget = targetCalories - Math.round(targetCalories * 0.1);
    }
    
    let mealCalorieBudget = 0;
    if (mealType === "breakfast") mealCalorieBudget = Math.round(mainCalorieBudget * 0.3);
    else if (mealType === "lunch") mealCalorieBudget = Math.round(mainCalorieBudget * 0.4);
    else if (mealType === "dinner") mealCalorieBudget = Math.round(mainCalorieBudget * 0.3);
    
    // Get side options list
    const sideOptions = PROTEIN_SIDES_DATABASE[mealType][State.profile.preference];
    // Rotate to a different side recipe as well to offer a fully fresh meal!
    const newSideIndex = (currentMeal.sideIndex + 1) % sideOptions.length;
    
    // Build scaled meal
    const updatedMeal = scaleAndBuildMeal(mealType, State.profile.preference, newStarch, newSideIndex, mealCalorieBudget);
    
    // Update State
    day.meals[mealType] = updatedMeal;
    
    // Recompute day summary
    const snack = day.meals.snack;
    const totalDayCalories = day.meals.breakfast.calories + day.meals.lunch.calories + day.meals.dinner.calories + (snack ? snack.calories : 0);
    const totalDayProtein = (day.meals.breakfast.protein + day.meals.lunch.protein + day.meals.dinner.protein + (snack ? snack.protein : 0)).toFixed(1);
    const totalDayCarbs = (day.meals.breakfast.carbs + day.meals.lunch.carbs + day.meals.dinner.carbs + (snack ? snack.carbs : 0)).toFixed(1);
    const totalDayFat = (day.meals.breakfast.fat + day.meals.lunch.fat + day.meals.dinner.fat + (snack ? snack.fat : 0)).toFixed(1);
    
    day.nutrition.calories = totalDayCalories;
    day.nutrition.protein = parseFloat(totalDayProtein);
    day.nutrition.carbs = parseFloat(totalDayCarbs);
    day.nutrition.fat = parseFloat(totalDayFat);
    
    // Re-render UI
    renderResults();
}

// Generate full HTML elements in the printable hidden section
function renderPrintableList() {
    const plan = State.currentPlan;
    if (!plan) return;
    
    const printContainer = document.getElementById("printable-plan-list");
    printContainer.innerHTML = `
        <h2 style="font-family: 'Outfit', sans-serif; color: #0d5c3a; text-align: center; margin-bottom: 5px;">Your Kerala Style Fat Loss Diet Plan</h2>
        <p style="text-align: center; margin-bottom: 20px; font-size: 13px; color: #555;">
            Calculated Intake: <strong>${plan.targetCalories} kcal/day</strong> (TDEE: ${plan.maintenanceCalories} kcal) | 
            Water Target: <strong>${plan.waterLiters} Liters/day</strong> | 
            Diet Preference: <strong>${State.profile.preference.toUpperCase()}</strong>
        </p>
    `;
    
    plan.schedule.forEach(day => {
        const dayDiv = document.createElement("div");
        dayDiv.className = "printable-day-section";
        
        let mealsHtml = "";
        const mealKeys = ["breakfast", "lunch", "dinner"];
        if (day.meals.snack) mealKeys.push("snack");
        
        mealKeys.forEach(key => {
            const meal = day.meals[key];
            const listItems = meal.components.map(item => `<li>${item}</li>`).join("");
            mealsHtml += `
                <div class="meal-block">
                    <div class="meal-tag">
                        <span class="tag-name" style="color: #0d5c3a; font-weight: 700; font-size: 10px;">${key.toUpperCase()}</span>
                        <span class="meal-calories" style="font-weight: 700; color: #e67e22;">${meal.calories} kcal</span>
                    </div>
                    <h5 class="meal-title" style="margin-top: 5px; margin-bottom: 8px; font-size: 13px;">${meal.name}</h5>
                    <ul class="meal-components" style="padding-left: 0; list-style: none; margin-bottom: 10px; font-size: 11px;">
                        ${listItems}
                    </ul>
                    <div style="font-size: 9px; color: #666; border-top: 1px dashed #ddd; padding-top: 5px; display: flex; justify-content: space-between;">
                        <span>Protein: ${meal.protein}g</span>
                        <span>Carbs: ${meal.carbs}g</span>
                        <span>Fat: ${meal.fat}g</span>
                    </div>
                </div>
            `;
        });
        
        dayDiv.innerHTML = `
            <div class="printable-day-title">
                <span>${day.dayName}</span>
                <span style="font-size: 13px; font-weight: 600; color: #e67e22;">Day Total: ${day.nutrition.calories} kcal (P: ${day.nutrition.protein}g, C: ${day.nutrition.carbs}g, F: ${day.nutrition.fat}g)</span>
            </div>
            <div class="printable-meals-grid">
                ${mealsHtml}
            </div>
        `;
        
        printContainer.appendChild(dayDiv);
    });
}

// Generate query URL to easily share the plan configuration
function generateShareLink() {
    const url = new URL(window.location.origin + window.location.pathname);
    url.searchParams.set("gender", State.profile.gender);
    url.searchParams.set("age", State.profile.age);
    url.searchParams.set("weight", State.profile.weight);
    url.searchParams.set("height", State.profile.height);
    url.searchParams.set("preference", State.profile.preference);
    url.searchParams.set("activity", State.profile.activity);
    url.searchParams.set("speed", State.profile.speed);
    
    return url.toString();
}

// ==========================================
// 6. EVENT BINDINGS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initial State Sync
    initAppState();
    
    const form = document.getElementById("diet-form");
    
    // 2. Gender choices toggle
    const maleBtn = document.getElementById("gender-male-label");
    const femaleBtn = document.getElementById("gender-female-label");
    
    if (maleBtn && femaleBtn) {
        maleBtn.addEventListener("click", () => {
            maleBtn.classList.add("active");
            femaleBtn.classList.remove("active");
        });
        femaleBtn.addEventListener("click", () => {
            femaleBtn.classList.add("active");
            maleBtn.classList.remove("active");
        });
    }
    
    // 3. Food Preference choice chips toggle
    const prefVeg = document.getElementById("pref-veg-label");
    const prefEgg = document.getElementById("pref-eggitarian-label");
    const prefNonveg = document.getElementById("pref-nonveg-label");
    
    const prefLabels = [prefVeg, prefEgg, prefNonveg];
    prefLabels.forEach(label => {
        if (!label) return;
        label.addEventListener("click", () => {
            prefLabels.forEach(l => l.classList.remove("active"));
            label.classList.add("active");
        });
    });
    
    // 4. Option Cards selection triggers (Activity level & Speed)
    document.querySelectorAll(".option-cards .option-card, .activity-cards .option-card").forEach(card => {
        card.addEventListener("click", () => {
            // Find sibling cards
            const parent = card.parentElement;
            parent.querySelectorAll(".option-card").forEach(c => c.classList.remove("active"));
            card.classList.add("active");
            
            // Check the internal radio input
            const radio = card.querySelector('input[type="radio"]');
            if (radio) radio.checked = true;
        });
    });
    
    // 5. Dark Mode Switcher
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const currentTheme = document.documentElement.getAttribute("data-theme");
            const newTheme = currentTheme === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", newTheme);
            localStorage.setItem("theme", newTheme);
        });
    }
    
    // 6. Form Submission
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Basic Validations
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        
        updateProfileFromForm();
        triggerGeneration();
    });
    
    // 7. Results Screen navigation
    const editBtn = document.getElementById("btn-edit");
    if (editBtn) {
        editBtn.addEventListener("click", () => {
            showScreen("setup-screen");
        });
    }
    
    // 8. Print Handler
    const printBtn = document.getElementById("btn-print");
    if (printBtn) {
        printBtn.addEventListener("click", () => {
            window.print();
        });
    }
    
    // 9. Share Handler
    const shareBtn = document.getElementById("btn-share");
    if (shareBtn) {
        shareBtn.addEventListener("click", () => {
            const shareUrl = generateShareLink();
            
            // Try Web Share API first
            if (navigator.share) {
                navigator.share({
                    title: 'My Kerala Style Fat Loss Diet Plan',
                    text: 'Check out my personalized fat loss schedule powered by healthy Kerala food!',
                    url: shareUrl,
                }).catch(err => {
                    console.log("Error sharing", err);
                });
            } else {
                // Fallback: Copy to clipboard
                navigator.clipboard.writeText(shareUrl).then(() => {
                    alert("A sharing link has been copied to your clipboard! You can send this link or bookmark it to load your results directly.");
                }).catch(err => {
                    // Fail-safe alert
                    prompt("Copy your plan share link below:", shareUrl);
                });
            }
        });
    }
});

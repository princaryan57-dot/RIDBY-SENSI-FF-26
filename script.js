// Database containing Brands, Popular BD Models, and Custom Sensi Data
const phoneData = {
    "Xiaomi": {
        // Redmi Note Series
        "Redmi Note 13 / 13 Pro": { general: 95, redDot: 90, scope2x: 85, scope4x: 80, dpi: 450 },
        "Redmi Note 12 / 12 Pro": { general: 96, redDot: 92, scope2x: 88, scope4x: 82, dpi: 450 },
        "Redmi Note 11 / 11 Pro": { general: 98, redDot: 94, scope2x: 90, scope4x: 85, dpi: 430 },
        "Redmi Note 10 / 10 Pro / 10S": { general: 100, redDot: 95, scope2x: 90, scope4x: 85, dpi: 420 },
        "Redmi Note 9 / 9 Pro / 9S": { general: 100, redDot: 96, scope2x: 92, scope4x: 86, dpi: 410 },
        "Redmi Note 8 / 8 Pro": { general: 100, redDot: 98, scope2x: 94, scope4x: 88, dpi: 400 },
        "Redmi Note 7 / 7 Pro": { general: 100, redDot: 98, scope2x: 95, scope4x: 90, dpi: 400 },
        // Redmi Number Series
        "Redmi 13 / 13C": { general: 98, redDot: 94, scope2x: 88, scope4x: 84, dpi: 420 },
        "Redmi 12 / 12C": { general: 99, redDot: 95, scope2x: 90, scope4x: 85, dpi: 415 },
        "Redmi 10 / 10 Prime / 10A / 10C": { general: 100, redDot: 96, scope2x: 91, scope4x: 86, dpi: 410 },
        "Redmi 9 / 9A / 9C / 9 Power": { general: 100, redDot: 97, scope2x: 93, scope4x: 88, dpi: 400 },
        // POCO Series
        "POCO X6 / X6 Pro": { general: 90, redDot: 86, scope2x: 82, scope4x: 76, dpi: 490 },
        "POCO X5 / X5 Pro": { general: 93, redDot: 88, scope2x: 84, scope4x: 78, dpi: 470 },
        "POCO X3 Pro / X3 NFC": { general: 94, redDot: 89, scope2x: 85, scope4x: 80, dpi: 480 },
        "POCO M6 / M6 Pro": { general: 96, redDot: 91, scope2x: 86, scope4x: 81, dpi: 440 },
        "POCO M5 / M5s": { general: 97, redDot: 93, scope2x: 88, scope4x: 83, dpi: 430 },
        "POCO M3 / M3 Pro": { general: 99, redDot: 95, scope2x: 90, scope4x: 85, dpi: 420 },
        "POCO C65 / C55": { general: 100, redDot: 96, scope2x: 92, scope4x: 86, dpi: 410 },
        // Flagship
        "Xiaomi 13 / 13T / 14 Pro": { general: 88, redDot: 84, scope2x: 80, scope4x: 74, dpi: 500 }
    },
    "Samsung": {
        // Galaxy A Series
        "Galaxy A15 / A25": { general: 97, redDot: 93, scope2x: 88, scope4x: 83, dpi: 425 },
        "Galaxy A14 / A24": { general: 98, redDot: 94, scope2x: 89, scope4x: 84, dpi: 420 },
        "Galaxy A13 / A23": { general: 99, redDot: 95, scope2x: 90, scope4x: 85, dpi: 415 },
        "Galaxy A12 / A22": { general: 100, redDot: 96, scope2x: 92, scope4x: 87, dpi: 410 },
        "Galaxy A10 / A10s / A20 / A20s": { general: 100, redDot: 98, scope2x: 94, scope4x: 89, dpi: 400 },
        "Galaxy A34 / A54 / A55": { general: 94, redDot: 89, scope2x: 85, scope4x: 79, dpi: 450 },
        "Galaxy A32 / A52 / A52s / A72": { general: 96, redDot: 91, scope2x: 86, scope4x: 81, dpi: 440 },
        "Galaxy A31 / A51 / A71": { general: 98, redDot: 93, scope2x: 88, scope4x: 83, dpi: 430 },
        "Galaxy A03 / A04 / A05 / A05s": { general: 100, redDot: 97, scope2x: 93, scope4x: 88, dpi: 405 },
        // Galaxy M & F Series
        "Galaxy M14 / M34 / M54": { general: 95, redDot: 90, scope2x: 86, scope4x: 80, dpi: 440 },
        "Galaxy M12 / M21 / M31 / M51": { general: 98, redDot: 94, scope2x: 89, scope4x: 84, dpi: 420 },
        "Galaxy F14 / F23 / F54": { general: 96, redDot: 92, scope2x: 87, scope4x: 82, dpi: 435 },
        // S Series
        "Galaxy S20 FE / S21 FE": { general: 90, redDot: 85, scope2x: 80, scope4x: 75, dpi: 470 },
        "Galaxy S22 Ultra / S23 Ultra / S24 Ultra": { general: 85, redDot: 80, scope2x: 75, scope4x: 70, dpi: "Default" }
    },
    "Realme": {
        // C Series
        "Realme C67 / C55 / C53": { general: 98, redDot: 94, scope2x: 89, scope4x: 84, dpi: 420 },
        "Realme C35 / C33 / C30": { general: 99, redDot: 95, scope2x: 91, scope4x: 86, dpi: 410 },
        "Realme C25 / C25s / C21 / C21Y": { general: 100, redDot: 96, scope2x: 92, scope4x: 87, dpi: 400 },
        "Realme C11 / C12 / C15 / C3": { general: 100, redDot: 97, scope2x: 93, scope4x: 88, dpi: 400 },
        "Realme C65 / C63": { general: 98, redDot: 93, scope2x: 88, scope4x: 83, dpi: 420 },
        // Number Series
        "Realme 12 / 12 Pro / 12 Pro+": { general: 92, redDot: 88, scope2x: 83, scope4x: 78, dpi: 460 },
        "Realme 11 / 11 Pro / 11x": { general: 94, redDot: 89, scope2x: 85, scope4x: 80, dpi: 450 },
        "Realme 9 / 9 Pro / 9i": { general: 96, redDot: 91, scope2x: 87, scope4x: 82, dpi: 435 },
        "Realme 8 / 8 Pro / 8i": { general: 97, redDot: 92, scope2x: 88, scope4x: 83, dpi: 430 },
        "Realme 7 / 7 Pro / 7i / 6 / 5i": { general: 99, redDot: 95, scope2x: 90, scope4x: 85, dpi: 420 },
        // GT Series
        "Realme GT Master Edition / GT Neo 3 / Neo 5": { general: 89, redDot: 84, scope2x: 79, scope4x: 74, dpi: 480 }
    },
    "Infinix": {
        // Hot Series
        "Infinix Hot 40 / Hot 40 Pro / Hot 40i": { general: 97, redDot: 93, scope2x: 88, scope4x: 83, dpi: 430 },
        "Infinix Hot 30 / Hot 30i": { general: 98, redDot: 94, scope2x: 89, scope4x: 84, dpi: 420 },
        "Infinix Hot 20 / Hot 20 Play / Hot 20i": { general: 99, redDot: 95, scope2x: 90, scope4x: 85, dpi: 410 },
        "Infinix Hot 12 / Hot 12 Play / Hot 11 / Hot 10": { general: 100, redDot: 96, scope2x: 92, scope4x: 87, dpi: 400 },
        "Infinix Hot 9 / Hot 9 Play / Hot 8": { general: 100, redDot: 98, scope2x: 94, scope4x: 89, dpi: 400 },
        // Note Series
        "Infinix Note 40 / Note 40 Pro": { general: 93, redDot: 88, scope2x: 84, scope4x: 78, dpi: 460 },
        "Infinix Note 30 / Note 30 Pro / Note 30 VIP": { general: 94, redDot: 89, scope2x: 85, scope4x: 80, dpi: 450 },
        "Infinix Note 12 / Note 12 G96 / Note 12 Pro": { general: 96, redDot: 91, scope2x: 86, scope4x: 81, dpi: 440 },
        "Infinix Note 11 / Note 11 Pro / Note 10 Pro": { general: 97, redDot: 92, scope2x: 87, scope4x: 82, dpi: 430 },
        // Smart Series
        "Infinix Smart 8 / Smart 8 Plus / Smart 7": { general: 100, redDot: 97, scope2x: 93, scope4x: 88, dpi: 400 },
        "Infinix Smart 6 / Smart 5 / Smart 4": { general: 100, redDot: 99, scope2x: 95, scope4x: 90, dpi: 400 },
        // GT Series
        "Infinix GT 10 Pro / GT 20 Pro": { general: 90, redDot: 85, scope2x: 80, scope4x: 75, dpi: 480 }
    },
    "TECNO": {
        // Spark Series
        "TECNO Spark 20 / Spark 20 Pro / Spark 20 Pro+": { general: 97, redDot: 93, scope2x: 88, scope4x: 83, dpi: 430 },
        "TECNO Spark 10 / Spark 10 Pro / Spark 10C": { general: 98, redDot: 94, scope2x: 89, scope4x: 84, dpi: 420 },
        "TECNO Spark 9 / Spark 9 Pro / Spark 8 Pro": { general: 99, redDot: 95, scope2x: 90, scope4x: 85, dpi: 410 },
        "TECNO Spark 7 / Spark 7 Pro / Spark 6": { general: 100, redDot: 97, scope2x: 92, scope4x: 87, dpi: 400 },
        "TECNO Spark Go 2024 / Go 2023": { general: 100, redDot: 98, scope2x: 94, scope4x: 89, dpi: 400 },
        // Camon Series
        "TECNO Camon 30 / Camon 30 Pro": { general: 93, redDot: 88, scope2x: 84, scope4x: 78, dpi: 460 },
        "TECNO Camon 20 / Camon 20 Pro": { general: 95, redDot: 90, scope2x: 86, scope4x: 80, dpi: 440 },
        "TECNO Camon 19 / Camon 19 Pro / Camon 18": { general: 96, redDot: 91, scope2x: 87, scope4x: 81, dpi: 430 },
        // Pova Series
        "TECNO Pova 5 / Pova 5 Pro": { general: 92, redDot: 87, scope2x: 83, scope4x: 77, dpi: 470 },
        "TECNO Pova 4 / Pova 4 Pro / Pova 3": { general: 94, redDot: 89, scope2x: 85, scope4x: 79, dpi: 450 },
        "TECNO Pova 2 / Pova Neo": { general: 96, redDot: 92, scope2x: 87, scope4x: 82, dpi: 430 }
    },
    "Vivo": {
        // Y Series
        "Vivo Y27 / Y27s / Y36 / Y17s": { general: 98, redDot: 94, scope2x: 89, scope4x: 84, dpi: 420 },
        "Vivo Y22 / Y35 / Y16 / Y02": { general: 99, redDot: 95, scope2x: 90, scope4x: 85, dpi: 410 },
        "Vivo Y21 / Y21T / Y33s / Y20": { general: 100, redDot: 96, scope2x: 91, scope4x: 86, dpi: 400 },
        "Vivo Y12 / Y12s / Y15 / Y91 / Y11": { general: 100, redDot: 98, scope2x: 93, scope4x: 88, dpi: 400 },
        "Vivo Y18 / Y28": { general: 98, redDot: 94, scope2x: 89, scope4x: 84, dpi: 420 },
        // V Series
        "Vivo V30 / V30 Lite / V30 Pro": { general: 91, redDot: 86, scope2x: 82, scope4x: 76, dpi: 470 },
        "Vivo V29 / V29e / V27 / V27e": { general: 93, redDot: 88, scope2x: 84, scope4x: 78, dpi: 450 },
        "Vivo V25 / V25e / V23 / V21": { general: 95, redDot: 90, scope2x: 86, scope4x: 80, dpi: 440 },
        "Vivo V20 / V19 / V15 Pro": { general: 97, redDot: 92, scope2x: 88, scope4x: 82, dpi: 430 },
        // iQOO Series
        "iQOO Z7 / Z7x / Z9 / Z9x": { general: 92, redDot: 87, scope2x: 83, scope4x: 77, dpi: 460 },
        "iQOO Neo 7 / Neo 9 Pro": { general: 88, redDot: 83, scope2x: 78, scope4x: 72, dpi: 490 }
    },
    "Motorola": {
        "Moto G24 / G34 / G54 / G84": { general: 95, redDot: 90, scope2x: 86, scope4x: 80, dpi: 440 },
        "Moto G22 / G31 / G32 / G52": { general: 97, redDot: 93, scope2x: 88, scope4x: 83, dpi: 425 },
        "Moto G10 / G30 / G60": { general: 98, redDot: 94, scope2x: 89, scope4x: 84, dpi: 420 },
        "Moto Edge 40 / Edge 40 Neo / Edge 50 Pro": { general: 90, redDot: 85, scope2x: 80, scope4x: 75, dpi: 480 },
        "Moto E13 / E22 / E32": { general: 100, redDot: 96, scope2x: 91, scope4x: 86, dpi: 400 }
    },
    "iPhone": {
        "iPhone 6 / 6s / 7 / 8 Plus": { general: 100, redDot: 100, scope2x: 98, scope4x: 95, dpi: "Default" },
        "iPhone X / XR / XS Max": { general: 100, redDot: 98, scope2x: 95, scope4x: 90, dpi: "Default" },
        "iPhone 11 / 11 Pro / 11 Pro Max": { general: 100, redDot: 98, scope2x: 94, scope4x: 89, dpi: "Default" },
        "iPhone 12 / 12 Mini / 12 Pro Max": { general: 99, redDot: 96, scope2x: 92, scope4x: 87, dpi: "Default" },
        "iPhone 13 / 13 Mini / 13 Pro Max": { general: 98, redDot: 95, scope2x: 90, scope4x: 85, dpi: "Default" },
        "iPhone 14 / 14 Plus / 14 Pro Max": { general: 97, redDot: 94, scope2x: 89, scope4x: 84, dpi: "Default" },
        "iPhone 15 / 15 Plus / 15 Pro Max": { general: 96, redDot: 93, scope2x: 88, scope4x: 83, dpi: "Default" }
    }
};

// Populate Models based on Selected Brand
function loadModels() {
    const brandSelect = document.getElementById('brandSelect');
    const modelSelect = document.getElementById('modelSelect');
    const selectedBrand = brandSelect.value;

    // Reset Model dropdown
    modelSelect.innerHTML = '<option value="">-- Select Model --</option>';

    if (selectedBrand && phoneData[selectedBrand]) {
        for (let model in phoneData[selectedBrand]) {
            let option = document.createElement('option');
            option.value = model;
            option.textContent = model;
            modelSelect.appendChild(option);
        }
    }
}

// Show Sensitivity Result
function getSensi() {
    const brand = document.getElementById('brandSelect').value;
    const model = document.getElementById('modelSelect').value;
    const resultDiv = document.getElementById('result');

    if (!brand || !model) {
        alert("দয়া করে ব্র্যান্ড এবং মডেল উভয়ই সিলেক্ট করুন!");
        return;
    }

    const data = phoneData[brand][model];

    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `
        <p><strong>Brand:</strong> ${brand}</p>
        <p><strong>Model:</strong> ${model}</p>
        <hr style="border-color:#334155; margin: 10px 0;">
        <p>🔴 <strong>General:</strong> ${data.general}</p>
        <p>🔴 <strong>Red Dot:</strong> ${data.redDot}</p>
        <p>🔴 <strong>2x Scope:</strong> ${data.scope2x}</p>
        <p>🔴 <strong>4x Scope:</strong> ${data.scope4x}</p>
        <p>⚡ <strong>Best DPI:</strong> ${data.dpi}</p>
    `;
}
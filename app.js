// Data Dummy Bahan Baku Dasar (Nilai nutrisi per 100 gram)
// Sumber data simulasi
const DB_INGREDIENTS = [
    // Tepung & Pati
    { id: 1, name: "Tepung Terigu Protein Sedang", energy: 364, protein: 10, fat: 1, carbs: 76, sugar: 0, sodium: 2 },
    { id: 2, name: "Tepung Terigu Protein Tinggi", energy: 360, protein: 13, fat: 1.5, carbs: 71, sugar: 0, sodium: 3 },
    { id: 3, name: "Tepung Terigu Protein Rendah", energy: 365, protein: 8, fat: 0.8, carbs: 79, sugar: 0, sodium: 2 },
    { id: 4, name: "Tepung Beras", energy: 366, protein: 6, fat: 1.4, carbs: 80, sugar: 0, sodium: 0 },
    { id: 5, name: "Tepung Ketan", energy: 360, protein: 7, fat: 1, carbs: 80, sugar: 0, sodium: 5 },
    { id: 6, name: "Tepung Maizena", energy: 381, protein: 0.3, fat: 0.1, carbs: 91, sugar: 0, sodium: 9 },
    { id: 7, name: "Tepung Tapioka / Kanji", energy: 358, protein: 0.2, fat: 0, carbs: 88, sugar: 0, sodium: 1 },
    { id: 8, name: "Tepung Sagu", energy: 355, protein: 0.2, fat: 0.2, carbs: 85, sugar: 0, sodium: 3 },
    { id: 9, name: "Tepung Almond", energy: 571, protein: 21, fat: 49, carbs: 21, sugar: 4, sodium: 0 },
    { id: 10, name: "Oatmeal / Havermut", energy: 389, protein: 16.9, fat: 6.9, carbs: 66, sugar: 0, sodium: 2 },

    // Gula & Pemanis
    { id: 11, name: "Gula Pasir", energy: 387, protein: 0, fat: 0, carbs: 100, sugar: 100, sodium: 1 },
    { id: 12, name: "Gula Halus", energy: 389, protein: 0, fat: 0, carbs: 99, sugar: 95, sodium: 2 },
    { id: 13, name: "Gula Merah / Aren", energy: 383, protein: 0.4, fat: 0.1, carbs: 98, sugar: 96, sodium: 39 },
    { id: 14, name: "Gula Palem", energy: 375, protein: 0.8, fat: 0, carbs: 96, sugar: 90, sodium: 40 },
    { id: 15, name: "Madu", energy: 304, protein: 0.3, fat: 0, carbs: 82, sugar: 82, sodium: 4 },
    { id: 16, name: "Sirup Jagung (Corn Syrup)", energy: 286, protein: 0, fat: 0, carbs: 76, sugar: 76, sodium: 40 },
    { id: 17, name: "Sirup Mapel", energy: 260, protein: 0, fat: 0, carbs: 67, sugar: 60, sodium: 12 },
    { id: 18, name: "Stevia (Ekstrak Bubuk)", energy: 0, protein: 0, fat: 0, carbs: 0, sugar: 0, sodium: 0 },
    { id: 19, name: "Gula Batu", energy: 390, protein: 0, fat: 0, carbs: 99, sugar: 99, sodium: 1 },
    { id: 20, name: "Fruktosa Bubuk", energy: 368, protein: 0, fat: 0, carbs: 100, sugar: 100, sodium: 2 },

    // Susu & Olahannya
    { id: 21, name: "Susu Sapi Cair Segar", energy: 61, protein: 3.2, fat: 3.3, carbs: 4.8, sugar: 5, sodium: 43 },
    { id: 22, name: "Susu UHT Full Cream", energy: 61, protein: 3.2, fat: 3.5, carbs: 4.8, sugar: 5, sodium: 45 },
    { id: 23, name: "Susu Evaporasi", energy: 134, protein: 6.8, fat: 7.6, carbs: 10, sugar: 10, sodium: 106 },
    { id: 24, name: "Kental Manis (SKM)", energy: 321, protein: 7.9, fat: 8.7, carbs: 54, sugar: 54, sodium: 127 },
    { id: 25, name: "Susu Bubuk Full Cream", energy: 496, protein: 26, fat: 26, carbs: 38, sugar: 38, sodium: 371 },
    { id: 26, name: "Keju Cheddar", energy: 402, protein: 25, fat: 33, carbs: 1.3, sugar: 0.5, sodium: 621 },
    { id: 27, name: "Keju Mozzarella", energy: 300, protein: 22, fat: 22, carbs: 2.2, sugar: 1, sodium: 627 },
    { id: 28, name: "Krim Kental (Whipping Cream)", energy: 340, protein: 2, fat: 36, carbs: 2.8, sugar: 2.8, sodium: 40 },
    { id: 29, name: "Yoghurt Plain", energy: 59, protein: 10, fat: 0.4, carbs: 3.6, sugar: 3.2, sodium: 36 },
    { id: 30, name: "Susu Kedelai Cair", energy: 54, protein: 3.3, fat: 1.8, carbs: 6, sugar: 4, sodium: 51 },

    // Lemak & Minyak
    { id: 31, name: "Mentega (Butter) Tawar", energy: 717, protein: 0.8, fat: 81, carbs: 0.1, sugar: 0.1, sodium: 11 },
    { id: 32, name: "Mentega Asin (Salted Butter)", energy: 717, protein: 0.8, fat: 81, carbs: 0.1, sugar: 0.1, sodium: 643 },
    { id: 33, name: "Margarin", energy: 717, protein: 0, fat: 81, carbs: 0.8, sugar: 0, sodium: 780 },
    { id: 34, name: "Mentega Putih (Shortening)", energy: 884, protein: 0, fat: 100, carbs: 0, sugar: 0, sodium: 0 },
    { id: 35, name: "Minyak Kelapa Sawit", energy: 884, protein: 0, fat: 100, carbs: 0, sugar: 0, sodium: 0 },
    { id: 36, name: "Minyak Kelapa murni (VCO)", energy: 862, protein: 0, fat: 100, carbs: 0, sugar: 0, sodium: 0 },
    { id: 37, name: "Minyak Zaitun (Olive Oil)", energy: 884, protein: 0, fat: 100, carbs: 0, sugar: 0, sodium: 2 },
    { id: 38, name: "Minyak Wijen", energy: 884, protein: 0, fat: 100, carbs: 0, sugar: 0, sodium: 0 },
    { id: 39, name: "Minyak Jagung", energy: 884, protein: 0, fat: 100, carbs: 0, sugar: 0, sodium: 0 },
    { id: 40, name: "Minyak Kacang Tanah", energy: 884, protein: 0, fat: 100, carbs: 0, sugar: 0, sodium: 0 },

    // Telur & Daging
    { id: 41, name: "Telur Ayam Utuh", energy: 155, protein: 13, fat: 11, carbs: 1.1, sugar: 1.1, sodium: 124 },
    { id: 42, name: "Putih Telur Ayam", energy: 52, protein: 11, fat: 0.2, carbs: 0.7, sugar: 0.7, sodium: 166 },
    { id: 43, name: "Kuning Telur Ayam", energy: 322, protein: 16, fat: 27, carbs: 3.6, sugar: 0.6, sodium: 48 },
    { id: 44, name: "Telur Bebek", energy: 185, protein: 13, fat: 14, carbs: 1.5, sugar: 0.9, sodium: 146 },
    { id: 45, name: "Telur Puyuh", energy: 158, protein: 13, fat: 11, carbs: 0.4, sugar: 0.4, sodium: 141 },
    { id: 46, name: "Daging Ayam Tanpa Kulit", energy: 165, protein: 31, fat: 3.6, carbs: 0, sugar: 0, sodium: 74 },
    { id: 47, name: "Daging Sapi Lemak Sedang", energy: 250, protein: 26, fat: 15, carbs: 0, sugar: 0, sodium: 72 },
    { id: 48, name: "Daging Kambing Lezat", energy: 234, protein: 25, fat: 14, carbs: 0, sugar: 0, sodium: 65 },
    { id: 49, name: "Ikan Tuna Mentah", energy: 130, protein: 29, fat: 0.6, carbs: 0, sugar: 0, sodium: 39 },
    { id: 50, name: "Udang Kupas Mentah", energy: 99, protein: 24, fat: 0.3, carbs: 0.2, sugar: 0, sodium: 111 },

    // Kacang-kacangan & Biji-bijian
    { id: 51, name: "Kacang Tanah Mentah", energy: 567, protein: 26, fat: 49, carbs: 16, sugar: 4.7, sodium: 18 },
    { id: 52, name: "Selai Kacang Murni", energy: 588, protein: 25, fat: 50, carbs: 20, sugar: 9, sodium: 17 },
    { id: 53, name: "Kacang Hijau Mentah", energy: 347, protein: 24, fat: 1.2, carbs: 63, sugar: 6.6, sodium: 15 },
    { id: 54, name: "Kacang Merah Mentah", energy: 333, protein: 24, fat: 0.8, carbs: 60, sugar: 2.2, sodium: 24 },
    { id: 55, name: "Kacang Kedelai Mentah", energy: 446, protein: 36, fat: 20, carbs: 30, sugar: 7, sodium: 2 },
    { id: 56, name: "Kacang Mete Mentah", energy: 553, protein: 18, fat: 44, carbs: 30, sugar: 6, sodium: 12 },
    { id: 57, name: "Biji Wijen", energy: 573, protein: 17, fat: 50, carbs: 23, sugar: 0.3, sodium: 11 },
    { id: 58, name: "Biji Bunga Matahari (Kuaci)", energy: 584, protein: 21, fat: 51, carbs: 20, sugar: 2.6, sodium: 9 },
    { id: 59, name: "Biji Chia (Chia Seed)", energy: 486, protein: 16.5, fat: 30.7, carbs: 42.1, sugar: 0, sodium: 16 },
    { id: 60, name: "Biji Selasih Mentah", energy: 56, protein: 2.5, fat: 1, carbs: 10, sugar: 2, sodium: 5 },

    // Buah-buahan
    { id: 61, name: "Pisang Ambon", energy: 89, protein: 1.1, fat: 0.3, carbs: 23, sugar: 12, sodium: 1 },
    { id: 62, name: "Apel Fuji", energy: 52, protein: 0.3, fat: 0.2, carbs: 14, sugar: 10, sodium: 1 },
    { id: 63, name: "Jeruk Manis", energy: 47, protein: 0.9, fat: 0.1, carbs: 12, sugar: 9, sodium: 0 },
    { id: 64, name: "Mangga Harum Manis", energy: 60, protein: 0.8, fat: 0.4, carbs: 15, sugar: 14, sodium: 1 },
    { id: 65, name: "Stroberi Segar", energy: 32, protein: 0.7, fat: 0.3, carbs: 7.7, sugar: 4.9, sodium: 1 },
    { id: 66, name: "Kismis (Raisins)", energy: 299, protein: 3.1, fat: 0.5, carbs: 79, sugar: 59, sodium: 11 },
    { id: 67, name: "Nanas Segar", energy: 50, protein: 0.5, fat: 0.1, carbs: 13, sugar: 10, sodium: 1 },
    { id: 68, name: "Semangka", energy: 30, protein: 0.6, fat: 0.2, carbs: 8, sugar: 6, sodium: 1 },
    { id: 69, name: "Pepaya Segar", energy: 43, protein: 0.5, fat: 0.3, carbs: 11, sugar: 8, sodium: 8 },
    { id: 70, name: "Alpukat", energy: 160, protein: 2, fat: 15, carbs: 8.5, sugar: 0.7, sodium: 7 },

    // Sayuran
    { id: 71, name: "Bayam Segar", energy: 23, protein: 2.9, fat: 0.4, carbs: 3.6, sugar: 0.4, sodium: 79 },
    { id: 72, name: "Kangkung Segar", energy: 19, protein: 2.6, fat: 0.2, carbs: 3.1, sugar: 0, sodium: 113 },
    { id: 73, name: "Wortel Segar", energy: 41, protein: 0.9, fat: 0.2, carbs: 10, sugar: 4.7, sodium: 69 },
    { id: 74, name: "Tomat", energy: 18, protein: 0.9, fat: 0.2, carbs: 3.9, sugar: 2.6, sodium: 5 },
    { id: 75, name: "Brokoli Hijau", energy: 34, protein: 2.8, fat: 0.4, carbs: 6.6, sugar: 1.7, sodium: 33 },
    { id: 76, name: "Bawang Merah Segar", energy: 40, protein: 1.1, fat: 0.1, carbs: 9.3, sugar: 4.2, sodium: 4 },
    { id: 77, name: "Bawang Putih Segar", energy: 149, protein: 6.4, fat: 0.5, carbs: 33, sugar: 1.1, sodium: 17 },
    { id: 78, name: "Kentang Rebus / Mentah", energy: 77, protein: 2, fat: 0.1, carbs: 17, sugar: 0.8, sodium: 6 },
    { id: 79, name: "Ubi Jalar Mentah", energy: 86, protein: 1.6, fat: 0.1, carbs: 20, sugar: 4.2, sodium: 55 },
    { id: 80, name: "Singkong (Ubi Kayu)", energy: 160, protein: 1.4, fat: 0.3, carbs: 38, sugar: 1.7, sodium: 14 },

    // Bumbu & Penyedap
    { id: 81, name: "Garam Dapur Halus", energy: 0, protein: 0, fat: 0, carbs: 0, sugar: 0, sodium: 38758 },
    { id: 82, name: "Garam Laut (Sea Salt)", energy: 0, protein: 0, fat: 0, carbs: 0, sugar: 0, sodium: 38000 },
    { id: 83, name: "Kaldu Ayam Bubuk", energy: 240, protein: 15, fat: 1, carbs: 36, sugar: 5, sodium: 23512 },
    { id: 84, name: "MSG / Micin", energy: 0, protein: 0, fat: 0, carbs: 0, sugar: 0, sodium: 12280 },
    { id: 85, name: "Kecap Manis", energy: 280, protein: 2.3, fat: 0, carbs: 68, sugar: 60, sodium: 2900 },
    { id: 86, name: "Kecap Asin", energy: 53, protein: 8, fat: 0.6, carbs: 4.9, sugar: 0.8, sodium: 5493 },
    { id: 87, name: "Saus Sambal Botol", energy: 110, protein: 1.5, fat: 0.5, carbs: 25, sugar: 15, sodium: 1750 },
    { id: 88, name: "Saus Tiram", energy: 51, protein: 1.1, fat: 0.2, carbs: 11, sugar: 8, sodium: 2733 },
    { id: 89, name: "Lada Putih Bubuk", energy: 296, protein: 10, fat: 2.1, carbs: 69, sugar: 0, sodium: 5 },
    { id: 90, name: "Kayu Manis Bubuk", energy: 247, protein: 4, fat: 1.2, carbs: 80, sugar: 2.1, sodium: 10 },

    // Ekstra Khusus Roti / Minuman
    { id: 91, name: "Cokelat Bubuk (Kakao)", energy: 228, protein: 19.6, fat: 13.7, carbs: 57.9, sugar: 1.7, sodium: 21 },
    { id: 92, name: "Cokelat Blok Dark", energy: 546, protein: 5.5, fat: 31, carbs: 61, sugar: 48, sodium: 24 },
    { id: 93, name: "Cokelat Blok Milk", energy: 535, protein: 7.7, fat: 30, carbs: 59, sugar: 52, sodium: 79 },
    { id: 94, name: "Pasta Vanila", energy: 288, protein: 0, fat: 0, carbs: 12, sugar: 12, sodium: 9 },
    { id: 95, name: "Kopi Bubuk Murni", energy: 2, protein: 0.3, fat: 0.1, carbs: 0, sugar: 0, sodium: 2 },
    { id: 96, name: "Ragi Instan (Yeast)", energy: 325, protein: 40, fat: 7.6, carbs: 41, sugar: 0, sodium: 51 },
    { id: 97, name: "Baking Powder", energy: 97, protein: 0, fat: 0, carbs: 28, sugar: 0, sodium: 10600 },
    { id: 98, name: "Baking Soda", energy: 0, protein: 0, fat: 0, carbs: 0, sugar: 0, sodium: 27360 },
    { id: 99, name: "Agar-agar Bubuk", energy: 335, protein: 0.1, fat: 0, carbs: 83, sugar: 0, sodium: 10 },
    { id: 100, name: "Air Putih", energy: 0, protein: 0, fat: 0, carbs: 0, sugar: 0, sodium: 0 },

    // Rempah-rempah Tambahan
    { id: 101, name: "Jahe Emprit (Segar)", energy: 85, protein: 2.1, fat: 0.9, carbs: 19, sugar: 1.5, sodium: 12 },
    { id: 116, name: "Jahe Gajah / Badak (Segar)", energy: 75, protein: 1.5, fat: 0.6, carbs: 16, sugar: 2.0, sodium: 14 },
    { id: 117, name: "Jahe Merah (Segar)", energy: 82, protein: 1.9, fat: 0.8, carbs: 18, sugar: 1.6, sodium: 13 },
    { id: 102, name: "Jahe Bubuk (Umum)", energy: 335, protein: 9, fat: 4.2, carbs: 72, sugar: 3.4, sodium: 27 },
    { id: 103, name: "Kunyit Segar", energy: 354, protein: 7.8, fat: 9.9, carbs: 65, sugar: 3.2, sodium: 38 },
    { id: 104, name: "Kunyit Bubuk", energy: 312, protein: 9.7, fat: 3.3, carbs: 67, sugar: 3.2, sodium: 27 },
    { id: 105, name: "Cengkeh Utuh/Bubuk", energy: 274, protein: 6, fat: 13, carbs: 65, sugar: 2.4, sodium: 277 },
    { id: 106, name: "Lada Hitam Bubuk", energy: 251, protein: 10, fat: 3.3, carbs: 64, sugar: 0.6, sodium: 20 },
    { id: 107, name: "Ketumbar Bubuk", energy: 298, protein: 12, fat: 18, carbs: 55, sugar: 0, sodium: 35 },
    { id: 108, name: "Kemiri", energy: 671, protein: 19, fat: 63, carbs: 8, sugar: 3, sodium: 1 },
    { id: 109, name: "Pala (Nutmeg) Bubuk", energy: 525, protein: 5.8, fat: 36, carbs: 49, sugar: 3, sodium: 16 },
    { id: 110, name: "Lengkuas Segar", energy: 71, protein: 1.2, fat: 1, carbs: 15, sugar: 0, sodium: 15 },
    { id: 111, name: "Serai (Lemongrass)", energy: 99, protein: 1.8, fat: 0.5, carbs: 25, sugar: 0, sodium: 6 },
    { id: 112, name: "Kapulaga (Cardamom)", energy: 311, protein: 11, fat: 6.7, carbs: 68, sugar: 0, sodium: 18 },
    { id: 113, name: "Jintan (Cumin) Bubuk", energy: 375, protein: 18, fat: 22, carbs: 44, sugar: 2.3, sodium: 168 },
    { id: 114, name: "Cabai Merah Segar", energy: 40, protein: 1.9, fat: 0.4, carbs: 8.8, sugar: 5.3, sodium: 9 },
    { id: 115, name: "Cabai Rawit Segar", energy: 40, protein: 1.9, fat: 0.4, carbs: 8.8, sugar: 5.3, sodium: 9 },

    // Rempah-rempah (Lanjutan / Ekstensi)
    { id: 118, name: "Jahe Merah Bubuk", energy: 340, protein: 9, fat: 4.5, carbs: 70, sugar: 3.5, sodium: 28 },
    { id: 119, name: "Asam Jawa Segar", energy: 239, protein: 2.8, fat: 0.6, carbs: 62.5, sugar: 38, sodium: 28 },
    { id: 120, name: "Asam Jawa Bubuk", energy: 260, protein: 3.2, fat: 0.8, carbs: 68, sugar: 42, sodium: 30 },
    { id: 121, name: "Kemukus", energy: 305, protein: 10, fat: 14, carbs: 55, sugar: 0, sodium: 22 },
    { id: 122, name: "Cengkeh Segar/Utuh", energy: 47, protein: 1.2, fat: 0.8, carbs: 10, sugar: 0, sodium: 5 },
    { id: 123, name: "Lada Putih Butir / Biji", energy: 296, protein: 10, fat: 2.1, carbs: 69, sugar: 0, sodium: 5 },
    { id: 124, name: "Lada Hitam Butir / Biji", energy: 251, protein: 10, fat: 3.3, carbs: 64, sugar: 0.6, sodium: 20 },
    { id: 125, name: "Kayu Manis Batang / Utuh", energy: 247, protein: 4, fat: 1.2, carbs: 80, sugar: 2.1, sodium: 10 },

    // Tambahan Kategori Gula & Pemanis
    { id: 201, name: "Gula Kelapa Serbuk", energy: 380, protein: 1, fat: 0, carbs: 95, sugar: 90, sodium: 30 },
    { id: 202, name: "Gula Aren Serbuk", energy: 383, protein: 0.5, fat: 0.2, carbs: 96, sugar: 92, sodium: 35 },

    // Tambahan Kategori Susu & Olahannya
    { id: 211, name: "Krimer Nabati Cair (Non-dairy)", energy: 130, protein: 1, fat: 10, carbs: 10, sugar: 1, sodium: 50 },
    { id: 212, name: "Krimer Bubuk (Creamer)", energy: 540, protein: 2, fat: 33, carbs: 60, sugar: 10, sodium: 150 }
];

// Angka Kecukupan Gizi (AKG) Acuan (berdasarkan standar 2150 kkal - Perkiraan)
const AKG = {
    energy: 2150, // kkal
    fat: 67,      // gram (total lemak)
    protein: 60,  // gram
    carbs: 324,   // gram
    sodium: 1500  // mg
};

// State Aplikasi Lokal
let recipeItems = []; // Array untuk menyimpan bahan yang ditambahkan ke resep
let currentServingSize = 0; // Takaran saji default (gram)

// DOM Elements
const elements = {
    ingredientSelect: document.getElementById('ingredientSelect'),
    ingredientAmount: document.getElementById('ingredientAmount'),
    addBtn: document.getElementById('addIngredientBtn'),
    listContainer: document.getElementById('ingredientList'),
    totalWeightDisp: document.getElementById('totalWeightDisplay'),
    recipeWeightInput: document.getElementById('totalRecipeWeight'),
    servingSizeInput: document.getElementById('servingSize'),

    // Label Elements
    lblServingSize: document.getElementById('lblServingSize'),
    lblServingsPerContainer: document.getElementById('lblServingsPerContainer'),
    lblCalories: document.getElementById('lblCalories'),

    lblFatVal: document.getElementById('lblFatVal'),
    lblFatPct: document.getElementById('lblFatPct'),

    lblProteinVal: document.getElementById('lblProteinVal'),
    lblProteinPct: document.getElementById('lblProteinPct'),

    lblCarbsVal: document.getElementById('lblCarbsVal'),
    lblCarbsPct: document.getElementById('lblCarbsPct'),

    lblSugarVal: document.getElementById('lblSugarVal'),

    lblSodiumVal: document.getElementById('lblSodiumVal'),
    lblSodiumPct: document.getElementById('lblSodiumPct')
};

// Inisialisasi Aplikasi
function init() {
    // Kategori mapping berdasarkan ID file
    const getCategory = (id) => {
        if (id <= 10) return "Tepung & Pati";
        if (id <= 20 || (id >= 200 && id < 210)) return "Gula & Pemanis";
        if (id <= 30 || (id >= 210 && id < 220)) return "Susu & Olahannya";
        if (id <= 40) return "Lemak & Minyak";
        if (id <= 50) return "Telur & Daging";
        if (id <= 60) return "Kacang & Biji-bijian";
        if (id <= 70) return "Buah-buahan";
        if (id <= 80) return "Sayuran Segar";
        if (id <= 90) return "Bumbu & Penyedap";
        if (id <= 100) return "Lain-lain / Serbaguna";
        return "Rempah-rempah (Segar & Bubuk)";
    };

    // Kelompokkan bahan berdasarkan kategorinya
    const categorizedIngredients = {};
    DB_INGREDIENTS.forEach(ing => {
        const catName = getCategory(ing.id);
        if (!categorizedIngredients[catName]) {
            categorizedIngredients[catName] = [];
        }
        categorizedIngredients[catName].push(ing);
    });

    // Isi dropdown menggunakan <optgroup> agar tertata dan terbedakan
    for (const [catName, ings] of Object.entries(categorizedIngredients)) {
        const optgroup = document.createElement('optgroup');
        optgroup.label = catName;

        ings.forEach(ing => {
            const option = document.createElement('option');
            option.value = ing.id;
            option.textContent = ing.name;
            optgroup.appendChild(option);
        });

        elements.ingredientSelect.appendChild(optgroup);
    }

    // Event Listeners
    elements.addBtn.addEventListener('click', addIngredient);

    elements.servingSizeInput.addEventListener('input', (e) => {
        currentServingSize = parseFloat(e.target.value) || 0;
        updateDashboard(); // Langsung update label saat serving size berubah (Live)
    });

    elements.ingredientAmount.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') addIngredient();
    });

    // Render awal
    updateDashboard();
}

// Logika Tambah Bahan Baku
function addIngredient() {
    const id = parseInt(elements.ingredientSelect.value);
    const amount = parseFloat(elements.ingredientAmount.value);

    // Validasi
    if (!id) {
        alert("Pilih bahan baku terlebih dahulu!");
        elements.ingredientSelect.focus();
        return;
    }
    if (isNaN(amount) || amount <= 0) {
        alert("Masukkan berat bahan (gram) dengan benar!");
        elements.ingredientAmount.focus();
        return;
    }

    const ingredient = DB_INGREDIENTS.find(i => i.id === id);
    if (!ingredient) return;

    // Cek jika bahan sudah ada di resep, jika ada tambahkan beratnya
    const existingIndex = recipeItems.findIndex(item => item.id === id);
    if (existingIndex >= 0) {
        recipeItems[existingIndex].amount_g += amount;
    } else {
        // Jika belum ada, masukkan sebagai entry baru
        recipeItems.push({
            id: ingredient.id,
            name: ingredient.name,
            amount_g: amount,
            dbData: ingredient
        });
    }

    // Reset Form
    elements.ingredientSelect.value = '';
    elements.ingredientAmount.value = '';
    elements.ingredientSelect.focus();

    // Memicu re-kalkulasi dan re-render UI
    updateDashboard();
}

// Logika Hapus Bahan Baku
window.removeIngredient = function (id) {
    recipeItems = recipeItems.filter(item => item.id !== id);
    updateDashboard();
}

// Fungsi Pusat Kalkulasi (Client-side)
function calculateNutrition() {
    let totalWeight = 0;
    let totalNutrients = { energy: 0, protein: 0, fat: 0, carbs: 0, sugar: 0, sodium: 0 };

    // Kalkulasi total nutrisi *seluruh* resep
    recipeItems.forEach(item => {
        totalWeight += item.amount_g;

        // Catatan: Data DB adalah per 100g, kita cari multiplikatornya
        const multiplier = item.amount_g / 100;

        totalNutrients.energy += item.dbData.energy * multiplier;
        totalNutrients.protein += item.dbData.protein * multiplier;
        totalNutrients.fat += item.dbData.fat * multiplier;
        totalNutrients.carbs += item.dbData.carbs * multiplier;
        totalNutrients.sugar += item.dbData.sugar * multiplier;
        totalNutrients.sodium += item.dbData.sodium * multiplier;
    });

    if (totalWeight === 0 || currentServingSize <= 0) {
        return { totalWeight, perServing: null, servingsPerContainer: 0 };
    }

    // Hitung takaran per sajian dari total resep
    const servingsPerContainer = totalWeight / currentServingSize;
    const factor = currentServingSize / totalWeight;

    // Nilai gizi dipecah per Takaran Saji (per serving)
    const perServing = {
        energy: totalNutrients.energy * factor,
        protein: totalNutrients.protein * factor,
        fat: totalNutrients.fat * factor,
        carbs: totalNutrients.carbs * factor,
        sugar: totalNutrients.sugar * factor,
        sodium: totalNutrients.sodium * factor,
    };

    return { totalWeight, perServing, servingsPerContainer };
}

// Update Seluruh Komponen Layar
function updateDashboard() {
    // 1. Render Ulang Tabel Resep
    elements.listContainer.innerHTML = '';

    if (recipeItems.length === 0) {
        elements.listContainer.innerHTML = `<tr><td colspan="3" class="p-8 text-center text-slate-400 italic">Belum ada bahan ditambahkan ke resep.</td></tr>`;
    } else {
        recipeItems.forEach(item => {
            const tr = document.createElement('tr');
            tr.className = "hover:bg-blue-50 transition duration-150 group";
            tr.innerHTML = `
                <td class="p-3 pl-4 border-b border-slate-100 font-medium text-slate-700">${item.name}</td>
                <td class="p-3 border-b border-slate-100 text-right"><span class="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">${item.amount_g} g</span></td>
                <td class="p-3 border-b border-slate-100 text-center">
                    <button onclick="removeIngredient(${item.id})" class="text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full p-2 h-8 w-8 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100" title="Hapus bahan">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </td>
            `;
            elements.listContainer.appendChild(tr);
        });
    }

    // 2. Lakukan Kalkulasi Client-Side
    const results = calculateNutrition();

    // Update Rangkuman Resep
    elements.totalWeightDisp.textContent = results.totalWeight.toFixed(1) + ' g';
    elements.recipeWeightInput.value = results.totalWeight.toFixed(1);

    // 3. Update Visual Label (Live Preview)
    updateLabelUI(results.perServing, results.servingsPerContainer);
}

// Merender Nilai Gizi ke Desain Label
function updateLabelUI(perServing, servingsPerContainer) {
    // Format helper function, menyesuaikan regulasi pembulatan BPOM (disederhanakan untuk prototipe)
    const formatWeight = (val, unit) => val < 0.1 ? `0 ${unit}` : `${val.toFixed(1)} ${unit}`;
    const calcPct = (val, akgRef) => Math.round((val / akgRef) * 100);

    // Update Header Label
    elements.lblServingSize.textContent = currentServingSize + ' g';

    if (!perServing) {
        // Reset label UI jika kosong
        elements.lblServingsPerContainer.textContent = '0';
        elements.lblCalories.textContent = '0';

        ['Fat', 'Protein', 'Carbs', 'Sugar'].forEach(id => {
            elements[`lbl${id}Val`].textContent = '0 g';
            if (elements[`lbl${id}Pct`]) elements[`lbl${id}Pct`].textContent = '0%';
        });
        elements.lblSodiumVal.textContent = '0 mg';
        elements.lblSodiumPct.textContent = '0%';
        return;
    }

    elements.lblServingsPerContainer.textContent = servingsPerContainer < 1 ? '< 1' : '± ' + servingsPerContainer.toFixed(1);

    // Update Kalori (Energi) - Pembulatan biasa
    elements.lblCalories.textContent = Math.round(perServing.energy);

    // Update Detail Makro
    elements.lblFatVal.textContent = formatWeight(perServing.fat, 'g');
    elements.lblFatPct.textContent = calcPct(perServing.fat, AKG.fat) + '%';

    elements.lblProteinVal.textContent = formatWeight(perServing.protein, 'g');
    elements.lblProteinPct.textContent = calcPct(perServing.protein, AKG.protein) + '%';

    elements.lblCarbsVal.textContent = formatWeight(perServing.carbs, 'g');
    elements.lblCarbsPct.textContent = calcPct(perServing.carbs, AKG.carbs) + '%';

    elements.lblSugarVal.textContent = formatWeight(perServing.sugar, 'g');
    // Gula umumnya menggunakan % AKG pada standar terbaru, tapi seringkali tidak dicantumkan di standar lama. Kita skip persentasenya.

    elements.lblSodiumVal.textContent = formatWeight(perServing.sodium, 'mg');
    elements.lblSodiumPct.textContent = calcPct(perServing.sodium, AKG.sodium) + '%';
}

// --- FUNGSI EKSPOR (html2canvas + jsPDF) ---
document.getElementById('btnExport').addEventListener('click', function () {
    const labelElement = document.getElementById('nutritionLabel');
    const formatSelect = document.getElementById('exportFormat').value;
    const statusText = document.getElementById('exportStatus');
    const btn = this;

    if (typeof html2canvas === 'undefined') {
        alert("Library html2canvas belum termuat. Pastikan koneksi internet aktif.");
        return;
    }

    // Tampilkan status loading
    statusText.textContent = 'Memproses...';
    statusText.classList.remove('hidden');
    btn.disabled = true;
    btn.classList.add('opacity-70', 'cursor-not-allowed');

    // Nonaktifkan hover transform sementara
    const oldTransform = labelElement.style.transform;
    labelElement.style.transform = 'none';

    // Selalu gunakan scale 4 = super high resolution
    html2canvas(labelElement, {
        scale: 4,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false
    }).then(canvas => {
        labelElement.style.transform = oldTransform;

        if (formatSelect === 'pdf') {
            // --- EKSPOR PDF menggunakan jsPDF ---
            if (typeof window.jspdf === 'undefined') {
                alert("Library jsPDF belum termuat. Pastikan koneksi internet aktif.");
                statusText.classList.add('hidden');
                btn.disabled = false;
                btn.classList.remove('opacity-70', 'cursor-not-allowed');
                return;
            }
            const { jsPDF } = window.jspdf;

            const imgData = canvas.toDataURL('image/png');
            const imgW = canvas.width;
            const imgH = canvas.height;

            // Hitung ukuran PDF dalam mm (96 DPI → mm: px / 3.7795)
            const pdfW = imgW / 3.7795;
            const pdfH = imgH / 3.7795;

            const pdf = new jsPDF({
                orientation: pdfW > pdfH ? 'landscape' : 'portrait',
                unit: 'mm',
                format: [pdfW, pdfH]
            });

            pdf.addImage(imgData, 'PNG', 0, 0, pdfW, pdfH);
            pdf.save('Informasi_Nilai_Gizi.pdf');

        } else {
            // --- EKSPOR PNG / JPG ---
            const imageType = formatSelect === 'jpeg' ? 'image/jpeg' : 'image/png';
            const imageQuality = formatSelect === 'jpeg' ? 0.97 : undefined;
            const fileExt = formatSelect === 'jpeg' ? 'jpg' : 'png';

            canvas.toBlob((blob) => {
                const blobUrl = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.download = `Informasi_Nilai_Gizi.${fileExt}`;
                link.href = blobUrl;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(blobUrl);
            }, imageType, imageQuality);
        }

        // Reset UI
        statusText.classList.add('hidden');
        btn.disabled = false;
        btn.classList.remove('opacity-70', 'cursor-not-allowed');

    }).catch(err => {
        console.error('Gagal mengekspor:', err);
        statusText.textContent = 'Gagal! Coba lagi.';
        statusText.classList.replace('text-slate-500', 'text-red-500');

        setTimeout(() => {
            statusText.classList.add('hidden');
            statusText.classList.replace('text-red-500', 'text-slate-500');
            statusText.textContent = 'Memproses...';
            btn.disabled = false;
            btn.classList.remove('opacity-70', 'cursor-not-allowed');
            labelElement.style.transform = oldTransform;
        }, 3000);
    });
});

// Jalankan aplikasi saat script di-load
init();

// script.js - Database Laptop Super Lengkap (65+ Laptop, 16 Brand)
// Sumber: Blibli, Kaggle Dataset, Amazon Laptop Specs, Radar Madiun, Warta Ekonomi

const laptopDatabase = [
    // ==================== ASUS - Dari Lawas ke Terbaru ====================
    // Series Lama
    { id: 1, merk: "ASUS", model: "X441MA-GA021T", prosesor: "Intel Celeron N4000", ram: 4, storage: "1TB HDD", harga: 3764000, rating: 3.8, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "Entry level, HDD besar", bidang: ["umum"], platform: "Blibli", tahun: 2019 },
    { id: 2, merk: "ASUS", model: "Vivobook E203MAH", prosesor: "Intel Celeron N4000", ram: 4, storage: "500GB HDD", harga: 3185000, rating: 3.9, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "Mini laptop 11.6 inci", bidang: ["umum"], platform: "Blibli", tahun: 2019 },
    { id: 3, merk: "ASUS", model: "Vivobook R540MA", prosesor: "Intel Celeron N4000", ram: 4, storage: "500GB HDD", harga: 3500000, rating: 3.8, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "Layar 15.6 inci", bidang: ["umum"], platform: "Neonet", tahun: 2019 },
    { id: 4, merk: "ASUS", model: "R540UB-DM086T", prosesor: "Intel Core i3-8130U", ram: 4, storage: "1TB HDD", harga: 5500000, rating: 4.0, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "Core i3 generasi 8", bidang: ["umum","microsoft"], platform: "Neonet", tahun: 2019 },
    { id: 5, merk: "ASUS", model: "R542UF-DM157T", prosesor: "Intel Core i5-8250U", ram: 8, storage: "1TB HDD", harga: 7500000, rating: 4.2, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "Core i5 generasi 8", bidang: ["it","microsoft"], platform: "Neonet", tahun: 2019 },
    { id: 6, merk: "ASUS", model: "Zenbook UX370UA-XB74", prosesor: "Intel Core i7-8550U", ram: 8, storage: "256GB SSD", harga: 14500000, rating: 4.5, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "Premium ultrabook", bidang: ["bisnis","it"], platform: "Neonet", tahun: 2019 },
    
    // Series Menengah
    { id: 7, merk: "ASUS", model: "A1502ZA-VIPS352", prosesor: "Intel Core i3-1215U", ram: 4, storage: "512GB SSD", harga: 8300000, rating: 4.3, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "Touchscreen, fingerprint", bidang: ["microsoft","umum"], platform: "King Laptop", tahun: 2023 },
    { id: 8, merk: "ASUS", model: "M1402IA-VIPS752", prosesor: "AMD Ryzen 7 4800H", ram: 8, storage: "512GB SSD", harga: 9400000, rating: 4.5, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "Ryzen 7, performa tinggi", bidang: ["it","gaming"], platform: "King Laptop", tahun: 2023 },
    { id: 9, merk: "ASUS", model: "Vivobook 15 OLED", prosesor: "Intel Core i5-12500H", ram: 16, storage: "512GB SSD", harga: 12500000, rating: 4.7, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "Layar OLED 600nit", bidang: ["desain","bisnis","it"], platform: "Warta Ekonomi", tahun: 2024 },
    { id: 10, merk: "ASUS", model: "Zenbook 14 OLED", prosesor: "AMD Ryzen 7 8840HS", ram: 16, storage: "512GB SSD", harga: 14000000, rating: 4.8, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "1.2kg, Ryzen AI", bidang: ["desain","it","data"], platform: "Warta Ekonomi", tahun: 2025 },
    { id: 11, merk: "ASUS", model: "Zenbook A14", prosesor: "Snapdragon X", ram: 16, storage: "512GB SSD", harga: 15000000, rating: 4.7, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "<900g, AI Copilot+", bidang: ["bisnis","it"], platform: "Warta Ekonomi", tahun: 2026 },
    { id: 12, merk: "ASUS", model: "E1404FA", prosesor: "AMD Ryzen 5", ram: 8, storage: "256GB SSD", harga: 6000000, rating: 4.5, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "Standar militer, fingerprint", bidang: ["bisnis","umum"], platform: "Radar Madiun", tahun: 2026 },
    { id: 13, merk: "ASUS", model: "A1404VA", prosesor: "Intel Core i5", ram: 8, storage: "512GB SSD", harga: 5500000, rating: 4.4, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "Bobot 1.4kg, baterai 12 jam", bidang: ["umum","bisnis"], platform: "Radar Madiun", tahun: 2026 },

    // Gaming Series
    { id: 14, merk: "ASUS", model: "FX504GM-E4196T", prosesor: "Intel Core i7-8750H", ram: 16, storage: "1TB HDD + 256GB SSD", harga: 17500000, rating: 4.5, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "GTX 1060", bidang: ["gaming","engineering"], platform: "Neonet", tahun: 2019 },
    { id: 15, merk: "ASUS", model: "TUF Gaming F15", prosesor: "Intel Core i7-12700H", ram: 16, storage: "1TB SSD", harga: 17500000, rating: 4.6, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "RTX 3050, Military Grade", bidang: ["gaming","engineering"], platform: "King Laptop", tahun: 2023 },
    { id: 16, merk: "ASUS", model: "TUF Gaming A15", prosesor: "AMD Ryzen 7", ram: 16, storage: "512GB SSD", harga: 9599000, rating: 4.6, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "RTX 4050, 144Hz", bidang: ["gaming","engineering"], platform: "Radar Madiun", tahun: 2025 },
    { id: 17, merk: "ASUS", model: "ROG Zephyrus G14", prosesor: "AMD Ryzen 9 7940HS", ram: 16, storage: "1TB SSD", harga: 22500000, rating: 4.9, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "RTX 4060, Anime Matrix", bidang: ["gaming","desain","it"], platform: "ASUS Official", tahun: 2024 },

    // ==================== LENOVO - Dari Lawas ke Terbaru ====================
    { id: 18, merk: "LENOVO", model: "G570", prosesor: "Intel Pentium", ram: 4, storage: "500GB HDD", harga: 2500000, rating: 3.5, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "Model lawas klasik", bidang: ["umum"], platform: "Neonet", tahun: 2012 },
    { id: 19, merk: "LENOVO", model: "IP330-14AST", prosesor: "AMD A4-9125", ram: 4, storage: "500GB HDD", harga: 3380000, rating: 3.9, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "Entry level murah", bidang: ["umum"], platform: "Blibli", tahun: 2018 },
    { id: 20, merk: "LENOVO", model: "IdeaPad 320-15ISK", prosesor: "Intel Core i3-6006U", ram: 4, storage: "1TB HDD", harga: 4500000, rating: 4.0, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "Core i3 generasi 6", bidang: ["umum","microsoft"], platform: "Neonet", tahun: 2018 },
    { id: 21, merk: "LENOVO", model: "Legion Y520-15IKBN", prosesor: "Intel Core i7-7700HQ", ram: 8, storage: "1TB HDD + 128GB SSD", harga: 12000000, rating: 4.4, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "GTX 1050Ti", bidang: ["gaming","engineering"], platform: "Neonet", tahun: 2018 },
    { id: 22, merk: "LENOVO", model: "IdeaPad Slim 3i", prosesor: "Intel Core i3-1115G4", ram: 8, storage: "256GB SSD", harga: 6750000, rating: 4.3, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "Core i3 gen 11", bidang: ["umum","microsoft"], platform: "King Laptop", tahun: 2022 },
    { id: 23, merk: "LENOVO", model: "ThinkBook 14s G2", prosesor: "Intel Core i3-1115G4", ram: 4, storage: "512GB SSD", harga: 9400000, rating: 4.2, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "ThinkBook series", bidang: ["bisnis","it"], platform: "King Laptop", tahun: 2022 },
    { id: 24, merk: "LENOVO", model: "IdeaPad Gaming 3", prosesor: "AMD Ryzen 5-7535HS", ram: 8, storage: "512GB SSD", harga: 18300000, rating: 4.6, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "RTX 4050 6GB", bidang: ["gaming","engineering"], platform: "King Laptop", tahun: 2024 },
    { id: 25, merk: "LENOVO", model: "IdeaPad Slim 5 OLED", prosesor: "AMD Ryzen 5", ram: 16, storage: "512GB SSD", harga: 13500000, rating: 4.7, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "OLED, MIL-STD-810H", bidang: ["desain","bisnis"], platform: "Warta Ekonomi", tahun: 2025 },
    { id: 26, merk: "LENOVO", model: "ThinkPad X1 Carbon", prosesor: "Intel Core i7-1365U", ram: 32, storage: "1TB SSD", harga: 32900000, rating: 4.9, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "Keyboard terbaik, Enterprise", bidang: ["bisnis","it","data"], platform: "Lenovo Official", tahun: 2024 },
    { id: 27, merk: "LENOVO", model: "Legion Pro 5", prosesor: "AMD Ryzen 7 7745HX", ram: 32, storage: "1TB SSD", harga: 23900000, rating: 4.9, gambar: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400&h=200&fit=crop", fitur: "RTX 4070, 240Hz", bidang: ["gaming","engineering","data"], platform: "Lenovo Official", tahun: 2024 },
    { id: 28, merk: "LENOVO", model: "LOQ 15", prosesor: "Intel Core i5-12450H", ram: 8, storage: "512GB SSD", harga: 11999000, rating: 4.5, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "RTX 3050, cooling bagus", bidang: ["gaming","engineering"], platform: "Radar Madiun", tahun: 2025 },
    { id: 29, merk: "LENOVO", model: "IdeaPad Slim 3", prosesor: "Intel Core i5", ram: 8, storage: "512GB SSD", harga: 6000000, rating: 4.3, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "Multitasking berat", bidang: ["akuntan","analis"], platform: "Radar Madiun", tahun: 2026 },

    // ==================== HP - Dari Lawas ke Terbaru ====================
    { id: 30, merk: "HP", model: "Stream 14", prosesor: "Intel Celeron N4000", ram: 4, storage: "32GB eMMC", harga: 2910000, rating: 3.7, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "Termurah, cloud storage", bidang: ["umum"], platform: "Blibli", tahun: 2019 },
    { id: 31, merk: "HP", model: "15-bs049nw", prosesor: "Intel Core i3-6006U", ram: 4, storage: "1TB HDD", harga: 4800000, rating: 4.0, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "Core i3 generasi 6", bidang: ["umum","microsoft"], platform: "Neonet", tahun: 2018 },
    { id: 32, merk: "HP", model: "15-bs150nw", prosesor: "Intel Core i5-8250U", ram: 8, storage: "1TB HDD", harga: 7500000, rating: 4.2, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "Core i5 generasi 8", bidang: ["it","microsoft"], platform: "Neonet", tahun: 2019 },
    { id: 33, merk: "HP", model: "Pavilion 14 DV2000TX", prosesor: "Intel Core i7-1255U", ram: 16, storage: "512GB SSD", harga: 14950000, rating: 4.6, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "MX550, Win 11", bidang: ["desain","it","gaming"], platform: "King Laptop", tahun: 2023 },
    { id: 34, merk: "HP", model: "Victus 16", prosesor: "AMD Ryzen 7 7840HS", ram: 16, storage: "1TB SSD", harga: 14900000, rating: 4.5, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "RTX 3050, desain gaming", bidang: ["gaming","it"], platform: "King Laptop", tahun: 2024 },
    { id: 35, merk: "HP", model: "EM0320AU", prosesor: "AMD Ryzen 3", ram: 8, storage: "256GB SSD", harga: 5500000, rating: 4.4, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "Webcam FHD, baterai 11 jam", bidang: ["bisnis","umum"], platform: "Radar Madiun", tahun: 2026 },
    { id: 36, merk: "HP", model: "Pavilion Aero 13", prosesor: "AMD Ryzen 5 7535U", ram: 16, storage: "1TB SSD", harga: 11000000, rating: 4.7, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "Berat <1kg, premium", bidang: ["bisnis","it"], platform: "Warta Ekonomi", tahun: 2025 },
    { id: 37, merk: "HP", model: "Omen 16", prosesor: "Intel Core i9-13900HX", ram: 32, storage: "1TB SSD", harga: 29900000, rating: 4.8, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "RTX 4080, 240Hz", bidang: ["gaming","engineering"], platform: "HP Official", tahun: 2024 },

    // ==================== ACER - Dari Lawas ke Terbaru ====================
    { id: 38, merk: "ACER", model: "Aspire 3 A315-31", prosesor: "Intel Celeron N3450", ram: 4, storage: "500GB HDD", harga: 3500000, rating: 3.8, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "Entry level", bidang: ["umum"], platform: "Neonet", tahun: 2018 },
    { id: 39, merk: "ACER", model: "Aspire 5 A515-51G", prosesor: "Intel Core i5-7200U", ram: 4, storage: "1TB HDD", harga: 6500000, rating: 4.1, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "NVIDIA 940MX", bidang: ["umum","gaming ringan"], platform: "Neonet", tahun: 2018 },
    { id: 40, merk: "ACER", model: "Nitro 5 AN515-53", prosesor: "Intel Core i5-8300H", ram: 8, storage: "1TB HDD + 128GB SSD", harga: 11000000, rating: 4.4, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "GTX 1050Ti", bidang: ["gaming","engineering"], platform: "Neonet", tahun: 2019 },
    { id: 41, merk: "ACER", model: "Predator Helios 300", prosesor: "Intel Core i7-9750H", ram: 16, storage: "1TB HDD + 256GB SSD", harga: 16500000, rating: 4.6, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "GTX 1660Ti, 144Hz", bidang: ["gaming","engineering"], platform: "Neonet", tahun: 2020 },
    { id: 42, merk: "ACER", model: "Lite AL14-C9VS", prosesor: "Intel Core i3-N305", ram: 8, storage: "256GB SSD", harga: 4800000, rating: 4.3, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "AI Copilot, RAM DDR5", bidang: ["microsoft","umum"], platform: "Radar Madiun", tahun: 2026 },
    { id: 43, merk: "ACER", model: "Swift Go 14 OLED", prosesor: "Intel Core Ultra 7 155H", ram: 16, storage: "512GB SSD", harga: 14500000, rating: 4.8, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "2.8K OLED 90Hz", bidang: ["desain","it"], platform: "Warta Ekonomi", tahun: 2025 },
    { id: 44, merk: "ACER", model: "Nitro V 15", prosesor: "Intel Core i5-13420H", ram: 8, storage: "512GB SSD", harga: 9999000, rating: 4.5, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "RTX 3050, 144Hz", bidang: ["gaming","engineering"], platform: "Radar Madiun", tahun: 2025 },
    { id: 45, merk: "ACER", model: "Spin 3 SP313-51N", prosesor: "Intel Core i5-1135G7", ram: 8, storage: "512GB SSD", harga: 11999000, rating: 4.4, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "2 in 1, EVO certified", bidang: ["desain","bisnis"], platform: "King Laptop", tahun: 2022 },
    { id: 46, merk: "ACER", model: "Predator Helios Neo 16", prosesor: "Intel Core i9-13900HX", ram: 32, storage: "1TB SSD", harga: 26500000, rating: 4.8, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "RTX 4060, 165Hz", bidang: ["gaming","engineering","data"], platform: "ACER Official", tahun: 2024 },

    // ==================== DELL ====================
    { id: 47, merk: "DELL", model: "Inspiron 3567", prosesor: "Intel Core i5-7200U", ram: 4, storage: "1TB HDD", harga: 6500000, rating: 4.0, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "Entry level Inspiron", bidang: ["umum","microsoft"], platform: "Neonet", tahun: 2018 },
    { id: 48, merk: "DELL", model: "Inspiron I5577", prosesor: "Intel Core i5-7300HQ", ram: 8, storage: "1TB HDD + 128GB SSD", harga: 12000000, rating: 4.3, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "GTX 1050", bidang: ["gaming","engineering"], platform: "Neonet", tahun: 2018 },
    { id: 49, merk: "DELL", model: "XPS 13", prosesor: "Intel Core i7-8565U", ram: 8, storage: "256GB SSD", harga: 19500000, rating: 4.6, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "Premium ultrabook", bidang: ["bisnis","it","desain"], platform: "Dell Official", tahun: 2020 },
    { id: 50, merk: "DELL", model: "XPS 15", prosesor: "Intel Core i9-13900H", ram: 32, storage: "1TB SSD", harga: 35900000, rating: 4.9, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "OLED 3.5K, InfinityEdge", bidang: ["desain","data","it"], platform: "Dell Official", tahun: 2024 },
    { id: 51, merk: "DELL", model: "Inspiron 14 Plus", prosesor: "Intel Core i7-13700H", ram: 16, storage: "1TB SSD", harga: 16900000, rating: 4.5, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "Performa tinggi value", bidang: ["it","engineering"], platform: "Dell Official", tahun: 2024 },

    // ==================== APPLE ====================
    { id: 52, merk: "APPLE", model: "MacBook Air 13 MQD32", prosesor: "Intel Core i5", ram: 8, storage: "128GB SSD", harga: 8000000, rating: 4.2, gambar: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400&h=200&fit=crop", fitur: "Model Intel lawas", bidang: ["umum","desain ringan"], platform: "Neonet", tahun: 2017 },
    { id: 53, merk: "APPLE", model: "MacBook Air M1", prosesor: "Apple M1", ram: 8, storage: "256GB SSD", harga: 12999000, rating: 4.8, gambar: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400&h=200&fit=crop", fitur: "Bekas premium terlaris", bidang: ["desain","it","umum"], platform: "Pikiran Rakyat", tahun: 2020 },
    { id: 54, merk: "APPLE", model: "MacBook Air M2", prosesor: "Apple M2", ram: 8, storage: "256GB SSD", harga: 16900000, rating: 4.8, gambar: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400&h=200&fit=crop", fitur: "Liquid Retina, 18 jam", bidang: ["desain","it","umum"], platform: "Apple Official", tahun: 2022 },
    { id: 55, merk: "APPLE", model: "MacBook Pro 14 M3 Pro", prosesor: "Apple M3 Pro", ram: 18, storage: "512GB SSD", harga: 32900000, rating: 4.9, gambar: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400&h=200&fit=crop", fitur: "XDR Display, Pro chip", bidang: ["desain","data","engineering"], platform: "Apple Official", tahun: 2024 },

    // ==================== MSI ====================
    { id: 56, merk: "MSI", model: "GL73 8RC", prosesor: "Intel Core i5-8300H", ram: 8, storage: "1TB HDD + 128GB SSD", harga: 13000000, rating: 4.3, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "GTX 1050", bidang: ["gaming","engineering"], platform: "Neonet", tahun: 2019 },
    { id: 57, merk: "MSI", model: "GL63 8RC", prosesor: "Intel Core i5-8300H", ram: 8, storage: "1TB HDD + 128GB SSD", harga: 13500000, rating: 4.3, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "GTX 1050, 120Hz", bidang: ["gaming","engineering"], platform: "Neonet", tahun: 2019 },
    { id: 58, merk: "MSI", model: "Thin 15", prosesor: "Intel Core i5-12450H", ram: 8, storage: "512GB SSD", harga: 10999000, rating: 4.4, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "RTX 3050, desain tipis", bidang: ["gaming","engineering"], platform: "Disway", tahun: 2024 },
    { id: 59, merk: "MSI", model: "Stealth 16 Studio", prosesor: "Intel Core i9-13900H", ram: 32, storage: "2TB SSD", harga: 35900000, rating: 4.8, gambar: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=200&fit=crop", fitur: "RTX 4080, Ultra Slim", bidang: ["gaming","desain","engineering"], platform: "MSI Official", tahun: 2024 },

    // ==================== MEREK LOKAL & LAINNYA ====================
    { id: 60, merk: "AXIOO", model: "Mybook Hype 1", prosesor: "Intel Celeron N4020", ram: 4, storage: "128GB SSD", harga: 3799000, rating: 4.0, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "SSD cepat, entry level", bidang: ["umum"], platform: "Blibli", tahun: 2023 },
    { id: 61, merk: "AXIOO", model: "Mybook Hype 3", prosesor: "Intel Core i3-1215U", ram: 8, storage: "256GB SSD", harga: 6899000, rating: 4.4, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "Core i3 gen 12 terbaru", bidang: ["it","microsoft"], platform: "Blibli", tahun: 2024 },
    { id: 62, merk: "AXIOO", model: "Hype R3 OLED", prosesor: "Intel Core i3", ram: 8, storage: "256GB SSD", harga: 7000000, rating: 4.4, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "OLED termurah, 0.94kg", bidang: ["desain","umum"], platform: "Warta Ekonomi", tahun: 2025 },
    { id: 63, merk: "POLYTRON", model: "Luxia i3", prosesor: "Intel Core i3-1215U", ram: 8, storage: "256GB SSD", harga: 6199000, rating: 4.2, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "Laptop lokal tipis", bidang: ["microsoft","umum","bisnis"], platform: "Blibli", tahun: 2024 },
    { id: 64, merk: "POLYTRON", model: "Luxia Pro Ultra5", prosesor: "Intel Core Ultra 5-125H", ram: 16, storage: "512GB SSD", harga: 9999000, rating: 4.6, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "NPU AI, tipis 0.97kg", bidang: ["it","data","bisnis"], platform: "Blibli", tahun: 2025 },
    { id: 65, merk: "ADVAN", model: "Soulmate X", prosesor: "AMD 3020e", ram: 4, storage: "128GB SSD", harga: 3699000, rating: 4.3, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "Layar IPS FHD 14in, upgradeable", bidang: ["umum","microsoft"], platform: "Blibli", tahun: 2024 },
    { id: 66, merk: "ADVAN", model: "Laptop AI Gen Ultra", prosesor: "Intel Core Ultra 5-125H", ram: 16, storage: "512GB SSD", harga: 10900000, rating: 4.5, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "Desain tipis, AI ready", bidang: ["it","bisnis"], platform: "Warta Ekonomi", tahun: 2025 },
    { id: 67, merk: "INFINIX", model: "Inbook Air Pro+", prosesor: "Intel Core i5", ram: 16, storage: "512GB SSD", harga: 9000000, rating: 4.4, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "AMOLED, tipis 13.4mm", bidang: ["desain","bisnis"], platform: "Warta Ekonomi", tahun: 2025 },
    { id: 68, merk: "SAMSUNG", model: "Galaxy Book2 Pro", prosesor: "Intel Core i7-1260P", ram: 16, storage: "1TB SSD", harga: 17900000, rating: 4.5, gambar: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=200&fit=crop", fitur: "AMOLED, ringan", bidang: ["desain","bisnis","it"], platform: "Samsung Official", tahun: 2022 },
    { id: 69, merk: "HUAWEI", model: "MateBook D16", prosesor: "Intel Core i5-12450H", ram: 16, storage: "512GB SSD", harga: 11900000, rating: 4.4, gambar: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=200&fit=crop", fitur: "Layar besar 16 inch", bidang: ["umum","bisnis"], platform: "Huawei Official", tahun: 2023 }
];

// Spesifikasi rekomendasi per bidang
const spesifikasiBidang = {
    desain: { minimalRam: 16, minimalStorage: "512GB SSD", rekomendasiProsesor: "Intel i7 / AMD Ryzen 7 / M2/M3", rekomendasiVGA: "Dedicated / Apple M series", tips: "🎨 Layar dengan akurasi warna tinggi (sRGB > 100% atau DCI-P3)" },
    it: { minimalRam: 16, minimalStorage: "512GB SSD", rekomendasiProsesor: "Intel i5 / AMD Ryzen 5 ke atas", rekomendasiVGA: "Boleh integrated, recom dedicated", tips: "💻 RAM upgradeable, keyboard nyaman coding" },
    microsoft: { minimalRam: 8, minimalStorage: "256GB SSD", rekomendasiProsesor: "Intel i3 / AMD Ryzen 3", rekomendasiVGA: "Integrated cukup", tips: "📊 Portabilitas, baterai tahan lama" },
    data: { minimalRam: 32, minimalStorage: "1TB SSD", rekomendasiProsesor: "Intel i7 / AMD Ryzen 7 / M3 Pro", rekomendasiVGA: "NVIDIA RTX untuk CUDA", tips: "📈 Prioritas RAM besar dan multi-core" },
    gaming: { minimalRam: 16, minimalStorage: "1TB SSD", rekomendasiProsesor: "Intel i7 / AMD Ryzen 7 H series", rekomendasiVGA: "RTX 3050 ke atas", tips: "🎮 Refresh rate 144Hz+, pendingin agresif" },
    umum: { minimalRam: 4, minimalStorage: "128GB SSD", rekomendasiProsesor: "Intel Celeron / N100 / i3", rekomendasiVGA: "Integrated", tips: "📚 Budget terbatas, ringan" },
    bisnis: { minimalRam: 16, minimalStorage: "512GB SSD", rekomendasiProsesor: "Intel i5 / i7 vPro", rekomendasiVGA: "Integrated", tips: "💼 Keamanan TPM, desain premium" },
    engineering: { minimalRam: 32, minimalStorage: "1TB SSD", rekomendasiProsesor: "Intel i7/i9 H / Ryzen 7/9 HX", rekomendasiVGA: "RTX 3060 / A series", tips: "⚙️ Single core & multi core kuat" }
};

// DOM Elements
const laptopContainer = document.getElementById("laptopList");
const filterMerk = document.getElementById("filterMerk");
const filterProsesor = document.getElementById("filterProsesor");
const filterRam = document.getElementById("filterRam");
const filterHargaMaks = document.getElementById("filterHargaMaks");
const filterRating = document.getElementById("filterRating");
const btnFilter = document.getElementById("btnFilter");
const btnReset = document.getElementById("btnReset");
const btnSortHarga = document.getElementById("btnSortHarga");
const btnSortRating = document.getElementById("btnSortRating");
const jumlahLaptopSpan = document.getElementById("jumlahLaptop");
const bidangSaranDiv = document.getElementById("bidangSaran");
const totalLaptopSpan = document.getElementById("totalLaptop");
const totalBrandSpan = document.getElementById("totalBrand");
const totalProcessorSpan = document.getElementById("totalProcessor");
const totalPlatformSpan = document.getElementById("totalPlatform");

let currentLaptops = [...laptopDatabase];
let sortMode = "harga";
let sortAscending = true;
let activeBidang = null;

// Update statistik
function updateStats() {
    totalLaptopSpan.innerText = laptopDatabase.length;
    const uniqueBrands = new Set(laptopDatabase.map(l => l.merk));
    totalBrandSpan.innerText = uniqueBrands.size;
    const uniqueProcessors = new Set(laptopDatabase.map(l => l.prosesor));
    totalProcessorSpan.innerText = uniqueProcessors.size;
    const uniquePlatforms = new Set(laptopDatabase.map(l => l.platform).filter(p => p));
    totalPlatformSpan.innerText = uniquePlatforms.size;
}

function populateFilterOptions() {
    const merkSet = new Set(laptopDatabase.map(l => l.merk));
    merkSet.forEach(merk => {
        const option = document.createElement("option");
        option.value = merk;
        option.textContent = merk;
        filterMerk.appendChild(option);
    });

    const procSet = new Set(laptopDatabase.map(l => l.prosesor));
    procSet.forEach(proc => {
        const option = document.createElement("option");
        option.value = proc;
        option.textContent = proc.length > 25 ? proc.substring(0,22)+"..." : proc;
        filterProsesor.appendChild(option);
    });

    const ramSet = new Set(laptopDatabase.map(l => l.ram));
    Array.from(ramSet).sort((a,b) => a-b).forEach(ram => {
        const option = document.createElement("option");
        option.value = ram;
        option.textContent = `${ram} GB`;
        filterRam.appendChild(option);
    });
}

function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID').format(angka);
}

function renderLaptops(laptopsArray) {
    if (!laptopsArray.length) {
        laptopContainer.innerHTML = `<div class="no-results"><i class="fas fa-search"></i> Tidak ada laptop sesuai filter. Coba ubah budget atau kriteria!</div>`;
        jumlahLaptopSpan.innerText = "0";
        return;
    }

    let html = "";
    laptopsArray.forEach(laptop => {
        const starFull = "★";
        let ratingStars = "";
        for (let i = 0; i < Math.floor(laptop.rating); i++) ratingStars += starFull;
        for (let i = ratingStars.length; i < 5; i++) ratingStars += "☆";
        
        const isRecommend = activeBidang && laptop.bidang.includes(activeBidang);
        const yearBadge = laptop.tahun ? `<span style="background:#e2e8f0; padding:2px 8px; border-radius:12px; font-size:0.6rem; margin-left:8px;"><i class="fas fa-calendar"></i> ${laptop.tahun}</span>` : '';
        const platformBadge = laptop.platform ? `<span style="background:#dbeafe; padding:2px 8px; border-radius:12px; font-size:0.6rem; margin-left:4px;"><i class="fas fa-store"></i> ${laptop.platform}</span>` : '';
        
        html += `
            <div class="laptop-card">
                <div class="laptop-image" style="background-image: url('${laptop.gambar}'); background-size: cover; background-position: center;">
                    <div class="image-overlay"><i class="fas fa-tag"></i> ${laptop.merk} • ${laptop.tahun || '2024'}</div>
                </div>
                <div class="card-header">
                    <h3>${laptop.merk} ${laptop.model} ${yearBadge} ${platformBadge}</h3>
                    <span class="merk-badge"><i class="fas fa-building"></i> ${laptop.merk}</span>
                    ${isRecommend ? '<div class="recommend-badge"><i class="fas fa-thumbs-up"></i> Rekomendasi untuk bidang Anda</div>' : ''}
                </div>
                <div class="card-body">
                    <div class="spec-item"><span class="spec-icon"><i class="fas fa-microchip"></i></span><span class="spec-label">Prosesor</span><span class="spec-value">${laptop.prosesor}</span></div>
                    <div class="spec-item"><span class="spec-icon"><i class="fas fa-memory"></i></span><span class="spec-label">RAM</span><span class="spec-value">${laptop.ram} GB</span></div>
                    <div class="spec-item"><span class="spec-icon"><i class="fas fa-database"></i></span><span class="spec-label">Storage</span><span class="spec-value">${laptop.storage}</span></div>
                    <div class="rating"><i class="fas fa-star"></i> ${laptop.rating} ${ratingStars}</div>
                    <div style="font-size:0.75rem; color:#64748b; margin-top:8px;"><i class="fas fa-crown"></i> ${laptop.fitur}</div>
                </div>
                <div class="card-footer">
                    <div class="price">Rp ${formatRupiah(laptop.harga)}</div>
                    <button class="btn-detail" data-id="${laptop.id}"><i class="fas fa-info-circle"></i> Detail</button>
                </div>
            </div>
        `;
    });
    laptopContainer.innerHTML = html;
    jumlahLaptopSpan.innerText = laptopsArray.length;

    document.querySelectorAll('.btn-detail').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(btn.dataset.id);
            const laptop = laptopDatabase.find(l => l.id === id);
            alert(`📌 ${laptop.merk} ${laptop.model} (${laptop.tahun || 'Tahun tidak diketahui'})\n\n💻 SPESIFIKASI LENGKAP:\n• Prosesor: ${laptop.prosesor}\n• RAM: ${laptop.ram} GB\n• Storage: ${laptop.storage}\n• Harga: Rp ${formatRupiah(laptop.harga)}\n• Rating: ${laptop.rating} ⭐\n• Fitur Unggulan: ${laptop.fitur}\n• Sumber Harga: ${laptop.platform || 'Distributor'}\n• Cocok untuk: ${laptop.bidang.map(b => b.toUpperCase()).join(', ')}`);
        });
    });
}

function sortLaptops(laptops) {
    if (sortMode === "harga") {
        return [...laptops].sort((a,b) => sortAscending ? a.harga - b.harga : b.harga - a.harga);
    } else {
        return [...laptops].sort((a,b) => sortAscending ? a.rating - b.rating : b.rating - a.rating);
    }
}

function filterLaptops() {
    let filtered = [...laptopDatabase];
    
    if (filterMerk.value !== "all") filtered = filtered.filter(l => l.merk === filterMerk.value);
    if (filterProsesor.value !== "all") filtered = filtered.filter(l => l.prosesor === filterProsesor.value);
    if (filterRam.value !== "all") filtered = filtered.filter(l => l.ram === parseInt(filterRam.value));
    
    const hargaMax = filterHargaMaks.value;
    if (hargaMax && !isNaN(parseInt(hargaMax))) filtered = filtered.filter(l => l.harga <= parseInt(hargaMax));
    
    const ratingMin = parseFloat(filterRating.value);
    if (ratingMin > 0) filtered = filtered.filter(l => l.rating >= ratingMin);
    
    if (activeBidang) {
        filtered = filtered.filter(l => l.bidang.includes(activeBidang));
    }
    
    currentLaptops = sortLaptops(filtered);
    renderLaptops(currentLaptops);
}

function rekomendasiBerdasarkanBidang(bidang) {
    activeBidang = bidang;
    const spec = spesifikasiBidang[bidang];
    bidangSaranDiv.innerHTML = `<i class="fas fa-magic"></i> <strong>🎯 Rekomendasi Spesifikasi untuk ${bidang.toUpperCase()}:</strong> Minimal RAM ${spec.minimalRam}GB, Storage ${spec.minimalStorage}, Prosesor ${spec.rekomendasiProsesor}, ${spec.rekomendasiVGA}. ${spec.tips}`;
    
    let filtered = laptopDatabase.filter(laptop => laptop.bidang.includes(bidang));
    filtered.sort((a,b) => b.rating - a.rating);
    filtered = sortLaptops(filtered);
    currentLaptops = filtered;
    renderLaptops(currentLaptops);
    
    document.getElementById("laptopList").scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetFilters() {
    filterMerk.value = "all";
    filterProsesor.value = "all";
    filterRam.value = "all";
    filterHargaMaks.value = "";
    filterRating.value = "0";
    sortMode = "harga";
    sortAscending = true;
    activeBidang = null;
    
    btnSortHarga.classList.add("active");
    btnSortRating.classList.remove("active");
    btnSortHarga.innerHTML = '<i class="fas fa-sort-amount-down"></i> Harga Termurah';
    
    currentLaptops = sortLaptops([...laptopDatabase]);
    renderLaptops(currentLaptops);
    bidangSaranDiv.innerHTML = `<i class="fas fa-magic"></i> <span>✨ Klik bidang di atas untuk mendapatkan rekomendasi spesifikasi dan laptop terbaik</span>`;
    
    document.querySelectorAll('.bidang-card').forEach(c => c.classList.remove('active'));
}

// Event Listeners
btnFilter.addEventListener("click", filterLaptops);
btnReset.addEventListener("click", resetFilters);

btnSortHarga.addEventListener("click", () => {
    sortMode = "harga";
    sortAscending = !sortAscending;
    btnSortHarga.classList.add("active");
    btnSortRating.classList.remove("active");
    btnSortHarga.innerHTML = sortAscending ? '<i class="fas fa-sort-amount-down"></i> Harga Termurah' : '<i class="fas fa-sort-amount-up"></i> Harga Termahal';
    currentLaptops = sortLaptops(currentLaptops);
    renderLaptops(currentLaptops);
});

btnSortRating.addEventListener("click", () => {
    sortMode = "rating";
    sortAscending = false;
    btnSortRating.classList.add("active");
    btnSortHarga.classList.remove("active");
    btnSortRating.innerHTML = '<i class="fas fa-star"></i> Rating Tertinggi';
    currentLaptops = sortLaptops(currentLaptops);
    renderLaptops(currentLaptops);
});

document.querySelectorAll('.bidang-card').forEach(card => {
    card.addEventListener('click', () => {
        document.querySelectorAll('.bidang-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        rekomendasiBerdasarkanBidang(card.dataset.bidang);
    });
});

// Initialize
populateFilterOptions();
updateStats();
resetFilters();
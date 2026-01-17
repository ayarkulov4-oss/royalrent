// --- MA'LUMOTLAR BAZASI ---
        const initialCars = [
            { id: 1, name: 'Chevrolet Spark', type: 'sedan', price: 25, image: 'https://rentcar.uz/img/cars/1799/jpeg-optimizer_10-(7).jpeg', year: 2019, specs: [{ label: "Dvigatel", value: "1.2 L" }, { label: "Ot kuchi", value: "82 HP" }, { label: "Rangi", value: "Kumush" }, { label: "Masofasi", value: "45,000 km" }], unit: "sutkasiga" },
            { id: 2, name: 'Chevrolet Cobalt', type: 'sedan', price: 35, image: 'https://rentcar.uz/img/cars/1212/jpeg-optimizer_JAM00884.jpeg', year: 2025, specs: [{ label: "Dvigatel", value: "1.5 L" }, { label: "Ot kuchi", value: "106 HP" }, { label: "Rangi", value: "Oq" }, { label: "Masofasi", value: "0 km" }], unit: "sutkasiga" },
            { id: 3, name: 'Chevrolet Lacetti', type: 'sedan', price: 40, image: 'https://rentcar.uz/img/cars/1102/jpeg-optimizer_JAM08915.jpeg', year: 2023, specs: [{ label: "Dvigatel", value: "1.6 L" }, { label: "Ot kuchi", value: "105 HP" }, { label: "Rangi", value: "Qora" }, { label: "Masofasi", value: "12,000 km" }], unit: "sutkasiga" },
            { id: 4, name: 'Chevrolet Onix', type: 'sedan', price: 45, image: 'https://rentcar.uz/img/cars/985/jpeg-optimizer_JAM02933.jpeg', year: 2024, specs: [{ label: "Dvigatel", value: "1.2 Turbo" }, { label: "Ot kuchi", value: "132 HP" }, { label: "Rangi", value: "Kumush" }, { label: "Masofasi", value: "0 km" }], unit: "sutkasiga" },
            { id: 5, name: 'Chevrolet Monza', type: 'sedan', price: 50, image: 'https://rentcar.uz/img/cars/895/JAM09873.jpg', year: 2024, specs: [{ label: "Dvigatel", value: "1.3 Turbo" }, { label: "Ot kuchi", value: "163 HP" }, { label: "Rangi", value: "Qora" }, { label: "Masofasi", value: "0 km" }], unit: "sutkasiga" },
            { id: 6, name: 'Chevrolet Tracker 2', type: 'sport', price: 60, image: 'https://rentcar.uz/img/cars/1024/jpeg-optimizer_JAM00553.jpeg', year: 2024, specs: [{ label: "Dvigatel", value: "1.2 Turbo" }, { label: "Ot kuchi", value: "132 HP" }, { label: "Rangi", value: "Qizil" }, { label: "Masofasi", value: "0 km" }], unit: "sutkasiga" },
            { id: 7, name: 'Kia Sonet', type: 'sport', price: 60, image: 'https://rentcar.uz/img/cars/1760/jpeg-optimizer_1-(13).jpeg', year: 2024, specs: [{ label: "Dvigatel", value: "1.5 L" }, { label: "Ot kuchi", value: "115 HP" }, { label: "Rangi", value: "Oq" }, { label: "Masofasi", value: "0 km" }], unit: "sutkasiga" },
            { id: 8, name: 'Chevrolet Malibu 2', type: 'suv', price: 120, image: 'https://rentcar.uz/img/cars/1054/jpeg-optimizer_JAM09167.jpeg', year: 2023, specs: [{ label: "Dvigatel", value: "2.0 Turbo" }, { label: "Ot kuchi", value: "253 HP" }, { label: "Rangi", value: "Qora" }, { label: "Masofasi", value: "8,000 km" }], unit: "sutkasiga" },
            { id: 9, name: 'Lixiang L9 Ultra', type: 'suv', price: 250, image: 'https://rentcar.uz/img/cars/1581/jpeg-optimizer_JAM02775.jpeg', year: 2024, specs: [{ label: "Dvigatel", value: "Gibrid" }, { label: "Ot kuchi", value: "449 HP" }, { label: "Rangi", value: "Qora" }, { label: "Masofasi", value: "0 km" }], unit: "sutkasiga" },
            { id: 10, name: 'BYD Chazor DM1', type: 'suv', price: 100, image: 'https://rentcar.uz/img/cars/1390/jpeg-optimizer_JAM09304.jpeg', year: 2024, specs: [{ label: "Dvigatel", value: "Elektr" }, { label: "Ot kuchi", value: "197 HP" }, { label: "Rangi", value: "Qora" }, { label: "Masofasi", value: "0 km" }], unit: "sutkasiga" },
            { id: 11, name: 'Kia K5', type: 'suv', price: 120, image: 'https://rentcar.uz/img/cars/1469/jpeg-optimizer_JAM02629.jpeg', year: 2023, specs: [{ label: "Dvigatel", value: "2.0 L" }, { label: "Ot kuchi", value: "150 HP" }, { label: "Rangi", value: "Qora" }, { label: "Masofasi", value: "5,000 km" }], unit: "sutkasiga" },
            { id: 12, name: 'Chevrolet Equinox', type: 'sport', price: 120, image: 'https://rentcar.uz/img/cars/1198/jpeg-optimizer_JAM00149.jpeg', year: 2023, specs: [{ label: "Dvigatel", value: "2.0 Turbo" }, { label: "Ot kuchi", value: "252 HP" }, { label: "Rangi", value: "Qora" }, { label: "Masofasi", value: "3,000 km" }], unit: "sutkasiga" },
            { id: 13, name: 'BYD Song Plus', type: 'sport', price: 120, image: 'https://rentcar.uz/img/cars/1397/jpeg-optimizer_JAM02472.jpeg', year: 2023, specs: [{ label: "Dvigatel", value: "Gibrid" }, { label: "Ot kuchi", value: "197 HP" }, { label: "Rangi", value: "Kumush" }, { label: "Masofasi", value: "2,000 km" }], unit: "sutkasiga" },
            { id: 14, name: 'Hyundai Tucson', type: 'sport', price: 120, image: 'https://rentcar.uz/img/cars/1568/Untitled-design-(1).png', year: 2024, specs: [{ label: "Dvigatel", value: "2.0 L" }, { label: "Ot kuchi", value: "150 HP" }, { label: "Rangi", value: "Qora" }, { label: "Masofasi", value: "0 km" }], unit: "sutkasiga" },
            { id: 15, name: 'Skoda Kodiaq Style', type: 'sport', price: 120, image: 'https://rentcar.uz/img/cars/1480/jpeg-optimizer_JAM01136.jpeg', year: 2024, specs: [{ label: "Dvigatel", value: "2.0 TSI" }, { label: "Ot kuchi", value: "180 HP" }, { label: "Rangi", value: "Qora" }, { label: "Masofasi", value: "0 km" }], unit: "sutkasiga" },
            { id: 16, name: 'Leapmotor C01', type: 'suv', price: 135, image: 'https://база.демо.сайт/upload/baza_images/china/77010/leapmotor-c01-2022-year-4wd-performance-at-2022-7usbmqqfvmrbio-st-2.webp', year: 2024, specs: [{ label: "Dvigatel", value: "Elektr" }, { label: "Ot kuchi", value: "272 HP" }, { label: "Rangi", value: "Qora" }, { label: "Masofasi", value: "0 km" }], unit: "sutkasiga" },
            { id: 17, name: 'Zeekr 001', type: 'suv', price: 135, image: 'https://avatars.mds.yandex.net/i?id=0aa946a8b424c73f9292293e72005c7756d3c733-5210406-images-thumbs&n=13', year: 2024, specs: [{ label: "Dvigatel", value: "Elektr" }, { label: "Ot kuchi", value: "544 HP" }, { label: "Rangi", value: "Kumush" }, { label: "Masofasi", value: "0 km" }], unit: "sutkasiga" },
            { id: 18, name: 'Leapmotor C16', type: 'sport', price: 150, image: 'https://avatars.mds.yandex.net/i?id=7314dadc799b95ff186657a0e741165ff7a73913-16441447-images-thumbs&n=13', year: 2024, specs: [{ label: "Dvigatel", value: "Elektr" }, { label: "Ot kuchi", value: "292 HP" }, { label: "Rangi", value: "Qora" }, { label: "Masofasi", value: "0 km" }], unit: "sutkasiga" },
            { id: 19, name: 'Chery Tiggo 7 Pro', type: 'sport', price: 150, image: 'https://avatars.mds.yandex.net/i?id=0e7f26722026d60ac6434f48f445f610f9281d32-5870034-images-thumbs&n=13', year: 2024, specs: [{ label: "Dvigatel", value: "1.6 Turbo" }, { label: "Ot kuchi", value: "186 HP" }, { label: "Rangi", value: "Qora" }, { label: "Masofasi", value: "0 km" }], unit: "sutkasiga" },
            { id: 20, name: 'Toyota Prado 120', type: 'tan', price: 70, image: 'https://rentcar.uz/img/cars/1738/jpeg-optimizer_JAM01514.jpeg', year: 2009, specs: [{ label: "Dvigatel", value: "4.0 L" }, { label: "Ot kuchi", value: "249 HP" }, { label: "Rangi", value: "Kumush" }, { label: "Masofasi", value: "180,000 km" }], unit: "sutkasiga" },
            { id: 21, name: 'Chevrolet Trailblazer', type: 'tan', price: 120, image: 'https://rentcar.uz/img/cars/1003/jpeg-optimizer_JAM01000.jpeg', year: 2023, specs: [{ label: "Dvigatel", value: "3.6 L" }, { label: "Ot kuchi", value: "275 HP" }, { label: "Rangi", value: "Qora" }, { label: "Masofasi", value: "15,000 km" }], unit: "sutkasiga" },
            { id: 22, name: 'Toyota Prado 150', type: 'tan', price: 110, image: 'https://rentcar.uz/img/cars/1502/jpeg-optimizer_JAM00507.jpeg', year: 2017, specs: [{ label: "Dvigatel", value: "2.7 L" }, { label: "Ot kuchi", value: "163 HP" }, { label: "Rangi", value: "Oq" }, { label: "Masofasi", value: "65,000 km" }], unit: "sutkasiga" },
            { id: 23, name: 'Toyota Land Cruiser Prado 4.0L', type: 'tan', price: 160, image: 'https://rentcar.uz/img/cars/1510/jpeg-optimizer_JAM00507.jpeg', year: 2009, specs: [{ label: "Dvigatel", value: "4.0 L" }, { label: "Ot kuchi", value: "249 HP" }, { label: "Rangi", value: "Oq" }, { label: "Masofasi", value: "150,000 km" }], unit: "sutkasiga" },
            { id: 24, name: 'Toyota Land Cruiser 200', type: 'tan', price: 200, image: 'https://rentcar.uz/img/cars/1657/jpeg-optimizer_JAM01395.jpeg', year: 2021, specs: [{ label: "Dvigatel", value: "4.6 V8" }, { label: "Ot kuchi", value: "309 HP" }, { label: "Rangi", value: "Qora" }, { label: "Masofasi", value: "25,000 km" }], unit: "sutkasiga" },
            { id: 25, name: 'Toyota Land Cruiser 300', type: 'tan', price: 300, image: 'https://rentcar.uz/img/cars/1348/jpeg-optimizer_JAM00023.jpeg', year: 2021, specs: [{ label: "Dvigatel", value: "3.5 Turbo V6" }, { label: "Ot kuchi", value: "415 HP" }, { label: "Rangi", value: "Qora" }, { label: "Masofasi", value: "5,000 km" }], unit: "sutkasiga" },
            { id: 26, name: 'Mercedes Benz G400d', type: 'tan', price: 700, image: 'https://rentcar.uz/img/cars/1830/IMG_8626.jpg', year: 2023, specs: [{ label: "Dvigatel", value: "3.0 Diesel" }, { label: "Ot kuchi", value: "326 HP" }, { label: "Rangi", value: "Qora" }, { label: "Masofasi", value: "1,000 km" }], unit: "sutkasiga" },
            { id: 27, name: 'Chevrolet Tahoe', type: 'tan', price: 700, image: 'https://avatars.mds.yandex.net/get-autoru-vos/18105905/5c2172146435f1561e0c087c50e2c892/1200x900', year: 2025, specs: [{ label: "Dvigatel", value: "5.3 L V8" }, { label: "Ot kuchi", value: "355 HP" }, { label: "Rangi", value: "Qora" }, { label: "Masofasi", value: "0 km" }], unit: "sutkasiga" }
        ];

        // --- STATE MANAGEMENT ---
        let cars = JSON.parse(localStorage.getItem('royalrent_cars')) || initialCars;
        let bookings = JSON.parse(localStorage.getItem('royalrent_bookings')) || [];
        let users = JSON.parse(localStorage.getItem('royalrent_users')) || [
            { login: 'mijoz', pass: '123', name: 'Test Mijoz', phone: '+998901234567', role: 'client' }
        ];
        let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

        let currentFilter = 'all';
        let currentSearch = '';
        let isRegisterMode = false;
        let editingCarId = null;

        function saveState() {
            localStorage.setItem('royalrent_cars', JSON.stringify(cars));
            localStorage.setItem('royalrent_bookings', JSON.stringify(bookings));
            localStorage.setItem('royalrent_users', JSON.stringify(users));
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
        }

        // --- NAVIGATION ---
        function navigateTo(page, id = null) {
            if (page === 'home') renderHome();
            else if (page === 'detail') renderDetail(id);
            else if (page === 'admin') {
                if (!currentUser || currentUser.role !== 'admin') { toggleAuthModal(true); return; }
                renderAdmin();
            } else if (page === 'profile') {
                if (!currentUser) { toggleAuthModal(true); return; }
                renderProfile();
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // --- MAIN PAGE RENDER ---
        function renderHome() {
            const app = document.getElementById('app');
            app.innerHTML = `
                <nav class="glass-panel sticky top-0 z-50 px-4 sm:px-8 h-20 flex items-center shadow-sm">
                    <div class="max-w-7xl mx-auto w-full flex justify-between items-center">
                        <div class="flex items-center gap-2 cursor-pointer" onclick="navigateTo('home')">
                            <span class="text-2xl font-black text-gray-900 uppercase tracking-tighter italic">Royal<span class="text-blue-600">Rent</span></span>
                        </div>
                        <div class="hidden md:flex items-center gap-8 font-bold text-sm text-gray-700">
                            <a href="#" onclick="navigateTo('home')" class="hover:text-blue-600 transition">Asosiy</a>
                            <a href="#katalog" class="hover:text-blue-600 transition">Katalog</a>
                            <a href="#ijara-shartlari" class="hover:text-blue-600 transition">Shartlar</a>
                            <a href="#biz-haqimizda" class="hover:text-blue-600 transition">Haqimizda</a>
                            ${currentUser?.role === 'admin' ? `<a href="#" onclick="navigateTo('admin')" class="text-blue-600 font-black border-b-2 border-blue-600 pb-1">Admin</a>` : ''}
                            ${currentUser?.role === 'client' ? `<a href="#" onclick="navigateTo('profile')" class="text-blue-600 font-black border-b-2 border-blue-600 pb-1">Profilim</a>` : ''}
                        </div>
                        <div class="flex items-center gap-3">
                            ${currentUser ? 
                                `<button onclick="handleLogout()" class="px-6 py-2.5 rounded-xl text-sm font-bold bg-red-50 text-red-600 hover:bg-red-100 transition active:scale-95">Chiqish</button>` : 
                                `<button onclick="toggleAuthModal(true)" class="px-6 py-2.5 rounded-xl text-sm font-bold border border-gray-200 hover:bg-gray-50 transition active:scale-95">Kirish</button>`
                            }
                            <button onclick="window.open('https://t.me/o7yarku1ovv', '_blank')" class="bg-gray-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-600 transition flex items-center gap-2 shadow-lg">
                                <i class="fab fa-telegram-plane"></i> Telegram
                            </button>
                        </div>
                    </div>
                </nav>

                <section class="max-w-7xl mx-auto px-4 py-6">
                    <div class="relative w-full h-[400px] md:h-[550px] overflow-hidden rounded-[3rem] shadow-2xl bg-slate-200">
                        <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop" class="w-full h-full object-cover">
                        <div class="absolute inset-0 bg-black/40 flex items-center p-12 text-white">
                            <div class="max-w-2xl">
                                <h2 class="text-6xl font-black mb-6 italic tracking-tight uppercase">Premium Sayohat</h2>
                                <p class="text-xl opacity-90 mb-10 leading-relaxed">RoyalRent bilan eng sara va hashamatli avtomobillar ixtiyoringizda. Sifat va ishonch - bizning ustuvorligimiz.</p>
                                <a href="#katalog" class="bg-blue-600 px-12 py-5 rounded-3xl font-black text-lg hover:bg-blue-700 transition shadow-2xl shadow-blue-500/30 active:scale-95 inline-block">Katalogni ko'rish</a>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="katalog" class="max-w-7xl mx-auto px-4 py-16">
                    <div class="glass-panel p-8 rounded-[3rem] mb-16 flex flex-col lg:flex-row gap-6 shadow-sm border-white/50">
                        <div class="flex-grow relative">
                            <i class="fas fa-search absolute left-6 top-1/2 -translate-y-1/2 text-gray-400"></i>
                            <input type="text" oninput="handleSearch(event)" placeholder="Mashina nomini kiriting..." class="w-full pl-14 pr-6 py-5 rounded-[2rem] border-none outline-none font-medium focus:ring-2 focus:ring-blue-500 transition shadow-inner bg-white/60">
                        </div>
                        <div class="flex flex-wrap gap-3">
                            <button onclick="setFilter('all', this)" class="category-pill active px-8 py-4 rounded-3xl font-bold text-xs shadow-sm">Barchasi</button>
                            <button onclick="setFilter('sedan', this)" class="category-pill px-8 py-4 rounded-3xl font-bold text-xs shadow-sm">Sedanlar</button>
                            <button onclick="setFilter('suv', this)" class="category-pill px-8 py-4 rounded-3xl font-bold text-xs shadow-sm">Premium</button>
                            <button onclick="setFilter('tan', this)" class="category-pill px-8 py-4 rounded-3xl font-bold text-xs shadow-sm">Yo'l tanlamas</button>
                        </div>
                    </div>
                    <div id="carGrid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"></div>
                </section>

                <section id="ijara-shartlari" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 glass-panel rounded-[4rem] mb-24 border-white/50">
                    <div class="text-center mb-16">
                        <h2 class="text-5xl font-black text-gray-900 italic tracking-tight mb-4">RoyalRent Shartlari</h2>
                        <p class="text-gray-500 text-lg">Hech qanday yashirin to'lovlar va murakkabliklarsiz</p>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div class="glass-card p-12 rounded-[3.5rem] text-center group hover:bg-white transition">
                            <div class="w-24 h-24 bg-blue-100 text-blue-600 rounded-3xl flex items-center justify-center text-4xl mx-auto mb-10 shadow-inner group-hover:scale-110 transition"><i class="fas fa-id-card"></i></div>
                            <h3 class="text-2xl font-black mb-4">Hujjatlar</h3>
                            <p class="text-gray-500 leading-relaxed">Faqat pasport va haydovchilik guvohnomasi kifoya. Minimal yosh: 21 yosh.</p>
                        </div>
                        <div class="glass-card p-12 rounded-[3.5rem] text-center group hover:bg-white transition">
                            <div class="w-24 h-24 bg-green-100 text-green-600 rounded-3xl flex items-center justify-center text-4xl mx-auto mb-10 shadow-inner group-hover:scale-110 transition"><i class="fas fa-hand-holding-usd"></i></div>
                            <h3 class="text-2xl font-black mb-4">To'lovlar</h3>
                            <p class="text-gray-500 leading-relaxed">Karta yoki naqd orqali. Depozit avtomobil qaytganda darhol qaytariladi.</p>
                        </div>
                        <div class="glass-card p-12 rounded-[3.5rem] text-center group hover:bg-white transition">
                            <div class="w-24 h-24 bg-purple-100 text-purple-600 rounded-3xl flex items-center justify-center text-4xl mx-auto mb-10 shadow-inner group-hover:scale-110 transition"><i class="fas fa-shield-alt"></i></div>
                            <h3 class="text-2xl font-black mb-4">Xavfsizlik</h3>
                            <p class="text-gray-500 leading-relaxed">Barcha avtomobillar KASKO sug'urtasiga ega. 24/7 yordam xizmati.</p>
                        </div>
                    </div>
                </section>

                <section id="biz-haqimizda" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 mb-24 relative overflow-hidden glass-panel rounded-[4rem] border-white/50">
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div class="relative">
                            <div class="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>
                            <span class="text-blue-600 font-extrabold text-sm uppercase tracking-widest mb-6 block">RoyalRent haqida</span>
                            <h2 class="text-6xl font-black text-gray-900 leading-tight mb-10 italic tracking-tighter">Nega aynan RoyalRent tanlanadi?</h2>
                            <p class="text-gray-600 leading-relaxed text-xl mb-12">
                                Biz nafaqat avtomobil beramiz, balki sizning vaqtingiz va nufuzingizni qadrlaymiz. Toshkent bozoridagi 6 yillik tajribamiz davomida 10,000 dan ortiq mamnun mijozlarga xizmat ko'rsatdik.
                            </p>
                            <div class="flex gap-16">
                                <div><p class="text-5xl font-black text-blue-600 mb-2">98%</p><p class="text-gray-500 font-bold uppercase text-xs tracking-widest">Mijozlar roziligi</p></div>
                                <div class="border-l border-slate-200 pl-16"><p class="text-5xl font-black text-gray-900 mb-2">24/7</p><p class="text-gray-500 font-bold uppercase text-xs tracking-widest">Xizmat ko'rsatish</p></div>
                            </div>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div class="glass-card p-10 rounded-[3rem] mt-12 bg-white/40 border-white/20">
                                <i class="fas fa-gem text-4xl text-blue-500 mb-8"></i>
                                <h4 class="text-xl font-black text-gray-900 italic">Premium Flot</h4>
                                <p class="text-slate-500 text-sm mt-4 leading-relaxed">Faqat so'nggi rusumdagi hashamatli modellar.</p>
                            </div>
                            <div class="glass-card p-10 rounded-[3rem] bg-white/40 border-white/20">
                                <i class="fas fa-shipping-fast text-4xl text-orange-500 mb-8"></i>
                                <h4 class="text-xl font-black text-gray-900 italic">Tezkorlik</h4>
                                <p class="text-slate-500 text-sm mt-4 leading-relaxed">Hujjatlarni rasmiylashtirish bor-yo'g'i 15 daqiqa.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <footer class="bg-slate-900 text-white pt-24 pb-12 rounded-t-[5rem]">
                    <div class="max-w-7xl mx-auto px-8 text-center md:text-left">
                        <div class="grid grid-cols-1 lg:grid-cols-3 gap-20 mb-20">
                            <div class="lg:col-span-1">
                                <h3 class="text-4xl font-black uppercase italic tracking-tighter mb-8">Royal<span class="text-blue-500">Rent</span></h3>
                                <p class="text-slate-400 leading-relaxed text-base">Premium avtomobillar ijarasi bo'yicha Toshkentdagi yetakchi servis. Sizning qulayligingiz - bizning maqsadimiz.</p>
                            </div>
                            <div class="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
                                <div class="glass-panel bg-white/5 border-white/10 p-12 rounded-[3.5rem] backdrop-blur-md">
                                    <h4 class="text-xl font-bold mb-8 text-white uppercase tracking-widest">Bog'lanish</h4>
                                    <div class="space-y-6">
                                        <p class="flex items-center gap-5 text-slate-300"><i class="fas fa-map-marker-alt text-blue-500 text-lg"></i> Toshkent sh., Amir Temur, 108</p>
                                        <p class="flex items-center gap-5 text-slate-300"><i class="fas fa-phone-alt text-blue-500 text-lg"></i> +998 (94) 999-68-68</p>
                                        <p class="flex items-center gap-5 text-slate-300"><i class="fas fa-envelope text-blue-500 text-lg"></i> info@rentx.uz</p>
                                    </div>
                                </div>
                                <div class="flex flex-col justify-center items-center md:items-end">
                                    <h4 class="text-3xl font-black mb-8 italic text-center md:text-right">Safar boshlashga tayyormisiz?</h4>
                                    <button onclick="toggleModal(true)" class="bg-blue-600 px-14 py-6 rounded-[2.5rem] font-black text-xl hover:bg-blue-700 transition shadow-2xl shadow-blue-500/20 active:scale-95 uppercase tracking-tight">HOZIROQ BAND QILING</button>
                                </div>
                            </div>
                        </div>
                        <div class="pt-12 border-t border-white/5 text-center text-slate-500 text-xs tracking-[0.3em] uppercase">
                            &copy; 2026 ROYALRENT — BARCHA HUQUQLAR HIMOYALANGAN.
                        </div>
                    </div>
                </footer>

                <!-- AUTH MODAL -->
                <div id="authModalOverlay" class="fixed inset-0 bg-slate-900/80 backdrop-blur-sm hidden flex items-center justify-center p-4">
                    <div class="bg-white w-full max-w-sm rounded-[3rem] p-10 relative shadow-2xl text-center border border-slate-100">
                        <button onclick="toggleAuthModal(false)" class="absolute top-8 right-8 text-slate-400 hover:text-slate-900 transition"><i class="fas fa-times text-xl"></i></button>
                        <h2 id="authTitle" class="text-3xl font-black mb-8 tracking-tighter uppercase italic text-slate-800">Kirish</h2>
                        <div id="authForm" class="space-y-5 text-left">
                            <div>
                                <label class="text-[10px] font-bold text-slate-400 uppercase ml-4 mb-2 block tracking-widest">Login</label>
                                <input id="authLogin" type="text" placeholder="Login" class="w-full p-5 rounded-[1.5rem] border-none outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 font-semibold transition">
                            </div>
                            <div>
                                <label class="text-[10px] font-bold text-slate-400 uppercase ml-4 mb-2 block tracking-widest">Parol</label>
                                <input id="authPass" type="password" placeholder="Parol" class="w-full p-5 rounded-[1.5rem] border-none outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 font-semibold transition">
                            </div>
                            <div id="registerFields" class="hidden space-y-5">
                                <div>
                                    <label class="text-[10px] font-bold text-slate-400 uppercase ml-4 mb-2 block tracking-widest">To'liq Ismingiz</label>
                                    <input id="regName" type="text" placeholder="F.I.O" class="w-full p-5 rounded-[1.5rem] border-none outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 font-semibold transition">
                                </div>
                                <div>
                                    <label class="text-[10px] font-bold text-slate-400 uppercase ml-4 mb-2 block tracking-widest">Telefon</label>
                                    <input id="regPhone" type="tel" placeholder="+998" class="w-full p-5 rounded-[1.5rem] border-none outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 font-semibold transition">
                                </div>
                            </div>
                            <button id="authBtn" onclick="handleAuthAction()" class="w-full py-6 bg-slate-900 text-white font-black rounded-[1.5rem] shadow-xl active:scale-95 transition uppercase tracking-widest mt-4">KIRISH</button>
                            <p class="text-center text-sm text-slate-500 mt-6">
                                <span id="authToggleText">Akkauntingiz yo'qmi?</span> 
                                <button onclick="toggleAuthMode()" class="text-blue-600 font-bold hover:underline ml-1" id="authToggleBtn">Ro'yxatdan o'tish</button>
                            </p>
                        </div>
                    </div>
                </div>

                <!-- BAND QILISH MODALI -->
                <div id="modalOverlay" class="fixed inset-0 bg-slate-900/80 backdrop-blur-sm hidden flex items-center justify-center p-4">
                    <div class="bg-white w-full max-w-md rounded-[3rem] p-12 relative shadow-2xl border border-slate-100">
                        <button onclick="toggleModal(false)" class="absolute top-8 right-8 text-slate-400 hover:text-gray-900 transition"><i class="fas fa-times text-xl"></i></button>
                        <h2 class="text-4xl font-black mb-3 tracking-tighter italic italic">Band qilish</h2>
                        <p class="text-slate-400 text-sm mb-10 font-medium">Ma'lumotlaringizni qoldiring, menejerlarimiz siz bilan bog'lanishadi.</p>
                        <div class="space-y-5">
                            <input id="bookName" type="text" placeholder="To'liq ismingiz" value="${currentUser?.name || ''}" class="w-full p-5 rounded-[1.5rem] border-none outline-none focus:ring-2 focus:ring-blue-600 transition bg-slate-50 font-semibold">
                            <input id="bookPhone" type="tel" placeholder="Telefon raqamingiz" value="${currentUser?.phone || ''}" class="w-full p-5 rounded-[1.5rem] border-none outline-none focus:ring-2 focus:ring-blue-600 transition bg-slate-50 font-semibold">
                            <div class="relative">
                                <label class="text-[10px] font-bold text-slate-400 uppercase ml-4 mb-2 block tracking-widest">Mashinani tanlang</label>
                                <select id="bookCarSelect" class="w-full p-5 rounded-[1.5rem] border-none outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 font-semibold appearance-none">
                                    <option value="" disabled selected>Tanlang...</option>
                                    ${cars.map(c => `<option value="${c.name}">${c.name} ($${c.price})</option>`).join('')}
                                </select>
                                <i class="fas fa-chevron-down absolute right-6 bottom-6 text-slate-400 pointer-events-none"></i>
                            </div>
                            <button onclick="handleBookingSubmit()" class="w-full py-6 bg-blue-600 text-white font-black rounded-[1.5rem] shadow-xl shadow-blue-500/20 active:scale-95 transition uppercase tracking-widest mt-4">ARIZA YUBORISH</button>
                        </div>
                    </div>
                </div>
            `;
            renderCars();
        }

        // --- PROFILE DASHBOARD ---
        function renderProfile() {
            const app = document.getElementById('app');
            const myBookings = bookings.filter(b => b.clientLogin === currentUser.login);
            
            app.innerHTML = `
                <div class="min-h-screen bg-[#f8fafc] flex flex-col">
                    <nav class="bg-white border-b px-4 sm:px-8 h-20 flex items-center justify-between shadow-sm sticky top-0 z-50">
                        <div class="flex items-center gap-6">
                            <span class="text-2xl font-black italic tracking-tighter uppercase text-slate-900 cursor-pointer" onclick="navigateTo('home')">Royal<span class="text-blue-600">Rent</span></span>
                            <div class="hidden sm:block h-6 w-px bg-slate-200"></div>
                            <span class="hidden sm:block text-sm font-bold text-slate-400 uppercase tracking-widest">Mijoz Paneli</span>
                        </div>
                        <div class="flex items-center gap-4">
                            <button onclick="navigateTo('home')" class="text-sm font-bold text-slate-600 hover:text-blue-600 transition flex items-center gap-2">
                                <i class="fas fa-home"></i> <span class="hidden md:inline">Bosh sahifa</span>
                            </button>
                            <button onclick="handleLogout()" class="px-6 py-2.5 bg-red-50 text-red-600 rounded-xl text-xs font-bold hover:bg-red-100 transition shadow-sm">
                                <i class="fas fa-sign-out-alt mr-1"></i> Chiqish
                            </button>
                        </div>
                    </nav>

                    <div class="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-10 space-y-10">
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div class="md:col-span-2 bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col sm:flex-row items-center gap-10 relative overflow-hidden">
                                <div class="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 rounded-full -mr-24 -mt-24 blur-3xl"></div>
                                <div class="w-32 h-32 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2.5rem] flex items-center justify-center text-white text-5xl font-black shadow-2xl shadow-blue-200 ring-8 ring-blue-50 transition transform hover:rotate-6">
                                    ${currentUser.name.charAt(0)}
                                </div>
                                <div class="text-center sm:text-left flex-1">
                                    <h2 class="text-4xl font-black text-slate-900 tracking-tight mb-4">${currentUser.name}</h2>
                                    <div class="flex flex-wrap justify-center sm:justify-start gap-4">
                                        <span class="px-5 py-2 bg-slate-100 text-slate-600 rounded-full text-xs font-bold flex items-center gap-3 border border-slate-200">
                                            <i class="fas fa-at text-blue-500"></i> ${currentUser.login}
                                        </span>
                                        <span class="px-5 py-2 bg-slate-100 text-slate-600 rounded-full text-xs font-bold flex items-center gap-3 border border-slate-200">
                                            <i class="fas fa-phone text-blue-500"></i> ${currentUser.phone}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div class="bg-gradient-to-br from-blue-600 to-indigo-800 p-10 rounded-[3rem] shadow-2xl text-white flex flex-col justify-between relative overflow-hidden group">
                                <div class="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition duration-700"></div>
                                <div><p class="text-blue-100 text-xs font-black uppercase tracking-[0.2em] mb-2">Daraja</p><h3 class="text-2xl font-black italic tracking-tight">Premium Mijoz</h3></div>
                                <div class="mt-12">
                                    <p class="text-6xl font-black tracking-tighter mb-1">${myBookings.length}</p>
                                    <p class="text-blue-100 text-xs font-bold uppercase tracking-widest">Jami buyurtmalar</p>
                                </div>
                            </div>
                        </div>

                        <div class="space-y-8">
                            <div class="flex items-center justify-between">
                                <h3 class="text-3xl font-black text-slate-900 tracking-tight italic uppercase">Mening arizalarim</h3>
                                <button onclick="navigateTo('home')" class="text-sm font-bold text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-xl transition">Yangi buyurtma +</button>
                            </div>
                            <div class="grid grid-cols-1 gap-6">
                                ${myBookings.length === 0 ? 
                                    '<div class="bg-white p-24 rounded-[3.5rem] text-center border-2 border-dashed border-slate-200 text-slate-400 font-bold uppercase tracking-widest italic shadow-inner">Sizda hali arizalar mavjud emas</div>' : 
                                    myBookings.map(book => {
                                        const car = cars.find(c => c.name === book.carName) || { image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1983&auto=format&fit=crop', price: '??' };
                                        return `
                                        <div class="glass-card bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col sm:flex-row items-center gap-10 group hover:border-blue-300 transition duration-500">
                                            <div class="w-full sm:w-56 h-36 rounded-[2rem] overflow-hidden bg-slate-50 border relative">
                                                <img src="${car.image}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700">
                                                <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                                            </div>
                                            <div class="flex-1 text-center sm:text-left">
                                                <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 mb-4">
                                                    <h4 class="text-2xl font-black text-slate-900 italic tracking-tighter uppercase">${book.carName}</h4>
                                                    <span class="inline-flex px-4 py-1.5 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-widest ring-1 ring-blue-100">Kutilmoqda</span>
                                                </div>
                                                <div class="flex flex-wrap justify-center sm:justify-start gap-y-4 gap-x-10 text-slate-500 text-sm font-medium">
                                                    <p class="flex items-center gap-3"><i class="far fa-calendar-alt text-blue-500 text-lg"></i> ${book.date}</p>
                                                    <p class="flex items-center gap-3 font-bold text-slate-800 bg-slate-50 px-4 py-1 rounded-lg"><i class="fas fa-tag text-green-500 text-lg"></i> $${car.price} / sutka</p>
                                                </div>
                                            </div>
                                            <div class="flex gap-3">
                                                <button class="px-8 py-4 bg-slate-900 text-white rounded-2xl text-xs font-black hover:bg-blue-600 transition shadow-lg active:scale-95 uppercase tracking-widest">Batafsil</button>
                                            </div>
                                        </div>
                                    `}).reverse().join('')}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // --- ADMIN DASHBOARD ---
        function renderAdmin() {
            const app = document.getElementById('app');
            app.innerHTML = `
                <div class="min-h-screen bg-[#f1f5f9] flex flex-col md:flex-row">
                    <aside class="w-full md:w-72 bg-white border-r border-slate-200 flex flex-col sticky top-0 h-screen">
                        <div class="p-10 border-b">
                            <span class="text-2xl font-black italic tracking-tighter uppercase text-slate-900">Admin<span class="text-blue-600">Panel</span></span>
                        </div>
                        <nav class="flex-1 p-6 space-y-3 mt-6">
                            <button class="admin-sidebar-link active w-full flex items-center gap-4 px-8 py-5 rounded-2xl font-black transition text-left">
                                <i class="fas fa-chart-line text-lg"></i> Dashboard
                            </button>
                            <button onclick="navigateTo('home')" class="admin-sidebar-link w-full flex items-center gap-4 px-8 py-5 rounded-2xl font-black text-slate-400 hover:text-blue-600 transition text-left">
                                <i class="fas fa-external-link-alt text-lg"></i> Saytga o'tish
                            </button>
                        </nav>
                        <div class="p-6 border-t">
                            <button onclick="handleLogout()" class="w-full flex items-center gap-4 px-8 py-5 rounded-2xl font-black text-red-500 hover:bg-red-50 transition text-left">
                                <i class="fas fa-sign-out-alt text-lg"></i> Chiqish
                            </button>
                        </div>
                    </aside>
                    <main class="flex-1 p-8 md:p-12 space-y-12 overflow-y-auto">
                        <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
                            <div>
                                <h1 class="text-4xl font-black tracking-tighter uppercase italic text-slate-900">Dashboard</h1>
                                <p class="text-slate-400 font-bold mt-1 tracking-widest uppercase text-[10px]">Tizim holati: Online</p>
                            </div>
                            <button onclick="openAddCarModal()" class="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black text-sm shadow-2xl hover:bg-blue-600 transition active:scale-95 uppercase tracking-widest">
                                + Yangi avto qo'shish
                            </button>
                        </div>
                        
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-8">
                            <div class="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 flex items-center gap-6 group hover:scale-105 transition duration-500">
                                <div class="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-2xl shadow-inner group-hover:rotate-12 transition"><i class="fas fa-car"></i></div>
                                <div><p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Avtolar</p><p class="text-3xl font-black italic tracking-tighter">${cars.length}</p></div>
                            </div>
                            <div class="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 flex items-center gap-6 group hover:scale-105 transition duration-500">
                                <div class="w-16 h-16 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center text-2xl shadow-inner group-hover:rotate-12 transition"><i class="fas fa-envelope-open-text"></i></div>
                                <div><p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Arizalar</p><p class="text-3xl font-black italic tracking-tighter">${bookings.length}</p></div>
                            </div>
                            <div class="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 flex items-center gap-6 group hover:scale-105 transition duration-500">
                                <div class="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center text-2xl shadow-inner group-hover:rotate-12 transition"><i class="fas fa-users"></i></div>
                                <div><p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Mijozlar</p><p class="text-3xl font-black italic tracking-tighter">${users.length}</p></div>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 xl:grid-cols-12 gap-10">
                            <div class="xl:col-span-8 space-y-8">
                                <div class="flex items-center justify-between">
                                    <h2 class="text-2xl font-black tracking-tighter italic uppercase text-slate-900">Kelib tushgan arizalar</h2>
                                    <span class="px-5 py-2 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-tighter">Real-time update</span>
                                </div>
                                <div class="bg-white rounded-[3.5rem] border border-slate-100 shadow-sm overflow-hidden overflow-x-auto">
                                    <table class="w-full text-left">
                                        <thead class="bg-slate-50 text-[10px] font-black text-slate-400 border-b uppercase tracking-[0.2em]">
                                            <tr><th class="p-8">Mijoz ma'lumotlari</th><th class="p-8 text-center">Avtomobil</th><th class="p-8 text-right">Amallar</th></tr>
                                        </thead>
                                        <tbody class="divide-y divide-slate-50 text-sm">
                                            ${bookings.length === 0 ? '<tr><td colspan="3" class="p-24 text-center text-slate-300 font-black italic uppercase tracking-widest">Hozircha arizalar mavjud emas</td></tr>' : 
                                                bookings.map(book => `
                                                <tr class="hover:bg-blue-50/20 transition group">
                                                    <td class="p-8">
                                                        <p class="font-black text-slate-900 uppercase italic">${book.name}</p>
                                                        <p class="text-xs text-blue-600 font-bold mt-1">${book.phone}</p>
                                                    </td>
                                                    <td class="p-8 italic font-black text-slate-600 text-center uppercase tracking-tighter">${book.carName}</td>
                                                    <td class="p-8 text-right">
                                                        <div class="flex justify-end gap-3">
                                                            <button onclick="deleteBooking(${book.id})" class="w-12 h-12 flex items-center justify-center bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition duration-300 shadow-sm">
                                                                <i class="fas fa-trash-alt"></i>
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>`).reverse().join('')}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div class="xl:col-span-4 space-y-8">
                                <h2 class="text-2xl font-black tracking-tighter italic uppercase text-slate-900">Baza boshqaruvi</h2>
                                <div class="bg-white rounded-[3.5rem] border border-slate-100 shadow-sm p-6 space-y-4 max-h-[700px] overflow-y-auto custom-scrollbar">
                                    ${cars.map(car => `
                                        <div class="flex items-center justify-between p-5 hover:bg-slate-50 rounded-[2rem] transition group border border-transparent hover:border-slate-100">
                                            <div class="flex items-center gap-5">
                                                <img src="${car.image}" class="w-16 h-16 rounded-2xl object-cover border shadow-sm ring-2 ring-slate-50">
                                                <div>
                                                    <p class="text-base font-black text-slate-900 italic tracking-tight uppercase">${car.name}</p>
                                                    <p class="text-[10px] text-blue-600 font-black uppercase tracking-widest mt-1">$${car.price} / sutka</p>
                                                </div>
                                            </div>
                                            <div class="flex gap-2">
                                                <button onclick="editCar(${car.id})" class="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition"><i class="fas fa-edit"></i></button>
                                                <button onclick="deleteCar(${car.id})" class="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition"><i class="fas fa-trash"></i></button>
                                            </div>
                                        </div>`).join('')}
                                </div>
                            </div>
                        </div>
                    </main>
                </div>

                <div id="adminModalOverlay" class="fixed inset-0 bg-slate-900/80 backdrop-blur-md hidden flex items-center justify-center p-4">
                    <div class="bg-white w-full max-w-lg rounded-[3.5rem] p-12 relative overflow-y-auto max-h-[90vh] shadow-2xl border border-slate-100">
                        <button onclick="toggleAdminModal(false)" class="absolute top-10 right-10 text-slate-400 hover:text-slate-900 transition"><i class="fas fa-times text-xl"></i></button>
                        <h2 id="adminModalTitle" class="text-3xl font-black mb-10 italic uppercase text-blue-600 text-center tracking-tighter">Avto Ma'lumotlari</h2>
                        <div class="space-y-6">
                            <div>
                                <label class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-5 mb-2 block">Mashina Nomi</label>
                                <input id="carName" type="text" placeholder="Nomi" class="w-full p-5 rounded-[1.5rem] border-none outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 font-bold transition">
                            </div>
                            <div class="grid grid-cols-2 gap-6">
                                <div>
                                    <label class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-5 mb-2 block">Narxi ($)</label>
                                    <input id="carPrice" type="number" placeholder="Narxi" class="w-full p-5 rounded-[1.5rem] border-none outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 font-bold transition">
                                </div>
                                <div>
                                    <label class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-5 mb-2 block">Yili</label>
                                    <input id="carYear" type="number" placeholder="Yili" class="w-full p-5 rounded-[1.5rem] border-none outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 font-bold transition">
                                </div>
                            </div>
                            <div>
                                <label class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-5 mb-2 block">Rasm URL Manzili</label>
                                <input id="carImage" type="text" placeholder="URL" class="w-full p-5 rounded-[1.5rem] border-none outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 font-bold transition">
                            </div>
                            <div>
                                <label class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-5 mb-2 block">Turi</label>
                                <select id="carType" class="w-full p-5 rounded-[1.5rem] border-none outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 font-bold appearance-none transition">
                                    <option value="sedan">Sedan</option>
                                    <option value="suv">Premium</option>
                                    <option value="sport">Krossover</option>
                                    <option value="tan">Yo'l tanlamas</option>
                                </select>
                            </div>
                            <button onclick="saveCarData()" class="w-full py-6 bg-slate-900 text-white font-black rounded-[1.5rem] shadow-2xl active:scale-95 transition uppercase tracking-widest mt-6">SAQLASH VA YANGILASH</button>
                        </div>
                    </div>
                </div>
            `;
        }

        // --- RENDER DETAIL PAGE ---
        function renderDetail(id) {
            const car = cars.find(c => c.id === id);
            const app = document.getElementById('app');
            const getSpec = (label) => car.specs?.find(s => s.label === label)?.value || "—";

            app.innerHTML = `
                <div class="min-h-screen py-20 px-4 flex items-center justify-center">
                    <button onclick="navigateTo('home')" class="fixed top-8 left-8 bg-white/80 backdrop-blur-md px-8 py-4 rounded-[2rem] shadow-xl font-black hover:text-blue-600 transition z-50 flex items-center gap-3 border border-slate-100 group active:scale-95">
                        <i class="fas fa-arrow-left group-hover:-translate-x-1 transition"></i> Orqaga
                    </button>
                    <div class="max-w-6xl w-full bg-white rounded-[4.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col lg:flex-row border border-slate-100">
                        <div class="lg:w-1/2 h-[500px] lg:h-auto bg-slate-50 overflow-hidden relative">
                            <img src="${car.image}" class="w-full h-full object-cover transition duration-1000 transform hover:scale-105" onerror="this.src='https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1983&auto=format&fit=crop'">
                            <div class="absolute top-12 left-12 px-8 py-3 bg-blue-600 text-white rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-2xl">${car.type}</div>
                        </div>
                        <div class="lg:w-1/2 p-12 lg:p-24 flex flex-col justify-between bg-white relative">
                            <div class="absolute top-10 right-10 opacity-5 pointer-events-none">
                                <i class="fas fa-car-side text-[10rem] text-slate-900 rotate-12"></i>
                            </div>
                            <div class="relative">
                                <h1 class="text-7xl font-black mb-6 tracking-tighter italic text-slate-900 leading-tight">${car.name}</h1>
                                <p class="text-blue-600 font-bold uppercase tracking-[0.3em] text-[10px] mb-16 flex items-center gap-4">
                                    <span class="w-16 h-[2px] bg-blue-600 rounded-full"></span> RoyalRent Premium Selection
                                </p>
                                
                                <div class="grid grid-cols-2 gap-6 mb-16">
                                    <div class="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 text-center group hover:border-blue-200 transition duration-500 shadow-sm">
                                        <p class="text-[10px] text-slate-400 font-black uppercase mb-2 tracking-[0.2em]">Yili</p>
                                        <p class="font-black text-2xl italic text-slate-800">${car.year}</p>
                                    </div>
                                    <div class="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 text-center group hover:border-blue-200 transition duration-500 shadow-sm">
                                        <p class="text-[10px] text-slate-400 font-black uppercase mb-2 tracking-[0.2em]">Status</p>
                                        <p class="font-black text-2xl italic uppercase text-green-600">Mavjud</p>
                                    </div>
                                    <div class="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 text-center group hover:border-blue-200 transition duration-500 shadow-sm">
                                        <p class="text-[10px] text-slate-400 font-black uppercase mb-2 tracking-[0.2em]">Dvigatel</p>
                                        <p class="font-black text-2xl italic text-slate-800">${getSpec("Dvigatel")}</p>
                                    </div>
                                    <div class="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 text-center group hover:border-blue-200 transition duration-500 shadow-sm">
                                        <p class="text-[10px] text-slate-400 font-black uppercase mb-2 tracking-[0.2em]">Rangi</p>
                                        <p class="font-black text-2xl italic text-slate-800">${getSpec("Rangi")}</p>
                                    </div>
                                    <div class="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 text-center group hover:border-blue-200 transition duration-500 shadow-sm">
                                        <p class="text-[10px] text-slate-400 font-black uppercase mb-2 tracking-[0.2em]">Ot kuchi</p>
                                        <p class="font-black text-2xl italic text-slate-800">${getSpec("Ot kuchi")}</p>
                                    </div>
                                    <div class="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 text-center group hover:border-blue-200 transition duration-500 shadow-sm">
                                        <p class="text-[10px] text-slate-400 font-black uppercase mb-2 tracking-[0.2em]">Masofasi</p>
                                        <p class="font-black text-2xl italic text-slate-800">${getSpec("Masofasi")}</p>
                                    </div>
                                </div>
                            </div>

                            <div class="flex flex-col sm:flex-row items-center gap-10 pt-10 border-t border-slate-100">
                                <div class="text-center sm:text-left">
                                    <p class="text-5xl font-black text-slate-900 tracking-tighter italic leading-none">$${car.price}</p>
                                    <p class="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-3 italic">Sutkasiga ijara narxi</p>
                                </div>
                                <button onclick="toggleModal(true, '${car.name}')" class="flex-1 w-full bg-slate-900 text-white py-8 rounded-[2.5rem] font-black text-xl hover:bg-blue-600 transition shadow-[0_20px_50px_-10px_rgba(0,0,0,0.2)] active:scale-95 uppercase tracking-widest">
                                    Mashinani band qilish
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // --- CORE FUNCTIONS ---
        function renderCars() {
            const grid = document.getElementById('carGrid');
            if (!grid) return;
            const filtered = cars.filter(c => (currentFilter === 'all' || c.type === currentFilter) && c.name.toLowerCase().includes(currentSearch.toLowerCase()));
            grid.innerHTML = filtered.map(car => `
                <div class="glass-card rounded-[2.5rem] p-5 group border-white/50">
                    <div class="relative h-60 rounded-[2.2rem] overflow-hidden mb-6">
                        <img src="${car.image}" class="w-full h-full object-cover transition duration-1000 group-hover:scale-110" onerror="this.src='https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1983&auto=format&fit=crop'">
                        <div class="absolute top-5 left-5"><span class="bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-xl text-[10px] font-black text-white italic tracking-widest uppercase">${car.year} yil</span></div>
                    </div>
                    <div class="px-2 text-center sm:text-left">
                        <h3 class="font-black text-gray-900 truncate text-xl mb-1 italic tracking-tight uppercase">${car.name}</h3>
                        <p class="text-[10px] text-blue-600 font-bold uppercase tracking-widest mb-6 italic opacity-70">${car.type}</p>
                        <div class="flex justify-between items-center pt-5 border-t border-slate-100">
                            <div><p class="text-2xl font-black text-gray-900 italic tracking-tighter">$${car.price}</p><p class="text-[9px] text-gray-400 font-black uppercase tracking-widest">Sutkasiga</p></div>
                            <button onclick="navigateTo('detail', ${car.id})" class="bg-slate-900 text-white w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-blue-600 transition shadow-lg active:scale-90"><i class="fas fa-arrow-right"></i></button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        function handleBookingSubmit() {
            const name = document.getElementById('bookName').value;
            const phone = document.getElementById('bookPhone').value;
            const carName = document.getElementById('bookCarSelect').value;
            if (!name || !phone || !carName) return alert("Iltimos, barcha maydonlarni to'ldiring!");
            
            bookings.push({
                id: Date.now(),
                name, phone, carName,
                clientLogin: currentUser?.login || 'guest',
                date: new Date().toLocaleString('uz-UZ')
            });
            saveState();
            alert("Arizangiz muvaffaqiyatli yuborildi!");
            toggleModal(false);
            if (currentUser?.role === 'client') renderProfile();
        }

        function handleAuthAction() {
            const login = document.getElementById('authLogin').value;
            const pass = document.getElementById('authPass').value;
            if (isRegisterMode) {
                const name = document.getElementById('regName').value;
                const phone = document.getElementById('regPhone').value;
                if (!login || !pass || !name || !phone) return alert("Barcha maydonlarni to'ldiring!");
                if (users.find(u => u.login === login)) return alert("Ushbu login band!");
                const newUser = { login, pass, name, phone, role: 'client' };
                users.push(newUser); currentUser = newUser;
                saveState(); toggleAuthModal(false); navigateTo('profile');
            } else {
                if (login === 'admin' && pass === '12345') { currentUser = { login: 'admin', role: 'admin', name: 'Admin' }; saveState(); toggleAuthModal(false); navigateTo('admin'); return; }
                const user = users.find(u => u.login === login && u.pass === pass);
                if (user) { currentUser = user; saveState(); toggleAuthModal(false); navigateTo('profile'); }
                else alert("Login yoki parol xato!");
            }
        }

        function handleLogout() { currentUser = null; saveState(); navigateTo('home'); }
        function toggleAuthMode() { isRegisterMode = !isRegisterMode; document.getElementById('authTitle').innerText = isRegisterMode ? 'Ro\'yxatdan o\'tish' : 'Kirish'; document.getElementById('authBtn').innerText = isRegisterMode ? 'RO\'YXATDAN O\'TISH' : 'KIRISH'; document.getElementById('registerFields').classList.toggle('hidden', !isRegisterMode); }
        function toggleAuthModal(s) { isRegisterMode = false; document.getElementById('authModalOverlay').classList.toggle('hidden', !s); }
        function toggleModal(s, carName = null) { document.getElementById('modalOverlay').classList.toggle('hidden', !s); if(s && carName) document.getElementById('bookCarSelect').value = carName; }
        function toggleAdminModal(s) { document.getElementById('adminModalOverlay').classList.toggle('hidden', !s); }
        function handleSearch(e) { currentSearch = e.target.value; renderCars(); }
        function setFilter(t, b) { currentFilter = t; document.querySelectorAll('.category-pill').forEach(x => x.classList.remove('active')); b.classList.add('active'); renderCars(); }

        // --- ADMIN CRUD ---
        function openAddCarModal() { editingCarId = null; toggleAdminModal(true); setTimeout(() => { document.getElementById('carName').value = ''; document.getElementById('carPrice').value = ''; }, 10); }
        function editCar(id) { editingCarId = id; const car = cars.find(c => c.id === id); toggleAdminModal(true); setTimeout(() => { document.getElementById('carName').value = car.name; document.getElementById('carPrice').value = car.price; document.getElementById('carYear').value = car.year; document.getElementById('carImage').value = car.image; document.getElementById('carType').value = car.type; }, 10); }
        function saveCarData() { const n = document.getElementById('carName').value; const p = Number(document.getElementById('carPrice').value); const y = document.getElementById('carYear').value; const i = document.getElementById('carImage').value; const t = document.getElementById('carType').value; if (editingCarId) { const idx = cars.findIndex(c => c.id === editingCarId); cars[idx] = { ...cars[idx], name: n, price: p, year: y, image: i, type: t }; } else { cars.unshift({ id: Date.now(), name: n, price: p, year: y, image: i, type: t, specs: [] }); } saveState(); toggleAdminModal(false); renderAdmin(); }
        function deleteCar(id) { if(confirm("O'chirilsinmi?")) { cars = cars.filter(c => c.id !== id); saveState(); renderAdmin(); } }
        function deleteBooking(id) { if(confirm("Arizani o'chirmoqchimisiz?")) { bookings = bookings.filter(b => b.id !== id); saveState(); renderAdmin(); } }

        window.onload = () => navigateTo('home');
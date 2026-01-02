 // 1. EXTENDED DATABASE (Brands, Locations, Courses)
        const products = [
            {
                id: 1,
                title: "MacBook Pro M3 Pro",
                category: "Electronics",
                brand: "Apple",
                price: 1800,
                location: "UAE",
                condition: "New",
                image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca4?q=80&w=1000&auto=format&fit=crop",
                desc: "Brand new sealed box. Shipping available to Sudan. 18GB RAM, 512GB SSD. Space Black.",
                phone: "971500000000"
            },
            {
                id: 2,
                title: "IELTS Preparation Masterclass",
                category: "Courses",
                brand: "Other",
                price: 50,
                location: "Khartoum",
                condition: "Digital",
                image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=1000&auto=format&fit=crop",
                desc: "Complete IELTS preparation course. Includes PDF materials, 10 hours of video, and mock exams. Access via Drive.",
                phone: "249912345678"
            },
            {
                id: 3,
                title: "Nike Air Jordan 1 High",
                category: "Shoes",
                brand: "Nike",
                price: 120,
                location: "Egypt",
                condition: "New",
                image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1000&auto=format&fit=crop",
                desc: "Original Nike Air Jordan. Size 43. Imported from Cairo store. Available in Maadi or shipping.",
                phone: "201000000000"
            },
            {
                id: 4,
                title: "Medical Scrubs Set",
                category: "Clothing",
                brand: "Other",
                price: 35,
                location: "Gezira",
                condition: "New",
                image: "https://m.media-amazon.com/images/I/51wXk-vC+HL._AC_SX569_.jpg",
                desc: "High quality fabric, dark blue. Available in sizes S, M, L. Perfect for Med students in Wad Madani.",
                phone: "249123456789"
            },
            {
                id: 5,
                title: "Canon 5D Mark IV",
                category: "Electronics",
                brand: "Other",
                price: 250000,
                location: "Red Sea",
                condition: "Used",
                image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop",
                desc: "Professional camera used for one project. Shutter count very low. Price in SDG. Located in Port Sudan.",
                phone: "249999888777"
            },
            {
                id: 6,
                title: "Web Development Bootcamp",
                category: "Courses",
                brand: "Udemy",
                price: 20,
                location: "Saudi Arabia",
                condition: "Digital",
                image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=1000&auto=format&fit=crop",
                desc: "Full stack web development course account. React, Node.js, and MongoDB. Lifetime access.",
                phone: "966500000000"
            }
        ];

        // 2. DOM ELEMENTS
        const grid = document.getElementById('products-grid');
        const filters = {
            search: document.getElementById('searchInput'),
            cat: document.getElementById('catFilter'),
            brand: document.getElementById('brandFilter'),
            loc: document.getElementById('locFilter'),
            minPrice: document.getElementById('minPrice'),
            maxPrice: document.getElementById('maxPrice')
        };

        // 3. RENDER LOGIC
        function render(data) {
            grid.innerHTML = '';
            
            if (data.length === 0) {
                grid.innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; padding: 60px;">
                        <i class="fas fa-search" style="font-size: 3rem; color: #e0e0e0; margin-bottom: 20px;"></i>
                        <h3 style="color: var(--neutral-gray);">No matches found</h3>
                        <p style="color: #aaa;">Try adjusting your filters or price range.</p>
                    </div>
                `;
                return;
            }

            data.forEach(item => {
                // WhatsApp Message
                const msg = `Hello, I'm interested in the [${item.title}] (${item.brand}) listed in ${item.location} for ${item.price}.`;
                const waLink = `https://wa.me/${item.phone}?text=${encodeURIComponent(msg)}`;

                // Card HTML
                const card = `
                    <div class="card">
                        <div class="card-img-wrap">
                            <div class="badges">
                                <span class="badge b-cond">${item.condition}</span>
                                <span class="badge b-brand">${item.brand}</span>
                            </div>
                            <img src="${item.image}" alt="${item.title}">
                            <div class="location-tag"><i class="fas fa-map-marker-alt"></i> ${item.location}</div>
                        </div>
                        
                        <div class="card-content">
                            <span class="cat-label">${item.category}</span>
                            <h3 class="prod-title">${item.title}</h3>
                            
                            <div class="desc-box">
                                <p class="desc-txt" id="desc-${item.id}">${item.desc}</p>
                                <button class="toggle-btn" onclick="toggleText(${item.id})" id="btn-${item.id}">See Details</button>
                            </div>

                            <span class="price">${item.price.toLocaleString()} <span style="font-size:0.6em; color:#888;">SDG</span></span>

                            <div class="card-actions">
                                <a href="${waLink}" target="_blank" class="btn-wa">
                                    <i class="fab fa-whatsapp"></i> Contact Seller
                                </a>
                            </div>
                        </div>
                    </div>
                `;
                grid.innerHTML += card;
            });
        }

        // 4. DESCRIPTION TOGGLE
        window.toggleText = function(id) {
            const txt = document.getElementById(`desc-${id}`);
            const btn = document.getElementById(`btn-${id}`);
            txt.classList.toggle('expanded');
            btn.innerText = txt.classList.contains('expanded') ? 'Show Less' : 'See Details';
        }

        // 5. FILTERING LOGIC
        function applyFilters() {
            const searchVal = filters.search.value.toLowerCase();
            const catVal = filters.cat.value;
            const brandVal = filters.brand.value;
            const locVal = filters.loc.value;
            // Handle large numbers or empty inputs
            const minP = filters.minPrice.value ? parseFloat(filters.minPrice.value) : 0;
            const maxP = filters.maxPrice.value ? parseFloat(filters.maxPrice.value) : Infinity;

            const filteredData = products.filter(p => {
                const matchSearch = p.title.toLowerCase().includes(searchVal) || p.desc.toLowerCase().includes(searchVal);
                const matchCat = catVal === 'all' || p.category === catVal;
                const matchBrand = brandVal === 'all' || p.brand === brandVal;
                const matchLoc = locVal === 'all' || p.location === locVal;
                const matchPrice = p.price >= minP && p.price <= maxP;

                return matchSearch && matchCat && matchBrand && matchLoc && matchPrice;
            });

            render(filteredData);
        }

        // 6. EVENT LISTENERS
        Object.values(filters).forEach(input => {
            input.addEventListener('input', applyFilters);
        });

        // Initial Call
        render(products);

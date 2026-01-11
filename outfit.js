// ==========================================
        // OUTFIT DATA - EDIT HERE
        // ==========================================
        const outfits = [
            {
                id: 1,
                name: "Summer Floral Dress", 
                occasion: "casual", season: "summer", type: "dress", color: "multi", gender: "women", 
                image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=600&fit=crop",
                // Products for this outfit
                products: [
                    { name: "Sweetheart Neck Flare Maxi Dress", price: "₹485", link: "https://www.myntra.com/dresses/sheetal+associates/sheetal-associates-floral-printed-georgette-sweetheart-neck-fit-and-flare-maxi-dress/30397930/buy", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQvxW0ItszxvdQCDGp3LEWpBga83f8w3B5EEjHKJG8FfdDEuRNJhejnP7SAnCjLm11hSMQHHcc6i6plkrmEvxpWLgJshf525YHH5NXKPSU" },
                    { name: "Floral Printed Tiered Dress", price: "₹899", link: "https://www.amazon.in/Janasya-Womens-Georgette-Printed-JAA25DR01149-XL/dp/B0DTV4XQ2W?source=ps-sl-shoppingads-lpcontext&ref_=fplfs&smid=A1WYWER0W24N8S&th=1&psc=1", image: "https://m.media-amazon.com/images/I/81QRGevfDcL._SY879_.jpg" },
                    { name: "White & Pink Floral Print Wrap Dress", price: "₹1031", link: "https://www.myntra.com/dresses/sassafras/sassafras-white--pink-floral-print-wrap-dress/10856278/buy", image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQOQ3xNE4rpqxWTYsbBM7A1nGHRLam_q_86YXMg1g_eubCHC2qoUNU-NTNLZR9v1WsUBe4FkIMd1wFduH05B3OMjwdppcTTlUXPJ7At3mT4oNj1S35QZxOX" },
                    { name: "Floral Print A-Line Dress", price: "₹663", link: "https://www.myntra.com/dresses/stylum/stylum-women-floral-print-a-line-dress/29997697/buy", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTlpkLBjQxp3eANS12awQE9qPtLlbOs0UX4XwsA7JRx7xe2rzhTtRtRGo0eAKbWkHFNL0YCvw7pzcqKhqqpS6DKQIc-MmJgv85FNycQrBuJJIWzsPVCyhhI" },
                    { name: "TOPLOT Women's Floral Print Dress", price: "₹699", link: "https://www.amazon.in/TOPLOT-Dress-Floral-Dress-5133-Rama-XXL-Turquoise/dp/B0CV7KZ9ZK?source=ps-sl-shoppingads-lpcontext&ref_=fplfs&smid=A1WYWER0W24N8S&th=1&psc=1", image: "https://m.media-amazon.com/images/I/61dTXlPgpiL._SY879_.jpg" },
                    { name: "Calf Length Georgette Floral Printed Tiered Dress", price: "₹895 ", link: "https://www.amazon.in/dp/B0DTV3X24V/ref=sspa_dk_detail_2?pd_rd_i=B0DTV3X24V&pd_rd_w=wjWkD&content-id=amzn1.sym.67d3dec9-3503-44a1-a945-e969d04cca69&pf_rd_p=67d3dec9-3503-44a1-a945-e969d04cca69&pf_rd_r=Q0F7HRD5KAHY63Y5WYBH&pd_rd_wg=j5wTf&pd_rd_r=f25b9e74-cf79-4fbd-b0a7-09e2eca8c72d&aref=TWol5BZNgs&sp_csd=d2lkZ2V0TmFtZT1zcF9kZXRhaWxfdGhlbWF0aWM&th=1&psc=1", image: "https://m.media-amazon.com/images/I/81wFQok3P3L._SY879_.jpg" }
                ]
            },
            { 
                id: 2,
                name: "Classic Black Suit", 
                occasion: "formal", season: "all", type: "suit", color: "black", gender: "men", 
                image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=600&fit=crop",
                products: [
                    { name: "WINTAGE Men's Tuxedo Black 2PC Suit", price: "₹4,179", link: "https://www.amazon.in/WINTAGE-Mens-Tuxedo-Black-Suit/dp/B0BCKX5JHL?source=ps-sl-shoppingads-lpcontext&ref_=fplfs&smid=A1WYWER0W24N8S&th=1&psc=1", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSik8oBQgYDemedPmtVvBvwcQBqZwWG_55l9op56eCyGXG0rI1aTzSNe9NFv08Ac8W_VpFBWiEAM03Prr7risIFna0_5gdODKfZ3aq7PIa32lRcT-Pn_wf_dg" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" }
                ]
            },
            { 
                id: 3, name: "Beach Casual", occasion: "casual", season: "summer", type: "casual-wear", color: "white", gender: "unisex",
                image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=600&fit=crop",
                products: [
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" }
                ]
            },
            { id: 4, name: "Party Sequin Dress", occasion: "party", season: "all", type: "dress", color: "red", gender: "women", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=600&fit=crop",
                products: [
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" }
                ]
            },
            { id: 5, name: "Business Professional", occasion: "business", season: "all", type: "suit", color: "blue", gender: "men", image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&h=600&fit=crop",
                products: [
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" }
                ]
            },
            { id: 6, name: "Winter Coat Ensemble", occasion: "casual", season: "winter", type: "casual-wear", color: "black", gender: "unisex", image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=400&h=600&fit=crop",
                products: [
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" }
                ]
            },
            { id: 7, name: "Traditional Ethnic Wear", occasion: "wedding", season: "all", type: "ethnic", color: "multi", gender: "women", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=600&fit=crop",
                products: [
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" }
                ]
            },
            { id: 8, name: "Spring Pastels", occasion: "casual", season: "spring", type: "dress", color: "multi", gender: "women", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=600&fit=crop",
                products: [
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" }
                ]
            },
            { id: 9, name: "Gym Activewear", occasion: "casual", season: "all", type: "sportswear", color: "black", gender: "unisex", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=600&fit=crop",
                products: [
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" }
                ]
            },
            { id: 10, name: "Fall Sweater Look", occasion: "casual", season: "fall", type: "casual-wear", color: "green", gender: "unisex", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=600&fit=crop",
                products: [
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" }
                ]
            },
            { id: 11, name: "Wedding Guest Attire", occasion: "wedding", season: "all", type: "dress", color: "blue", gender: "women", image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop",
                products: [
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" }
                ]
            },
            { id: 12, name: "Evening Gown", occasion: "formal", season: "all", type: "dress", color: "red", gender: "women", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=600&fit=crop",
                products: [
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" }
                ]
            },
            { id: 13, name: "Summer Linen Suit", occasion: "business", season: "summer", type: "suit", color: "white", gender: "men", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=600&fit=crop",
                products: [
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" }
                ]
            },
            { id: 14, name: "Yoga Outfit", occasion: "casual", season: "all", type: "sportswear", color: "multi", gender: "unisex", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=600&fit=crop",
                products: [
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" }
                ]
            },
            { id: 15, name: "Holiday Party Dress", occasion: "party", season: "winter", type: "dress", color: "green", gender: "women", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=600&fit=crop",
                products: [
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" }
                ]
            },
            { id: 16, name: "Men's Casual Jeans", occasion: "casual", season: "all", type: "casual-wear", color: "blue", gender: "men", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=600&fit=crop",
                products: [
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" }
                ]
            },
            { id: 17, name: "Women's Blazer Set", occasion: "business", season: "all", type: "suit", color: "black", gender: "women", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=600&fit=crop",
                products: [
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" }
                ]
            },
            { id: 18, name: "Men's Tuxedo", occasion: "formal", season: "all", type: "suit", color: "black", gender: "men", image: "https://images.unsplash.com/photo-1621976498727-9e5d56476276?w=400&h=600&fit=crop",
                products: [
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" },
                    { name: "", price: "", link: "", image: "" }
                ]
            }
        ];

        // Function to handle empty product lists (so the code doesn't break if you forget to add links)
        function getProductData(outfit) {
            if (outfit.products) {
                return outfit.products;
            }
            // Return 6 blank placeholders if no links are defined yet
            // Now with a placeholder image logic
            return Array(6).fill({
                name: "Link Coming Soon",
                price: "$ --",
                link: "#",
                image: "https://placehold.co/200x200?text=No+Image" // Fallback placeholder image
            });
        }

        // Login functionality
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const loginPage = document.getElementById('loginPage');
            const homePage = document.getElementById('homePage');
            loginPage.style.display = 'none';
            homePage.classList.add('active');
            homePage.style.display = 'block';
            renderOutfits(outfits);
        });

        // Logout functionality
        document.getElementById('logoutBtn').addEventListener('click', logout);
        document.getElementById('logoutBtn2').addEventListener('click', logout);

        function logout() {
            const loginPage = document.getElementById('loginPage');
            const homePage = document.getElementById('homePage');
            const detailPage = document.getElementById('detailPage');

            homePage.classList.remove('active');
            homePage.style.display = 'none';
            detailPage.classList.remove('active');
            detailPage.style.display = 'none';
            loginPage.style.display = 'flex';
            document.getElementById('loginForm').reset();
        }

        // Back button functionality
        document.getElementById('backBtn').addEventListener('click', function() {
            document.getElementById('detailPage').classList.remove('active');
            document.getElementById('detailPage').style.display = 'none';
            document.getElementById('homePage').classList.add('active');
            document.getElementById('homePage').style.display = 'block';
        });

        // Filter functionality
        const filters = {
            occasion: document.getElementById('occasionFilter'),
            season: document.getElementById('seasonFilter'),
            type: document.getElementById('typeFilter'),
            color: document.getElementById('colorFilter'),
            gender: document.getElementById('genderFilter')
        };

        Object.values(filters).forEach(filter => {
            filter.addEventListener('change', applyFilters);
        });

        function applyFilters() {
            const filtered = outfits.filter(outfit => {
                const occasionMatch = filters.occasion.value === 'all' || outfit.occasion === filters.occasion.value;
                const seasonMatch = filters.season.value === 'all' || outfit.season === filters.season.value || outfit.season === 'all';
                const typeMatch = filters.type.value === 'all' || outfit.type === filters.type.value;
                const colorMatch = filters.color.value === 'all' || outfit.color === filters.color.value;
                const genderMatch = filters.gender.value === 'all' || outfit.gender === filters.gender.value || outfit.gender === 'unisex';
                return occasionMatch && seasonMatch && typeMatch && colorMatch && genderMatch;
            });

            renderOutfits(filtered);
        }

        function renderOutfits(outfitsToRender) {
            const grid = document.getElementById('outfitsGrid');
            const noResults = document.getElementById('noResults');

            if (outfitsToRender.length === 0) {
                grid.style.display = 'none';
                noResults.style.display = 'block';
                return;
            }

            grid.style.display = 'grid';
            noResults.style.display = 'none';

            grid.innerHTML = outfitsToRender.map(outfit => `
                <div class="outfit-card" onclick="showDetail(${outfit.id})">
                    <div class="outfit-image">
                        <img src="${outfit.image}" alt="${outfit.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                        <div class="emoji-fallback" style="display:none;">✨</div>
                    </div>
                    <div class="outfit-info">
                        <h3>${outfit.name}</h3>
                        <div class="outfit-tags">
                            <span class="tag">${outfit.occasion}</span>
                            <span class="tag">${outfit.season}</span>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // ==========================================
        // DETAIL VIEW FUNCTION (UPDATED)
        // ==========================================
        function showDetail(outfitId) {
            const outfit = outfits.find(o => o.id === outfitId);
            if (!outfit) return;

            // Get the list of 6 products for this specific outfit
            const products = getProductData(outfit);

            const detailCard = document.getElementById('detailCard');
            // Build the blocks HTML with IMAGES
            const blocksHTML = products.map(prod => `
                <a href="${prod.link}" target="_blank" class="product-block">
                    <img src="${prod.image}" alt="${prod.name}" onerror="this.src='https://placehold.co/200x200?text=No+Image'">
                    <h3>${prod.name}</h3>
                    <div class="price">${prod.price}</div>
                    <div class="cta">Shop Now</div>
                </a>
            `).join('');

            // Inject HTML: Header + Grid
            detailCard.innerHTML = `
                <div class="detail-header">
                    <img src="${outfit.image}" alt="${outfit.name}">
                    <h1>${outfit.name}</h1>
                    <p>Complete the look with these items</p>
                </div>

                <div class="product-grid-container">
                    ${blocksHTML}
                </div>
            `;

            document.getElementById('homePage').classList.remove('active');
            document.getElementById('homePage').style.display = 'none';
            document.getElementById('detailPage').classList.add('active');
            document.getElementById('detailPage').style.display = 'block';
        }
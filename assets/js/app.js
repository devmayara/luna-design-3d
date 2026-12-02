        // Banco de Dados dos Produtos LUNA Design 3D
        const products = [
            {
                id: 1,
                name: "Vaso Mare Canelado",
                category: "vasos",
                categoryLabel: "Vaso Canelado",
                price: 189.00,
                color: "Off-White Fosco",
                dimensions: "28cm (A) x 16cm (L)",
                description: "Vaso escultórico com linhas verticais que desenham sombras suaves. Equilibrado para flores secas ou galhos em aparadores e mesas.",
                image: "assets/images/vasos-canelados/1.png",
                imageAlt: "Vaso canelado off-white em ambiente claro",
                imagePosition: "center 32%"
            },
            {
                id: 2,
                name: "Conjunto Eclipse",
                category: "vasos",
                categoryLabel: "Par de Vasos",
                price: 349.00,
                color: "Preto e Off-White",
                dimensions: "Preto: 28 x 18cm / Claro: 24 x 16cm",
                description: "Par complementar com formas arredondadas e texturas caneladas. Reúne contraste entre tons para uma composição escultural completa.",
                image: "assets/images/vasos-canelados/2.png",
                imageAlt: "Dois vasos canelados, um preto e um off-white",
                imagePosition: "center 38%"
            },
            {
                id: 3,
                name: "Dupla Solstício",
                category: "vasos",
                categoryLabel: "Conjunto Canelado",
                price: 379.00,
                color: "Preto e Off-White",
                dimensions: "Preto: 29 x 18cm / Claro: 25 x 16cm",
                description: "Conjunto com vaso preto e vaso claro sobre bandeja oval. Uma composição pronta para aparadores, estantes e mesas laterais.",
                image: "assets/images/vasos-canelados/3.png",
                imageAlt: "Conjunto de vasos canelados em preto e off-white",
                imagePosition: "center 35%"
            },
            {
                id: 4,
                name: "Bandeja Alba",
                category: "bandejas",
                categoryLabel: "Bandeja Canelada",
                price: 159.00,
                color: "Cinza Urbano",
                dimensions: "29cm (Diâmetro) x 5cm (A)",
                description: "Bandeja circular com borda elevada e recortes contínuos. Ideal para objetos pequenos, velas e organização de mesa.",
                image: "assets/images/bandejas/1.png",
                imageAlt: "Bandeja circular cinza com copo canelado",
                imagePosition: "center 40%"
            },
            {
                id: 5,
                name: "Bandeja Noctis",
                category: "bandejas",
                categoryLabel: "Bandeja Retangular",
                price: 179.00,
                color: "Preto Fosco",
                dimensions: "32cm x 18cm x 5cm",
                description: "Bandeja retangular canelada para apoiar perfumes e cosméticos. Estrutura firme com acabamento escuro e discreto.",
                image: "assets/images/bandejas/2.png",
                imageAlt: "Bandeja retangular preta com frascos sobre bancada",
                imagePosition: "center 48%"
            },
            {
                id: 6,
                name: "Bandeja Aura Oval",
                category: "bandejas",
                categoryLabel: "Bandeja Oval",
                price: 169.00,
                color: "Off-White",
                dimensions: "34cm x 23cm x 4cm",
                description: "Forma oval ampla com base estável para compor vasos, pequenos objetos ou bandeja de serviço decorativa.",
                image: "assets/images/bandejas/3.png",
                imageAlt: "Bandeja oval off-white com vasos canelados",
                imagePosition: "center 42%"
            },
            {
                id: 7,
                name: "Organizador Estante",
                category: "organizadores",
                categoryLabel: "Organizador de Banho",
                price: 219.00,
                color: "Off-White",
                dimensions: "29cm x 20cm x 12cm",
                description: "Organizador modular com divisórias abertas para toalhas, produtos de cuidado e acessórios de uso diário.",
                image: "assets/images/organizadores/1.png",
                imageAlt: "Organizador modular off-white com produtos de banho",
                imagePosition: "center 45%"
            },
            {
                id: 8,
                name: "Painel Linear",
                category: "organizadores",
                categoryLabel: "Organizador de Parede",
                price: 249.00,
                color: "Preto e Off-White",
                dimensions: "42cm x 35cm x 10cm",
                description: "Sistema vertical de nichos canelados para papéis, toalhas e objetos. Combina armazenamento compacto e presença gráfica.",
                image: "assets/images/organizadores/2.png",
                imageAlt: "Organizador vertical canelado preto e off-white",
                imagePosition: "center 40%"
            },
            {
                id: 9,
                name: "Organizador Atelier",
                category: "organizadores",
                categoryLabel: "Organizador de Mesa",
                price: 199.00,
                color: "Cinza Claro",
                dimensions: "30cm x 22cm x 13cm",
                description: "Bandeja modular para joias, pincéis e pequenos objetos. Reúne compartimentos visíveis em uma única base.",
                image: "assets/images/organizadores/3.png",
                imageAlt: "Organizador modular com acessórios sobre mesa",
                imagePosition: "center 42%"
            }
        ];

        let cart = [];

        // Renderizar Cards de Produtos
        function renderProducts(filter = 'todos') {
            const grid = document.getElementById('products-grid');
            const filtered = filter === 'todos' ? products : products.filter(p => p.category === filter);

            grid.innerHTML = filtered.map(product => `
                <article class="product-card bg-luna-bg border border-luna-black/10 p-3 sm:p-4 flex flex-col">
                    <div class="product-photo relative aspect-[1.18] overflow-hidden bg-luna-lightGray">
                        <img src="${product.image}" alt="${product.imageAlt}" loading="lazy" style="object-position:${product.imagePosition}">
                        <span class="absolute top-3 left-3 text-[9px] uppercase tracking-[0.14em] bg-luna-bg/90 px-3 py-2">${product.categoryLabel}</span>
                        <button type="button" onclick="openProductModal(${product.id})" aria-label="Ver detalhes de ${product.name}" class="absolute bottom-3 right-3 bg-luna-bg text-luna-black text-[9px] uppercase tracking-[0.13em] px-4 py-3 hover:bg-luna-black hover:text-luna-white transition-colors">
                            Ver detalhes <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                        </button>
                    </div>
                    <div class="px-2 pt-5 pb-2 flex-1 flex flex-col">
                        <div class="flex justify-between items-start gap-3">
                            <div>
                                <h3 class="font-display text-2xl leading-tight text-luna-black">${product.name}</h3>
                                <p class="text-[10px] text-luna-gray mt-2">${product.dimensions}</p>
                            </div>
                            <span class="text-[10px] whitespace-nowrap text-luna-gray">${product.color.split(' ')[0]}</span>
                        </div>
                        <div class="pt-4 mt-auto flex items-center justify-between gap-3">
                            <span class="font-display text-2xl text-luna-black">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
                            <button onclick="addToCart(${product.id})" class="button-press bg-luna-black text-luna-white text-[9px] uppercase tracking-[0.14em] px-4 py-3 hover:bg-luna-gray">
                                + Sacola
                            </button>
                        </div>
                    </div>
                </article>
            `).join('');
        }

        // Filtrar Produtos
        function filterProducts(category) {
            document.querySelectorAll('.filter-btn').forEach(btn => {
                if (btn.dataset.filter === category) {
                    btn.classList.remove('bg-luna-bg', 'text-luna-black');
                    btn.classList.add('bg-luna-black', 'text-luna-white');
                    btn.setAttribute('aria-pressed', 'true');
                } else {
                    btn.classList.remove('bg-luna-black', 'text-luna-white');
                    btn.classList.add('bg-luna-bg', 'text-luna-black');
                    btn.setAttribute('aria-pressed', 'false');
                }
            });
            renderProducts(category);
        }

        // Modal de Detalhes do Produto
        function openProductModal(id) {
            const product = products.find(p => p.id === id);
            if (!product) return;

            const modalContent = document.getElementById('modal-content');
            modalContent.innerHTML = `
                <div class="product-photo h-[280px] md:h-[430px] overflow-hidden bg-luna-lightGray">
                    <img src="${product.image}" alt="${product.imageAlt}" style="object-position:${product.imagePosition}">
                </div>
                <div class="p-7 sm:p-9 flex flex-col justify-between space-y-6">
                    <div>
                        <span class="text-[10px] uppercase tracking-widest-lg text-luna-gray">${product.categoryLabel}</span>
                        <h3 id="modal-heading" class="font-display text-3xl font-normal text-luna-black mt-1">${product.name}</h3>
                        <p class="font-display text-xl text-luna-black mt-2">R$ ${product.price.toFixed(2).replace('.', ',')}</p>
                        
                        <p class="text-sm text-luna-gray font-light leading-relaxed mt-4">
                            ${product.description}
                        </p>

                        <div class="mt-6 pt-4 border-t border-luna-black/10 space-y-2 text-xs text-luna-gray">
                            <p><strong class="text-luna-black font-normal">Acabamento:</strong> ${product.color}</p>
                            <p><strong class="text-luna-black font-normal">Dimensões:</strong> ${product.dimensions}</p>
                            <p><strong class="text-luna-black font-normal">Material:</strong> Biopolímero PLA Sustentável</p>
                        </div>
                    </div>

                    <button onclick="addToCart(${product.id}); closeProductModal();" class="button-press w-full bg-luna-black text-luna-white text-[10px] uppercase tracking-[0.16em] py-4 rounded-full hover:bg-luna-gray">
                        Adicionar à Sacola
                    </button>
                </div>
            `;

            const modal = document.getElementById('product-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeProductModal() {
            const modal = document.getElementById('product-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        // Gerenciamento da Sacola
        function addToCart(id) {
            const product = products.find(p => p.id === id);
            const existing = cart.find(item => item.id === id);
            if (existing) {
                existing.qty += 1;
            } else {
                cart.push({ ...product, qty: 1 });
            }
            updateCartUI();
            showToast(`"${product.name}" adicionado à sacola.`);
        }

        function removeFromCart(id) {
            cart = cart.filter(item => item.id !== id);
            updateCartUI();
        }

        function updateCartUI() {
            const badge = document.getElementById('cart-badge');
            const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
            
            if (totalItems > 0) {
                badge.textContent = totalItems;
                badge.classList.remove('hidden');
            } else {
                badge.classList.add('hidden');
            }

            const container = document.getElementById('cart-items-container');
            const totalEl = document.getElementById('cart-total');

            if (cart.length === 0) {
                container.innerHTML = `<p class="text-sm text-luna-gray text-center py-12 font-light">Sua sacola está vazia.</p>`;
                totalEl.textContent = 'R$ 0,00';
                return;
            }

            let totalValue = 0;
            container.innerHTML = cart.map(item => {
                totalValue += item.price * item.qty;
                return `
                    <div class="flex items-center gap-4 bg-luna-bg p-3">
                        <img src="${item.image}" alt="" class="w-14 h-14 object-cover flex-shrink-0">
                        <div>
                            <h4 class="text-sm font-normal text-luna-black">${item.name}</h4>
                            <p class="text-xs text-luna-gray">${item.qty}x R$ ${item.price.toFixed(2).replace('.', ',')}</p>
                        </div>
                        <button onclick="removeFromCart(${item.id})" class="ml-auto text-[10px] text-luna-gray hover:text-luna-black px-2 py-1">Remover</button>
                    </div>
                `;
            }).join('');

            totalEl.textContent = `R$ ${totalValue.toFixed(2).replace('.', ',')}`;
        }

        function toggleCartModal() {
            const modal = document.getElementById('cart-modal');
            const button = document.getElementById('cart-toggle');
            const isOpening = modal.classList.contains('hidden');
            modal.classList.toggle('hidden');
            modal.classList.toggle('flex');
            button.setAttribute('aria-expanded', String(isOpening));
        }

        function checkoutSimulation() {
            if (cart.length === 0) {
                showToast('Adicione peças à sacola antes de finalizar.');
                return;
            }
            cart = [];
            updateCartUI();
            toggleCartModal();
            showToast('Pedido recebido! Nossa equipe enviará os detalhes por e-mail.');
        }

        // Modais e Formulários
        function openCustomOrderModal() {
            const modal = document.getElementById('custom-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeCustomOrderModal() {
            const modal = document.getElementById('custom-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function submitCustomOrder(e) {
            e.preventDefault();
            closeCustomOrderModal();
            e.target.reset();
            showToast('Solicitação enviada! Responderemos em breve.');
        }

        function handleNewsletter(e) {
            e.preventDefault();
            e.target.reset();
            showToast('Bem-vinda à LUNA Design 3D!');
        }

        function toggleMobileMenu() {
            const menu = document.getElementById('mobile-menu');
            const button = document.getElementById('mobile-menu-btn');
            menu.classList.toggle('hidden');
            const isExpanded = !menu.classList.contains('hidden');
            button.setAttribute('aria-expanded', String(isExpanded));
            button.setAttribute('aria-label', isExpanded ? 'Fechar menu' : 'Abrir menu');
        }

        // Toast Notification
        function showToast(message) {
            const toast = document.getElementById('toast-notification');
            const msgEl = document.getElementById('toast-message');
            msgEl.textContent = message;
            toast.classList.remove('translate-y-24', 'opacity-0');
            setTimeout(() => {
                toast.classList.add('translate-y-24', 'opacity-0');
            }, 3500);
        }

        // Animações de Scroll
        function initReveal() {
            const reveals = document.querySelectorAll('.reveal');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            }, { threshold: 0.1 });

            reveals.forEach(el => observer.observe(el));
        }

        window.addEventListener('DOMContentLoaded', () => {
            renderProducts();
            updateCartUI();
            initReveal();
        });
    
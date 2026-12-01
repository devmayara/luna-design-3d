        // Banco de Dados dos Produtos LUNA Design 3D
        const products = [
            {
                id: 1,
                name: "Vaso Solis Ondulado",
                category: "vasos",
                categoryLabel: "Vaso Escultural",
                price: 189.00,
                color: "Off-White Fosco",
                dimensions: "24cm (A) x 16cm (L)",
                description: "Silhueta orgânica com relevos helicoidais contínuos. Ideal para arranjos secos ou como peça escultural protagonista em aparadores e mesas de centro.",
                image: "assets/images/image copy 2.png",
                imageAlt: "Vaso ondulado off-white ao lado de uma bandeja canelada",
                imagePosition: "center 32%"
            },
            {
                id: 2,
                name: "Vaso Noctis Canelado",
                category: "vasos",
                categoryLabel: "Vaso Escultural",
                price: 219.00,
                color: "Preto Fosco Profundo",
                dimensions: "28cm (A) x 15cm (L)",
                description: "Linhas verticais rigorosas que criam contraste arquitetônico imediato. Acabamento aveludado de toque suave.",
                image: "assets/images/image.png",
                imageAlt: "Vaso preto canelado em composição com vasos claros",
                imagePosition: "20% 58%"
            },
            {
                id: 3,
                name: "Bandeja Aura Circular",
                category: "bandejas",
                categoryLabel: "Bandeja Minimalista",
                price: 139.00,
                color: "Cinza Urbano / Off-White",
                dimensions: "26cm (Diâmetro) x 3.5cm (A)",
                description: "Borda elevada de espessura arquitetônica. Perfeita para compor bandejas de café, perfumes na penteadeira ou velas aromáticas.",
                image: "assets/images/image copy.png",
                imageAlt: "Bandeja canelada com joias sobre uma mesa de madeira",
                imagePosition: "center 35%"
            },
            {
                id: 4,
                name: "Bandeja Plissê",
                category: "bandejas",
                categoryLabel: "Bandeja Canelada",
                price: 149.00,
                color: "Preto Fosco Profundo",
                dimensions: "22cm (Diâmetro) x 4.5cm (A)",
                description: "Exterior totalmente canelado com interior liso. Une organização funcional e estética contemporânea.",
                image: "assets/images/image copy.png",
                imageAlt: "Detalhe da bandeja canelada em ambiente natural",
                imagePosition: "center 42%"
            },
            {
                id: 5,
                name: "Porta-Objetos Cylinder",
                category: "organizadores",
                categoryLabel: "Organizador",
                price: 98.00,
                color: "Preto Fosco Profundo",
                dimensions: "13cm (A) x 9.5cm (L)",
                description: "Versatilidade para pincéis de maquiagem, utensílios de escritório ou pequenas folhagens.",
                image: "assets/images/image.png",
                imageAlt: "Pequeno recipiente cilíndrico canelado junto à coleção",
                imagePosition: "88% 62%"
            },
            {
                id: 6,
                name: "VasoSphere Minimal",
                category: "vasos",
                categoryLabel: "Vaso Esférico",
                price: 165.00,
                color: "Off-White Fosco",
                dimensions: "18cm (A) x 17cm (L)",
                description: "Proporções equilibradas inspiradas nas fases da lua. Traz leveza imediata para nichos e estantes.",
                image: "assets/images/image copy 2.png",
                imageAlt: "Vaso off-white com linhas orgânicas e acabamento fosco",
                imagePosition: "63% 38%"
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
                            Ver detalhes <span aria-hidden="true">↗</span>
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
    
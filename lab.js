/* ============================================
   KEENWIIX LAB — DATA + INTERACTIONS
   Loaded after ds.js on lab pages
   ============================================ */

(function () {
    'use strict';

    /* ----------------------------------------
       DATA — 30 palettes
       ---------------------------------------- */
    const palettes = [
        { name: 'Cloud Dancer',      tags: ['Спокойствие', 'Тёмное'],      colors: ['#0B0B0B', '#2B2B2B', '#A8A29A', '#E6E2D8', '#F2F0EA'] },
        { name: 'Walnut Retro',      tags: ['Землистое', 'Ретро'],   colors: ['#2B1D16', '#6B4A33', '#C49A6C', '#E8D8C3', '#F5EEE4'] },
        { name: 'Sage & Stone',      tags: ['Спокойствие', 'Землистое'],    colors: ['#1F2621', '#4A5D4E', '#8FA98B', '#D9E0D2', '#F4F1E8'] },
        { name: 'Dusty Pink × Camel',tags: ['Пастельное', 'Землистое'],  colors: ['#2A2320', '#8C6A56', '#C99A8A', '#E8CFC2', '#F6EFE8'] },
        { name: 'Neon Shock',        tags: ['Смелое', 'Цифровое'],   colors: ['#0E0E0E', '#1B1B1B', '#AAFF00', '#FFE000', '#FF3D81'] },
        { name: 'Mermaidcore',       tags: ['Цифровое', 'Пастельное'], colors: ['#191970', '#00CED1', '#8A2BE2', '#C7D6E8', '#E6F7F5'] },
        { name: 'Soft Surrealism',   tags: ['Пастельное', 'Цифровое'], colors: ['#1A1A2E', '#E6E6FA', '#FFCB9A', '#A8C8EC', '#F7F2EC'] },
        { name: 'Clubroom Contrast', tags: ['Тёмное', 'Редакционное'], colors: ['#0A0A0A', '#1C1A17', '#C9A227', '#EDE3CF', '#7A1F2B'] },
        { name: 'Thermal Glow',      tags: ['Смелое', 'Цифровое'],   colors: ['#12061E', '#6D28D9', '#F43F5E', '#FB923C', '#FDE68A'] },
        { name: 'Tangerine Disco',   tags: ['Ретро', 'Смелое'],      colors: ['#2B0F0A', '#E2481F', '#FF8A3D', '#9AD8B6', '#F6E7D2'] },
        { name: 'Olive Ink',         tags: ['Землистое', 'Редакционное'],colors: ['#141A12', '#3E4A32', '#7C8B5A', '#B9BF9E', '#EFEFE2'] },
        { name: 'Clay & Cream',      tags: ['Землистое', 'Спокойствие'],     colors: ['#2E211B', '#8B5E45', '#C68F6A', '#EBD3BB', '#FBEFE2'] },
        { name: 'Moss Fog',          tags: ['Спокойствие', 'Землистое'],     colors: ['#18201B', '#3F5247', '#7E9B87', '#BFCFBF', '#F0F2EA'] },
        { name: 'Lavender Dusk',     tags: ['Пастельное', 'Спокойствие'],     colors: ['#1C1830', '#4B3F72', '#9A86C4', '#D8CDEA', '#F4F0F8'] },
        { name: 'Butter & Ink',      tags: ['Редакционное', 'Смелое'],  colors: ['#111111', '#3A3320', '#E8C95C', '#F1E3B0', '#FAF6E8'] },
        { name: 'Coral Reef',        tags: ['Смелое', 'Пастельное'],     colors: ['#14202B', '#2E6F82', '#6FC2B8', '#FFB39A', '#FFF0E4'] },
        { name: 'Cobalt Paper',      tags: ['Цифровое', 'Редакционное'],colors:['#0C1A33', '#1E4FA3', '#5B8FE6', '#C6D9F5', '#F2F6FC'] },
        { name: 'Espresso Tonic',    tags: ['Тёмное', 'Землистое'],     colors: ['#17100C', '#3B241A', '#A86B45', '#D9B48C', '#F4E6D4'] },
        { name: 'Pistachio Dream',   tags: ['Пастельное', 'Спокойствие'],     colors: ['#1B2417', '#5A7A46', '#A9C47F', '#DDE9C6', '#F6F8ED'] },
        { name: 'Berry Sorbet',      tags: ['Смелое', 'Пастельное'],     colors: ['#241226', '#6E2A5B', '#C25A92', '#F0AEC4', '#FCE8EE'] },
        { name: 'Slate Blue',        tags: ['Спокойствие', 'Цифровое'],    colors: ['#0F1720', '#25384A', '#5D7C94', '#A9BECD', '#EAF1F5'] },
        { name: 'Cherry Cola',       tags: ['Ретро', 'Тёмное'],      colors: ['#16090B', '#4A121B', '#9E2333', '#E36A72', '#F6D9D2'] },
        { name: 'Sunwashed Soft',    tags: ['Пастельное', 'Спокойствие'],     colors: ['#2A2620', '#7B705C', '#C4B49B', '#E4D8C6', '#F6F1E7'] },
        { name: 'Electric Bloom',    tags: ['Смелое', 'Цифровое'],    colors: ['#100A1A', '#7C2AE8', '#FF4FB8', '#FFD23F', '#E9F7FF'] },
        { name: 'Sepia Archive',     tags: ['Редакционное', 'Ретро'], colors: ['#1A1510', '#5A4432', '#A78462', '#DCC3A3', '#F4EAD9'] },
        { name: 'Copper Rain',       tags: ['Тёмное', 'Землистое'],     colors: ['#1A1110', '#5A332B', '#B46A52', '#E0A88F', '#F8E6D9'] },
        { name: 'Glacier Mint',      tags: ['Спокойствие', 'Цифровое'],    colors: ['#0C1A1B', '#1E4A4D', '#55A6A3', '#BFE3DF', '#F0FAF7'] },
        { name: 'Powder & Steel',    tags: ['Пастельное', 'Спокойствие'],     colors: ['#1C2126', '#4A5866', '#8DA0B3', '#CBD6E0', '#F2F6F9'] },
        { name: 'Marigold',          tags: ['Смелое', 'Ретро'],      colors: ['#211507', '#7A4A0B', '#E29B1E', '#F5C85A', '#FDF0CF'] },
        { name: 'Ink & Blush',       tags: ['Редакционное', 'Пастельное'],colors: ['#12100F', '#3D3532', '#C69B8E', '#E9D2C9', '#FAF1EB'] }
    ];

    /* ----------------------------------------
       DATA — 33 typefaces
       ---------------------------------------- */
    const fonts = [
        { name: 'Inter',                 cat: 'Гротеск',        stack: "'Inter', sans-serif",                 sample: 'Ясность в любом размере.' },
        { name: 'Geist',                 cat: 'Гротеск',        stack: "'Geist', sans-serif",                 sample: 'Создан для экрана.' },
        { name: 'DM Sans',               cat: 'Гротеск',        stack: "'DM Sans', sans-serif",               sample: 'Дружелюбно, без крика.' },
        { name: 'Manrope',               cat: 'Гротеск',        stack: "'Manrope', sans-serif",               sample: 'Современно, с манерами.' },
        { name: 'Onest',                 cat: 'Гротеск',        stack: "'Onest', sans-serif",                 sample: 'Тёплый и тихий.' },
        { name: 'Figtree',               cat: 'Гротеск',        stack: "'Figtree', sans-serif",               sample: 'Мягкие линии, ясный ум.' },
        { name: 'Plus Jakarta Sans',     cat: 'Гротеск',        stack: "'Plus Jakarta Sans', sans-serif",     sample: 'Структура с теплом.' },
        { name: 'Outfit',                cat: 'Гротеск',        stack: "'Outfit', sans-serif",                sample: 'Геометрия и открытость.' },
        { name: 'Work Sans',             cat: 'Гротеск',        stack: "'Work Sans', sans-serif",             sample: 'Создан для работы.' },
        { name: 'Poppins',               cat: 'Гротеск',        stack: "'Poppins', sans-serif",               sample: 'Круги с уверенностью.' },
        { name: 'Space Grotesk',         cat: 'Акцентные',     stack: "'Space Grotesk', sans-serif",         sample: 'Система, а не гайдлайн.', cls: 'lg' },
        { name: 'Bricolage Grotesque',   cat: 'Акцентные',     stack: "'Bricolage Grotesque', sans-serif",   sample: 'С характером.', cls: 'xl' },
        { name: 'Syne',                  cat: 'Акцентные',     stack: "'Syne', sans-serif",                  sample: 'ХАРАКТЕР В КАЖДОМ ЗНАКЕ', cls: 'lg upper' },
        { name: 'Unbounded',             cat: 'Акцентные',     stack: "'Unbounded', sans-serif",             sample: 'Форма будущего.', cls: 'lg' },
        { name: 'Oswald',                cat: 'Акцентные',     stack: "'Oswald', sans-serif",                sample: 'ПЛОТНО И ДРАМАТИЧНО', cls: 'lg upper' },
        { name: 'Anton',                 cat: 'Акцентные',     stack: "'Anton', sans-serif",                 sample: 'ОДНА СТРОКА. ВСЁ ВНЕ.', cls: 'lg upper' },
        { name: 'Instrument Serif',      cat: 'Засечки',       stack: "'Instrument Serif', serif",           sample: 'Тихо, но громко.', cls: 'xl' },
        { name: 'Fraunces',              cat: 'Засечки',       stack: "'Fraunces', serif",                   sample: 'Сделано человеческими руками.', cls: 'lg' },
        { name: 'Playfair Display',      cat: 'Засечки',       stack: "'Playfair Display', serif",           sample: 'Авторитет редакции.', cls: 'lg' },
        { name: 'Lora',                  cat: 'Засечки',       stack: "'Lora', serif",                       sample: 'Чтение не спеша.' },
        { name: 'Newsreader',            cat: 'Засечки',       stack: "'Newsreader', serif",                 sample: 'мягко, но со смыслом', cls: 'lg', extra: 'font-style:italic;' },
        { name: 'Gloock',                cat: 'Засечки',       stack: "'Gloock', serif",                     sample: 'Постоянство, не ностальгия.', cls: 'lg' },
        { name: 'DM Serif Display',      cat: 'Засечки',       stack: "'DM Serif Display', serif",           sample: 'Высокий контраст, минимум шума.', cls: 'lg' },
        { name: 'Crimson Pro',           cat: 'Засечки',       stack: "'Crimson Pro', serif",                sample: 'Книги, но для веба.' },
        { name: 'Geist Mono',            cat: 'Моно',        stack: "'Geist Mono', monospace",             sample: '#AAFF00 · 01 · ТОКЕНЫ', cls: 'sm' },
        { name: 'JetBrains Mono',        cat: 'Моно',        stack: "'JetBrains Mono', monospace",         sample: 'const calm = true;', cls: 'sm' },
        { name: 'IBM Plex Mono',         cat: 'Моно',        stack: "'IBM Plex Mono', monospace",          sample: '--token: value;', cls: 'sm' },
        { name: 'Space Mono',            cat: 'Моно',        stack: "'Space Mono', monospace",             sample: 'LAB / 2026', cls: 'sm' },
        { name: 'Atkinson Hyperlegible', cat: 'Доступные',  stack: "'Atkinson Hyperlegible', sans-serif", sample: 'Читаемость прекрасна.' },
        { name: 'Inclusive Sans',        cat: 'Доступные',  stack: "'Inclusive Sans', sans-serif",        sample: 'Для каждого читателя.' },
        { name: 'Lexend',                cat: 'Доступные',  stack: "'Lexend', sans-serif",                sample: 'Фокус без усилий.' },
        { name: 'Caveat',                cat: 'Рукописные', stack: "'Caveat', cursive",                   sample: 'немного человеческого', cls: 'xl' },
        { name: 'Shantell Sans',         cat: 'Рукописные', stack: "'Shantell Sans', cursive",            sample: 'ручная работа, не беспорядок', cls: 'lg' }
    ];

    const pairings = [
        { a: 'Instrument Serif', b: 'Geist',             note: 'Редакционный заголовок, спокойный интерфейс.' },
        { a: 'Bricolage Grotesque', b: 'Inter',           note: 'Характер только в заголовке.' },
        { a: 'Syne', b: 'Onest',                          note: 'Графический заголовок, тёплый основной текст.' },
        { a: 'Geist', b: 'Geist Mono',                    note: 'Продукт и код в одном голосе.' },
        { a: 'Fraunces', b: 'DM Sans',                    note: 'Тёплая редакция с дружелюбным текстом.' },
        { a: 'Gloock', b: 'Figtree',                      note: 'Высокий контраст смягчён округлым гротеском.' },
        { a: 'Space Grotesk', b: 'Inter',                 note: 'Текущая система Keenwiix.' },
        { a: 'Playfair Display', b: 'Lora',               note: 'Две засечки, разный вес истории.' },
        { a: 'Anton', b: 'Atkinson Hyperlegible',         note: 'Громкое заявление, доступное чтение.' },
        { a: 'Caveat', b: 'Manrope',                      note: 'Рукописный акцент на спокойной структуре.' },
        { a: 'Unbounded', b: 'Figtree',                   note: 'Футуристичный заголовок, мягкий спутник.' },
        { a: 'Newsreader Italic', b: 'Work Sans',         note: 'Акцентное слово, рабочий основной текст.' }
    ];

    /* ----------------------------------------
       SHARED HELPERS
       ---------------------------------------- */
    const toast = document.getElementById('lab-toast');
    let toastTimer = null;

    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 1600);
    }

    async function copyText(text, message) {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
            } else {
                throw new Error('Clipboard API unavailable');
            }
        } catch (err) {
            const area = document.createElement('textarea');
            area.value = text;
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            try { document.execCommand('copy'); } catch (e) { /* ignore */ }
            document.body.removeChild(area);
        }
        showToast(message || 'Скопировано');
    }

    function observeReveals(nodes) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced || !('IntersectionObserver' in window)) {
            nodes.forEach(el => el.classList.add('animate'));
            return;
        }
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
        nodes.forEach(el => observer.observe(el));
    }

    function slug(value) {
        return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }

    function cssForPalette(p) {
        return [
            ':root {',
            `  --bg: ${p.colors[0]};`,
            `  --surface: ${p.colors[1]};`,
            `  --border: ${p.colors[2]};`,
            `  --accent: ${p.colors[3]};`,
            `  --text: ${p.colors[4]};`,
            '}'
        ].join('\n');
    }

    function buildFilters(container, values, active, onSelect) {
        if (!container) return;
        container.innerHTML = values.map(value =>
            `<button class="filter-btn${value === active ? ' active' : ''}" data-filter="${value}">${value}</button>`
        ).join('');
        container.addEventListener('click', (event) => {
            const button = event.target.closest('.filter-btn');
            if (!button) return;
            active = button.dataset.filter;
            container.querySelectorAll('.filter-btn').forEach(el => el.classList.toggle('active', el === button));
            onSelect(active);
        });
    }

    /* ----------------------------------------
       COLOR LAB PAGE
       ---------------------------------------- */
    const paletteGrid = document.getElementById('palette-grid');

    if (paletteGrid) {
        const preview = document.getElementById('palette-preview');
        const previewBars = document.getElementById('preview-bars');
        const previewName = document.getElementById('preview-name');
        const paletteSearch = document.getElementById('palette-search');
        const filterBar = document.getElementById('palette-filters');

        let activeFilter = 'Все';
        let query = '';
        const moods = ['Все'].concat(Array.from(new Set(palettes.reduce((all, p) => all.concat(p.tags), []))));

        buildFilters(filterBar, moods, activeFilter, (value) => {
            activeFilter = value;
            renderPalettes();
        });

        function renderPalettes() {
            const list = palettes.filter((p) => {
                const matchesFilter = activeFilter === 'Все' || p.tags.includes(activeFilter);
                const haystack = (p.name + ' ' + p.tags.join(' ') + ' ' + p.colors.join(' ')).toLowerCase();
                return matchesFilter && haystack.includes(query);
            });

            paletteGrid.innerHTML = list.map((p) => {
                const index = palettes.indexOf(p);
                return `
                <article class="palette-card" data-index="${index}" tabindex="0" role="button" aria-label="Превью ${p.name}">
                    <div class="palette-card-head">
                        <span class="idx">${String(index + 1).padStart(2, '0')}</span>
                        <h3>${p.name}</h3>
                    </div>
                    <div class="palette-tags">
                        ${p.tags.map(tag => `<span class="palette-tag">${tag}</span>`).join('')}
                    </div>
                    <div class="palette-strip">
                        ${p.colors.map(color => `<span style="background:${color}"></span>`).join('')}
                    </div>
                    <div class="palette-hexes">
                        ${p.colors.map(color => `<button class="hex-btn" data-hex="${color}">${color}</button>`).join('')}
                    </div>
                    <div class="palette-actions">
                        <button class="mini-btn" data-action="copy-css" data-index="${index}">Копировать CSS-переменные</button>
                        <button class="mini-btn" data-action="copy-name" data-index="${index}">Копировать название</button>
                    </div>
                </article>`;
            }).join('');

            if (!list.length) {
                paletteGrid.innerHTML = '<p class="lab-note">Ничего не найдено. Попробуйте другое настроение или hex.</p>';
                return;
            }

            observeReveals(Array.from(paletteGrid.querySelectorAll('.palette-card')));
            if (preview && list.length) applyPreview(palettes.indexOf(list[0]));
        }

        function applyPreview(index) {
            const p = palettes[index];
            if (!p || !preview) return;

            preview.style.setProperty('--pv-bg', p.colors[0]);
            preview.style.setProperty('--pv-surface', p.colors[1]);
            preview.style.setProperty('--pv-accent', p.colors[4]);
            preview.style.setProperty('--pv-text', p.colors[4]);
            preview.style.setProperty('--pv-muted', p.colors[3]);

            if (previewBars) {
                Array.from(previewBars.children).forEach((bar, i) => {
                    bar.style.background = p.colors[i];
                });
            }
            if (previewName) previewName.textContent = p.name;

            paletteGrid.querySelectorAll('.palette-card').forEach(card => {
                card.classList.toggle('active', Number(card.dataset.index) === index);
            });
        }

        paletteGrid.addEventListener('click', (event) => {
            const hexButton = event.target.closest('.hex-btn');
            if (hexButton) {
                event.stopPropagation();
                copyText(hexButton.dataset.hex, `${hexButton.dataset.hex} скопирован`);
                hexButton.classList.add('copied');
                setTimeout(() => hexButton.classList.remove('copied'), 1200);
                return;
            }

            const actionButton = event.target.closest('[data-action]');
            if (actionButton) {
                event.stopPropagation();
                const index = Number(actionButton.dataset.index);
                if (actionButton.dataset.action === 'copy-css') {
                    copyText(cssForPalette(palettes[index]), `CSS скопирован — ${palettes[index].name}`);
                } else {
                    copyText(palettes[index].name, 'Название скопировано');
                }
                return;
            }

            const card = event.target.closest('.palette-card');
            if (card) applyPreview(Number(card.dataset.index));
        });

        paletteGrid.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            const card = event.target.closest('.palette-card');
            if (card) {
                event.preventDefault();
                applyPreview(Number(card.dataset.index));
            }
        });

        if (paletteSearch) {
            paletteSearch.addEventListener('input', () => {
                query = paletteSearch.value.toLowerCase().trim();
                renderPalettes();
            });
        }

        renderPalettes();
    }

    /* ----------------------------------------
       TYPE LAB PAGE
       ---------------------------------------- */
    const typeGrid = document.getElementById('type-grid');

    if (typeGrid) {
        const typeSearch = document.getElementById('type-search');
        const typeFilterBar = document.getElementById('type-filters');
        const liveInput = document.getElementById('type-live-input');
        const pairingGrid = document.getElementById('pairing-grid');

        let activeTypeFilter = 'Все';
        let typeQuery = '';
        let liveText = null;
        const categories = ['Все'].concat(Array.from(new Set(fonts.map(font => font.cat))));

        buildFilters(typeFilterBar, categories, activeTypeFilter, (value) => {
            activeTypeFilter = value;
            renderTypes();
        });

        function renderTypes() {
            const list = fonts.filter((font) => {
                const matchesFilter = activeTypeFilter === 'Все' || font.cat === activeTypeFilter;
                const haystack = (font.name + ' ' + font.cat + ' ' + font.stack).toLowerCase();
                return matchesFilter && haystack.includes(typeQuery);
            });

            typeGrid.innerHTML = list.map((font) => {
                const index = fonts.indexOf(font);
                return `
                <article class="type-card">
                    <div class="type-card-head">
                        <span class="idx">${String(index + 1).padStart(2, '0')}</span>
                        <h3>${font.name}</h3>
                        <span class="role">${font.cat}</span>
                    </div>
                    <div class="type-sample ${font.cls || ''}" style="font-family:${font.stack}; ${font.extra || ''}">${liveText || font.sample}</div>
                    <div class="type-card-foot">
                        <code>${font.stack}</code>
                        <button class="mini-btn" data-copy-font="${index}">Копировать CSS</button>
                    </div>
                </article>`;
            }).join('');

            if (!list.length) {
                typeGrid.innerHTML = '<p class="lab-note">Шрифты не найдены.</p>';
                return;
            }

            observeReveals(Array.from(typeGrid.querySelectorAll('.type-card')));
        }

        typeGrid.addEventListener('click', (event) => {
            const button = event.target.closest('[data-copy-font]');
            if (!button) return;
            const font = fonts[Number(button.dataset.copyFont)];
            copyText(`font-family: ${font.stack};`, `CSS для ${font.name} скопирован`);
        });

        if (typeSearch) {
            typeSearch.addEventListener('input', () => {
                typeQuery = typeSearch.value.toLowerCase().trim();
                renderTypes();
            });
        }

        if (liveInput) {
            liveInput.addEventListener('input', () => {
                liveText = liveInput.textContent.trim() || 'Дизайн — это то, что чувствуешь.';
                typeGrid.querySelectorAll('.type-sample').forEach(el => {
                    el.textContent = liveText;
                });
            });
        }

        if (pairingGrid) {
            pairingGrid.innerHTML = pairings.map(pair => `
                <div class="pairing-card">
                    <span class="pair-title">Пара</span>
                    <span class="pair-a">${pair.a}</span>
                    <span class="pair-b">${pair.b}</span>
                    <p class="lab-note">${pair.note}</p>
                </div>
            `).join('');
        }

        renderTypes();
    }
})();

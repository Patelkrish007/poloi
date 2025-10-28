// Data Management
class SnippetsApp {
    constructor() {
        this.currentLanguage = 'js';
        this.currentCategory = 'all';
        this.currentView = 'grid';
        this.searchQuery = '';
        this.snippets = {};
        this.favorites = this.loadFavorites();
        this.practiced = this.loadPracticed();
        this.filters = {
            favoritesOnly: false,
            practicedOnly: false,
            sortBy: 'name'
        };

        this.init();
    }

    async init() {
        await this.loadAllSnippets();
        this.setupEventListeners();
        this.renderSnippets();
        this.updateBadges();
    }

    async loadAllSnippets() {
        try {
            const languages = ['js', 'react', 'css', 'node', 'jsDom'];
            const files = {
                js: 'core-js.json',
                jsDom: 'js-dom.json',
                react: 'react.json',
                css: 'css.json',
                node: 'nodeexpress.json'
            };

            // Run all fetches in parallel
            const results = await Promise.all(
                languages.map(async lang => {
                    const response = await fetch(files[lang]);
                    const data = await response.json();
                    return [lang, this.processSnippets(data, lang)];
                })
            );

            // Convert results to an object
            this.snippets = Object.fromEntries(results);

        } catch (error) {
            console.error('Error loading snippets:', error);
        }
    }

    processSnippets(data, lang) {
        const snippets = [];
        const categories = new Set();

        for (const [name, snippet] of Object.entries(data)) {
            if (typeof snippet === 'object' && snippet.prefix) {
                const category = this.extractCategory(name, snippet.description);
                categories.add(category);

                snippets.push({
                    id: `${lang}-${snippet.prefix}`,
                    name: name,
                    prefix: snippet.prefix,
                    body: Array.isArray(snippet.body) ? snippet.body.join('\n') : snippet.body,
                    description: snippet.description || '',
                    category: category,
                    language: lang
                });
            }
        }

        this.updateCategories(lang, Array.from(categories));
        return snippets;
    }

    extractCategory(name, description) {
        const text = (name + ' ' + description).toLowerCase();

        if (text.includes('console') || text.includes('log')) return 'Console & Logging';
        if (text.includes('variable') || text.includes('const') || text.includes('let')) return 'Variables';
        if (text.includes('function') || text.includes('arrow')) return 'Functions';
        if (text.includes('array') || text.includes('map') || text.includes('filter')) return 'Arrays';
        if (text.includes('object')) return 'Objects';
        if (text.includes('string')) return 'Strings';
        if (text.includes('loop') || text.includes('for') || text.includes('while')) return 'Loops';
        if (text.includes('async') || text.includes('promise')) return 'Async/Await';
        if (text.includes('react') || text.includes('component')) return 'Components';
        if (text.includes('hook') || text.includes('use')) return 'Hooks';
        if (text.includes('route') || text.includes('router')) return 'Routes';
        if (text.includes('controller')) return 'Controllers';
        if (text.includes('model') || text.includes('schema')) return 'Models';
        if (text.includes('css') || text.includes('style')) return 'Styling';
        if (text.includes('flex') || text.includes('grid')) return 'Layout';
        if (text.includes('animation')) return 'Animations';

        return 'Other';
    }

    updateCategories(lang, categories) {
        if (!this.categories) this.categories = {};
        this.categories[lang] = categories.sort();
    }

    loadFavorites() {
        const saved = localStorage.getItem('favorites');
        return saved ? JSON.parse(saved) : [];
    }

    saveFavorites() {
        localStorage.setItem('favorites', JSON.stringify(this.favorites));
    }

    loadPracticed() {
        const saved = localStorage.getItem('practiced');
        return saved ? JSON.parse(saved) : [];
    }

    savePracticed() {
        localStorage.setItem('practiced', JSON.stringify(this.practiced));
    }

    toggleFavorite(id) {
        const index = this.favorites.indexOf(id);
        if (index > -1) {
            this.favorites.splice(index, 1);
        } else {
            this.favorites.push(id);
        }
        this.saveFavorites();
        this.updateBadges();
        this.renderSnippets();
    }

    isFavorite(id) {
        return this.favorites.includes(id);
    }

    isPracticed(id) {
        return this.practiced.includes(id);
    }

    markPracticed(id) {
        if (!this.practiced.includes(id)) {
            this.practiced.push(id);
            this.savePracticed();
        }
    }

    getFilteredSnippets() {
        let snippets = this.snippets[this.currentLanguage] || [];

        // Filter by category
        if (this.currentCategory !== 'all') {
            snippets = snippets.filter(s => s.category === this.currentCategory);
        }

        // Filter by search query
        if (this.searchQuery) {
            const query = this.searchQuery.toLowerCase();
            snippets = snippets.filter(s =>
                s.name.toLowerCase().includes(query) ||
                s.prefix.toLowerCase().includes(query) ||
                s.description.toLowerCase().includes(query) ||
                s.body.toLowerCase().includes(query)
            );
        }

        // Filter by favorites
        if (this.filters.favoritesOnly) {
            snippets = snippets.filter(s => this.isFavorite(s.id));
        }

        // Filter by practiced
        if (this.filters.practicedOnly) {
            snippets = snippets.filter(s => this.isPracticed(s.id));
        }

        // Sort
        snippets = this.sortSnippets(snippets);

        return snippets;
    }

    sortSnippets(snippets) {
        switch (this.filters.sortBy) {
            case 'name':
                return snippets.sort((a, b) => a.name.localeCompare(b.name));
            case 'recent':
                return snippets.reverse();
            case 'popular':
                return snippets.sort((a, b) => {
                    const aCount = this.isPracticed(a.id) ? 1 : 0;
                    const bCount = this.isPracticed(b.id) ? 1 : 0;
                    return bCount - aCount;
                });
            default:
                return snippets;
        }
    }

    setupEventListeners() {
        // Language buttons
        document.querySelectorAll('.language-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const lang = e.currentTarget.dataset.language;
                this.switchLanguage(lang);
            });
        });

        // Global search
        const searchInput = document.getElementById('globalSearch');
        searchInput.addEventListener('input', (e) => {
            this.searchQuery = e.target.value;
            this.renderSnippets();
        });

        // View toggle
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const view = e.currentTarget.dataset.view;
                this.switchView(view);
            });
        });

        // Filter button
        const filterBtn = document.getElementById('filterBtn');
        const filterMenu = document.getElementById('filterMenu');
        filterBtn.addEventListener('click', () => {
            filterMenu.classList.toggle('active');
        });

        // Close filter menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!filterBtn.contains(e.target) && !filterMenu.contains(e.target)) {
                filterMenu.classList.remove('active');
            }
        });

        // Filter options
        document.getElementById('filterFavorites').addEventListener('change', (e) => {
            this.filters.favoritesOnly = e.target.checked;
            this.renderSnippets();
        });

        document.getElementById('filterPracticed').addEventListener('change', (e) => {
            this.filters.practicedOnly = e.target.checked;
            this.renderSnippets();
        });

        document.getElementById('sortBy').addEventListener('change', (e) => {
            this.filters.sortBy = e.target.value;
            this.renderSnippets();
        });

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Modal
        this.setupModalListeners();
    }

    setupModalListeners() {
        const modal = document.getElementById('snippetModal');
        const modalClose = document.getElementById('modalClose');
        const modalOverlay = document.getElementById('modalOverlay');

        modalClose.addEventListener('click', () => this.closeModal());
        modalOverlay.addEventListener('click', () => this.closeModal());

        // Modal tabs
        document.querySelectorAll('.modal-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const tabName = e.currentTarget.dataset.tab;
                this.switchTab(tabName);
            });
        });

        // Modal actions
        document.getElementById('modalFavorite').addEventListener('click', () => {
            if (this.currentSnippet) {
                this.toggleFavorite(this.currentSnippet.id);
                this.updateModalFavoriteButton();
            }
        });

        document.getElementById('modalCopy').addEventListener('click', () => {
            if (this.currentSnippet) {
                this.copyToClipboard(this.currentSnippet.body);
            }
        });

        document.getElementById('copyCodeBtn').addEventListener('click', () => {
            if (this.currentSnippet) {
                this.copyToClipboard(this.currentSnippet.body);
            }
        });

        // Practice mode
        document.getElementById('practiceReset').addEventListener('click', () => {
            this.resetPractice();
        });

        const practiceInput = document.getElementById('practiceInput');
        practiceInput.addEventListener('input', (e) => {
            this.handlePracticeInput(e.target.value);
        });
    }

    switchLanguage(lang) {
        this.currentLanguage = lang;
        this.currentCategory = 'all';

        // Update UI
        document.querySelectorAll('.language-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.language === lang);
        });

        this.renderCategories();
        this.renderSnippets();
        this.updateBreadcrumb();
    }

    switchView(view) {
        this.currentView = view;

        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === view);
        });

        const container = document.getElementById('snippetsContainer');
        container.classList.toggle('list-view', view === 'list');
    }

    renderCategories() {
        const categoryList = document.getElementById('categoryList');
        const categories = this.categories[this.currentLanguage] || [];

        categoryList.innerHTML = `
            <button class="category-btn active" data-category="all">
                All Snippets
            </button>
            ${categories.map(cat => `
                <button class="category-btn" data-category="${cat}">
                    ${cat}
                </button>
            `).join('')}
        `;

        categoryList.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const category = e.currentTarget.dataset.category;
                this.switchCategory(category);
            });
        });
    }

    switchCategory(category) {
        this.currentCategory = category;

        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === category);
        });

        this.renderSnippets();
        this.updateBreadcrumb();
    }

    renderSnippets() {
        const container = document.getElementById('snippetsContainer');
        const snippets = this.getFilteredSnippets();

        if (snippets.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="ri-inbox-line"></i>
                    <h3>No snippets found</h3>
                    <p>Try adjusting your filters or search query</p>
                </div>
            `;
            return;
        }

        container.innerHTML = snippets.map(snippet => this.createSnippetCard(snippet)).join('');

        // Add event listeners
        container.querySelectorAll('.snippet-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.snippet-action-btn')) {
                    const id = card.dataset.id;
                    const snippet = snippets.find(s => s.id === id);
                    this.openModal(snippet);
                }
            });
        });

        container.querySelectorAll('.snippet-favorite-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = btn.closest('.snippet-card').dataset.id;
                this.toggleFavorite(id);
            });
        });
    }

    createSnippetCard(snippet) {
        const isFav = this.isFavorite(snippet.id);
        const previewBody = snippet.body.split('\n').slice(0, 3).join('\n');

        return `
            <div class="snippet-card" data-id="${snippet.id}">
                <div class="snippet-card-header">
                    <div>
                        <h3 class="snippet-card-title">${snippet.name}</h3>
                        <span class="snippet-card-prefix">${snippet.prefix}</span>
                    </div>
                    <div class="snippet-card-actions">
                        <button class="snippet-action-btn snippet-favorite-btn ${isFav ? 'favorited' : ''}">
                            <i class="${isFav ? 'ri-heart-fill' : 'ri-heart-line'}"></i>
                        </button>
                    </div>
                </div>
                <p class="snippet-card-description">${snippet.description}</p>
                <pre class="snippet-card-code">${this.escapeHtml(previewBody)}</pre>
                <div class="snippet-card-footer">
                    <span class="snippet-tag">${snippet.category}</span>
                    ${this.isPracticed(snippet.id) ? '<span class="snippet-tag">✓ Practiced</span>' : ''}
                </div>
            </div>
        `;
    }

    openModal(snippet) {
        this.currentSnippet = snippet;
        const modal = document.getElementById('snippetModal');

        document.getElementById('modalTitle').textContent = snippet.name;
        document.getElementById('modalPrefix').textContent = snippet.prefix;
        document.getElementById('codeLanguage').textContent = snippet.language.toUpperCase();
        document.getElementById('codeContent').textContent = snippet.body;
        document.getElementById('codeDescription').textContent = snippet.description;

        // Preview tab
        document.getElementById('previewPrefix').textContent = snippet.prefix;
        document.getElementById('previewOutput').textContent = snippet.body;

        // Practice tab
        document.getElementById('practicePrefix').textContent = snippet.prefix;
        this.resetPractice();

        this.updateModalFavoriteButton();
        modal.classList.add('active');

        // Switch to code tab
        this.switchTab('code');
    }

    closeModal() {
        const modal = document.getElementById('snippetModal');
        modal.classList.remove('active');
        this.currentSnippet = null;
    }

    switchTab(tabName) {
        document.querySelectorAll('.modal-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabName);
        });

        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.id === `tab${tabName.charAt(0).toUpperCase() + tabName.slice(1)}`);
        });
    }

    updateModalFavoriteButton() {
        const btn = document.getElementById('modalFavorite');
        const isFav = this.isFavorite(this.currentSnippet.id);
        btn.classList.toggle('favorited', isFav);
        btn.innerHTML = `<i class="${isFav ? 'ri-heart-fill' : 'ri-heart-line'}"></i>`;
    }

    resetPractice() {
        const input = document.getElementById('practiceInput');
        const feedback = document.getElementById('practiceFeedback');
        const result = document.getElementById('practiceResult');

        input.value = '';
        input.className = 'practice-input';
        feedback.className = 'practice-feedback';
        result.className = 'practice-result';

        this.practiceStartTime = null;
        this.practiceCorrect = false;

        document.getElementById('practiceTime').textContent = '0s';
        document.getElementById('practiceAccuracy').textContent = '0%';
    }

    handlePracticeInput(value) {
        if (!this.currentSnippet) return;

        if (!this.practiceStartTime) {
            this.practiceStartTime = Date.now();
            this.updatePracticeTime();
        }

        const target = this.currentSnippet.prefix;
        const input = document.getElementById('practiceInput');
        const feedback = document.getElementById('practiceFeedback');
        const result = document.getElementById('practiceResult');

        // Calculate accuracy
        let correct = 0;
        for (let i = 0; i < value.length && i < target.length; i++) {
            if (value[i] === target[i]) correct++;
        }
        const accuracy = value.length > 0 ? Math.round((correct / value.length) * 100) : 0;
        document.getElementById('practiceAccuracy').textContent = `${accuracy}%`;

        // Check if complete
        if (value === target) {
            const time = ((Date.now() - this.practiceStartTime) / 1000).toFixed(1);
            input.classList.add('correct');
            input.classList.remove('incorrect');

            feedback.textContent = '✓ Correct! Great job!';
            feedback.classList.add('show', 'success');
            feedback.classList.remove('error');

            result.innerHTML = `
                <h4>🎉 Perfect!</h4>
                <p>Completed in ${time} seconds with ${accuracy}% accuracy</p>
            `;
            result.classList.add('show');

            this.markPracticed(this.currentSnippet.id);
            this.practiceCorrect = true;

            setTimeout(() => {
                input.disabled = true;
            }, 1000);
        } else if (value.length > 0 && !target.startsWith(value)) {
            input.classList.add('incorrect');
            input.classList.remove('correct');
            feedback.textContent = '✗ Try again!';
            feedback.classList.add('show', 'error');
            feedback.classList.remove('success');
        } else {
            input.classList.remove('correct', 'incorrect');
            feedback.classList.remove('show');
        }
    }

    updatePracticeTime() {
        if (!this.practiceStartTime || this.practiceCorrect) return;

        const elapsed = ((Date.now() - this.practiceStartTime) / 1000).toFixed(1);
        document.getElementById('practiceTime').textContent = `${elapsed}s`;

        setTimeout(() => this.updatePracticeTime(), 100);
    }

    updateBreadcrumb() {
        const breadcrumb = document.getElementById('breadcrumb');
        const langName = {
            'js': 'JavaScript',
            'react': 'React',
            'css': 'CSS',
            'node': 'Node/Express'
        }[this.currentLanguage];

        const catName = this.currentCategory === 'all' ? 'All Snippets' : this.currentCategory;

        breadcrumb.innerHTML = `
            <span class="breadcrumb-item">${langName}</span>
            <i class="ri-arrow-right-s-line"></i>
            <span class="breadcrumb-item">${catName}</span>
        `;
    }

    updateBadges() {
        Object.keys(this.snippets).forEach(lang => {
            const count = this.snippets[lang].length;
            const badge = document.getElementById(`badge-${lang}`);
            if (badge) badge.textContent = count;
        });

        const favCount = document.querySelector('.favorites-count span');
        if (favCount) favCount.textContent = `${this.favorites.length} saved`;
    }

    copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            const btn = document.getElementById('copyCodeBtn');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="ri-check-line"></i><span>Copied!</span>';
            btn.style.backgroundColor = 'var(--success)';
            btn.style.color = 'white';
            btn.style.borderColor = 'var(--success)';

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.backgroundColor = '';
                btn.style.color = '';
                btn.style.borderColor = '';
            }, 2000);
        });
    }

    toggleTheme() {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');

        const icon = document.querySelector('.theme-toggle i');
        icon.className = isDark ? 'ri-sun-line' : 'ri-moon-line';
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        const icon = document.querySelector('.theme-toggle i');
        if (icon) icon.className = 'ri-sun-line';
    }

    // Initialize app
    window.app = new SnippetsApp();
});

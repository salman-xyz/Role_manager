/**
 * LifeInvader Role Manager - Application Logic
 * Frontend-only Discord Dyno command generator and role directory.
 */

(() => {
    'use strict';

    // Application State
    const state = {
        username: '',
        searchQuery: '',
        selectedRoles: new Map() // Map<roleId, 'add' | 'remove'>
    };

    // Flattened role directory for search reference
    const flatRoles = ROLE_CATEGORIES.flatMap((category) =>
        category.roles.map((role) => ({
            name: role.name,
            id: role.id,
            category: category.name,
            categoryId: category.id
        }))
    );

    // DOM Elements
    const dom = {
        appVersion: document.getElementById('app-version'),

        // Command Generator
        usernameInput: document.getElementById('username-input'),
        clearUsernameBtn: document.getElementById('clear-username-btn'),
        usernameHint: document.getElementById('username-hint'),
        commandBox: document.getElementById('command-box'),
        commandOutput: document.getElementById('command-output'),
        selectedCount: document.getElementById('selected-count'),
        addCount: document.getElementById('add-count'),
        removeCount: document.getElementById('remove-count'),
        copyCommandBtn: document.getElementById('copy-command-btn'),
        clearSelectionBtn: document.getElementById('clear-selection-btn'),

        // Role Manager Search & Grid
        roleSearchInput: document.getElementById('role-search-input'),
        clearSearchBtn: document.getElementById('clear-search-btn'),
        searchResultsText: document.getElementById('search-results-text'),
        categoriesGrid: document.getElementById('categories-grid'),
        emptySearchState: document.getElementById('empty-search-state'),
        resetSearchBtn: document.getElementById('reset-search-btn'),

        // Notifications
        toastContainer: document.getElementById('toast-container')
    };

    /* ======================================================================
       Utilities
       ====================================================================== */

    function showToast(message, isError = false) {
        const toast = document.createElement('div');
        toast.className = `toast${isError ? ' toast-error' : ''}`;
        toast.textContent = message;
        dom.toastContainer.appendChild(toast);

        window.setTimeout(() => {
            toast.remove();
        }, 2800);
    }

    async function copyToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch {
                // Fall through to legacy fallback
            }
        }

        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();

        let copied = false;
        try {
            copied = document.execCommand('copy');
        } catch {
            copied = false;
        }
        document.body.removeChild(textarea);
        return copied;
    }

    function normalizeUsername(rawValue) {
        return rawValue.trim().replace(/^@+/, '');
    }

    function validateUsername(username) {
        if (!username) {
            return { valid: false, error: '' };
        }
        if (username === BOT_CONFIG.botId || username === `<@${BOT_CONFIG.botId}>`) {
            return { valid: false, error: 'Cannot use the Bot ID as the target username.' };
        }
        if (/\s/.test(username)) {
            return { valid: false, error: 'Discord usernames cannot contain spaces.' };
        }
        return { valid: true, error: '' };
    }

    // Score how strongly a piece of text matches the search query.
    // Higher score = better match, used to move the searched role to the top.
    function scoreText(text, query) {
        if (!query) return 0;
        const value = text.toLowerCase();
        if (value === query) return 3;       // exact match
        if (value.startsWith(query)) return 2; // starts with query
        if (value.includes(query)) return 1;   // contains query
        return 0;
    }

    // Append text to an element, wrapping the matching part in a <mark> highlight.
    function appendHighlightedText(element, text, query) {
        element.textContent = '';
        if (!query) {
            element.textContent = text;
            return;
        }

        const lower = text.toLowerCase();
        const index = lower.indexOf(query);
        if (index === -1) {
            element.textContent = text;
            return;
        }

        const before = text.slice(0, index);
        const match = text.slice(index, index + query.length);
        const after = text.slice(index + query.length);

        if (before) element.appendChild(document.createTextNode(before));

        const mark = document.createElement('mark');
        mark.className = 'search-highlight';
        mark.textContent = match;
        element.appendChild(mark);

        if (after) element.appendChild(document.createTextNode(after));
    }

    /* ======================================================================
       Command Generation
       ====================================================================== */

    function buildCommand() {
        const username = normalizeUsername(state.username);
        const validation = validateUsername(username);

        if (!validation.valid || state.selectedRoles.size === 0) {
            return '';
        }

        const roleTokens = [];
        state.selectedRoles.forEach((action, roleId) => {
            const prefix = action === 'add' ? '+' : '-';
            roleTokens.push(`${prefix}${roleId}`);
        });

        return `<@${BOT_CONFIG.botId}> ${BOT_CONFIG.commandPrefix} ${username} ${roleTokens.join(', ')}`;
    }

    function updateCommandUI() {
        const username = normalizeUsername(state.username);
        const validation = validateUsername(username);
        const command = buildCommand();

        // Update username hint & validation style
        if (validation.error) {
            dom.usernameInput.classList.add('invalid');
            dom.usernameHint.classList.add('error');
            dom.usernameHint.textContent = validation.error;
        } else {
            dom.usernameInput.classList.remove('invalid');
            dom.usernameHint.classList.remove('error');
            dom.usernameHint.textContent = 'Enter the target Discord username (do not enter the bot ID).';
        }

        dom.clearUsernameBtn.hidden = state.username.length === 0;

        // Update counters
        let addTotal = 0;
        let removeTotal = 0;
        state.selectedRoles.forEach((action) => {
            if (action === 'add') addTotal += 1;
            else removeTotal += 1;
        });

        dom.selectedCount.textContent = String(state.selectedRoles.size);
        dom.addCount.textContent = String(addTotal);
        dom.removeCount.textContent = String(removeTotal);
        dom.clearSelectionBtn.disabled = state.selectedRoles.size === 0;

        // Update command preview
        if (command) {
            dom.commandOutput.textContent = command;
            dom.commandOutput.classList.remove('placeholder');
            dom.commandBox.classList.add('ready');
            dom.copyCommandBtn.disabled = false;
        } else {
            dom.commandOutput.textContent =
                'Enter a Discord username and select at least one role to generate the command.';
            dom.commandOutput.classList.add('placeholder');
            dom.commandBox.classList.remove('ready');
            dom.copyCommandBtn.disabled = true;
        }
    }

    /* ======================================================================
       Role Selection & Categories Rendering
       ====================================================================== */

    function toggleRoleSelection(roleId, action) {
        const current = state.selectedRoles.get(roleId);
        if (current === action) {
            state.selectedRoles.delete(roleId);
        } else {
            state.selectedRoles.set(roleId, action);
        }

        syncRoleSelectionDOM(roleId);
        updateCommandUI();
    }

    function syncRoleSelectionDOM(roleId) {
        const action = state.selectedRoles.get(roleId);
        const matchingItems = dom.categoriesGrid.querySelectorAll(`[data-role-id="${roleId}"]`);

        matchingItems.forEach((item) => {
            item.classList.toggle('selected-add', action === 'add');
            item.classList.toggle('selected-remove', action === 'remove');

            const addBtn = item.querySelector('.btn-add');
            const removeBtn = item.querySelector('.btn-remove');
            if (addBtn) {
                addBtn.classList.toggle('active', action === 'add');
                addBtn.setAttribute('aria-pressed', String(action === 'add'));
            }
            if (removeBtn) {
                removeBtn.classList.toggle('active', action === 'remove');
                removeBtn.setAttribute('aria-pressed', String(action === 'remove'));
            }
        });
    }

    function createRoleElement(role, query = '', score = 0) {
        const action = state.selectedRoles.get(role.id);

        const li = document.createElement('li');
        li.className = 'role-item';
        li.dataset.roleId = role.id;
        if (action === 'add') li.classList.add('selected-add');
        if (action === 'remove') li.classList.add('selected-remove');
        if (query && score > 0) li.classList.add('search-match');

        const info = document.createElement('div');
        info.className = 'role-info';

        const nameSpan = document.createElement('span');
        nameSpan.className = 'role-name';
        appendHighlightedText(nameSpan, role.name, query);
        info.appendChild(nameSpan);

        const actions = document.createElement('div');
        actions.className = 'role-actions';

        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = `role-action-btn btn-add${action === 'add' ? ' active' : ''}`;
        addBtn.textContent = '+';
        addBtn.title = `Add ${role.name}`;
        addBtn.setAttribute('aria-label', `Add ${role.name}`);
        addBtn.setAttribute('aria-pressed', String(action === 'add'));
        addBtn.addEventListener('click', () => toggleRoleSelection(role.id, 'add'));

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = `role-action-btn btn-remove${action === 'remove' ? ' active' : ''}`;
        removeBtn.textContent = '−';
        removeBtn.title = `Remove ${role.name}`;
        removeBtn.setAttribute('aria-label', `Remove ${role.name}`);
        removeBtn.setAttribute('aria-pressed', String(action === 'remove'));
        removeBtn.addEventListener('click', () => toggleRoleSelection(role.id, 'remove'));

        actions.appendChild(addBtn);
        actions.appendChild(removeBtn);

        li.appendChild(info);
        li.appendChild(actions);

        return li;
    }

    function renderCategories() {
        const query = state.searchQuery.trim().toLowerCase();
        dom.categoriesGrid.innerHTML = '';

        let visibleCategories = 0;
        let visibleRoles = 0;

        // Build scored entries per category so best matches can float to the top.
        let entries = ROLE_CATEGORIES.map((category) => {
            const categoryScore = scoreText(category.name, query);

            let roleEntries = category.roles.map((role) => {
                const nameScore = scoreText(role.name, query);
                const idScore = query && role.id.toLowerCase().includes(query) ? 2 : 0;
                let score = Math.max(nameScore, idScore);

                // If the category name itself matches, keep all its roles visible.
                if (query && categoryScore > 0 && score === 0) {
                    score = 1;
                }
                return { role, score };
            });

            if (query) {
                roleEntries = roleEntries.filter((entry) => entry.score > 0);
            }

            // Best match first inside the card.
            roleEntries.sort((a, b) => b.score - a.score);

            const bestScore = roleEntries.length ? roleEntries[0].score : 0;
            return { category, roleEntries, bestScore, categoryScore };
        });

        if (query) {
            entries = entries.filter((entry) => entry.roleEntries.length > 0);
            // Cards containing the strongest match appear first (top of the grid).
            entries.sort((a, b) => (b.bestScore - a.bestScore) || (b.categoryScore - a.categoryScore));
        }

        entries.forEach(({ category, roleEntries }) => {
            visibleCategories += 1;
            visibleRoles += roleEntries.length;

            const card = document.createElement('article');
            card.className = 'category-card';

            const header = document.createElement('header');
            header.className = 'category-header';

            const title = document.createElement('h3');
            title.className = 'category-title';
            appendHighlightedText(title, category.name, query);

            const count = document.createElement('span');
            count.className = 'category-count';
            count.textContent = String(roleEntries.length);

            header.appendChild(title);
            header.appendChild(count);

            const list = document.createElement('ul');
            list.className = 'role-list';
            roleEntries.forEach(({ role, score }) => {
                list.appendChild(createRoleElement(role, query, score));
            });

            card.appendChild(header);
            card.appendChild(list);
            dom.categoriesGrid.appendChild(card);
        });

        // Update search metadata and empty state
        dom.clearSearchBtn.hidden = state.searchQuery.length === 0;
        dom.emptySearchState.hidden = visibleCategories > 0;
        dom.categoriesGrid.hidden = visibleCategories === 0;

        if (!query) {
            dom.searchResultsText.textContent = `Showing all ${ROLE_CATEGORIES.length} categories (${flatRoles.length} roles)`;
        } else {
            dom.searchResultsText.textContent = `Found ${visibleRoles} role${visibleRoles === 1 ? '' : 's'} across ${visibleCategories} categor${visibleCategories === 1 ? 'y' : 'ies'}`;
        }
    }

    /* ======================================================================
       Event Listeners & Initialization
       ====================================================================== */

    function bindEvents() {
        // Username Input
        dom.usernameInput.addEventListener('input', (e) => {
            state.username = e.target.value;
            updateCommandUI();
        });

        dom.clearUsernameBtn.addEventListener('click', () => {
            state.username = '';
            dom.usernameInput.value = '';
            dom.usernameInput.focus();
            updateCommandUI();
        });

        // Command Actions
        dom.copyCommandBtn.addEventListener('click', async () => {
            const command = buildCommand();
            if (!command) return;

            const ok = await copyToClipboard(command);
            if (ok) {
                showToast('Command copied to clipboard!');
            } else {
                showToast('Unable to copy command. Please copy it manually.', true);
            }
        });

        dom.clearSelectionBtn.addEventListener('click', () => {
            if (state.selectedRoles.size === 0) return;
            const previouslySelected = Array.from(state.selectedRoles.keys());
            state.selectedRoles.clear();
            previouslySelected.forEach((roleId) => syncRoleSelectionDOM(roleId));
            updateCommandUI();
            showToast('Cleared all selected roles.');
        });

        // Role Search
        dom.roleSearchInput.addEventListener('input', (e) => {
            state.searchQuery = e.target.value;
            renderCategories();
        });

        const clearRoleSearch = () => {
            state.searchQuery = '';
            dom.roleSearchInput.value = '';
            renderCategories();
            dom.roleSearchInput.focus();
        };

        dom.clearSearchBtn.addEventListener('click', clearRoleSearch);
        dom.resetSearchBtn.addEventListener('click', clearRoleSearch);

        // Global Keyboard Shortcuts (Ctrl+K for search, Escape to clear)
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                dom.roleSearchInput.focus();
                dom.roleSearchInput.select();
                return;
            }

            if (e.key === 'Escape') {
                if (state.searchQuery) {
                    state.searchQuery = '';
                    dom.roleSearchInput.value = '';
                    renderCategories();
                }
            }
        });
    }

    function init() {
        if (dom.appVersion) {
            dom.appVersion.textContent = BOT_CONFIG.version;
        }

        renderCategories();
        updateCommandUI();
        bindEvents();
    }

    init();

})();

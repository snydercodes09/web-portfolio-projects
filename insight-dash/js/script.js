document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
    const views = {
        users: document.getElementById('view-users'),
        analytics: document.getElementById('view-analytics'),
        settings: document.getElementById('view-settings')
    };
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const mobileCloseBtn = document.getElementById('mobile-close-btn');

    const dashboardContainer = document.getElementById('dashboard-container');
    const tableContainer = document.getElementById('table-container');
    const usersTableBody = document.getElementById('users-table-body');
    const modeGridBtn = document.getElementById('mode-grid-btn');
    const modeTableBtn = document.getElementById('mode-table-btn');
    const loadingState = document.getElementById('loading-state');
    const errorState = document.getElementById('error-state');
    const errorMsg = document.querySelector('.error-msg');
    const searchInput = document.getElementById('search-input');
    const searchClearBtn = document.getElementById('search-clear-btn');
    const companyFilter = document.getElementById('company-filter');
    const sortSelect = document.getElementById('sort-select');
    const filterResultsCount = document.getElementById('filter-results-count');
    const refreshBtn = document.getElementById('refresh-btn');
    const retryBtn = document.getElementById('retry-btn');
    const addUserBtn = document.getElementById('add-user-btn');

    const statTotalUsers = document.getElementById('stat-total-users');
    const statTotalCompanies = document.getElementById('stat-total-companies');
    const statTotalCities = document.getElementById('stat-total-cities');
    const statTotalDomains = document.getElementById('stat-total-domains');
    const usersCountBadge = document.getElementById('users-count-badge');

    const refreshAnalyticsBtn = document.getElementById('refresh-analytics-btn');
    const exportAnalyticsBtn = document.getElementById('export-analytics-btn');
    const timeBtns = document.querySelectorAll('.timeframe-selector .time-btn');
    const kpiUsersCount = document.getElementById('kpi-users-count');
    const kpiPostsCount = document.getElementById('kpi-posts-count');
    const kpiTodosRate = document.getElementById('kpi-todos-rate');
    const kpiTodosFraction = document.getElementById('kpi-todos-fraction');
    const kpiLatencyVal = document.getElementById('kpi-latency-val');
    const apiLogsTbody = document.getElementById('api-logs-tbody');
    const clearLogsBtn = document.getElementById('clear-logs-btn');

    const settingsTabBtns = document.querySelectorAll('.settings-tab-btn');
    const settingsPanels = document.querySelectorAll('.settings-panel');
    const themeRadios = document.querySelectorAll('input[name="theme-radio"]');
    const accentBtns = document.querySelectorAll('.accent-color-btn');
    const animToggle = document.getElementById('setting-anim-toggle');
    const compactToggle = document.getElementById('setting-compact-toggle');
    const adminNameInput = document.getElementById('admin-name-input');
    const adminEmailInput = document.getElementById('admin-email-input');
    const adminRoleInput = document.getElementById('admin-role-input');
    const adminTimezoneSelect = document.getElementById('admin-timezone-select');
    const apiBaseUrlInput = document.getElementById('api-base-url-input');
    const autoRefreshSelect = document.getElementById('auto-refresh-select');
    const requestTimeoutSelect = document.getElementById('request-timeout-select');
    const cacheToggle = document.getElementById('setting-cache-toggle');
    const testApiConnBtn = document.getElementById('test-api-conn-btn');
    const apiTestStatus = document.getElementById('api-test-status');
    const clearCacheBtn = document.getElementById('clear-cache-btn');
    const seedMockUserBtn = document.getElementById('seed-mock-user-btn');
    const notifSyncToggle = document.getElementById('notif-sync-toggle');
    const notifErrorToggle = document.getElementById('notif-error-toggle');
    const notifToastToggle = document.getElementById('notif-toast-toggle');
    const saveSettingsBtn = document.getElementById('save-settings-btn');
    const resetSettingsBtn = document.getElementById('reset-settings-btn');

    const quickThemeToggle = document.getElementById('quick-theme-toggle');
    const headerThemeToggle = document.getElementById('header-theme-toggle');
    const notificationBtn = document.getElementById('notification-btn');
    const notificationDropdown = document.getElementById('notification-dropdown');
    const markAllReadBtn = document.getElementById('mark-all-read-btn');
    const userProfileTrigger = document.getElementById('user-profile-trigger');
    const topbarUserName = document.getElementById('topbar-user-name');
    const sidebarUserName = document.getElementById('sidebar-user-name');
    const sidebarUserRole = document.getElementById('sidebar-user-role');
    const sidebarUserAvatar = document.getElementById('sidebar-user-avatar');
    const topbarUserAvatar = document.getElementById('topbar-user-avatar');
    const settingsAvatarPreview = document.getElementById('settings-avatar-preview');
    const sidebarApiStatus = document.getElementById('sidebar-api-status');
    const sidebarApiLatency = document.getElementById('sidebar-api-latency');

    const userDetailModal = document.getElementById('user-detail-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalCloseFooterBtn = document.getElementById('modal-close-footer-btn');
    const modalSendEmailBtn = document.getElementById('modal-send-email-btn');
    const modalTabBtns = document.querySelectorAll('.modal-tab-btn');
    const modalTabContents = document.querySelectorAll('.modal-tab-content');
    const modalUserAvatar = document.getElementById('modal-user-avatar');
    const modalUserName = document.getElementById('modal-user-name');
    const modalUserUsername = document.getElementById('modal-user-username');
    const modalUserEmail = document.getElementById('modal-user-email');
    const modalUserPhone = document.getElementById('modal-user-phone');
    const modalUserWebsite = document.getElementById('modal-user-website');
    const modalUserCompany = document.getElementById('modal-user-company');
    const modalUserCatchphrase = document.getElementById('modal-user-catchphrase');
    const modalUserBs = document.getElementById('modal-user-bs');
    const modalUserAddress = document.getElementById('modal-user-address');
    const modalUserMapsLink = document.getElementById('modal-user-maps-link');
    const modalPostsLoading = document.getElementById('modal-posts-loading');
    const modalPostsList = document.getElementById('modal-posts-list');
    const modalPostsCount = document.getElementById('modal-posts-count');

    const addUserModal = document.getElementById('add-user-modal');
    const addUserForm = document.getElementById('add-user-form');
    const addUserCloseBtn = document.getElementById('add-user-close-btn');
    const addUserCancelBtn = document.getElementById('add-user-cancel-btn');

    const toastContainer = document.getElementById('toast-container');

    const state = {
        activeView: 'users',
        viewMode: 'grid', 
        usersData: [],
        postsData: [],
        todosData: [],
        filteredUsers: [],
        apiLogs: [],
        activeTimeframe: '7d',
        activeModalUser: null,
        autoRefreshIntervalId: null,
        charts: {
            userPosts: null,
            taskStatus: null,
            trafficTimeline: null,
            companies: null,
            domains: null
        },
        settings: {
            theme: 'dark',
            accent: 'blue',
            animations: true,
            compact: false,
            adminName: 'Alex Morgan',
            adminEmail: 'alex.morgan@insightdash.io',
            adminRole: 'Super Admin',
            adminTimezone: 'UTC+5:30',
            adminAvatar: 'assets/avatar.png',
            apiBaseUrl: 'https://jsonplaceholder.typicode.com',
            autoRefresh: '0',
            timeout: '10000',
            cacheEnabled: true,
            notifSync: true,
            notifError: true,
            notifToast: true
        }
    };

    function showToast(message, type = 'success', title = '') {
        if (!state.settings.notifToast && type !== 'error') return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const iconClass = type === 'success' ? 'ri-checkbox-circle-fill' : (type === 'error' ? 'ri-error-warning-fill' : 'ri-information-fill');
        const defaultTitle = type === 'success' ? 'Success' : (type === 'error' ? 'Error' : 'Notification');

        toast.innerHTML = `
            <i class="${iconClass}"></i>
            <div class="toast-content">
                <div class="toast-title">${title || defaultTitle}</div>
                <div class="toast-msg">${message}</div>
            </div>
        `;

        if (toastContainer) {
            toastContainer.appendChild(toast);

            setTimeout(() => {
                toast.classList.add('toast-leave');
                setTimeout(() => {
                    if (toast.parentNode) {
                        toast.parentNode.removeChild(toast);
                    }
                }, 260);
            }, 3800);
        }
    }

    function loadStoredSettings() {
        try {
            const savedSettings = localStorage.getItem('insightdash_settings');
            if (savedSettings) {
                state.settings = { ...state.settings, ...JSON.parse(savedSettings) };
            }

            const savedLogs = localStorage.getItem('insightdash_logs');
            if (savedLogs) {
                state.apiLogs = JSON.parse(savedLogs);
            }
        } catch (e) {
            console.warn('LocalStorage read failed:', e);
        }
        applySettingsToUI();
    }

    function saveSettingsToStorage() {
        try {
            localStorage.setItem('insightdash_settings', JSON.stringify(state.settings));
        } catch (e) {
            console.warn('LocalStorage save failed:', e);
        }
    }

    function applySettingsToUI() {
        const { theme, accent, animations, compact, adminName, adminEmail, adminRole, adminTimezone, apiBaseUrl, autoRefresh, timeout, cacheEnabled, notifSync, notifError, notifToast } = state.settings;

        document.documentElement.setAttribute('data-theme', theme);
        document.documentElement.setAttribute('data-accent', accent);

        themeRadios.forEach(radio => {
            radio.checked = (radio.value === theme);
        });

        accentBtns.forEach(btn => {
            if (btn.dataset.accent === accent) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        if (animToggle) animToggle.checked = animations;
        if (compactToggle) compactToggle.checked = compact;
        if (compact) {
            document.body.classList.add('compact-mode');
        } else {
            document.body.classList.remove('compact-mode');
        }

        if (adminNameInput) adminNameInput.value = adminName;
        if (adminEmailInput) adminEmailInput.value = adminEmail;
        if (adminRoleInput) adminRoleInput.value = adminRole;
        if (adminTimezoneSelect) adminTimezoneSelect.value = adminTimezone;

        if (apiBaseUrlInput) apiBaseUrlInput.value = apiBaseUrl;
        if (autoRefreshSelect) autoRefreshSelect.value = autoRefresh;
        if (requestTimeoutSelect) requestTimeoutSelect.value = timeout;
        if (cacheToggle) cacheToggle.checked = cacheEnabled;

        if (notifSyncToggle) notifSyncToggle.checked = notifSync;
        if (notifErrorToggle) notifErrorToggle.checked = notifError;
        if (notifToastToggle) notifToastToggle.checked = notifToast;

        if (topbarUserName) topbarUserName.textContent = adminName;
        if (sidebarUserName) sidebarUserName.textContent = adminName;
        if (sidebarUserRole) sidebarUserRole.textContent = adminRole;

        setupAutoRefresh(autoRefresh);
    }

    function setupAutoRefresh(intervalMs) {
        if (state.autoRefreshIntervalId) {
            clearInterval(state.autoRefreshIntervalId);
            state.autoRefreshIntervalId = null;
        }

        const ms = parseInt(intervalMs, 10);
        if (ms > 0) {
            state.autoRefreshIntervalId = setInterval(() => {
                fetchDashboardData(true);
            }, ms);
        }
    }

    function openMobileSidebar() {
        if (sidebar) sidebar.classList.add('open');
        if (sidebarOverlay) sidebarOverlay.classList.add('active');
    }

    function closeMobileSidebar() {
        if (sidebar) sidebar.classList.remove('open');
        if (sidebarOverlay) sidebarOverlay.classList.remove('active');
    }

    function switchView(targetView) {
        if (!views[targetView]) return;

        state.activeView = targetView;

        navItems.forEach(item => {
            if (item.dataset.view === targetView) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        Object.keys(views).forEach(key => {
            if (key === targetView) {
                views[key].classList.remove('hidden');
                views[key].classList.add('active-view');
            } else {
                views[key].classList.add('hidden');
                views[key].classList.remove('active-view');
            }
        });

        if (searchInput) {
            if (targetView === 'users') {
                searchInput.placeholder = "Search users by name, email, or company...";
                searchInput.disabled = false;
            } else if (targetView === 'analytics') {
                searchInput.placeholder = "Search telemetry endpoints & charts...";
                searchInput.disabled = false;
                setTimeout(() => {
                    renderAnalyticsView();
                }, 50);
            } else if (targetView === 'settings') {
                searchInput.placeholder = "Search system configurations...";
                searchInput.disabled = true;
            }
        }

        closeMobileSidebar();
        window.location.hash = targetView;
    }

    function recordApiLog(method, endpoint, status, durationMs) {
        const logEntry = {
            id: Date.now() + Math.random(),
            method: method.toUpperCase(),
            endpoint,
            status,
            duration: `${durationMs}ms`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        };

        state.apiLogs.unshift(logEntry);
        if (state.apiLogs.length > 30) state.apiLogs.pop();

        try {
            localStorage.setItem('insightdash_logs', JSON.stringify(state.apiLogs));
        } catch (e) {}

        renderApiLogsTable();
    }

    async function fetchDashboardData(isBackground = false) {
        if (!isBackground) {
            if (errorState) errorState.classList.add('hidden');
            if (dashboardContainer) dashboardContainer.classList.add('hidden');
            if (tableContainer) tableContainer.classList.add('hidden');
            if (loadingState) loadingState.classList.remove('hidden');
        }

        const baseUrl = state.settings.apiBaseUrl || 'https://jsonplaceholder.typicode.com';
        const startTime = performance.now();

        try {
            const [usersRes, postsRes, todosRes] = await Promise.all([
                fetch(`${baseUrl}/users`),
                fetch(`${baseUrl}/posts`),
                fetch(`${baseUrl}/todos`)
            ]);

            const duration = Math.round(performance.now() - startTime);

            if (!usersRes.ok) throw new Error(`Users API HTTP ${usersRes.status}`);
            
            const users = await usersRes.json();
            const posts = postsRes.ok ? await postsRes.json() : [];
            const todos = todosRes.ok ? await todosRes.json() : [];

            state.usersData = users;
            state.postsData = posts;
            state.todosData = todos;

            recordApiLog('GET', '/users', usersRes.status, duration);
            if (postsRes.ok) recordApiLog('GET', '/posts', postsRes.status, duration);
            if (todosRes.ok) recordApiLog('GET', '/todos', todosRes.status, duration);

            if (sidebarApiLatency) sidebarApiLatency.textContent = `${duration}ms`;
            if (kpiLatencyVal) kpiLatencyVal.textContent = `${duration}ms`;
            if (sidebarApiStatus) sidebarApiStatus.textContent = 'Operational (200 OK)';

            if (state.settings.cacheEnabled) {
                try {
                    localStorage.setItem('insightdash_cached_users', JSON.stringify(users));
                } catch (e) {}
            }

            populateCompanyFilter();
            applyFiltersAndSort();
            renderAnalyticsView();

            if (loadingState) loadingState.classList.add('hidden');
            if (state.viewMode === 'grid') {
                if (dashboardContainer) dashboardContainer.classList.remove('hidden');
            } else {
                if (tableContainer) tableContainer.classList.remove('hidden');
            }

            if (!isBackground) {
                showToast(`Successfully loaded ${users.length} users and telemetry data.`, 'success', 'REST API Synced');
            }
        } catch (error) {
            const duration = Math.round(performance.now() - startTime);
            recordApiLog('GET', '/users', 500, duration);

            if (sidebarApiStatus) sidebarApiStatus.textContent = 'Offline / Error';
            if (loadingState) loadingState.classList.add('hidden');
            if (errorMsg) errorMsg.textContent = `Failed to connect: ${error.message}`;
            if (errorState) errorState.classList.remove('hidden');

            if (state.settings.notifError) {
                showToast(`Unable to fetch REST API: ${error.message}`, 'error', 'Sync Failed');
            }
        }
    }

    function populateCompanyFilter() {
        if (!companyFilter) return;
        const currentSelection = companyFilter.value;
        const companies = Array.from(new Set(state.usersData.map(u => u.company ? u.company.name : 'Unknown'))).sort();

        companyFilter.innerHTML = '<option value="all">All Companies</option>';
        companies.forEach(company => {
            const option = document.createElement('option');
            option.value = company;
            option.textContent = company;
            companyFilter.appendChild(option);
        });

        if (companies.includes(currentSelection)) {
            companyFilter.value = currentSelection;
        }
    }

    function updateQuickStatsRibbon(usersList) {
        const totalUsers = usersList.length;
        const totalCompanies = new Set(usersList.map(u => u.company?.name || '')).size;
        const totalCities = new Set(usersList.map(u => u.address?.city || '')).size;
        const totalDomains = new Set(usersList.map(u => {
            const parts = (u.website || '').split('.');
            return parts.length > 1 ? parts[parts.length - 1] : 'other';
        })).size;

        if (statTotalUsers) statTotalUsers.textContent = totalUsers;
        if (statTotalCompanies) statTotalCompanies.textContent = totalCompanies;
        if (statTotalCities) statTotalCities.textContent = totalCities;
        if (statTotalDomains) statTotalDomains.textContent = totalDomains;
        if (usersCountBadge) usersCountBadge.textContent = state.usersData.length;
    }

    function applyFiltersAndSort() {
        const searchTerm = searchInput ? searchInput.value.trim().toLowerCase() : '';
        const selectedCompany = companyFilter ? companyFilter.value : 'all';
        const sortMode = sortSelect ? sortSelect.value : 'name-asc';

        if (searchClearBtn) {
            if (searchTerm.length > 0) {
                searchClearBtn.classList.remove('hidden');
            } else {
                searchClearBtn.classList.add('hidden');
            }
        }

        let result = state.usersData.filter(user => {
            const matchesSearch = 
                (user.name && user.name.toLowerCase().includes(searchTerm)) ||
                (user.email && user.email.toLowerCase().includes(searchTerm)) ||
                (user.username && user.username.toLowerCase().includes(searchTerm)) ||
                (user.company?.name && user.company.name.toLowerCase().includes(searchTerm)) ||
                (user.address?.city && user.address.city.toLowerCase().includes(searchTerm));

            const matchesCompany = (selectedCompany === 'all') || (user.company?.name === selectedCompany);

            return matchesSearch && matchesCompany;
        });

        result.sort((a, b) => {
            if (sortMode === 'name-asc') return (a.name || '').localeCompare(b.name || '');
            if (sortMode === 'name-desc') return (b.name || '').localeCompare(a.name || '');
            if (sortMode === 'company-asc') return ((a.company?.name) || '').localeCompare((b.company?.name) || '');
            if (sortMode === 'id-asc') return (a.id || 0) - (b.id || 0);
            return 0;
        });

        state.filteredUsers = result;

        if (filterResultsCount) {
            filterResultsCount.textContent = `Showing ${result.length} of ${state.usersData.length} users`;
        }

        updateQuickStatsRibbon(result);
        renderUsersGrid(result);
        renderUsersTable(result);
    }

    function getInitials(name) {
        if (!name) return 'U';
        const parts = name.trim().split(' ');
        if (parts.length >= 2) {
            return (parts[0][0] + parts[1][0]).toUpperCase();
        }
        return name.slice(0, 2).toUpperCase();
    }

    function renderUsersGrid(users) {
        if (!dashboardContainer) return;
        dashboardContainer.innerHTML = '';

        if (users.length === 0) {
            dashboardContainer.innerHTML = `
                <div style="grid-column: 1/-1; text-align:center; padding: 3.5rem 1rem; background: var(--bg-card); border-radius: var(--radius-lg); border: 1px dashed var(--border);">
                    <i class="ri-user-search-line" style="font-size: 2.5rem; color: var(--text-muted); display:block; margin-bottom: 0.5rem;"></i>
                    <h3 style="font-weight:700; margin-bottom: 0.25rem;">No Users Match Your Criteria</h3>
                    <p style="color: var(--text-secondary); font-size: 0.88rem;">Try clearing your search keyword or selecting "All Companies".</p>
                </div>
            `;
            return;
        }

        users.forEach(user => {
            const card = document.createElement('div');
            card.className = 'card';
            const initials = getInitials(user.name);

            card.innerHTML = `
                <div class="card-header-flex">
                    <div class="card-avatar">${initials}</div>
                    <div class="card-title-group">
                        <h3>${user.name}</h3>
                        <span class="card-username">@${user.username || 'user'}</span>
                    </div>
                </div>
                <div class="card-body">
                    <div class="card-info-row">
                        <i class="ri-mail-line"></i>
                        <span>${user.email}</span>
                    </div>
                    <div class="card-info-row">
                        <i class="ri-phone-line"></i>
                        <span>${user.phone || 'N/A'}</span>
                    </div>
                    <div class="card-info-row">
                        <i class="ri-map-pin-line"></i>
                        <span>${user.address?.city || 'Remote'}</span>
                    </div>
                </div>
                <div class="company">
                    <div class="company-name">
                        <i class="ri-building-line"></i>
                        <span>${user.company?.name || 'Independent'}</span>
                    </div>
                </div>
                <div class="card-actions">
                    <button class="btn btn-secondary btn-sm view-profile-btn" data-user-id="${user.id}">
                        <i class="ri-eye-line"></i> Profile
                    </button>
                    <a href="mailto:${user.email}" class="btn btn-primary btn-sm">
                        <i class="ri-mail-send-line"></i> Contact
                    </a>
                </div>
            `;

            const viewBtn = card.querySelector('.view-profile-btn');
            viewBtn.addEventListener('click', () => {
                openUserDetailModal(user);
            });

            dashboardContainer.appendChild(card);
        });
    }

    function renderUsersTable(users) {
        if (!usersTableBody) return;
        usersTableBody.innerHTML = '';

        if (users.length === 0) {
            usersTableBody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 2.5rem; color: var(--text-muted);">
                        No user entries found.
                    </td>
                </tr>
            `;
            return;
        }

        users.forEach(user => {
            const tr = document.createElement('tr');
            const initials = getInitials(user.name);

            tr.innerHTML = `
                <td>
                    <div class="table-user-cell">
                        <div class="table-avatar">${initials}</div>
                        <div>
                            <div class="table-user-name">${user.name}</div>
                            <div class="table-user-username">@${user.username || 'user'}</div>
                        </div>
                    </div>
                </td>
                <td><a href="mailto:${user.email}">${user.email}</a></td>
                <td>${user.company?.name || 'N/A'}</td>
                <td>${user.address?.city || 'N/A'}</td>
                <td><a href="${user.website ? (user.website.startsWith('http') ? user.website : 'http://' + user.website) : '#'}" target="_blank">${user.website || 'N/A'}</a></td>
                <td>
                    <button class="btn btn-secondary btn-sm table-view-btn" data-user-id="${user.id}">
                        <i class="ri-eye-line"></i> View
                    </button>
                </td>
            `;

            const viewBtn = tr.querySelector('.table-view-btn');
            viewBtn.addEventListener('click', () => {
                openUserDetailModal(user);
            });

            usersTableBody.appendChild(tr);
        });
    }

    function renderAnalyticsView() {
        if (!state.usersData.length) return;

        const totalUsers = state.usersData.length;
        const totalPosts = state.postsData.length;
        const totalTodos = state.todosData.length;
        const completedTodos = state.todosData.filter(t => t.completed).length;
        const completionRate = totalTodos > 0 ? ((completedTodos / totalTodos) * 100).toFixed(1) : 0;

        if (kpiUsersCount) kpiUsersCount.textContent = totalUsers;
        if (kpiPostsCount) kpiPostsCount.textContent = totalPosts;
        if (kpiTodosRate) kpiTodosRate.textContent = `${completionRate}%`;
        if (kpiTodosFraction) kpiTodosFraction.textContent = `${completedTodos} / ${totalTodos} Todos`;

        renderCharts();
        renderApiLogsTable();
    }

    function getChartThemeColors() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const accent = document.documentElement.getAttribute('data-accent') || 'blue';

        const accentMap = {
            blue: '#3b82f6',
            emerald: '#10b981',
            purple: '#8b5cf6',
            orange: '#f59e0b',
            pink: '#ec4899'
        };

        const primaryColor = accentMap[accent] || '#3b82f6';

        return {
            isDark,
            primary: primaryColor,
            secondary: '#6366f1',
            teal: '#14b8a6',
            amber: '#f59e0b',
            rose: '#f43f5e',
            textColor: isDark ? '#94a3b8' : '#475569',
            gridColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)',
            tooltipBg: isDark ? '#1e293b' : '#ffffff',
            tooltipText: isDark ? '#f1f5f9' : '#0f172a'
        };
    }

    function destroyCharts() {
        Object.keys(state.charts).forEach(key => {
            if (state.charts[key]) {
                state.charts[key].destroy();
                state.charts[key] = null;
            }
        });
    }

    function renderCharts() {
        if (typeof Chart === 'undefined') return;

        const colors = getChartThemeColors();
        destroyCharts();

        const userPostsCtx = document.getElementById('chart-user-posts');
        if (userPostsCtx) {
            const postCountsByUser = {};
            state.usersData.forEach(u => { postCountsByUser[u.id] = 0; });
            state.postsData.forEach(p => {
                if (postCountsByUser[p.userId] !== undefined) {
                    postCountsByUser[p.userId]++;
                }
            });

            const labels = state.usersData.map(u => u.name.split(' ')[0]);
            const dataValues = state.usersData.map(u => postCountsByUser[u.id] || 0);

            state.charts.userPosts = new Chart(userPostsCtx, {
                type: 'bar',
                data: {
                    labels,
                    datasets: [{
                        label: 'Posts Count',
                        data: dataValues,
                        backgroundColor: colors.primary,
                        borderRadius: 6,
                        borderSkipped: false
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            backgroundColor: colors.tooltipBg,
                            titleColor: colors.tooltipText,
                            bodyColor: colors.tooltipText,
                            borderColor: colors.gridColor,
                            borderWidth: 1
                        }
                    },
                    scales: {
                        x: {
                            grid: { display: false },
                            ticks: { color: colors.textColor, font: { family: 'inherit', size: 11 } }
                        },
                        y: {
                            grid: { color: colors.gridColor },
                            ticks: { color: colors.textColor, stepSize: 2, font: { family: 'inherit', size: 11 } }
                        }
                    }
                }
            });
        }

        const taskStatusCtx = document.getElementById('chart-task-status');
        if (taskStatusCtx) {
            const completed = state.todosData.filter(t => t.completed).length;
            const pending = state.todosData.length - completed;

            state.charts.taskStatus = new Chart(taskStatusCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Completed', 'Pending'],
                    datasets: [{
                        data: [completed || 90, pending || 110],
                        backgroundColor: [colors.teal, colors.amber],
                        borderWidth: 0,
                        hoverOffset: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '72%',
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { color: colors.textColor, padding: 14, font: { family: 'inherit', size: 12 } }
                        }
                    }
                }
            });
        }

        const trafficTimelineCtx = document.getElementById('chart-traffic-timeline');
        if (trafficTimelineCtx) {
            const timeLabels = ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00', 'Now'];
            const requestsData = [120, 190, 80, 420, 680, 590, 780, 640, 820];
            const latencyData = [45, 42, 38, 48, 55, 52, 49, 44, 42];

            state.charts.trafficTimeline = new Chart(trafficTimelineCtx, {
                type: 'line',
                data: {
                    labels: timeLabels,
                    datasets: [
                        {
                            label: 'API Requests',
                            data: requestsData,
                            borderColor: colors.primary,
                            backgroundColor: 'rgba(59, 130, 246, 0.1)',
                            fill: true,
                            tension: 0.35,
                            yAxisID: 'y'
                        },
                        {
                            label: 'Avg Latency (ms)',
                            data: latencyData,
                            borderColor: colors.secondary,
                            borderDash: [4, 4],
                            backgroundColor: 'transparent',
                            tension: 0.35,
                            yAxisID: 'y1'
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: { mode: 'index', intersect: false },
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            backgroundColor: colors.tooltipBg,
                            titleColor: colors.tooltipText,
                            bodyColor: colors.tooltipText,
                            borderColor: colors.gridColor,
                            borderWidth: 1
                        }
                    },
                    scales: {
                        x: {
                            grid: { color: colors.gridColor },
                            ticks: { color: colors.textColor, font: { size: 11 } }
                        },
                        y: {
                            type: 'linear',
                            display: true,
                            position: 'left',
                            grid: { color: colors.gridColor },
                            ticks: { color: colors.textColor }
                        },
                        y1: {
                            type: 'linear',
                            display: true,
                            position: 'right',
                            grid: { drawOnChartArea: false },
                            ticks: { color: colors.textColor }
                        }
                    }
                }
            });
        }

        const companiesCtx = document.getElementById('chart-companies');
        if (companiesCtx) {
            const companyCount = {};
            state.usersData.forEach(u => {
                const c = u.company?.name || 'Other';
                companyCount[c] = (companyCount[c] || 0) + 1;
            });

            const compLabels = Object.keys(companyCount).slice(0, 6);
            const compValues = compLabels.map(l => companyCount[l]);

            state.charts.companies = new Chart(companiesCtx, {
                type: 'bar',
                data: {
                    labels: compLabels,
                    datasets: [{
                        label: 'Users',
                        data: compValues,
                        backgroundColor: colors.secondary,
                        borderRadius: 6
                    }]
                },
                options: {
                    indexAxis: 'y',
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        x: {
                            grid: { color: colors.gridColor },
                            ticks: { color: colors.textColor, stepSize: 1 }
                        },
                        y: {
                            grid: { display: false },
                            ticks: { color: colors.textColor, font: { size: 11 } }
                        }
                    }
                }
            });
        }

        const domainsCtx = document.getElementById('chart-domains');
        if (domainsCtx) {
            const domainCounts = {};
            state.usersData.forEach(u => {
                const domain = (u.website || '').split('.').pop() || 'com';
                domainCounts[`.${domain}`] = (domainCounts[`.${domain}`] || 0) + 1;
            });

            state.charts.domains = new Chart(domainsCtx, {
                type: 'polarArea',
                data: {
                    labels: Object.keys(domainCounts),
                    datasets: [{
                        data: Object.values(domainCounts),
                        backgroundColor: [
                            colors.primary,
                            colors.teal,
                            colors.purple,
                            colors.amber,
                            colors.rose
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { color: colors.textColor, padding: 10, font: { size: 11 } }
                        }
                    },
                    scales: {
                        r: {
                            grid: { color: colors.gridColor },
                            ticks: { display: false }
                        }
                    }
                }
            });
        }
    }

    function renderApiLogsTable() {
        if (!apiLogsTbody) return;
        apiLogsTbody.innerHTML = '';

        if (state.apiLogs.length === 0) {
            apiLogsTbody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align:center; padding: 2rem; color: var(--text-muted);">
                        No API requests logged yet.
                    </td>
                </tr>
            `;
            return;
        }

        state.apiLogs.slice(0, 10).forEach(log => {
            const tr = document.createElement('tr');
            const methodClass = log.method.toLowerCase();
            const statusClass = log.status >= 200 && log.status < 300 ? 'success' : 'error';

            tr.innerHTML = `
                <td><span class="badge-method ${methodClass}">${log.method}</span></td>
                <td><code>${log.endpoint}</code></td>
                <td><span class="badge-status ${statusClass}">${log.status} OK</span></td>
                <td>${log.duration}</td>
                <td>${log.timestamp}</td>
            `;
            apiLogsTbody.appendChild(tr);
        });
    }

    function openUserDetailModal(user) {
        state.activeModalUser = user;

        const initials = getInitials(user.name);
        if (modalUserAvatar) modalUserAvatar.textContent = initials;
        if (modalUserName) modalUserName.textContent = user.name;
        if (modalUserUsername) modalUserUsername.textContent = `@${user.username || 'user'}`;
        if (modalUserEmail) {
            modalUserEmail.textContent = user.email;
            modalUserEmail.href = `mailto:${user.email}`;
        }
        if (modalUserPhone) modalUserPhone.textContent = user.phone || 'N/A';
        if (modalUserWebsite) {
            modalUserWebsite.textContent = user.website || 'N/A';
            modalUserWebsite.href = user.website ? (user.website.startsWith('http') ? user.website : `http://${user.website}`) : '#';
        }

        if (modalUserCompany) modalUserCompany.textContent = user.company?.name || 'Independent';
        if (modalUserCatchphrase) modalUserCatchphrase.textContent = user.company?.catchphrase ? `"${user.company.catchphrase}"` : 'N/A';
        if (modalUserBs) modalUserBs.textContent = user.company?.bs || 'General Practice';

        const addressStr = user.address ? `${user.address.suite || ''} ${user.address.street || ''}, ${user.address.city || ''} ${user.address.zipcode || ''}` : 'Location unlisted';
        if (modalUserAddress) modalUserAddress.textContent = addressStr;

        if (modalUserMapsLink) {
            const geo = user.address?.geo;
            if (geo && geo.lat && geo.lng) {
                modalUserMapsLink.href = `https://www.google.com/maps?q=${geo.lat},${geo.lng}`;
            } else {
                modalUserMapsLink.href = `https://www.google.com/maps/search/${encodeURIComponent(addressStr)}`;
            }
        }

        modalTabBtns.forEach(b => b.classList.remove('active'));
        modalTabContents.forEach(c => c.classList.remove('active'));
        if (modalTabBtns[0]) modalTabBtns[0].classList.add('active');
        const overviewTab = document.getElementById('modal-tab-info');
        if (overviewTab) overviewTab.classList.add('active');

        fetchAndRenderUserPosts(user.id);

        if (userDetailModal) userDetailModal.classList.remove('hidden');
    }

    function closeUserDetailModal() {
        if (userDetailModal) userDetailModal.classList.add('hidden');
        state.activeModalUser = null;
    }

    function fetchAndRenderUserPosts(userId) {
        if (!modalPostsList || !modalPostsLoading) return;
        modalPostsLoading.classList.remove('hidden');
        modalPostsList.classList.add('hidden');
        modalPostsList.innerHTML = '';

        const userPosts = state.postsData.filter(p => p.userId === userId);
        if (modalPostsCount) modalPostsCount.textContent = userPosts.length;

        modalPostsLoading.classList.add('hidden');
        modalPostsList.classList.remove('hidden');

        if (userPosts.length === 0) {
            modalPostsList.innerHTML = '<p style="color:var(--text-muted); padding: 1.5rem; text-align:center;">No published posts found for this user.</p>';
            return;
        }

        userPosts.forEach(post => {
            const postCard = document.createElement('div');
            postCard.className = 'post-item-card';
            postCard.innerHTML = `
                <h5>${post.title}</h5>
                <p>${post.body}</p>
            `;
            modalPostsList.appendChild(postCard);
        });
    }

    function openAddUserModal() {
        if (addUserForm) addUserForm.reset();
        if (addUserModal) addUserModal.classList.remove('hidden');
    }

    function closeAddUserModal() {
        if (addUserModal) addUserModal.classList.add('hidden');
    }

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const viewName = item.dataset.view;
            switchView(viewName);
        });
    });

    if (menuToggleBtn) menuToggleBtn.addEventListener('click', openMobileSidebar);
    if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileSidebar);
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeMobileSidebar);

    if (modeGridBtn && modeTableBtn) {
        modeGridBtn.addEventListener('click', () => {
            state.viewMode = 'grid';
            modeGridBtn.classList.add('active');
            modeTableBtn.classList.remove('active');
            if (dashboardContainer) dashboardContainer.classList.remove('hidden');
            if (tableContainer) tableContainer.classList.add('hidden');
        });

        modeTableBtn.addEventListener('click', () => {
            state.viewMode = 'table';
            modeTableBtn.classList.add('active');
            modeGridBtn.classList.remove('active');
            if (dashboardContainer) dashboardContainer.classList.add('hidden');
            if (tableContainer) tableContainer.classList.remove('hidden');
        });
    }

    if (searchInput) searchInput.addEventListener('input', applyFiltersAndSort);
    if (companyFilter) companyFilter.addEventListener('change', applyFiltersAndSort);
    if (sortSelect) sortSelect.addEventListener('change', applyFiltersAndSort);

    if (searchClearBtn) {
        searchClearBtn.addEventListener('click', () => {
            if (searchInput) {
                searchInput.value = '';
                applyFiltersAndSort();
                searchInput.focus();
            }
        });
    }

    if (refreshBtn) refreshBtn.addEventListener('click', () => fetchDashboardData(false));
    if (retryBtn) retryBtn.addEventListener('click', () => fetchDashboardData(false));

    if (clearLogsBtn) {
        clearLogsBtn.addEventListener('click', () => {
            state.apiLogs = [];
            localStorage.removeItem('insightdash_logs');
            renderApiLogsTable();
            showToast('API logs have been cleared.', 'info', 'Logs Reset');
        });
    }

    timeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            timeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.activeTimeframe = btn.dataset.time;
            showToast(`Metrics filtered by: ${btn.textContent}`, 'info');
            renderCharts();
        });
    });

    if (refreshAnalyticsBtn) {
        refreshAnalyticsBtn.addEventListener('click', () => {
            renderAnalyticsView();
            showToast('Analytics metrics and charts re-calculated.', 'success', 'Telemetry Updated');
        });
    }

    if (exportAnalyticsBtn) {
        exportAnalyticsBtn.addEventListener('click', () => {
            const exportData = {
                timestamp: new Date().toISOString(),
                metrics: {
                    totalUsers: state.usersData.length,
                    totalPosts: state.postsData.length,
                    totalTodos: state.todosData.length,
                    completionRate: kpiTodosRate ? kpiTodosRate.textContent : '0%',
                    latency: kpiLatencyVal ? kpiLatencyVal.textContent : '0ms'
                },
                logs: state.apiLogs,
                users: state.usersData
            };

            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
            const downloadAnchor = document.createElement('a');
            downloadAnchor.setAttribute("href", dataStr);
            downloadAnchor.setAttribute("download", `insightdash-analytics-${Date.now()}.json`);
            document.body.appendChild(downloadAnchor);
            downloadAnchor.click();
            downloadAnchor.remove();

            showToast('Analytics JSON report exported successfully.', 'success', 'Export Ready');
        });
    }

    settingsTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.tab;
            settingsTabBtns.forEach(b => b.classList.remove('active'));
            settingsPanels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const activePanel = document.getElementById(targetTab);
            if (activePanel) activePanel.classList.add('active');
        });
    });

    themeRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const selectedTheme = e.target.value;
            state.settings.theme = selectedTheme;
            document.documentElement.setAttribute('data-theme', selectedTheme);
            saveSettingsToStorage();
            renderCharts();
            showToast(`Visual theme set to ${selectedTheme.toUpperCase()} mode.`, 'info', 'Theme Updated');
        });
    });

    function toggleThemeQuickly() {
        const nextTheme = state.settings.theme === 'dark' ? 'light' : 'dark';
        state.settings.theme = nextTheme;
        document.documentElement.setAttribute('data-theme', nextTheme);
        themeRadios.forEach(r => { r.checked = (r.value === nextTheme); });
        saveSettingsToStorage();
        renderCharts();
        showToast(`Theme switched to ${nextTheme.toUpperCase()} mode.`, 'info');
    }

    if (quickThemeToggle) quickThemeToggle.addEventListener('click', toggleThemeQuickly);
    if (headerThemeToggle) headerThemeToggle.addEventListener('click', toggleThemeQuickly);

    accentBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            accentBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const selectedAccent = btn.dataset.accent;
            state.settings.accent = selectedAccent;
            document.documentElement.setAttribute('data-accent', selectedAccent);
            saveSettingsToStorage();
            renderCharts();
            showToast(`Accent color palette set to ${selectedAccent.toUpperCase()}.`, 'info', 'Accent Changed');
        });
    });

    if (animToggle) {
        animToggle.addEventListener('change', (e) => {
            state.settings.animations = e.target.checked;
            saveSettingsToStorage();
        });
    }

    if (compactToggle) {
        compactToggle.addEventListener('change', (e) => {
            state.settings.compact = e.target.checked;
            if (e.target.checked) {
                document.body.classList.add('compact-mode');
            } else {
                document.body.classList.remove('compact-mode');
            }
            saveSettingsToStorage();
        });
    }

    function setAvatar(url) {
        state.settings.adminAvatar = url;
        if (settingsAvatarPreview) settingsAvatarPreview.src = url;
        if (sidebarUserAvatar) sidebarUserAvatar.src = url;
        if (topbarUserAvatar) topbarUserAvatar.src = url;
        saveSettingsToStorage();
        showToast('Admin avatar updated.', 'success');
    }

    const preset1 = document.getElementById('preset-avatar-1');
    const preset2 = document.getElementById('preset-avatar-2');
    const preset3 = document.getElementById('preset-avatar-3');

    if (preset1) preset1.addEventListener('click', () => setAvatar('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'));
    if (preset2) preset2.addEventListener('click', () => setAvatar('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'));
    if (preset3) preset3.addEventListener('click', () => setAvatar('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80'));

    if (testApiConnBtn) {
        testApiConnBtn.addEventListener('click', async () => {
            const url = apiBaseUrlInput.value.trim() || 'https://jsonplaceholder.typicode.com';
            if (apiTestStatus) {
                apiTestStatus.textContent = 'Testing connection ping...';
                apiTestStatus.style.color = 'var(--text-muted)';
            }
            const pingStart = performance.now();

            try {
                const res = await fetch(`${url}/users?_limit=1`);
                const pingTime = Math.round(performance.now() - pingStart);
                if (res.ok) {
                    if (apiTestStatus) {
                        apiTestStatus.textContent = `Connected successfully! Response latency: ${pingTime}ms (HTTP 200)`;
                        apiTestStatus.style.color = 'var(--success)';
                    }
                    showToast(`API ping verified in ${pingTime}ms`, 'success', 'Connection Online');
                } else {
                    throw new Error(`HTTP ${res.status}`);
                }
            } catch (err) {
                if (apiTestStatus) {
                    apiTestStatus.textContent = `Connection failed: ${err.message}`;
                    apiTestStatus.style.color = 'var(--danger)';
                }
                showToast(`Endpoint unreachable: ${err.message}`, 'error', 'Ping Failed');
            }
        });
    }

    if (clearCacheBtn) {
        clearCacheBtn.addEventListener('click', () => {
            localStorage.removeItem('insightdash_cached_users');
            showToast('Offline cache storage purged.', 'info', 'Cache Cleared');
        });
    }

    if (seedMockUserBtn) {
        seedMockUserBtn.addEventListener('click', () => {
            const fakeId = 100 + Math.floor(Math.random() * 900);
            const fakeUser = {
                id: fakeId,
                name: `Dev Partner ${fakeId}`,
                username: `dev_${fakeId}`,
                email: `engineer_${fakeId}@insightdash.io`,
                phone: `+1 (555) 019-${fakeId}`,
                website: `partner${fakeId}.tech`,
                company: {
                    name: 'CloudSync Innovations',
                    catchphrase: 'Scalable cloud telemetry and insights',
                    bs: 'modernize infrastructure pipelines'
                },
                address: {
                    street: '742 Evergreen Terrace',
                    suite: 'Suite 404',
                    city: 'San Francisco',
                    zipcode: '94107',
                    geo: { lat: '37.7749', lng: '-122.4194' }
                }
            };

            state.usersData.unshift(fakeUser);
            populateCompanyFilter();
            applyFiltersAndSort();
            renderAnalyticsView();

            showToast(`Generated synthetic user: ${fakeUser.name}`, 'success', 'Mock User Added');
        });
    }

    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', () => {
            state.settings.adminName = adminNameInput.value.trim() || 'Alex Morgan';
            state.settings.adminEmail = adminEmailInput.value.trim() || 'alex.morgan@insightdash.io';
            state.settings.adminRole = adminRoleInput.value.trim() || 'Super Admin';
            state.settings.adminTimezone = adminTimezoneSelect.value;
            state.settings.apiBaseUrl = apiBaseUrlInput.value.trim() || 'https://jsonplaceholder.typicode.com';
            state.settings.autoRefresh = autoRefreshSelect.value;
            state.settings.timeout = requestTimeoutSelect.value;
            state.settings.cacheEnabled = cacheToggle.checked;
            state.settings.notifSync = notifSyncToggle.checked;
            state.settings.notifError = notifErrorToggle.checked;
            state.settings.notifToast = notifToastToggle.checked;

            saveSettingsToStorage();
            applySettingsToUI();

            showToast('All dashboard settings saved to local storage.', 'success', 'Settings Saved');
        });
    }

    if (resetSettingsBtn) {
        resetSettingsBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to reset all preferences to default values?')) {
                localStorage.removeItem('insightdash_settings');
                state.settings = {
                    theme: 'dark',
                    accent: 'blue',
                    animations: true,
                    compact: false,
                    adminName: 'Alex Morgan',
                    adminEmail: 'alex.morgan@insightdash.io',
                    adminRole: 'Super Admin',
                    adminTimezone: 'UTC+5:30',
                    adminAvatar: 'assets/avatar.png',
                    apiBaseUrl: 'https://jsonplaceholder.typicode.com',
                    autoRefresh: '0',
                    timeout: '10000',
                    cacheEnabled: true,
                    notifSync: true,
                    notifError: true,
                    notifToast: true
                };
                applySettingsToUI();
                renderCharts();
                showToast('Settings have been restored to defaults.', 'info', 'Preferences Reset');
            }
        });
    }

    modalTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modalTabBtns.forEach(b => b.classList.remove('active'));
            modalTabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const targetContent = document.getElementById(`modal-${btn.dataset.modaltab}`);
            if (targetContent) targetContent.classList.add('active');
        });
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeUserDetailModal);
    if (modalCloseFooterBtn) modalCloseFooterBtn.addEventListener('click', closeUserDetailModal);

    if (modalSendEmailBtn) {
        modalSendEmailBtn.addEventListener('click', () => {
            if (state.activeModalUser?.email) {
                window.location.href = `mailto:${state.activeModalUser.email}`;
            }
        });
    }

    if (userDetailModal) {
        userDetailModal.addEventListener('click', (e) => {
            if (e.target === userDetailModal) closeUserDetailModal();
        });
    }

    if (addUserBtn) addUserBtn.addEventListener('click', openAddUserModal);
    if (addUserCloseBtn) addUserCloseBtn.addEventListener('click', closeAddUserModal);
    if (addUserCancelBtn) addUserCancelBtn.addEventListener('click', closeAddUserModal);

    if (addUserModal) {
        addUserModal.addEventListener('click', (e) => {
            if (e.target === addUserModal) closeAddUserModal();
        });
    }

    if (addUserForm) {
        addUserForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('new-user-name').value.trim();
            const username = document.getElementById('new-user-username').value.trim();
            const email = document.getElementById('new-user-email').value.trim();
            const phone = document.getElementById('new-user-phone').value.trim();
            const company = document.getElementById('new-user-company').value.trim() || 'InsightCorp';
            const website = document.getElementById('new-user-website').value.trim() || 'example.com';
            const city = document.getElementById('new-user-city').value.trim() || 'San Francisco';

            if (!name || !email || !username) {
                showToast('Please fill all required fields.', 'error');
                return;
            }

            const newUser = {
                id: state.usersData.length + 1,
                name,
                username,
                email,
                phone: phone || '+1 555-0100',
                website,
                company: {
                    name: company,
                    catchphrase: 'Innovating data-driven solutions',
                    bs: 'deliver real-time telemetry'
                },
                address: {
                    city,
                    street: '100 Innovation Way',
                    suite: 'Suite 200',
                    zipcode: '94016',
                    geo: { lat: '37.77', lng: '-122.41' }
                }
            };

            state.usersData.unshift(newUser);
            recordApiLog('POST', '/users', 201, 35);
            populateCompanyFilter();
            applyFiltersAndSort();
            renderAnalyticsView();

            closeAddUserModal();
            showToast(`User "${name}" successfully registered in directory.`, 'success', 'User Created');
        });
    }

    if (notificationBtn && notificationDropdown) {
        notificationBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            notificationDropdown.classList.toggle('hidden');
        });

        document.addEventListener('click', (e) => {
            if (!notificationDropdown.contains(e.target) && e.target !== notificationBtn) {
                notificationDropdown.classList.add('hidden');
            }
        });
    }

    if (markAllReadBtn) {
        markAllReadBtn.addEventListener('click', () => {
            const unreadItems = document.querySelectorAll('.notification-item.unread');
            unreadItems.forEach(item => item.classList.remove('unread'));
            const badge = document.querySelector('.dropdown-header .badge');
            if (badge) badge.textContent = '0 New';
            const indicator = document.querySelector('.notification-indicator');
            if (indicator) indicator.style.display = 'none';
            showToast('All notifications marked as read.', 'info');
        });
    }

    if (userProfileTrigger) {
        userProfileTrigger.addEventListener('click', () => {
            switchView('settings');
            const profileTab = document.querySelector('[data-tab="tab-profile"]');
            if (profileTab) profileTab.click();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeUserDetailModal();
            closeAddUserModal();
            if (notificationDropdown) notificationDropdown.classList.add('hidden');
        } else if (e.key === '/' && document.activeElement !== searchInput && state.activeView === 'users') {
            e.preventDefault();
            if (searchInput) searchInput.focus();
        }
    });

    loadStoredSettings();

    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && views[initialHash]) {
        switchView(initialHash);
    } else {
        switchView('users');
    }

    fetchDashboardData(false);
});

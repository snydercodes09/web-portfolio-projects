document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('dashboard-container');
    const loadingState = document.getElementById('loading-state');
    const errorState = document.getElementById('error-state');
    const errorMsg = document.querySelector('.error-msg');
    const searchInput = document.getElementById('search-input');
    const refreshBtn = document.getElementById('refresh-btn');
    const retryBtn = document.getElementById('retry-btn');

    let usersData = [];

    const fetchUsers = async () => {
        // Reset states
        errorState.classList.add('hidden');
        container.classList.add('hidden');
        loadingState.classList.remove('hidden');
        searchInput.value = '';

        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            usersData = data;
            renderUsers(usersData);
            
            loadingState.classList.add('hidden');
            container.classList.remove('hidden');
        } catch (error) {
            loadingState.classList.add('hidden');
            errorMsg.textContent = `Failed to load data: ${error.message}`;
            errorState.classList.remove('hidden');
        }
    };

    const renderUsers = (users) => {
        container.innerHTML = '';
        
        if (users.length === 0) {
            container.innerHTML = '<div style="grid-column: 1/-1; text-align:center; padding: 2rem;">No users found matching your search.</div>';
            return;
        }

        users.forEach(user => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3>${user.name}</h3>
                <p><i class="ri-mail-line"></i> ${user.email}</p>
                <p><i class="ri-phone-line"></i> ${user.phone}</p>
                <p><i class="ri-global-line"></i> ${user.website}</p>
                <div class="company">
                    <i class="ri-building-line"></i> ${user.company.name}
                </div>
            `;
            container.appendChild(card);
        });
    };

    // Filter implementation
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredUsers = usersData.filter(user => 
            user.name.toLowerCase().includes(searchTerm) || 
            user.email.toLowerCase().includes(searchTerm)
        );
        renderUsers(filteredUsers);
    });

    refreshBtn.addEventListener('click', fetchUsers);
    retryBtn.addEventListener('click', fetchUsers);

    // Initial fetch
    fetchUsers();
});

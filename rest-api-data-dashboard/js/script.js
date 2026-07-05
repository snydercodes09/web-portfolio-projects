document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('dashboard-container');
    
    // Example fetch API call using a public mock API
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=6')
        .then(response => response.json())
        .then(data => {
            container.innerHTML = '';
            data.forEach(item => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `<h3>${item.title}</h3><p>${item.body}</p>`;
                container.appendChild(card);
            });
        })
        .catch(error => {
            container.innerHTML = `<p>Error loading data: ${error.message}</p>`;
        });
});

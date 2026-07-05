document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('crud-form');
    const input = document.getElementById('item-name');
    const list = document.getElementById('item-list');
    
    // Simple state management (mocking database)
    let items = ['Example Item 1', 'Example Item 2'];

    function render() {
        list.innerHTML = '';
        items.forEach((item, index) => {
            const li = document.createElement('li');
            li.textContent = item;
            
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.onclick = () => {
                items.splice(index, 1);
                render();
            };
            
            li.appendChild(deleteBtn);
            list.appendChild(li);
        });
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const value = input.value.trim();
        if (value) {
            items.push(value);
            input.value = '';
            render();
        }
    });
    
    // Initial render
    render();
});

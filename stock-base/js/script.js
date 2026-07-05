document.addEventListener('DOMContentLoaded', () => {
    const API_URL = '/api/items'; // Local Express API
    
    // DOM Elements
    const form = document.getElementById('product-form');
    const formTitle = document.getElementById('form-title');
    const idInput = document.getElementById('product-id');
    const nameInput = document.getElementById('product-name');
    const descInput = document.getElementById('product-desc');
    const submitBtn = document.getElementById('submit-btn');
    const cancelBtn = document.getElementById('cancel-btn');
    const formMsg = document.getElementById('form-msg');
    
    const tbody = document.getElementById('products-body');
    const itemCount = document.getElementById('item-count');
    const loadingIndicator = document.getElementById('loading-indicator');

    // State
    let isEditing = false;

    // Helper: Show Message
    const showMessage = (msg, type) => {
        formMsg.textContent = msg;
        formMsg.className = `msg ${type}`;
        setTimeout(() => formMsg.textContent = '', 3000);
    };

    // Helper: Reset Form
    const resetForm = () => {
        form.reset();
        idInput.value = '';
        isEditing = false;
        formTitle.textContent = 'Add New Product';
        submitBtn.innerHTML = '<i class="ri-save-line"></i> Save Product';
        cancelBtn.classList.add('hidden');
    };

    cancelBtn.addEventListener('click', resetForm);

    // FETCH: Read all items
    const fetchItems = async () => {
        try {
            tbody.innerHTML = '';
            loadingIndicator.classList.remove('hidden');
            
            const response = await fetch(API_URL);
            if (!response.ok) {
                // If backend is not running, show mock data instruction
                throw new Error('API not available. Is the server running?');
            }
            
            const data = await response.json();
            renderItems(data.items);
            loadingIndicator.classList.add('hidden');
        } catch (error) {
            loadingIndicator.innerHTML = `
                <div style="color: #dc2626;">
                    <p><i class="ri-error-warning-line"></i> Cannot connect to backend.</p>
                    <p style="font-size:0.8rem; margin-top:5px;">Please run <code>npm install</code> and <code>npm start</code> in the backend directory to start the SQLite backend.</p>
                </div>
            `;
            console.error(error);
        }
    };

    // RENDER
    const renderItems = (items) => {
        itemCount.textContent = `${items.length} items`;
        
        if (items.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" class="text-center">No products in inventory.</td></tr>';
            return;
        }

        items.forEach(item => {
            const tr = document.createElement('tr');
            
            tr.innerHTML = `
                <td>#${item.id}</td>
                <td><strong>${item.name}</strong></td>
                <td>${item.description || '-'}</td>
                <td class="action-btns">
                    <button class="btn btn-sm btn-edit edit-btn" data-id="${item.id}" data-name="${item.name}" data-desc="${item.description}"><i class="ri-edit-line"></i> Edit</button>
                    <button class="btn btn-sm btn-danger delete-btn" data-id="${item.id}"><i class="ri-delete-bin-line"></i> Delete</button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        // Attach event listeners to dynamically created buttons
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', handleEditClick);
        });
        
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', handleDeleteClick);
        });
    };

    // CREATE / UPDATE
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const itemData = {
            name: nameInput.value.trim(),
            description: descInput.value.trim()
        };

        submitBtn.disabled = true;

        try {
            if (isEditing) {
                // UPDATE
                const id = idInput.value;
                const response = await fetch(`${API_URL}/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(itemData)
                });
                
                if (!response.ok) throw new Error('Failed to update');
                showMessage('Product updated successfully!', 'success');
            } else {
                // CREATE
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(itemData)
                });
                
                if (!response.ok) throw new Error('Failed to create');
                showMessage('Product created successfully!', 'success');
            }
            
            resetForm();
            fetchItems();
        } catch (error) {
            showMessage(error.message, 'error');
        } finally {
            submitBtn.disabled = false;
        }
    });

    // Populate form for Edit
    function handleEditClick(e) {
        const btn = e.target;
        isEditing = true;
        idInput.value = btn.dataset.id;
        nameInput.value = btn.dataset.name;
        descInput.value = btn.dataset.desc === 'null' ? '' : btn.dataset.desc;
        
        formTitle.textContent = 'Edit Product';
        submitBtn.innerHTML = '<i class="ri-save-line"></i> Update Product';
        cancelBtn.classList.remove('hidden');
        
        // Scroll to form
        document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
        nameInput.focus();
    }

    // DELETE
    async function handleDeleteClick(e) {
        const id = e.target.dataset.id;
        
        if (confirm(`Are you sure you want to delete product #${id}?`)) {
            try {
                const response = await fetch(`${API_URL}/${id}`, {
                    method: 'DELETE'
                });
                
                if (!response.ok) throw new Error('Failed to delete');
                
                // Optimistic UI Update - refetch to be perfectly in sync with DB
                fetchItems();
            } catch (error) {
                alert('Error deleting item: ' + error.message);
            }
        }
    }

    // Initial Load
    fetchItems();
});

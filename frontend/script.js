const apiUrl = "http://127.0.0.1:8080/products/";

document.addEventListener("DOMContentLoaded", () => {
    loadProducts();

    const form = document.getElementById("productForm");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const id = document.getElementById("productId").value;
        if (id) {
            updateProduct(id);
        } else {
            addProduct();
        }
    });
});

async function loadProducts() {
    const response = await fetch(apiUrl);
    const products = await response.json();
    const tbody = document.getElementById("productsTable");
    tbody.innerHTML = "";
    products.forEach(p => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.category}</td>
            <td>${p.size}</td>
            <td>${p.color}</td>
            <td>${p.price}</td>
            <td>${p.stock}</td>
            <td>
                <button onclick="editProduct(${p.id})">Editar</button>
                <button onclick="deleteProduct(${p.id})">Eliminar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

async function addProduct() {
    const product = getFormData();
    const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product)
    });
    if (response.ok) {
        resetForm();
        loadProducts();
    } else {
        alert("Error al agregar producto");
    }
}

async function updateProduct(id) {
    const product = getFormData();
    const response = await fetch(`${apiUrl}${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product)
    });
    if (response.ok) {
        resetForm();
        loadProducts();
    } else {
        alert("Error al actualizar producto");
    }
}

async function deleteProduct(id) {
    if (!confirm("¿Seguro que quieres eliminar este producto?")) return;
    const response = await fetch(`${apiUrl}${id}`, { method: "DELETE" });
    if (response.ok) {
        loadProducts();
    } else {
        alert("Error al eliminar producto");
    }
}

async function editProduct(id) {
    const response = await fetch(`${apiUrl}${id}`);
    const product = await response.json();
    document.getElementById("productId").value = product.id;
    document.getElementById("name").value = product.name;
    document.getElementById("category").value = product.category;
    document.getElementById("size").value = product.size;
    document.getElementById("color").value = product.color;
    document.getElementById("price").value = product.price;
    document.getElementById("stock").value = product.stock;
}

function getFormData() {
    return {
        name: document.getElementById("name").value,
        category: document.getElementById("category").value,
        size: parseInt(document.getElementById("size").value),
        color: document.getElementById("color").value,
        price: parseFloat(document.getElementById("price").value),
        stock: parseInt(document.getElementById("stock").value)
    };
}

function resetForm() {
    document.getElementById("productForm").reset();
    document.getElementById("productId").value = "";
}

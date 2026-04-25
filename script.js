const app = document.getElementById("app");

/* NAVIGATION */
document.getElementById("homeLink").addEventListener("click", loadHome);
document.getElementById("productsLink").addEventListener("click", loadProducts);
document.getElementById("savedLink").addEventListener("click", loadSaved);
document.getElementById("contactLink").addEventListener("click", loadContact);

/* ================= HOME ================= */
function loadHome() {
    app.innerHTML = `
        <div class="card shadow p-4 mb-4">
            <h4 class="text-success">Market Price Checker</h4>

            <div class="input-group mt-3">
                <input type="text" id="cropInput" class="form-control" placeholder="Enter crop (Maize, Beans...)">
                <button class="btn btn-success" id="searchBtn">Search</button>
            </div>
        </div>

        <div id="result" class="d-none card p-3 border-success"></div>
    `;

    document.getElementById("searchBtn").addEventListener("click", handleSearch);
}

/* ================= FETCH ================= */
async function handleSearch() {
    const crop = document.getElementById("cropInput").value.trim();
    const result = document.getElementById("result");

    if (!crop || crop.length < 3) {
        result.classList.remove("d-none");
        result.innerHTML = `<div class="alert alert-warning">Enter a valid crop name</div>`;
        return;
    }

    result.classList.remove("d-none");
    result.innerHTML = `
        <div class="text-center">
            <div class="spinner-border text-success"></div>
            <p>Fetching market data...</p>
        </div>
    `;

    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        const data = await res.json();

        const price = (Math.random() * 3 + 1).toFixed(2);
        const demand = Math.random() > 0.5 ? "High" : "Low";

        result.innerHTML = `
            <h3 class="text-success">${crop}</h3>
            <p>Demand: <strong>${demand}</strong></p>
            <p class="text-muted">Data source ID: ${data.id}</p>
            <h2>$${price}</h2>

            <button class="btn btn-outline-success" id="saveBtn">Save Crop</button>
        `;

        document.getElementById("saveBtn").addEventListener("click", () => {
            saveCrop(crop, price);
        });

    } catch (error) {
        console.error(error);
        result.innerHTML = `<div class="alert alert-danger">Failed to fetch data</div>`;
    }
}

/* ================= LOCAL STORAGE ================= */
function saveCrop(crop, price) {
    let saved = JSON.parse(localStorage.getItem("crops")) || [];

    if (saved.some(item => item.crop === crop)) {
        alert("Crop already saved");
        return;
    }

    saved.push({ crop, price });
    localStorage.setItem("crops", JSON.stringify(saved));

    loadSaved();
}

/* ================= DELETE ================= */
function deleteCrop(index) {
    let saved = JSON.parse(localStorage.getItem("crops")) || [];
    saved.splice(index, 1);
    localStorage.setItem("crops", JSON.stringify(saved));
    loadSaved();
}

/* ================= SAVED PAGE ================= */
function loadSaved() {
    let saved = JSON.parse(localStorage.getItem("crops")) || [];

    if (saved.length === 0) {
        app.innerHTML = `<p>No saved crops yet.</p>`;
        return;
    }

    app.innerHTML = `
        <h2 class="text-success mb-3">Saved Crops</h2>
        <button class="btn btn-danger mb-3" id="clearBtn">Clear All</button>

        <ul class="list-group">
            ${saved.map((item, index) => `
                <li class="list-group-item d-flex justify-content-between align-items-center">
                    ${item.crop} - $${item.price}
                    <button class="btn btn-sm btn-danger delete-btn" data-index="${index}">Delete</button>
                </li>
            `).join("")}
        </ul>
    `;

    document.getElementById("clearBtn").addEventListener("click", () => {
        localStorage.removeItem("crops");
        loadSaved();
    });

    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            deleteCrop(e.target.dataset.index);
        });
    });
}

/* ================= PRODUCTS ================= */
function loadProducts() {
    app.innerHTML = `
        <h2 class="text-success">Products</h2>
        <p>We provide seeds, fertilizers and farming tools.</p>
    `;
}

/* ================= CONTACT ================= */
function loadContact() {
    app.innerHTML = `
        <h2 class="text-success">Contact</h2>
        <p>Email: farmerpro@email.com</p>
    `;
}

/* ================= START ================= */
loadHome();
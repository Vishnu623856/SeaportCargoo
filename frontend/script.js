const API_BASE_URL = "http://127.0.0.1:5001";

function showSection(sectionId) {
    document.querySelectorAll("section").forEach(section => section.classList.add("hidden"));
    document.getElementById(sectionId).classList.remove("hidden");
}

// Clear form inputs
function clearForm(formId) {
    document.getElementById(formId).reset();
}

// Fetch Ships
async function fetchShips() {
    try {
        const response = await fetch(`${API_BASE_URL}/ships`);
        const data = await response.json();
        const shipList = document.getElementById("shipList");
        shipList.innerHTML = "";
        data.forEach(ship => {
            const item = document.createElement("li");
            item.textContent = `${ship.ship_name} - Captain: ${ship.captain} - Capacity: ${ship.capacity} - Status: ${ship.status}` ;
            shipList.appendChild(item);
        });
    } catch (error) {
        console.error("Error fetching ships:", error);
    }
}

// Add Ship
async function addShip(event) {
    event.preventDefault();
    ensureLoggedIn(async () => {
        const ship = {
            ship_name: document.getElementById("shipName").value,
            captain: document.getElementById("captain").value,
            capacity: document.getElementById("capacity").value,
            status: document.getElementById("status").value,
        };
        try {
            const response = await fetch(`${API_BASE_URL}/ships`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(ship),
                credentials: "include",
            });
            const data = await response.json();
            if (data.error) {
                alert(data.error);
            } else {
                alert(data.message);
                clearForm("addShipForm");
                fetchShips();
            }
        } catch (error) {
            console.error("Error adding ship:", error);
        }
    });
}

// Fetch Cargo
async function fetchCargo() {
    try {
        const response = await fetch(`${API_BASE_URL}/cargo`);
        const data = await response.json();
        const cargoList = document.getElementById("cargoList");
        cargoList.innerHTML = "";
        data.forEach(cargo => {
            const item = document.createElement("li");
            item.textContent = `${cargo.cargo_name} - Location: ${cargo.location}`;
            cargoList.appendChild(item);
        });
    } catch (error) {
        console.error("Error fetching cargo:", error);
    }
}

// Add Cargo
async function addCargo(event) {
    event.preventDefault();
    ensureLoggedIn(async () => {
    const cargo = {
        cargo_name: document.getElementById("cargoName").value,
        // status: document.getElementById("status").value,
        status: 'NULL',
        location: document.getElementById("location").value,
        arrival_date: document.getElementById("arrivalDate").value
    };
    try {
        const response = await fetch(`${API_BASE_URL}/cargo`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(cargo),
            credentials: "include"
        });
        const data = await response.json();
        if (data.error) {
            alert(data.error);
        } else {
            alert(data.message);
            clearForm("addCargoForm");
            fetchCargo();
        }
    } catch (error) {
        console.error("Error adding cargo:", error);
    }
})
}

// Fetch Resources
async function fetchResources() {
    try {
        const response = await fetch(`${API_BASE_URL}/resources`);
        const data = await response.json();
        const resourceList = document.getElementById("resourceList");
        resourceList.innerHTML = "";
        data.forEach(resource => {
            const item = document.createElement("li");
            item.textContent = `${resource.resource_name} - Available: ${resource.availability ? "Yes" : "No"}`;
            resourceList.appendChild(item);
        });
    } catch (error) {
        console.error("Error fetching resources:", error);
    }
}

// Add Resource
async function addResource(event) {
    event.preventDefault();
    ensureLoggedIn(async () => {
    const resource = {
        resource_name: document.getElementById("resourceName").value,
        availability: document.getElementById("availability").value
    };
    try {
        const response = await fetch(`${API_BASE_URL}/resources`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(resource),
            credentials: "include"
        });
        const data = await response.json();
        if (data.error) {
            alert(data.error);
        } else {
            alert(data.message);
           // clearForm("addResourceForm");
            //fetchResources();
        }
    } catch (error) {
        console.error("Error adding resource:", error);
    }
    })
}

// Fetch Port Operations
async function fetchOperations() {
    try {
        const response = await fetch(`${API_BASE_URL}/operations`);
        const data = await response.json();
        const operationList = document.getElementById("operationList");
        operationList.innerHTML = "";
        data.forEach(operation => {
            const item = document.createElement("li");
            item.textContent = `${operation.operation_type} - ${operation.details} - Timestamp: ${operation.timestamp}`;
            operationList.appendChild(item);
        });
    } catch (error) {
        console.error("Error fetching operations:", error);
    }
}

// Add Port Operation
async function addOperation(event) {
    event.preventDefault();
    ensureLoggedIn(async () => {
    const operation = {
        operation_type: document.getElementById("operationType").value,
        details: document.getElementById("details").value
    };
    try {
        const response = await fetch(`${API_BASE_URL}/operations`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(operation),
            credentials: "include"
        });
        const data = await response.json();
        if (data.error) {
            alert(data.error);
        } else {
            alert(data.message);
            clearForm("addOperationForm");
            fetchOperations();
        }
    } catch (error) {
        console.error("Error adding operation:", error);
    }
})
}

// User Login
async function login(event) {
    event.preventDefault();
    const credentials = {
        username: document.getElementById("loginUsername").value,
        password: document.getElementById("loginPassword").value
    };
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(credentials),
            credentials: "include"
        });
        const data = await response.json();
        alert(data.message || data.error);
    } catch (error) {
        console.error("Error logging in:", error);
    }
}

// User Registration
async function register(event) {
    event.preventDefault();
    const credentials = {
        username: document.getElementById("registerUsername").value,
        password: document.getElementById("registerPassword").value
    };
    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(credentials),
            credentials: "include"
        });
        const data = await response.json();
        alert(data.message || data.error);
    } catch (error) {
        console.error("Error registering user:", error);
    }
}

// User Logout
async function logout() {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/logout`, { method: "POST" });
        const data = await response.json();
        alert(data.message || data.error);
    } catch (error) {
        console.error("Error logging out:", error);
    }
}
// Check if the user is logged in
async function checkLoginStatus() {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/check_session`, {
            method: "GET",
            credentials: "include",
        });
        const data = await response.json();
        return data.loggedin;
    } catch (error) {
        console.error("Error checking login status:", error);
        return false;
    }
}

// Wrapper function to ensure the user is logged in before submitting forms
async function ensureLoggedIn(action) {
    const loggedIn = await checkLoginStatus();
    if (!loggedIn) {
        alert("You must be logged in to perform this action.");
        return;
    }
    action();
}
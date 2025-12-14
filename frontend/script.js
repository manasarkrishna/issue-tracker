const API = "http://localhost/issue-tracker/backend/issues";
let allIssues = [];   // store issues for search filtering

// ---------------------- SHOW SPINNER ----------------------
function showSpinner() {
    document.getElementById("spinner").style.display = "block";
}
function hideSpinner() {
    document.getElementById("spinner").style.display = "none";
}

// ---------------------- LOAD ALL ISSUES ----------------------
function loadIssues() {

    showSpinner();

    fetch(`${API}/read.php`)
        .then(res => res.json())
        .then(data => {
            allIssues = data;   // save list
            displayIssues(data);
            hideSpinner();
        });
}

if (location.pathname.endsWith("index.html")) {
    loadIssues();
}
function getStatusBadge(status) {
    if (status === "open") {
        return `<span class="badge bg-success">Open</span>`;
    }
    if (status === "in_progress") {
        return `<span class="badge bg-warning text-dark">In Progress</span>`;
    }
    if (status === "closed") {
        return `<span class="badge bg-danger">Closed</span>`;
    }
}


// ---------------------- DISPLAY ISSUES ----------------------
function displayIssues(issues) {
    let html = "";

    issues.forEach(issue => {
        html += `
        <div class="col-md-4 mb-4">
            <div class="card shadow border-0">
                <div class="card-body">
                    <h5>${issue.title}</h5>
                    ${getStatusBadge(issue.status)}
                    <p class="text-muted mt-2">${issue.description.substring(0, 80)}...</p>
                    <button class="btn btn-dark btn-sm" onclick="window.location='issue.html?id=${issue.id}'">
                        View <i class="bi bi-box-arrow-right"></i>
                    </button>
                </div>
            </div>
        </div>`;
    });

    document.getElementById("issues").innerHTML = html;
}


// ---------------------- SEARCH FUNCTION ----------------------
function searchIssues() {
    const query = document.getElementById("searchBar").value.toLowerCase();

    const filtered = allIssues.filter(issue =>
        issue.title.toLowerCase().includes(query) ||
        issue.description.toLowerCase().includes(query) ||
        issue.status.toLowerCase().includes(query)
    );

    displayIssues(filtered);
}

// ---------------------- CREATE ISSUE ----------------------
function createIssue() {
    let data = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value
    };

    if (data.title.trim() === "") {
        Swal.fire("Error", "Title cannot be empty", "error");
        return;
    }

    fetch(`${API}/create.php`, {
        method: "POST",
        body: JSON.stringify(data)
    })
        .then(res => res.json())
        .then(() =>
            Swal.fire("Success!", "Issue created successfully", "success")
                .then(() => window.location = "index.html")
        );
}

// ---------------------- LOAD SINGLE ISSUE ----------------------
function loadSingleIssue() {
    const id = new URLSearchParams(window.location.search).get("id");

    fetch(`${API}/read_single.php?id=${id}`)
        .then(res => res.json())
        .then(issue => {
            document.getElementById("e_title").value = issue.title;
            document.getElementById("e_description").value = issue.description;
            document.getElementById("e_status").value = issue.status;
        });
}

if (location.pathname.endsWith("issue.html")) {
    loadSingleIssue();
}

// ---------------------- UPDATE ISSUE ----------------------
function updateIssue() {
    const id = new URLSearchParams(window.location.search).get("id");

    let data = {
        title: document.getElementById("e_title").value,
        description: document.getElementById("e_description").value,
        status: document.getElementById("e_status").value
    };

    fetch(`${API}/update.php?id=${id}`, {
        method: "POST",
        body: new URLSearchParams(data)
    })
        .then(res => res.json())
        .then(() =>
            Swal.fire("Updated!", "Issue updated successfully", "success")
                .then(() => window.location = "index.html")
        );
}

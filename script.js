let issues = JSON.parse(localStorage.getItem("campusIssues")) || [];
let photoData = "";

// 1. Dark Mode Switch
document.getElementById("darkToggle").addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  document.getElementById("moonIcon").style.display = isDark ? "none" : "block";
  document.getElementById("sunIcon").style.display = isDark ? "block" : "none";
});

// 2. Photo Preview
document.getElementById("photoInput").addEventListener("change", (e) => {
  const reader = new FileReader();
  reader.onload = () => {
    photoData = reader.result;
    const img = document.getElementById("photoPreview");
    img.src = photoData;
    img.style.display = "block";
  };
  if (e.target.files[0]) reader.readAsDataURL(e.target.files[0]);
});

// 3. Submit Form
document.getElementById("issueForm").addEventListener("submit", (e) => {
  e.preventDefault();
  issues.unshift({
    name: document.getElementById("studentName").value,
    regNo: document.getElementById("regNo").value,
    category: document.getElementById("category").value,
    location: document.getElementById("location").value,
    description: document.getElementById("description").value,
    status: "Pending",
    photo: photoData
  });
  e.target.reset();
  photoData = "";
  document.getElementById("photoPreview").style.display = "none";
  saveAndRender();
});

// 4. Update Counters, Search, Filter & Display
function saveAndRender() {
  localStorage.setItem("campusIssues", JSON.stringify(issues));
  document.getElementById("totalCount").textContent = issues.length;
  document.getElementById("pendingCount").textContent = issues.filter(i => i.status === "Pending").length;
  document.getElementById("resolvedCount").textContent = issues.filter(i => i.status === "Resolved").length;

  const filter = document.getElementById("filterStatus").value;
  const query = document.getElementById("searchInput").value.toLowerCase();
  const list = document.getElementById("issuesList");
  list.innerHTML = issues.length ? "" : "<p>No issues reported yet.</p>";

  issues.forEach((item, index) => {
    const matchText = `${item.category} ${item.location} ${item.description}`.toLowerCase().includes(query);
    if ((filter !== "All" && item.status !== filter) || !matchText) return;

    list.innerHTML += `
      <article class="issue-card">
        <span class="badge ${item.status.replace(" ", "-")}">${item.status}</span>
        <h3>${item.category}</h3>
        <p><strong>Location:</strong> ${item.location}</p>
        <p>${item.description}</p>
        ${item.photo ? `<img src="${item.photo}" alt="Issue photo">` : ""}
        <p><small>By: ${item.name} (${item.regNo})</small></p>
        <button class="status-btn" onclick="updateStatus(${index})">Next Status</button>
        <button class="delete-btn" onclick="deleteIssue(${index})">Delete</button>
      </article>`;
  });
}

// 5. Status Toggle & Delete
function updateStatus(i) {
  const order = ["Pending", "In Progress", "Resolved"];
  issues[i].status = order[(order.indexOf(issues[i].status) + 1) % 3];
  saveAndRender();
}

function deleteIssue(i) {
  issues.splice(i, 1);
  saveAndRender();
}

document.getElementById("filterStatus").addEventListener("change", saveAndRender);
document.getElementById("searchInput").addEventListener("input", saveAndRender);
saveAndRender();
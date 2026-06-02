let teams = JSON.parse(localStorage.getItem("teams")) || [];

document.addEventListener("DOMContentLoaded", function () {
  displayTeams();
});

function saveToStorage() {
  localStorage.setItem("teams", JSON.stringify(teams));
}

function addTeam() {

  const name = document.getElementById("teamName").value.trim();
  const sport = document.getElementById("teamSport").value.trim();
  const image = document.getElementById("teamImage").value.trim();
  const location = document.getElementById("location").value.trim();

  if (name === "" || sport === "" || image === "" || location === "") {
    alert("Fill all fields");
    return;
  }

  const team = {
    id: Date.now(),
    name,
    sport,
    image,
    location,
    players: []
  };

  teams.push(team);
  saveToStorage();
  displayTeams();

  // Clear Inputs
  document.getElementById("teamName").value = "";
  document.getElementById("teamSport").value = "";
  document.getElementById("teamImage").value = "";
  document.getElementById("location").value = "";
}

function displayTeams(filtered = teams) {

  const teamList = document.getElementById("teamList");
  teamList.innerHTML = "";

  if (filtered.length === 0) {
    teamList.innerHTML = "<p class='text-center'>No Teams Found</p>";
    return;
  }

  filtered.forEach(team => {

    const col = document.createElement("div");
    col.className = "col-6 col-md-3 mb-4";

    col.innerHTML = `
      <div class="card shadow h-100">
        <img src="${team.image}" class="card-img-top"
             style="height:180px;object-fit:cover;">
        <div class="card-body">
          <h5>${team.name}</h5>
          <p><strong>Sport:</strong> ${team.sport}</p>
          <p><strong>Location:</strong> ${team.location}</p>

          <button class="btn btn-primary w-100 mb-2"
            onclick="viewDetails(${team.id})">View</button>

          <button class="btn btn-warning w-100 mb-2"
            onclick="editTeam(${team.id})">Edit</button>

          <button class="btn btn-danger w-100"
            onclick="deleteTeam(${team.id})">Delete</button>
        </div>
      </div>
    `;

    teamList.appendChild(col);
  });
}

function deleteTeam(id) {
  if (confirm("Are you sure you want to delete this team?")) {
    teams = teams.filter(t => t.id !== id);
    saveToStorage();
    displayTeams();
  }
}

function editTeam(id) {

  const team = teams.find(t => t.id === id);

  const newName = prompt("Edit Team Name:", team.name);
  const newSport = prompt("Edit Sport:", team.sport);
  const newLocation = prompt("Edit Location:", team.location);
  const newImage = prompt("Edit Image URL:", team.image);

  if (newName && newSport && newLocation && newImage) {
    team.name = newName.trim();
    team.sport = newSport.trim();
    team.location = newLocation.trim();
    team.image = newImage.trim();

    saveToStorage();
    displayTeams();
  }
}

function searchTeam() {
  const value = document.getElementById("searchInput").value.toLowerCase();

  const filtered = teams.filter(team =>
    team.name.toLowerCase().includes(value) ||
    team.sport.toLowerCase().includes(value) ||
    team.location.toLowerCase().includes(value)
  );

  displayTeams(filtered);
}

function viewDetails(id) {
  localStorage.setItem("selectedTeam", id);
  window.location.href = "team-details.html";
}
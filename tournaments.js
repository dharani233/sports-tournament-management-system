const tournaments = [
  {
    name: "Inter College Football Cup",
    sport: "Football",
    date: "2026-05-26",
    location: "ABC Stadium",
    image: "https://static.vecteezy.com/system/resources/thumbnails/026/388/822/small/football-scene-at-night-match-with-player-kicking-the-ball-with-power-photo.jpg",
    description: "An exciting inter-college football tournament."
  },
  {
    name: "City Cricket Championship",
    sport: "Cricket",
    date: "2026-06-05",
    location: "City Ground",
    image: "https://images.unsplash.com/photo-1593766827228-8737b4534aa6",
    description: "City-level cricket championship."
  },
  {
    name: "National Basketball League",
    sport: "Basketball",
    date: "2026-07-12",
    location: "Metro Arena",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc",
    description: "National basketball league tournament."
  }
];

const container = document.getElementById("tournamentContainer");
let countdownInterval;

function displayTournaments(data) {
  container.innerHTML = "";

  data.forEach(t => {
    container.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card shadow position-relative">
          <span class="badge bg-success position-absolute top-0 end-0 m-2">${t.sport}</span>
          <img src="${t.image}" class="card-img-top" height="200">
          <div class="card-body">
            <h5>${t.name}</h5>
            <p><strong>Date:</strong> ${t.date}</p>
            <p><strong>Location:</strong> ${t.location}</p>
            <button class="btn btn-primary w-100 view-btn">
              View Details
            </button>
          </div>
        </div>
      </div>
    `;
  });

  document.querySelectorAll(".view-btn").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      showDetails(data[index]);
    });
  });
}

displayTournaments(tournaments);

function showDetails(t) {

  document.getElementById("modalTitle").innerText = t.name;
  document.getElementById("modalImage").src = t.image;
  document.getElementById("modalSport").innerText = t.sport;
  document.getElementById("modalDate").innerText = t.date;
  document.getElementById("modalLocation").innerText = t.location;
  document.getElementById("modalDescription").innerText = t.description;

  startCountdown(t.date);

  const modal = new bootstrap.Modal(document.getElementById('detailsModal'));
  modal.show();
}


// 🔥 Countdown Function
function startCountdown(date) {

  clearInterval(countdownInterval);

  const targetDate = new Date(date).getTime();

  countdownInterval = setInterval(() => {

    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      document.getElementById("countdownTimer").innerHTML =
        "<span class='text-success'>Tournament Started!</span>";
      clearInterval(countdownInterval);
      return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById("countdownTimer").innerHTML =
      `${days}d ${hours}h ${minutes}m ${seconds}s`;

  }, 1000);
}


// 🔍 Search
document.getElementById("searchInput").addEventListener("input", function() {
  const value = this.value.toLowerCase();
  const filtered = tournaments.filter(t =>
    t.name.toLowerCase().includes(value)
  );
  displayTournaments(filtered);
});


// 🎯 Filter
document.getElementById("categoryFilter").addEventListener("change", function() {
  const value = this.value;

  if (value === "All") {
    displayTournaments(tournaments);
  } else {
    const filtered = tournaments.filter(t => t.sport === value);
    displayTournaments(filtered);
  }
});
// 🔥 Add Tournament Feature
document.getElementById("addTournamentForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const newTournament = {
    name: document.getElementById("tName").value,
    sport: document.getElementById("tSport").value,
    date: document.getElementById("tDate").value,
    location: document.getElementById("tLocation").value,
    image: document.getElementById("tImage").value || "https://via.placeholder.com/400x200",
    description: document.getElementById("tDescription").value
  };

  tournaments.push(newTournament);
  displayTournaments(tournaments);

  // Close modal
  const modal = bootstrap.Modal.getInstance(document.getElementById('addTournamentModal'));
  modal.hide();

  // Reset form
  document.getElementById("addTournamentForm").reset();
});
function displayTournaments(data) {
  container.innerHTML = "";

  data.forEach((t, index) => {
    container.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card shadow">
          <img src="${t.image}" class="card-img-top" height="180">
          <div class="card-body">
            <h5>${t.name}</h5>
            <p>${t.sport}</p>
            <p>${t.date}</p>

            <button class="btn btn-primary w-100 mb-2 view-btn">View Details</button>

            <button class="btn btn-danger w-100 delete-btn" data-index="${index}">
              Delete
            </button>

          </div>
        </div>
      </div>
    `;
  });

  // View button
  document.querySelectorAll(".view-btn").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      showDetails(data[index]);
    });
  });

  // Delete button
  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", function() {

      const index = this.getAttribute("data-index");

      tournaments.splice(index, 1);  // remove from array
      displayTournaments(tournaments);  // reload cards

    });
  });
}
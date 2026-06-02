let posts = JSON.parse(localStorage.getItem("communityPosts")) || [];
let isAdmin = false;

document.addEventListener("DOMContentLoaded", displayPosts);

function saveData() {
  localStorage.setItem("communityPosts", JSON.stringify(posts));
}

function toggleDarkMode() {
  document.getElementById("body").classList.toggle("dark");
}

function adminLogin() {
  const pass = prompt("Enter Admin Password:");
  if (pass === "admin123") {
    isAdmin = true;
    alert("Admin Mode Activated");
    displayPosts();
  } else {
    alert("Wrong Password");
  }
}

function addPost() {
  const name = document.getElementById("userName").value.trim();
  const content = document.getElementById("postContent").value.trim();
  const imageInput = document.getElementById("profileImage");

  if (!name || !content) {
    alert("Fill all fields");
    return;
  }

  const reader = new FileReader();
  reader.onload = function () {
    const post = {
      id: Date.now(),
      name,
      content,
      image: reader.result || "",
      likes: 0,
      comments: []
    };

    posts.unshift(post);
    saveData();
    displayPosts();
  };

  if (imageInput.files[0]) {
    reader.readAsDataURL(imageInput.files[0]);
  } else {
    reader.onload();
  }

  document.getElementById("userName").value = "";
  document.getElementById("postContent").value = "";
  imageInput.value = "";
}

function displayPosts() {
  const postList = document.getElementById("postList");
  postList.innerHTML = "";

  posts.forEach(post => {
    const div = document.createElement("div");
    div.className = "card p-3 mb-3 shadow post-card";

    div.innerHTML = `
      <div class="d-flex align-items-center mb-2">
        ${post.image ? `<img src="${post.image}" class="profile-img me-2">` : ""}
        <strong>${post.name}</strong>
      </div>

      <p>${post.content}</p>

      <div class="d-flex justify-content-between">
        <span onclick="likePost(${post.id})" style="cursor:pointer">
          👍 Like (${post.likes})
        </span>

        <div>
          <button class="btn btn-sm btn-primary me-1"
            onclick="editPost(${post.id})">Edit</button>

          ${isAdmin ? `
            <button class="btn btn-sm btn-danger"
            onclick="deletePost(${post.id})">Delete</button>` : ""}
        </div>
      </div>

      <hr>

      <div>
        <input type="text" id="comment-${post.id}"
          class="form-control form-control-sm"
          placeholder="Write a comment...">

        <button class="btn btn-sm btn-success mt-2"
          onclick="addComment(${post.id})">
          Reply
        </button>

        <div class="mt-2">
          ${post.comments.map(c => `
            <div class="comment-box">
              <strong>${c}</strong>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    postList.appendChild(div);
  });
}

function likePost(id) {
  const post = posts.find(p => p.id === id);
  post.likes++;
  saveData();
  displayPosts();
}

function deletePost(id) {
  posts = posts.filter(p => p.id !== id);
  saveData();
  displayPosts();
}

function editPost(id) {
  const post = posts.find(p => p.id === id);
  const newContent = prompt("Edit your post:", post.content);

  if (newContent !== null) {
    post.content = newContent;
    saveData();
    displayPosts();
  }
}

function addComment(id) {
  const input = document.getElementById(`comment-${id}`);
  const text = input.value.trim();

  if (!text) return;

  const post = posts.find(p => p.id === id);
  post.comments.push(text);

  saveData();
  displayPosts();
}
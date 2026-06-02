const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
  counter.innerText = '0';

  const updateCounter = () => {
    const target = +counter.getAttribute('data-target');
    const c = +counter.innerText;

    const increment = target / 100;

    if (c < target) {
      counter.innerText = `${Math.ceil(c + increment)}`;
      setTimeout(updateCounter, 20);
    } else {
      counter.innerText = target + "+";
    }
  };

  updateCounter();
});
function postComment() {

  const input = document.getElementById("commentInput");
  const commentText = input.value.trim();

  if (commentText === "") {
    alert("Please enter a comment");
    return;
  }

  const li = document.createElement("li");
  li.className = "list-group-item";
  li.innerText = commentText;

  document.getElementById("commentList").appendChild(li);

  input.value = "";
}
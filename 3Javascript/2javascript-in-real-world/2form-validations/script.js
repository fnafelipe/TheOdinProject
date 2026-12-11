const email = document.querySelector(".email");

email.addEventListener("input", (e) => {
  console.log(e.target.checkValidity());
});

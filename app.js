const inputs = document.querySelectorAll(".input");

inputs.forEach((input) => {
  input.addEventListener("focus", () => {
    input.nextElementSibling.classList.add("focused");
  });
  input.addEventListener("blur", () => {
    if (input.value === "") {
      input.nextElementSibling.classList.remove("focused");
    }
  });
});

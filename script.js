const colorInput = document.getElementById("colorInput");
const bgBtn = document.getElementById("bgBtn");
const textBtn = document.getElementById("textBtn");
const displayText = document.getElementById("displayText");

bgBtn.addEventListener("click", function () {
  const color = colorInput.value.trim();
  if (color === "") {
    alert("Please enter a background color.");
    return;
  }
  displayText.style.backgroundColor = color;
});

textBtn.addEventListener("click", function () {
  const color = colorInput.value.trim();
  if (color === "") {
    alert("Please enter a text color.");
    return;
  }
  displayText.style.color = color;
});
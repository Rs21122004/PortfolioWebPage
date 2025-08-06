// Typing effect
const textArray = ["a Software Developer.", "a Data Scientist.", "a Problem Solver."];
let i = 0, j = 0, currentText = "", isDeleting = false, typingElement = document.getElementById("typing");

function typeEffect() {
  if (!typingElement) return;
  if (i < textArray.length) {
    if (!isDeleting && j <= textArray[i].length) {
      currentText = textArray[i].substring(0, j++);
      typingElement.innerHTML = currentText;
    }

    if (isDeleting && j >= 0) {
      currentText = textArray[i].substring(0, j--);
      typingElement.innerHTML = currentText;
    }

    if (j == textArray[i].length) isDeleting = true;
    if (isDeleting && j === 0) {
      isDeleting = false;
      i = (i + 1) % textArray.length;
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
  }
}
typeEffect();

// Dark mode toggle
document.getElementById('toggle-dark').onclick = () => {
  document.body.classList.toggle('dark');
};

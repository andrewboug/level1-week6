// Day 26 TODO: select the form, input, and feedback element.
const form = document.querySelector("form");
const input = document.querySelector("#name");
const feedback = document.querySelector("#feedback");

// TODO: register a submit listener on the form, not only a click listener.
function handleWelcomeSubmit(event) {
  event.preventDefault(); // TODO: prevent default submission

  // TODO: read and trim the current input value.
  const inputValue = input.value.trim();

  // TODO: give useful blank/whitespace feedback or a fictional greeting.
  // TODO: use textContent for the visible result. No completed answer is supplied.
  if (inputValue === "") {
    feedback.textContent = "Please enter your name.";
  } else {
    feedback.textContent = "Hello, " + inputValue + "!";
  }
}

form.addEventListener("submit", handleWelcomeSubmit);

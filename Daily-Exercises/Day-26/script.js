// Day 26 TODO: select the form, input, and feedback element.
const form = document.querySelector("form");
const input = document.querySelector("input");
const feedback = document.querySelector("#feedback");

// TODO: register a submit listener on the form, not only a click listener.
form.addEventListener("submit", function (event) {
  event.preventDefault(); // TODO: prevent default submission

  // TODO: read and trim the current input value.
  const inputValue = input.value.trim();

  // TODO: give useful blank/whitespace feedback or a fictional greeting.
  if (inputValue === "") {
    feedback.textContent = "Please enter your name.";
  } else {
    feedback.textContent = `Hello, ${inputValue}!`;
  }
});

// TODO: prevent default submission; read and trim the current input value.

// TODO: give useful blank/whitespace feedback or a fictional greeting.

// TODO: use textContent for the visible result. No completed answer is supplied.

// Day 27 TODO: create three fictional activity titles in an array.

const activities = ["Go for a walk", "Read a book", "Cook dinner"];

// TODO: read/observe length and the first item; push a fourth title once.
console.log(activities.length);
console.log(activities[0]);
activities.push("Watch a movie");

// TODO: select the list and status elements.
const activityList = document.querySelector("#activity-list");
const resultStatus = document.querySelector("#result-status");
// TODO: define renderTitles(items), clearing before a for...of loop.
function renderTitles(items) {
  activityList.replaceChildren();

  // TODO: create each list item, set textContent, append it, and update the count.
  for (const item of items) {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    activityList.append(listItem);
  }
  resultStatus.textContent = items.length + " activities displayed.";
}
// TODO: render and check a repeated render. No completed answer is supplied.
renderTitles(activities);
renderTitles(activities);

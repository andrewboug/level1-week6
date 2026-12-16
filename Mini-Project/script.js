// Mini-project TODO: create your OWN three-object fictional workshop collection.

const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const activityList = document.querySelector("#activity-list");
const resultStatus = document.querySelector("#result-status");
const activities = [
  { title: "Canoe Lessons", topic: "Outdoors", minutes: 60 },
  { title: "Archery Class", topic: "Sports", minutes: 45 },
  { title: "Whittling Lessons", topic: "Crafts", minutes: 35, workshop: true },
];

// TODO: define a reusable function returning a NEW array of normalized title matches.

function findActivities(items, query) {
  const normalizedQuery = query.trim().toLowerCase();
  const matches = [];

  for (const activity of items) {
    if (activity.title.toLowerCase().includes(normalizedQuery)) {
      matches.push(activity);
    }
  }

  return matches;
}

// TODO: define a separate renderer that clears rows and uses safe DOM creation/textContent.

function renderActivities(items) {
  activityList.replaceChildren();

  // TODO: use for...of and push; preserve the original data; blank means all.

  for (const activity of items) {
    const listItem = document.createElement("li");
    listItem.textContent =
      activity.title +
      " — " +
      activity.topic +
      ", " +
      activity.minutes +
      " minutes ";
    activityList.append(listItem);
  }
  // TODO: update accurate polite status/no-match feedback; keep keyboard focus usable.
  resultStatus.textContent = "Activities found: " + items.length;
}

// TODO: render all initially and connect the form submit event without reloading.

function handleSearchSubmit(event) {
  event.preventDefault();
  const matches = findActivities(activities, searchInput.value);
  renderActivities(matches);
}

searchForm.addEventListener("submit", handleSearchSubmit);
renderActivities(activities);

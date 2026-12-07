const number = new Intl.NumberFormat("en", { maximumFractionDigits: 3 });
const hours = value => number.format(value) + " h";

function element(tag, className, value = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = value;
  return node;
}

function series(label, value, maximum) {
  const row = element("div", "series");
  const track = element("div", "track");
  const bar = element("div", "bar " + label.toLowerCase());
  track.setAttribute("aria-hidden", "true");
  bar.style.width = (maximum ? 100 * (value / maximum) : 0) + "%";
  track.append(bar);
  row.append(element("span", "", label), track, element("span", "value", hours(value)));
  return row;
}

function renderHours(data) {
  const status = document.getElementById("status");
  if (!data.groups.length) {
    status.textContent = data.label + " · No groups to display.";
    return;
  }
  let maximum = 0;
  let robotTotal = 0;
  let humanTotal = 0;
  for (const group of data.groups) {
    maximum = Math.max(maximum, group.robotHours, group.humanHours);
    robotTotal += group.robotHours;
    humanTotal += group.humanHours;
  }
  if (!Number.isFinite(robotTotal) || !Number.isFinite(humanTotal)) throw new Error("Totals out of range");
  for (const group of data.groups) {
    const card = element("div", "group");
    card.append(element("h3", "", group.name),
      series("Robot", group.robotHours, maximum),
      series("Human", group.humanHours, maximum));
    document.getElementById("groups").append(card);
  }
  document.getElementById("robot-total").textContent = hours(robotTotal);
  document.getElementById("human-total").textContent = hours(humanTotal);
  document.getElementById("dashboard").hidden = false;
  status.textContent = data.label;
}

const publicHours = fetch("data.json", { cache: "no-cache" })
  .then(response => {
    if (!response.ok) throw new Error("Data unavailable");
    return response.json();
  })
  .then(data => {
  if (typeof data?.label !== "string" || !data.label.trim() ||
      !Array.isArray(data.groups) || !data.groups.every(group =>
        typeof group?.name === "string" && group.name.trim() &&
        [group.robotHours, group.humanHours].every(value => Number.isFinite(value) && value >= 0))) {
    throw new Error("Invalid data");
  }
    const total = data.groups.reduce((sum, group) => sum + group.robotHours + group.humanHours, 0);
    if (!Number.isFinite(total)) throw new Error("Totals out of range");
    renderHours(data);
    return data;
  })
  .catch(() => {
    document.getElementById("status").textContent =
      "Could not load the dashboard. Check data.json and reload.";
    return null;
  });

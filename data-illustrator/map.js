"use strict";

const get = id => document.getElementById(id);
const colors = ["#267054", "#395e92", "#a45520", "#76518f", "#a13c5c", "#377272", "#515a25", "#785542"];
const number = new Intl.NumberFormat("en", { maximumFractionDigits: 3 });
const percent = new Intl.NumberFormat("en", { style: "percent", maximumFractionDigits: 1 });
const rings = [
  { key: "robotHours", label: "Robot", outer: 153, inner: 111, totalId: "robot-total" },
  { key: "humanHours", label: "Human", outer: 103, inner: 63, totalId: "human-total" }
];
let copyRequest = 0;

function svg(tag, attributes) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  return node;
}

function validPath(path) {
  return typeof path === "string" && path.length <= 4096 && path.startsWith("/") &&
    path === path.trim() && !/[\x00-\x1f\x7f]/.test(path);
}

function select(index) {
  for (const control of document.querySelectorAll("[data-group]")) {
    control.setAttribute("aria-pressed", String(control.dataset.group === String(index)));
  }
}

async function copyPath(group, index) {
  const request = ++copyRequest;
  const status = get("copy-status");
  const manual = get("manual-path");
  status.textContent = "";
  manual.hidden = true;
  select(index);
  if (!validPath(group.path)) {
    status.textContent = "No valid directory path is configured for " + group.name + ".";
    return;
  }
  try {
    await navigator.clipboard.writeText(group.path);
    if (request === copyRequest) status.textContent = "Directory path copied.";
  } catch {
    if (request !== copyRequest) return;
    manual.value = group.path;
    manual.hidden = false;
    manual.focus();
    manual.select();
    status.textContent = "Copy unavailable. The path is selected for manual copying.";
  }
}

function sector(ring, start, angle) {
  const gap = Math.min(1.5, angle * .2);
  const from = (start - 90 + gap / 2) * Math.PI / 180;
  const to = (start - 90 + angle - gap / 2) * Math.PI / 180;
  const point = (r, theta) => (170 + r * Math.cos(theta)) + " " + (170 + r * Math.sin(theta));
  const large = angle - gap > 180 ? 1 : 0;
  return [
    "M", point(ring.outer, from), "A", ring.outer, ring.outer, 0, large, 1, point(ring.outer, to),
    "L", point(ring.inner, to), "A", ring.inner, ring.inner, 0, large, 0, point(ring.inner, from), "Z"
  ].join(" ");
}

function renderRing(ring, groups, total) {
  const width = ring.outer - ring.inner;
  const radius = (ring.outer + ring.inner) / 2;
  const circle = { cx: 170, cy: 170, r: radius, "stroke-width": width };
  get("rings").append(svg("circle", { ...circle, class: "ring-track" }));
  get(ring.totalId).textContent = number.format(total) + " h";
  if (!total) return;

  let start = 0;
  groups.forEach((group, index) => {
    const share = group[ring.key] / total;
    if (!share) return;
    const angle = share * 360;
    const color = colors[index % colors.length];
    const shape = share === 1 ? svg("circle", { ...circle, fill: "none", stroke: color }) :
      svg("path", { d: sector(ring, start, angle), fill: color });
    const label = ring.label + " · " + group.name + " · " + number.format(group[ring.key]) +
      " hours · " + percent.format(share) + " · Copy directory path";
    const title = svg("title", {});
    title.textContent = label;
    shape.append(title);
    shape.setAttribute("class", "slice");
    shape.setAttribute("role", "button");
    shape.setAttribute("tabindex", "0");
    shape.setAttribute("aria-label", label);
    shape.setAttribute("aria-pressed", "false");
    shape.dataset.group = index;
    shape.addEventListener("click", () => copyPath(group, index));
    shape.addEventListener("keydown", event => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      if (!event.repeat) copyPath(group, index);
    });
    get("rings").append(shape);
    start += angle;
  });
}

function render(data) {
  if (!Array.isArray(data?.groups) || typeof data.label !== "string" || !data.label.trim() ||
      !data.groups.every(group => typeof group?.name === "string" && group.name.trim() &&
        rings.every(ring => Number.isFinite(group[ring.key]) && group[ring.key] >= 0))) {
    throw new Error("Invalid data.json");
  }
  const totals = rings.map(ring => data.groups.reduce((sum, group) => sum + group[ring.key], 0));
  if (totals.some(total => !Number.isFinite(total))) throw new Error("Hours out of range");
  get("data-label").textContent = data.label + (totals.some(Boolean) ? "" : " · No demonstration hours to chart.");
  data.groups.forEach((group, index) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    const swatch = document.createElement("span");
    swatch.className = "swatch";
    swatch.style.backgroundColor = colors[index % colors.length];
    swatch.setAttribute("aria-hidden", "true");
    button.type = "button";
    button.dataset.group = index;
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-label", group.name + " · Copy directory path");
    button.append(swatch, document.createTextNode(group.name));
    button.addEventListener("click", () => copyPath(group, index));
    item.append(button);
    get("groups").append(item);
  });
  rings.forEach((ring, index) => renderRing(ring, data.groups, totals[index]));
}

fetch("data.json", { cache: "no-cache" })
  .then(response => {
    if (!response.ok) throw new Error("Data unavailable");
    return response.json();
  })
  .then(render)
  .catch(() => {
    get("data-label").textContent = "Could not load demonstration hours. Check data.json and reload.";
  });

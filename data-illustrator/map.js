"use strict";

const byId = id => document.getElementById(id);
const storageKey = "yunfei-toolbox-dataset-map-v1";
const colors = ["#267054", "#395e92", "#a45520", "#76518f", "#a13c5c", "#377272"];
const emptyLocalMap = { base: "", configured: false, datasets: [] };
const viewKey = storageKey + "-view";

function validId(id) {
  return typeof id === "string" && id.length <= 100 &&
    id.trim() === id && id !== "." && id !== ".." && !/[/\\\x00-\x1f\x7f]/.test(id) && id.length > 0;
}

function cleanMap(input) {
  if (typeof input?.base !== "string" || (input.base !== "" && !input.base.startsWith("/")) ||
      input.base.length > 1000 || /[\x00-\x1f\x7f]/.test(input.base) ||
      !Array.isArray(input.datasets)) throw new Error("Enter an absolute base directory starting with /.");
  const ids = new Set();
  const datasets = input.datasets.map(record => {
    if (!validId(record?.id) || ids.has(record.id)) throw new Error("Use a unique dataset ID with no slashes or traversal.");
    if (typeof record.label !== "string" || !record.label.trim() || record.label.length > 100 ||
        typeof record.group !== "string" || !record.group.trim() || record.group.length > 60 ||
        !Number.isSafeInteger(record.episodes) || record.episodes < 0) {
      throw new Error("Enter a label, a group, and a nonnegative whole episode count.");
    }
    ids.add(record.id);
    return { id: record.id, label: record.label.trim(), group: record.group.trim(), episodes: record.episodes };
  });
  const configured = input.configured ?? Boolean(input.base && input.base !== "/example/datasets");
  if (typeof configured !== "boolean" || (configured && !input.base)) throw new Error("Enter a base directory.");
  return { base: input.base && (input.base.replace(/\/+$/, "") || "/"), configured, datasets };
}

let state = emptyLocalMap;
let view = "public";
let publicData;
let selected;
let editing;

function status(message) {
  byId("map-status").textContent = message;
}

try {
  const raw = localStorage.getItem(storageKey);
  if (raw) {
    state = cleanMap(JSON.parse(raw));
    view = "local";
  }
  const savedView = localStorage.getItem(viewKey);
  if (savedView === "public" || savedView === "local") view = savedView;
} catch {
  status("Saved datasets could not be loaded.");
}

function save(next, selection, nextView = "local") {
  const cleaned = cleanMap(next);
  try {
    localStorage.setItem(storageKey, JSON.stringify(cleaned));
    status("Saved in this browser.");
  } catch {
    status("Browser storage is unavailable. Export JSON before closing this page.");
  }
  state = cleaned;
  setView(nextView, selection);
}

function node(tag, text, className) {
  const result = document.createElement(tag);
  result.textContent = text;
  if (className) result.className = className;
  return result;
}

function datasets() {
  if (view === "local") return state.datasets;
  return publicData?.groups.map((group, index) => {
    const slug = group.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
    return { id: (slug || "group") + "-" + (index + 1), label: group.name,
      amount: group.robotHours + group.humanHours };
  }) ?? [];
}

function setView(next, selection) {
  view = next;
  try {
    localStorage.setItem(viewKey, next);
  } catch {
    // The selector remains usable for this visit.
  }
  selected = selection ?? datasets()[0]?.id;
  render();
}

function current() {
  return datasets().find(record => record.id === selected);
}

function amount(record) {
  return view === "local" ? record.episodes : record.amount;
}

function selectDataset(id) {
  selected = id;
  const record = current();
  byId("copy-status").textContent = "";
  byId("dataset-detail").hidden = !record;
  for (const control of document.querySelectorAll("[data-dataset]")) {
    control.setAttribute("aria-pressed", String(control.dataset.dataset === selected));
  }
  if (!record) return;
  byId("dataset-label").textContent = record.label;
  byId("dataset-meta").textContent =
    view === "local" ? record.id + " · " + record.group + " · " + record.episodes.toLocaleString() + " episodes" :
      hours(record.amount) + " of robot and human demonstrations";
  byId("edit-dataset").hidden = view !== "local";
  byId("dataset-path").value = state.configured ?
    state.base.replace(/\/+$/, "") + "/" + record.id + "/" : "/yunfei/example/path";
}

async function copyDataset(id) {
  selectDataset(id);
  const field = byId("dataset-path");
  try {
    await navigator.clipboard.writeText(field.value);
    if (selected === id) byId("copy-status").textContent = "Directory path copied.";
  } catch {
    if (selected !== id) return;
    field.focus();
    field.select();
    byId("copy-status").textContent = "Copy unavailable. The path is selected for manual copying.";
  }
}

function svg(tag, attributes) {
  const result = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attributes)) result.setAttribute(name, value);
  return result;
}

function render() {
  const records = datasets();
  const isPublic = view === "public";
  byId("map-view").value = view;
  byId("map-label").textContent = isPublic ?
    (publicData === undefined ? "Loading public data…" :
      publicData === null ? "Could not load public data. Check data.json and reload." :
        publicData.label + (records.length ? "" : " · No groups to display.")) :
    "Browser-local datasets" + (records.length ? "" : " · Add or import datasets to get started.");
  byId("map-description").textContent = (isPublic ?
    "Each slice combines robot and human demonstration hours for one group. " :
    "Each slice shows a dataset’s share of total episodes. ") +
    "Select a slice or list entry to copy its directory path.";
  byId("total-unit").textContent = isPublic ? "Total demonstration hours" : "Total episodes";
  byId("base-path").value = state.base;
  const list = byId("dataset-list");
  const chart = byId("dataset-chart");
  list.replaceChildren();
  chart.replaceChildren();
  chart.setAttribute("aria-label", isPublic ? "Demonstration hour share by group" : "Episode share by dataset");
  const total = records.reduce((sum, record) => sum + amount(record), 0);
  byId("episode-total").textContent = isPublic ? hours(total) : total.toLocaleString();
  chart.append(svg("circle", { cx: 210, cy: 180, r: 108, class: "chart-track" }));
  const center = svg("text", { x: 210, y: 185, class: "chart-caption", "text-anchor": "middle" });
  center.textContent = isPublic ? (total ? "Hour share" : "No hours") : (total ? "Episode share" : "No episodes");
  chart.append(center);
  const percent = new Intl.NumberFormat("en", { style: "percent", maximumFractionDigits: 1 });
  let start = 0;
  records.forEach((record, index) => {
    const color = colors[index % colors.length];
    const share = total ? amount(record) / total : 0;
    const item = node("li", "");
    const button = node("button", "");
    button.type = "button";
    button.dataset.dataset = record.id;
    button.setAttribute("aria-controls", "dataset-detail");
    const swatch = node("span", "", "swatch");
    swatch.style.setProperty("--group-color", color);
    swatch.setAttribute("aria-hidden", "true");
    button.append(swatch, node("strong", record.label),
      node("small", (isPublic ? hours(record.amount) : record.episodes.toLocaleString()) + " · " + percent.format(share)));
    button.addEventListener("click", () => copyDataset(record.id));
    item.append(button);
    list.append(item);
    if (!share) return;
    const degrees = share * 360;
    const gap = share === 1 ? 0 : Math.min(1.5, degrees * .2);
    const slice = svg(share === 1 ? "circle" : "path", {
      class: "chart-slice", role: "button", tabindex: 0, "aria-controls": "dataset-detail",
      "aria-label": record.label + ", " + percent.format(share),
      "data-dataset": record.id
    });
    if (share === 1) {
      slice.setAttribute("cx", "210");
      slice.setAttribute("cy", "180");
      slice.setAttribute("r", "108");
      slice.setAttribute("stroke", color);
      slice.setAttribute("stroke-width", "54");
      slice.setAttribute("fill", "none");
    } else {
      const from = (start - 90 + gap / 2) * Math.PI / 180;
      const to = (start - 90 + degrees - gap / 2) * Math.PI / 180;
      const point = (radius, angle) =>
        (210 + radius * Math.cos(angle)) + " " + (180 + radius * Math.sin(angle));
      const large = degrees - gap > 180 ? 1 : 0;
      slice.setAttribute("fill", color);
      slice.setAttribute("d", [
        "M", point(135, from), "A 135 135 0", large, "1", point(135, to),
        "L", point(81, to), "A 81 81 0", large, "0", point(81, from), "Z"
      ].join(" "));
    }
    slice.addEventListener("click", () => copyDataset(record.id));
    slice.addEventListener("keydown", event => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      if (!event.repeat) copyDataset(record.id);
    });
    chart.append(slice);
    if (share >= .11) {
      const angle = (start - 90 + degrees / 2) * Math.PI / 180;
      const x = radius => 210 + Math.cos(angle) * radius;
      const y = radius => 180 + Math.sin(angle) * radius;
      const label = svg("text", { x: x(158), y: y(158), class: "slice-label", "text-anchor": "middle" });
      label.textContent = percent.format(share);
      chart.append(svg("line", { x1: x(137), y1: y(137), x2: x(147), y2: y(147), class: "slice-guide" }), label);
    }
    start += degrees;
  });
  selectDataset(selected);
}

byId("base-form").addEventListener("submit", event => {
  event.preventDefault();
  try {
    save({ ...state, base: byId("base-path").value.trim(), configured: true }, selected, view);
  } catch (error) {
    status(error.message);
  }
});

byId("copy-path").addEventListener("click", () => copyDataset(selected));

const editor = byId("dataset-editor");
function openEditor(record) {
  editing = record?.id;
  byId("record-label").value = record?.label ?? "";
  byId("record-id").value = record?.id ?? "";
  byId("record-group").value = record?.group ?? "";
  byId("record-count").value = record?.episodes ?? "";
  byId("delete-dataset").hidden = !record;
  byId("editor-status").textContent = "";
  editor.showModal();
}

byId("add-dataset").addEventListener("click", () => openEditor());
byId("edit-dataset").addEventListener("click", () => openEditor(current()));
byId("cancel-edit").addEventListener("click", () => editor.close());

byId("dataset-form").addEventListener("submit", event => {
  event.preventDefault();
  const record = {
    label: byId("record-label").value.trim(),
    id: byId("record-id").value.trim(),
    group: byId("record-group").value.trim(),
    episodes: byId("record-count").valueAsNumber
  };
  const datasets = editing === undefined ? [...state.datasets, record] :
    state.datasets.map(entry => entry.id === editing ? record : entry);
  try {
    save({ ...state, datasets }, record.id);
    editor.close();
  } catch (error) {
    byId("editor-status").textContent = error.message;
  }
});

byId("delete-dataset").addEventListener("click", () => {
  if (!window.confirm("Delete this dataset from this browser?")) return;
  save({ ...state, datasets: state.datasets.filter(record => record.id !== editing) }, undefined);
  editor.close();
  byId("add-dataset").focus();
});

byId("import-map").addEventListener("change", async event => {
  const field = event.target;
  try {
    const file = field.files[0];
    if (!file) return;
    const next = cleanMap(JSON.parse(await file.text()));
    if (window.confirm("Replace this browser’s map with the contents of this file?")) save(next, undefined);
  } catch (error) {
    status("Could not import JSON. " + error.message);
  } finally {
    field.value = "";
  }
});

byId("export-map").addEventListener("click", () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2) + "\n"], { type: "application/json" }));
  const link = node("a", "");
  link.href = url;
  link.download = "dataset-map.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

byId("map-view").addEventListener("change", event => setView(event.target.value));
selected = datasets()[0]?.id;
render();
publicHours.then(data => {
  publicData = data;
  if (view === "public") {
    selected = datasets()[0]?.id;
    render();
  }
});

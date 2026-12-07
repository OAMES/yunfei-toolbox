"use strict";

const byId = id => document.getElementById(id);
const storageKey = "yunfei-toolbox-dataset-map-v1";
const colors = ["#267054", "#395e92", "#a45520", "#76518f", "#a13c5c", "#377272"];
const demo = {
  base: "/example/datasets",
  datasets: [
    { id: "demo-sort", label: "Example Sort", group: "Handling", episodes: 240 },
    { id: "demo-stack", label: "Example Stack", group: "Handling", episodes: 115 },
    { id: "demo-route", label: "Example Route", group: "Navigation", episodes: 360 },
    { id: "demo-dock", label: "Example Dock", group: "Navigation", episodes: 72 },
    { id: "demo-trace", label: "Example Trace", group: "Inspection", episodes: 180 }
  ]
};

function validId(id) {
  return typeof id === "string" && id.length <= 100 &&
    id.trim() === id && id !== "." && id !== ".." && !/[/\\\x00-\x1f\x7f]/.test(id) && id.length > 0;
}

function cleanMap(input) {
  if (typeof input?.base !== "string" || !input.base.startsWith("/") ||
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
  return { base: input.base.replace(/\/+$/, "") || "/", datasets };
}

let state = demo;
let local = false;
let selected;
let editing;

function status(message) {
  byId("map-status").textContent = message;
}

try {
  const raw = localStorage.getItem(storageKey);
  if (raw) {
    state = cleanMap(JSON.parse(raw));
    local = true;
  }
} catch {
  status("Saved data could not be loaded. Showing the synthetic example.");
}

function save(next, selection) {
  const cleaned = cleanMap(next);
  try {
    localStorage.setItem(storageKey, JSON.stringify(cleaned));
    status("Saved in this browser.");
  } catch {
    status("Browser storage is unavailable. Export JSON before closing this page.");
  }
  state = cleaned;
  local = true;
  selected = selection;
  render();
}

function node(tag, text, className) {
  const result = document.createElement(tag);
  result.textContent = text;
  if (className) result.className = className;
  return result;
}

function current() {
  return state.datasets.find(record => record.id === selected);
}

function selectDataset(id) {
  selected = id;
  const record = current();
  byId("copy-status").textContent = "";
  byId("dataset-detail").hidden = !record;
  for (const button of byId("bubble-map").querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.id === selected));
  }
  if (!record) return;
  byId("dataset-label").textContent = record.label;
  byId("dataset-meta").textContent =
    record.id + " · " + record.group + " · " + record.episodes.toLocaleString() + " episodes";
  byId("dataset-path").value = state.base.replace(/\/+$/, "") + "/" + record.id + "/";
}

function render() {
  byId("map-label").textContent =
    (local ? "Browser-local dataset map" : "Synthetic example dataset map") +
    (state.datasets.length ? "" : " · Add a dataset to get started.");
  byId("base-path").value = state.base;
  const map = byId("bubble-map");
  const legend = byId("map-legend");
  map.replaceChildren();
  legend.replaceChildren();
  const groups = [...new Set(state.datasets.map(record => record.group))];
  const palette = new Map(groups.map((group, i) => [group, colors[i % colors.length]]));
  for (const group of groups) {
    const item = node("li", "");
    const swatch = node("span", "", "swatch");
    swatch.style.setProperty("--group-color", palette.get(group));
    swatch.setAttribute("aria-hidden", "true");
    item.append(swatch, node("span", group));
    legend.append(item);
  }
  const max = state.datasets.reduce((value, record) => Math.max(value, record.episodes), 1);
  for (const record of state.datasets) {
    const item = node("li", "");
    const button = node("button", "");
    button.type = "button";
    button.dataset.id = record.id;
    button.setAttribute("aria-controls", "dataset-detail");
    const circle = node("span", "", record.episodes ? "bubble" : "bubble zero");
    circle.style.setProperty("--group-color", palette.get(record.group));
    circle.style.setProperty("--diameter", (record.episodes ? 86 * Math.sqrt(record.episodes / max) : 8) + "px");
    circle.setAttribute("aria-hidden", "true");
    button.append(circle, node("strong", record.label), node("small", record.group + " · " + record.episodes.toLocaleString() + " episodes"));
    button.addEventListener("click", () => selectDataset(record.id));
    item.append(button);
    map.append(item);
  }
  selectDataset(selected);
}

byId("base-form").addEventListener("submit", event => {
  event.preventDefault();
  try {
    save({ ...state, base: byId("base-path").value.trim() }, selected);
  } catch (error) {
    status(error.message);
  }
});

byId("copy-path").addEventListener("click", async () => {
  const field = byId("dataset-path");
  try {
    await navigator.clipboard.writeText(field.value);
    byId("copy-status").textContent = "Directory path copied.";
  } catch {
    field.select();
    byId("copy-status").textContent = "Directory path selected. Copy it with your keyboard.";
  }
});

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

selected = state.datasets[0]?.id;
render();

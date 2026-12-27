import { getMatches, getMatch, createMatch, updateMatch, deleteMatch } from "./api.js";

const form = document.getElementById("match-form");
const formTitle = document.getElementById("form-title");
const matchInput = document.getElementById("match");
const sportInput = document.getElementById("sport");
const timeInput = document.getElementById("time");
const noteInput = document.getElementById("note");
const submitButton = document.getElementById("submit");
const cancelButton = document.getElementById("cancel");
const filterForm = document.getElementById("filter-form");
const searchInput = document.getElementById("search");
const filterSport = document.getElementById("filter-sport");
const limitInput = document.getElementById("limit");
const message = document.getElementById("message");
const list = document.getElementById("match-list");
const empty = document.getElementById("empty");

let editingId = null;

function showMessage(text, type) {
  message.textContent = text;
  message.className = `alert alert-${type}`;
  message.hidden = false;
}

function createButton(text, style, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = text;
  button.className = `btn btn-sm ${style} me-2`;
  button.addEventListener("click", onClick);
  return button;
}

function createRow(item) {
  const row = document.createElement("tr");
  const date = new Date(item.time).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short"
  });

  for (const text of [item.match, item.sport, date, item.note || "—"]) {
    const cell = document.createElement("td");
    cell.textContent = text;
    row.append(cell);
  }

  const actions = document.createElement("td");
  actions.className = "actions";
  actions.append(
    createButton("Edit", "btn-outline-success", () => startEdit(item.id)),
    createButton("Delete", "btn-outline-danger", () => removeMatch(item.id))
  );
  row.append(actions);

  return row;
}

async function loadMatches() {
  const matches = await getMatches({
    search: searchInput.value,
    sport: filterSport.value,
    limit: limitInput.value
  });

  list.replaceChildren(...matches.map(createRow));
  empty.hidden = matches.length > 0;
}

function resetForm() {
  editingId = null;
  form.reset();
  formTitle.textContent = "Add a match";
  submitButton.textContent = "Add match";
  cancelButton.hidden = true;
}

async function startEdit(id) {
  try {
    const item = await getMatch(id);
    editingId = id;
    matchInput.value = item.match;
    sportInput.value = item.sport;
    timeInput.value = item.time;
    noteInput.value = item.note;
    formTitle.textContent = "Edit match";
    submitButton.textContent = "Save changes";
    cancelButton.hidden = false;
    message.hidden = true;
    matchInput.focus();
  } catch (error) {
    showMessage(error.message, "danger");
  }
}

async function removeMatch(id) {
  try {
    await deleteMatch(id);

    if (editingId === id) {
      resetForm();
    }

    await loadMatches();
    showMessage("Match deleted", "success");
  } catch (error) {
    showMessage(error.message, "danger");
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = {
    match: matchInput.value,
    sport: sportInput.value,
    time: timeInput.value,
    note: noteInput.value
  };

  try {
    const text = editingId ? "Match updated" : "Match added";

    if (editingId) {
      await updateMatch(editingId, data);
    } else {
      await createMatch(data);
    }

    resetForm();
    await loadMatches();
    showMessage(text, "success");
  } catch (error) {
    showMessage(error.message, "danger");
  }
});

cancelButton.addEventListener("click", resetForm);

filterForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  try {
    await loadMatches();
    message.hidden = true;
  } catch (error) {
    showMessage(error.message, "danger");
  }
});

loadMatches().catch((error) => showMessage(error.message, "danger"));

const SaveBtn = document.getElementById("saveBtn");
const LoadBtn = document.getElementById("loadBtn");
const DeleteBtn = document.getElementById("deleteBtn");
const ClearBtn = document.getElementById("clearBtn");
const OutputDisplay = document.getElementById("outputDisplay");

function SaveLS() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let color = document.getElementById("favcolor").value;

  localStorage.setItem("name", name);
  localStorage.setItem("email", email);
  localStorage.setItem("favcolor", color);
}

function LoadLS() {
  let GetName = localStorage.getItem("name");
  let GetEmail = localStorage.getItem("email");
  let GetColor = localStorage.getItem("favcolor");

  if (GetName !== null || GetEmail !== null || GetColor !== null) {
    OutputDisplay.innerHTML = `
      <p><strong>Name  :</strong> ${GetName || "N/A"}</p>
      <p><strong>Email :</strong> ${GetEmail || "N/A"}</p>
      <p><strong>Color :</strong> ${GetColor || "N/A"}</p>
    `;
  } else {
    OutputDisplay.textContent = "Nothing Saved Yet.";
  }
}

function DeleteLS() {
  let KeyToDelete = window.prompt(
    "Chose your specific item do u want to delete (e.g: name, email , favcolor)",
  );

  if (!KeyToDelete || KeyToDelete.trim() === "") {
    OutputDisplay.textContent = "Deleteion canceled.";
    return;
  }

  const cleanKey = KeyToDelete.trim();

  if (localStorage.getItem(cleanKey) !== null) {
    localStorage.removeItem(cleanKey);

    OutputDisplay.textContent = `Success: "${cleanKey}" was removed from localStorage.`;
    return;
  } else {
    OutputDisplay.textContent = `Error: "${cleanKey}" was not found in localStorage.`;
  }
}

function ClearLs() {
  localStorage.clear();

  OutputDisplay.textContent = `Success: clear all from localStorage.`;
}

SaveBtn.addEventListener("click", SaveLS);
LoadBtn.addEventListener("click", LoadLS);
DeleteBtn.addEventListener("click", DeleteLS);
ClearBtn.addEventListener("click", ClearLs);

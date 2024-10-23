"use strict";

let notesData = [];

const STORAGE_KEY = "hyp3.t1";

const notesDiv = document.querySelector("#notes");
const contentArea = document.querySelector("#contents");

function saveData() {
    if (contentArea.value.trim().length === 0) return;

    const entry = {
        date: new Date().toLocaleString(),
        contents: contentArea.value
    };

    notesData.push(entry);
    contentArea.value = "";

    renderData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notesData));
}

function renderData() {
    let output = "";

    for (let i in notesData) {
        output +=
            `<button onclick="removeEntry(${i})">x</button>
            <em>${notesData[i].date}</em> --
            ${notesData[i].contents}<br>`;
    }

    notesDiv.innerHTML = output;
}

function removeEntry(i) {
    notesData.splice(i, 1);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notesData));
    renderData();
}

function clearData() {
    notesData = [];
    localStorage.removeItem(STORAGE_KEY);
    renderData();
}

(function loadData() {
    const data = localStorage.getItem(STORAGE_KEY);

    if (data) {
        notesData = JSON.parse(data); // Populate the notesData array
        renderData(); // Display the saved data
    }
})();

document.querySelector("#save").addEventListener("click", saveData);
document.querySelector("#clear").addEventListener("click", clearData);

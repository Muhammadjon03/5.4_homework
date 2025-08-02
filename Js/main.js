import updateUI from "./updateUI.js";

const formEl = document.querySelector(".form");

const ucers = JSON.parse(localStorage.getItem("ucers")) || [];

formEl.addEventListener("submit", e => {
    e.preventDefault();

    const formData = new FormData(formEl);
    const newUcer = Object.fromEntries(formData);

    if (!newUcer.fullname.trim() || !newUcer.age.trim()) {
        alert("Barcha maydonlarni to‘ldiring");
        return;
    }

    ucers.push({...newUcer, id: ucers.length+1});
    localStorage.setItem("ucers", JSON.stringify(ucers));

    updateUI(newUcer);

    formEl.reset();
});

window.addEventListener("DOMContentLoaded", () => {
    ucers.forEach(updateUI);
});

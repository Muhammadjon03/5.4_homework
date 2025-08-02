export default function updateUI(ucer) {
    const listEl = document.querySelector(".ucers-list");

    const li = document.createElement("li");
    li.classList.add("ucers-item");

    const nameSpan = document.createElement("span");
    nameSpan.textContent = ucer.fullname;

    const ageSpan = document.createElement("span");
    ageSpan.textContent = ucer.age;

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("btn");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
        const allUcers = JSON.parse(localStorage.getItem("ucers")) || [];
        const updated = allUcers.filter(u => u.id !== ucer.id);
        localStorage.setItem("ucers", JSON.stringify(updated));

        li.remove();
    });

    li.append(nameSpan, ageSpan, deleteBtn);
    listEl.append(li);
}
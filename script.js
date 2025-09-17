function addItem() {
    let input = document.getElementById("itemInput");
    let itemText = input.value;
    if (itemText === "") return;
    let list = document.getElementById("list");
    let newItem = document.createElement("li");
    newItem.textContent = itemText;
    newItem.onclick = function () {
        newItem.style.textDecoration = "line-through";
    };
    list.appendChild(newItem);
    input.value = "";
}

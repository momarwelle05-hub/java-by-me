const itemForm = document.querySelector ('. item-Form');
const itemInput = document.querySelector (". item-Imput");
const itemCount = document.querySelector (". item-Count");
const shoppingList = document.querySelector (". shopping-List");
const clearButton = document.querySelector (". clear-Button");
console.log(itemForm);
console.log(itemInput);
console.log(itemCount);
console.log(shopping);
console.log(clearButton);
itemForm.addEventListener("submit" , function (event) {
    event.preventDefault();
    console.log(itemInput.value);
    if (itemInput.value === "") {
        return;
    }
    const li = document.createElement("li");
    li.textContent = itemInput.value;
    shoppingList.appendChild(li);
    itemInput.value = "";
    updateCount();
});
function updateCount() {
    const Count = shoppingList.querySelectorAll("li").length;
    const text = Count === 1 ? "article" : "articles";
    itemCount.textContent = `${Count} ${text}`;
}
clearButton.addEventListener("click" function () {
    shoppingList.textContent = "";
    updateCount();
});
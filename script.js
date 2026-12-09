const itemForm = document.querySelector ('. item-Form');
const itemInput = document.querySelector (". item-Imput");
const itemCount = document.querySelector (". item-Count");
const shoppingList = document.querySelector (". shopping-List");
const clearButton = document.querySelector (". clear-Button");
itemForm.addEventListener( "submit", (event) => {
     event.preventDefault();
     console.log(itemInput.value);
});
itemForm.addEventListener("submit" , (event) {
    event.preventDefault();
    console.log(itemInput.value);
    if (itemInput.value === "") {
        return;
    }
 const li = document.cleaateElement('li');
 li.textContent = itemInput.value;
 shoppingList.appendChild(li);
 itemInput.value = "";
 updateCount();
});
function updateCount() {
    const Count = shoppingList.querySelectorAll("li").length;
    const texte = Count === 1 ? "article" : "articles";
    itemCount.textContent = `${Count} ${texte}`;
}
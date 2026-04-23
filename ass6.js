let items = [];

function addItem() {
    const input = document.getElementById('inputItem');
    if (!input) {
        console.error("Input element with id 'inputItem' not found in the DOM.");
        return;
    }

    const itemText = input.value.trim();
    if (itemText === "") {
        alert("Please enter something!");
        return;
    }

    // prevent duplicate entries (case-insensitive)
    if (items.some(i => i.toLowerCase() === itemText.toLowerCase())) {
        alert("This item has already been used!");
        return;
    }

    // add new item to the list
    items.push(itemText);

    displayItems();
    if (input) {
        input.value = "";
    }
}

function displayItems() {
    const list = document.getElementById('itemList');
    if (!list) {
        console.error("List element with id 'itemList' not found in the DOM.");
        return;
    }
    list.innerHTML = "";

    // loop through items and create list elements
    items.forEach((item, index) => {
        const listItem = document.createElement('li');
        listItem.textContent = `${index + 1}. ${item}`;

        // create delete button for each item
        const deleteButton = document.createElement('button');
        deleteButton.type = 'button'; // prevent accidental form submission
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";  //  connects the style to the button
        deleteButton.addEventListener('click', () => {
            deleteItem(index);
        });

        listItem.appendChild(deleteButton);
        list.appendChild(listItem);
    });

}

// function to delete an item from the list "input"
function deleteItem(index) {
    if (index >= 0 && index < items.length) {
        items.splice(index, 1); // remove item by index
        displayItems(); // refresh the displayed list
    } else {
        console.error('Invalid index for deletion');
    }
}

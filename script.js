var myform = document.getElementById("myform");
var myinput = document.getElementById("myinput");
var myitem = document.getElementById("myitem");

myform.addEventListener("submit", function(event) {
    event.preventDefault();

    if (myinput.value.trim() !== "") {
        createItem(myinput.value);
    }

});

function createItem(inputItems) {
    var li = document.createElement("li");
    li.textContent = inputItems + " ";

    var deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(deleteBtn);
    myitem.appendChild(li);

    myinput.value = "";
    myinput.focus();

}
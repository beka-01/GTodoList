// <li class="task">
//    <input type="checkbox" />
//    <span>name</span>
//    <button>x</button>
// </li>;

const createElement = document.querySelector("#todo-input");
const addButton = document.querySelector("#todo-form button");
const todoListElement = document.querySelector("#todo-list");

addButton.addEventListener("click", (event) => {
  event.preventDefault();
  const taskElement = document.createElement("li");
  todoListElement.append(taskElement);
  taskElement.setAttribute("class", "task");
  const inputElement = document.createElement("input");
  taskElement.append(inputElement);
  inputElement.setAttribute("type", "checkbox");
  const spanElement = document.createElement("span");
  taskElement.append(spanElement);
  spanElement.innerText = createElement.value;
  const deleteButton = document.createElement("button");
  taskElement.append(deleteButton);
  deleteButton.innerText = "x";
  deleteButton.addEventListener("click", () => {
    taskElement.remove();
  });
  inputElement.addEventListener("change", () => {
    alert("Задача " + spanElement.innerText + " успешно выполнена.");
    if (inputElement.checked) {
      spanElement.style.textDecoration = "line-through";
      spanElement.style.textDecorationColor = "red";
      taskElement.style.backgroundColor = "green";
    } else {
      spanElement.style.textDecoration = "none";
      taskElement.style.backgroundColor = "transparent";
    }
  });
});

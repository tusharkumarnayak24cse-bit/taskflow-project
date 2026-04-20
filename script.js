let tasks = [];

function addTask() {
  let name = document.getElementById("taskName").value;
  let deadline = document.getElementById("deadline").value;
  let priority = document.getElementById("priority").value;

  if (name === "") return alert("Enter task name");

  tasks.push({
    name,
    deadline,
    priority,
    done: false
  });

  displayTasks();
}

function displayTasks(filtered = tasks) {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  let pending = 0, done = 0;

  filtered.forEach((task, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.done ? 'done' : ''}">
        ${task.name} | ${task.deadline} | ${task.priority}
      </span>

      <div>
        <button onclick="toggleDone(${index})">✔</button>
        <button onclick="deleteTask(${index})">❌</button>
      </div>
    `;

    list.appendChild(li);

    task.done ? done++ : pending++;
  });

  document.getElementById("pending").innerText = `${pending} pending`;
  document.getElementById("done").innerText = `${done} done`;
}

function toggleDone(index) {
  tasks[index].done = !tasks[index].done;
  displayTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  displayTasks();
}

function searchTask() {
  let value = document.getElementById("search").value.toLowerCase();

  let filtered = tasks.filter(task =>
    task.name.toLowerCase().includes(value)
  );

  displayTasks(filtered);
}

function sortBy(type) {
  if (type === "priority") {
    const order = { High: 1, Medium: 2, Low: 3 };
    tasks.sort((a, b) => order[a.priority] - order[b.priority]);
  }

  if (type === "deadline") {
    tasks.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
  }

  displayTasks();
}
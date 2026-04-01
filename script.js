let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let chart;


function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  let done = 0;

  tasks.forEach((task, index) => {
    if (task.done) done++;

    const li = document.createElement("li");

    if (task.done) li.classList.add("done");

    li.innerHTML = `
      ${task.title}
      <div>
        <button onclick="toggleTask(${index})">✔</button>
        <button onclick="deleteTask(${index})">X</button>
      </div>
    `;

    list.appendChild(li);
  });

  const total = tasks.length;
  const pending = total - done;

  document.getElementById("total").innerText = total;
  document.getElementById("done").innerText = done;
  document.getElementById("pending").innerText = pending;

  localStorage.setItem("tasks", JSON.stringify(tasks));

  updateChart(done, pending);
}

function addTask() {
  const input = document.getElementById("taskInput");

  if (input.value.trim() === "") return;

  tasks.push({
    title: input.value,
    done: false
  });

  input.value = "";
  render();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  render();
}

function deleteTask(index) {
  tasks[index].done = false; 
  render();
}

function updateChart(done, pending) {
  const ctx = document.getElementById("chart");

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Concluídas", "Pendentes"],
      datasets: [{
        data: [done, pending]
      }]
    }
  });
}

render();
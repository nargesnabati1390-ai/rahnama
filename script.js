
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
const $ = id => document.getElementById(id);
const priorities = { high: "زیاد", medium: "متوسط", low: "کم" };

function showTasks() {
  $("task-list").innerHTML = "";

  tasks.forEach((task, i) => {
    let item = document.createElement("article");
    item.className = "planner-task";
    item.innerHTML = `
      <button class="task-status">${task.done ? "✓" : ""}</button>
      <div class="planner-task-content">
        <h3>${task.title}</h3>
        <div class="task-meta">${task.category} | ${task.minutes} دقیقه | اهمیت: ${priorities[task.priority]}</div>
      </div>
      <div class="task-actions"><button>×</button></div>
    `;

    item.querySelector(".task-status").onclick = () => {
      tasks[i].done = !tasks[i].done;
      save();
    };

    item.querySelector(".task-actions button").onclick = () => {
      tasks.splice(i, 1);
      save();
    };

    if (task.done) {
      item.querySelector(".task-status").classList.add("done");
      item.querySelector("h3").classList.add("completed-title");
    }

    $("task-list").append(item);
  });

  if (!tasks.length) {
    $("task-list").innerHTML = '<p class="empty-message">هنوز کاری ثبت نکرده‌ای. اولین کارت را اضافه کن.</p>';
  }

  let done = tasks.filter(t => t.done).length;
  let total = tasks.length;
  let percent = total ? Math.round(done / total * 100) : 0;

  $("task-count").textContent = `${total} کار`;
  $("progress-number").innerHTML = `${done}<span>/${total}</span>`;
  $("progress-text").textContent = total ? `${done} کار از ${total} کار انجام شده است.` : "هنوز کاری ثبت نکرده‌ای.";
  $("progress-bar").style.width = percent + "%";
  $("progress-percent").textContent = percent + "٪";
}

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  showTasks();
}

$("task-form").onsubmit = function(e) {
  e.preventDefault();
  let title = $("task-title").value.trim();
  if (!title) return;

  tasks.push({
    id: Date.now(),
    title,
    category: $("task-category").value,
    priority: $("task-priority").value,
    minutes: $("task-duration").value,
    done: false
  });

  this.reset();
  save();
};

$("today-date").textContent = new Intl.DateTimeFormat("fa-IR", {
  weekday: "long", day: "numeric", month: "long"
}).format(new Date());

showTasks();

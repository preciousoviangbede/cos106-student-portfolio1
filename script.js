// Mobile navigation
const menu = document.querySelector('.menu-toggle');
if (menu) {
    menu.addEventListener('click', function() {
        const open = document.querySelector('nav').classList.toggle('open');
        menu.setAttribute('aria-expanded', open);
    });
}
// Academic planner: store tasks in an array and update the page.
const taskForm = document.getElementById("taskForm");
if (taskForm) {
    let tasks = [];
    const input = document.getElementById("taskInput");
    const list = document.getElementById("taskList");
    function showTasks() {
        list.textContent = "";
        document.getElementById("emptyTasks").hidden = tasks.length > 0;
        tasks.forEach(function(task, index) {
            const li = document.createElement("li");
            const text = document.createElement("span");
            text.textContent = task.name;
            if (task.done) { text.className = "done"; }
            const complete = document.createElement("button");
            complete.textContent = "Complete";
            complete.addEventListener("click", function() {
                task.done = true;
                showTasks();
            });
            const remove = document.createElement("button");
            remove.textContent = "Delete";
            remove.className = "delete";
            remove.addEventListener("click", function() {
                tasks.splice(index, 1);
                showTasks();
            });
            li.append(text, complete, remove);
            list.appendChild(li);
        });
    }
    taskForm.addEventListener("submit", function(event) {
        event.preventDefault();
        if (input.value.trim() === "") return;
        tasks.push({name: input.value.trim(), done: false});
        input.value = "";
        showTasks();
    });
    showTasks();
}
// Contact form validation
const contact = document.getElementById("contactForm");
if (contact) {
    contact.addEventListener("submit", function(event) {
        event.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const message = document.getElementById("message").value.trim();
        const result = document.getElementById("contactResult");
        if (!name || !email || !phone || !message) {
            result.textContent = "Please fill in every field.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            result.textContent = "Please enter a valid email address.";
        } else if (!/^\d+$/.test(phone)) {
            result.textContent = "Phone number must contain only digits.";
        } else {
            result.textContent = "Form validated successfully. No message was sent.";
            contact.reset();
        }
    });
}

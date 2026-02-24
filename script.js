document.addEventListener('DOMContentLoaded', function () {

    let inputText = document.getElementById('inputText');
    let btn = document.getElementById('btn');
    let taskcontain = document.getElementById('taskcontain');
    let allTasks = [];

    let storeTasks = localStorage.getItem("task");
    if (storeTasks) {
        allTasks = JSON.parse(storeTasks);
    }

    render();

    function licreate(taskObj, index) {

        let li = document.createElement("li");
        li.textContent = taskObj.task + " ";
        taskcontain.appendChild(li);

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        li.appendChild(editBtn);

        editBtn.addEventListener("click", function () {

            let updatedTask = prompt("Edit your task", taskObj.task);

            if (updatedTask === null || updatedTask.trim() === "") {
                alert("Task cannot be empty!");
                return;
            }

            allTasks[index].task = updatedTask;
            localStorage.setItem("task", JSON.stringify(allTasks));
            render();
        });

        let del = document.createElement("button");
        del.textContent = "Delete";
        li.appendChild(del);

        del.addEventListener('click', function () {
            allTasks.splice(index, 1);
            localStorage.setItem("task", JSON.stringify(allTasks));
            render();
        });
    }

    function render() {
        taskcontain.innerHTML = "";
        allTasks.forEach(function (taskObj, index) {
            licreate(taskObj, index);
        });
    }

    btn.addEventListener('click', function () {

        let task = inputText.value;

        if (task.trim() === "") {
            alert("Write Something...");
            return;
        }

        let objectTask = {
            task: task,
            isCompleted: false
        };

        allTasks.push(objectTask);
        localStorage.setItem("task", JSON.stringify(allTasks));

        inputText.value = "";
        render();
    });

});


// After Second hello  jwnw


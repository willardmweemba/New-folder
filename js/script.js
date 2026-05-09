 function addTask() {

            // Get input value
            let taskInput = document.getElementById("taskInput");

            let taskText = taskInput.value;

            // Stop empty tasks
            if (taskText === "") {
                alert("Please enter a task");
                return;
            }

            // Create list item
            let li = document.createElement("li");

            li.innerText = taskText;

            // Create delete button
            let deleteBtn = document.createElement("button");

            deleteBtn.innerText = "Delete";

            deleteBtn.className = "delete-btn";

            // Delete task when clicked
            deleteBtn.onclick = function() {
                li.remove();
            };

            // Add button to list item
            li.appendChild(deleteBtn);

            // Add list item to task list
            document.getElementById("taskList").appendChild(li);

            // Clear input
            taskInput.value = "";
        }

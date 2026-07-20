/*=========================================
        TODO MANAGER
=========================================*/

const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

const searchTask = document.getElementById("searchTask");
const filterTask = document.getElementById("filterTask");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const clearCompleted = document.getElementById("clearCompleted");
const deleteAll = document.getElementById("deleteAll");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/*==============================
      SAVE TASKS
==============================*/

function saveTasks(){

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

/*==============================
      UPDATE COUNTERS
==============================*/

function updateCounters(){

    totalTasks.textContent = tasks.length;

    completedTasks.textContent =
        tasks.filter(task => task.completed).length;

    pendingTasks.textContent =
        tasks.filter(task => !task.completed).length;

}

/*==============================
      DISPLAY TASKS
==============================*/

function displayTasks(){

    taskList.innerHTML = "";

    let filtered = [...tasks];

    const search = searchTask.value.toLowerCase();

    if(search){

        filtered = filtered.filter(task =>
            task.text.toLowerCase().includes(search)
        );

    }

    if(filterTask.value === "completed"){

        filtered = filtered.filter(task => task.completed);

    }

    if(filterTask.value === "pending"){

        filtered = filtered.filter(task => !task.completed);

    }

    if(filtered.length === 0){

        taskList.innerHTML = `

        <div class="empty-state">

            <i class="fa-solid fa-list-check"></i>

            <h2>No Tasks Found</h2>

            <p>Add your first task to get started.</p>

        </div>

        `;

        updateCounters();

        return;

    }

    filtered.forEach((task,index)=>{

        const li = document.createElement("li");

        if(task.completed){

            li.classList.add("completed");

        }

        li.innerHTML = `

        <div class="task-left">

            <input
                type="checkbox"
                ${task.completed ? "checked" : ""}
                onchange="toggleTask(${index})">

            <span class="task-text">

                ${task.text}

            </span>

        </div>

        <div class="task-actions">

            <button
                class="edit-btn"
                onclick="editTask(${index})">

                <i class="fa-solid fa-pen"></i>

            </button>

            <button
                class="delete-btn"
                onclick="deleteTask(${index})">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

        taskList.appendChild(li);

    });

    updateCounters();

}

/*==============================
      ADD TASK
==============================*/

addTask.addEventListener("click",()=>{

    const text = taskInput.value.trim();

    if(text===""){

        alert("Please enter a task.");

        return;

    }

    tasks.push({

        text:text,

        completed:false

    });

    saveTasks();

    displayTasks();

    taskInput.value="";

});

/*==============================
      ENTER KEY
==============================*/

taskInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        addTask.click();

    }

});

/*==============================
      DELETE TASK
==============================*/

function deleteTask(index){

    if(confirm("Delete this task?")){

        tasks.splice(index,1);

        saveTasks();

        displayTasks();

    }

}

/*==============================
      EDIT TASK
==============================*/

function editTask(index){

    const updated = prompt(

        "Edit Task",

        tasks[index].text

    );

    if(updated!==null && updated.trim()!==""){

        tasks[index].text = updated.trim();

        saveTasks();

        displayTasks();

    }

}

/*==============================
      COMPLETE TASK
==============================*/

function toggleTask(index){

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

    displayTasks();

}

/*==============================
      SEARCH
==============================*/

searchTask.addEventListener("keyup",displayTasks);

/*==============================
      FILTER
==============================*/

filterTask.addEventListener("change",displayTasks);

/*==============================
      CLEAR COMPLETED
==============================*/

clearCompleted.addEventListener("click",()=>{

    tasks = tasks.filter(task=>!task.completed);

    saveTasks();

    displayTasks();

});

/*==============================
      DELETE ALL
==============================*/

deleteAll.addEventListener("click",()=>{

    if(confirm("Delete all tasks?")){

        tasks=[];

        saveTasks();

        displayTasks();

    }

});

/*==============================
      INITIAL LOAD
==============================*/

displayTasks();

console.log("Todo Manager Loaded Successfully");
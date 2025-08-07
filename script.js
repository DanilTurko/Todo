const inputTask = document.getElementById('inputTask')
const inputBtn = document.getElementById('inputBtn')
const taskList = document.getElementById('taskList')
let taskArray = []
if(localStorage.getItem('task',)){
    taskArray = JSON.parse(localStorage.getItem('task', ))
    taskArray.forEach((task) => renderTask(task) )
}

inputBtn.addEventListener('click',addTask )
taskList.addEventListener('click',deletTask)
taskList.addEventListener('click',doneTask)




function doneTask(event){
    if (event.target.dataset.action !== 'done') return;
    const taskBlock = event.target.closest('.contlist___paragph');
    taskBlock.classList.toggle('completedTask');
    const taskItem = event.target.closest('li');
    const taskText = taskItem.querySelector('p');

    const id = Number(taskItem.id)

    const tasks = taskArray.find((task) => task.id === id);        
        tasks.done = !tasks.done;
        saveLocalStorage()
        taskText.classList.toggle('completedTask');
}

function deletTask(event){

    if(event.target.dataset.action !== 'delete') return
    const parentNode =  event.target.closest('li')

    const id = Number(parentNode.id) 
    
    const index = taskArray.findIndex((task)=> task.id === id ) 
         
        

    parentNode.remove()
    taskArray.splice(index, 1)    
    saveLocalStorage()

    
}
function addTask(){

        const inputValue = inputTask.value
        
        const newTask = {
            id: Date.now(),
            text: inputValue,
            done: false
        }
        taskArray.push(newTask)
        saveLocalStorage()
        renderTask(newTask)

    inputTask.value = ''

    inputTask.focus()
}

function saveLocalStorage(){
    localStorage.setItem('task', JSON.stringify(taskArray))
}
function renderTask(task){
    const classComleted = task.done ?  'contlist___paragph completedTask' : 'contlist___paragph' 

    const taskHTML = ` 

<div class="contList">
                        <li id = '${task.id}'>
                            <hr>
                            <div class="${classComleted}">
                                <div>
                                <p>
                                    ${task.text}
                                </p>
                                </div>
                                <div>
                                    <button class="checkbox success" data-action = 'done'>✅</button>
                                    <button class="checkbox error" data-action = 'delete'>❌</button>
                                </div>

                            </div>

                            <hr>
                        </li>
                    </div>`

taskList.insertAdjacentHTML('beforeend',taskHTML)
}
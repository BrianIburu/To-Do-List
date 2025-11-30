import React, {useState} from "react"

function ToDoList(){

    const[tasks,setTasks] = useState([]);
    const[newTask, setNewTask] = useState("");

    function taskChange(e){
        setNewTask(e.target.value);
    }

    function addTask(){
        if(newTask.trim() !== ""){
            setTasks(t=>[...t,newTask]);
            setNewTask("");
        }
        
    }

    function deleteTask(index){
        const updateTask = tasks.filter((_,i) => i !== index);
        setTasks(updateTask)
    }

    function moveTaskUp(index){
        if (index>0) {
            const moveUp = [...tasks];
            [moveUp[index], moveUp[index - 1]] = 
            [moveUp[index -1], moveUp[index]]
            setTasks(moveUp)
        }
    }

    function moveTaskDown(index){
        if (index < tasks.length - 1) {
            const moveDown = [...tasks];
            [moveDown[index], moveDown[index + 1]] = 
            [moveDown[index + 1], moveDown[index]]
            setTasks(moveDown)
        }
    }

    return(
        <div className="to-do-list">

            <h1>To-Do-List Program</h1>

            <div>
                <input 
                    type="text"
                    value={newTask}
                    placeholder="Enter your new task"
                    onChange={taskChange}
                />
                <button
                    className="add-task"
                    onClick={addTask}
                >
                    Add Task
                </button>
            </div>

            <ol>
                {tasks.map((task,index) => 
                <li key={index}>
                    <span className="text">{task}</span>
                    <button
                        className="delete-task"
                        onClick={() => deleteTask(index)}
                    >
                        Delete Task
                    </button>

                    <button
                        className="move-task"
                        onClick={() => moveTaskUp(index)}
                    >
                        Move Task Up
                    </button>

                    <button
                        className="move-task"
                        onClick={() => moveTaskDown(index)}
                    >
                        Move Task Down
                    </button>
                </li>
                )}
            

            </ol>

        </div>
    );

}

export default ToDoList
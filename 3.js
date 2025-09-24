// Create an array of strings to store tasks
let Tasks = [];

// Function to add a task to the array
let addTask = (task)=>{
    Tasks.push(task); // add new task to the end of the array
    console.log(task + " has been added to my Tasks!");// Confirmation message
    console.log("Number of tasks in my Tasks list is" + Tasks.length);// Show total count
}

// Function to list all tasks in the array
let listAllTasks = ()=>{
    // Option 1 (commented out): traditional for-loop
    //for(let i=0;i<tasks.length;i++){
       // console.log(Tasks[i]);
   // }

   // Option 2 (active): forEach loop (cleaner ES6 style)
   Tasks.forEach(
    (task)=>{
        console.log(task);// Print each task in the array
    }
   )
}
// Function to delete a task from the array
let deleteTasks = (task)=>{
    let index = Tasks.indexOf(task);// Find the index of the task in the array
 // If task is found
    if(index > -1){
    Tasks.splice(index,1);// Remove the task at that index
    console.log(task + " task has been removed");
    }else{
            // If task is not found
        console.log(task+ " was not found in my Tasks.");
    }
        // Show updated number of tasks after deletion
    console.log("Number of tasks in my Task is " + Tasks.length);
}
addTask("Work"); // Adds "Work"
addTask("Eat"); // Adds "Eat"
listAllTasks(); // Lists all tasks -> Work, Eat
deleteTasks("Work");// Removes "Work"
listAllTasks();// Lists remaining tasks -> Eat
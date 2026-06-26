const inputBox = document.getElementById("textarea");
const listContainer = document.getElementById("list-container");

function addTask(){
    if(inputBox.value ===''){
        alert("Please type something!!!");
    }else{
        let task = document.createElement("li");
        task.innerHTML=inputBox.value;
        listContainer.appendChild(task);

        let x = document.createElement("span");
        x.innerHTML="\u00d7";
        task.appendChild(x);
    }
    inputBox.value = '';
    saveData();
}
listContainer.addEventListener("click",function(e){
    if(e.target.tagName==="LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
},false);

function saveData(){
    localStorage.setItem("data",listContainer.innerHTML);

}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}
showTask();

function clearTasks(){
    let result = confirm("Do You want to clear all tasks?");
    if(result){
        listContainer.innerHTML="";
        saveData();
    }else{}
}

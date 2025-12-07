const addform=document.querySelector(".add");
const tasks=document.querySelector(".tasks")
const clearall=document.querySelector(".clear");
const message=document.querySelector(".message span");
const searchform=document.querySelector(".search");

//creating function for updating <p> span tag
function updatemessage(){
    const textlength=tasks.children.length;
    message.textContent=`you have ${textlength} pending tasks`;
}
updatemessage();

addform.addEventListener(("submit") ,event =>{
    event.preventDefault();
    const value=addform.task.value.trim();

     if(value.length){
        
        tasks.innerHTML += `
                              <li>
                              <span>${value}</span>
                              <i class="bi bi-trash3-fill delete"></i>
                              </li>
                                   ` //adding new <li> 
        addform.reset();
        updatemessage();
     }
    
});

//deleteing list
tasks.addEventListener(("click"),event =>{
    if(event.target.classList.contains("delete")){
        event.target.parentElement.remove();
    }
    updatemessage();
})

//deleting all list from clear all
clearall.addEventListener("click",event =>{
    const tasknumber= tasks.querySelectorAll("li");
    tasknumber.forEach(element =>{
        element.remove();
    })
    updatemessage();
})

//searching
function filterTask(term){
   Array.from(tasks.children)
   .filter(task => {
    return !task.textContent.toLowerCase().includes(term);
   })
   .forEach(task => {
    task.classList.add("hide");
   });

   Array.from(tasks.children)
   .filter(task =>{
    return task.textContent.toLowerCase().includes(term);
   })
    .forEach(task =>{
        task.classList.remove("hide");
    });
}

searchform.addEventListener("keyup",event => {
    const term=searchform.task.value.trim().toLowerCase();
    console.log(term);
    filterTask(term);
})

//for cross button in search list

searchform.addEventListener("click",event => {
    if(event.target.classList.contains("reset")){
        searchform.reset();
        const term=searchform.task.value.trim();
        filterTask(term);
    }
})
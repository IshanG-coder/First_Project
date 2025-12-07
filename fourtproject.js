const form=document.querySelector(".add");
const incomelist=document.querySelector("ul.income-list");
const expenselist=document.querySelector("ul.expense-list");

const balance=document.getElementById("balance");
const income=document.getElementById("income");
const expense=document.getElementById("expenses");

let transactions=localStorage.getItem("transactions") !== null? JSON.parse(localStorage.getItem("transactions")):[];

//for UPDATING STATISTICS

function updateStatistics(){
    const updatedIncome = transactions
                                       .filter(transaction => transaction.amount > 0)
                                        .reduce((total,transaction) => total += transaction.amount,0);

    const updatedExpense = transactions 
                                     .filter(transaction => transaction.amount < 0)
                                        .reduce((total,transaction) => total += Math.abs(transaction.amount),0);
              
       const   updatedBalance = updatedIncome - updatedExpense;

                balance.textContent = updatedBalance;
                income.textContent = updatedIncome;
                expense.textContent = updatedExpense;
   }
   updateStatistics();

//for transaction history
 function generatetemplate(id,source,amount,time){
 return  `  <li data-id="${id}">
                                <p>
                                    <span>${source}</span>
                                    <span id="time">${time}</span>
                                     </p>
                                Rs.<span>${Math.abs(amount)}</span>
                                <i class="bi bi-trash3-fill delete"></i>
                            </li>`
  }

 //for transaction history calling above generate template
 function addtransactionDOM(id,source,amount,time){
 if(amount > 0){
    incomelist.innerHTML += generatetemplate(id,source,amount,time);
 }else{
    expenselist.innerHTML += generatetemplate(id,source,amount,time);
 }
 }

 function addtransaction(source,amount){
    const time=new Date();
    const transaction={
        id:Math.floor(Math.random()*100000),
        source:source,
        amount:amount,
        time:`${time.toLocaleTimeString()} ${time.toLocaleDateString()}`
    };
    transactions.push(transaction);
    localStorage.setItem("transactions",JSON.stringify(transactions));
    addtransactionDOM(transaction.id,source,amount,transaction.time);
 }

 form.addEventListener("submit" , event =>{
        event.preventDefault();
        if(form.source.value.trim() === "" || form.amount.value === ""){
                return alert("Please Enter The Value !!")
        }
        addtransaction(form.source.value.trim(), Number(form.amount.value));
        updateStatistics();
        form.reset();
    })

//saving details in transaction history from localstorage 
function getTransaction(){
 transactions.forEach(transaction => {
    if(transaction.amount > 0){
        incomelist.innerHTML += generatetemplate(transaction.id, transaction.source, transaction.amount, transaction.time);
    }else{
        expenselist.innerHTML += generatetemplate(transaction.id, transaction.source, transaction.amount, transaction.time);
    }
  });
 }
getTransaction();//caliing

//deleting from local storage and site

function deleteTransaction(id){
   transactions = transactions.filter(transaction =>{
    console.log(transaction.id,id);
    return transaction.id !== id;
   });
   localStorage.setItem("transactions", JSON.stringify(transactions));
}

incomelist.addEventListener("click",event => {
    if(event.target.classList.contains("delete")){
        event.target.parentElement.remove();
        deleteTransaction(Number(event.target.parentElement.dataset.id));
        updateStatistics();
    }
});

expenselist.addEventListener("click",event =>{
     if(event.target.classList.contains("delete")){
        event.target.parentElement.remove();
        deleteTransaction(Number(event.target.parentElement.dataset.id));
        updateStatistics();
     }
})
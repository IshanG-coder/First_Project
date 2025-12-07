const form=document.querySelector(".quiz-form");
const correctanswer=["D","B","C","B","A"];
const result=document.querySelector(".result");
const questions=document.querySelectorAll(".question");

form.addEventListener("submit",event => {
    event.preventDefault();
    //console.log("--");
    const userAnswer=[form.q1.value,form.q2.value,form.q3.value,form.q4.value,form.q5.value];
    console.log(userAnswer);
    let score=0;
    userAnswer.forEach((answer,index)=>{
        if(answer === correctanswer[index]){
            score=score+1;
            questions[index].classList.add("correct");
        }
        else{
            questions[index].classList.add("wrong");
        }
    });
    console.log(score);

    scrollTo(0,0); //it will take you at top after clicking submit to show result 
    result.classList.remove("hide");
    result.querySelector("p").textContent=`you scored ${score}/5!`;
})
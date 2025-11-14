function colorChange() {
        if (count > 0) {
        num.style.color = "green";
        } else if (count < 0) {
        num.style.color = "red";
        }   else {
        num.style.color = "black";
        }
}



const num = document.getElementById('count');
let count = parseInt(localStorage.getItem("count")) || 0;

num.innerText = count;
colorChange();

document.getElementById('incrementBtn').addEventListener('click', () => {
    count++;
    updateCounter();
});

document.getElementById('decrementBtn').addEventListener('click', () => {
    count--;
    updateCounter();
});

document.getElementById('reset').addEventListener('click', () => {
    count = 0;
    updateCounter();
});     

document.addEventListener('keydown',(e)=>{
    if(e.key === "ArrowUp"){
        count++;
        updateCounter();
    }
    else if(e.key === "ArrowDown"){
        count--;
        updateCounter();
    }
    else if(e.key === "0"){
        count = 0;
        updateCounter();
    }
});

function updateCounter() {
    num.innerText = count;
    colorChange();
    localStorage.setItem("count", count); 

     num.classList.remove('animate');
     void num.offsetWidth;
     num.classList.add('animate');
}


 

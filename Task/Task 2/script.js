const task3= document.getElementsByTagName("p")

console.log(task3)
for (let i=0; i<task3.length; i++){
    if (i%2===0){
        task3[i].style.color= "blue"
    }
    else{
        task3[i].style.color= "green"
    }
}
task3[task3.length-1].style.fontWeight= "bold"; 

// const task4= document.querySelector(".box")
// console.log(task4)

// task4.style.backgroundColor= "blue"
// task4.textContent= "I am First Box"

const task4= document.querySelectorAll(".box")

for (let i=0; i<task4.length; i++){
    task4[i].style.backgroundColor= "cyan";
}
task4.textContent= "Im first box"


const task5= document.querySelectorAll("#content p")

for (let i=0; i<task4.length; i++){
    task5[i].style.color= "purple"
}

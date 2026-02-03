const Profile= document.getElementById("profile")

Profile.style.backgroundColor= "tomato"
Profile.style.padding= "15px"
Profile.style.textAlign= "Center"

const Important=document.getElementsByClassName("important")

for (let i=0; i<Important.length; i++){
    Important[i].style.color= "red"
}

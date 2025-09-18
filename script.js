



// function switchon() {
//     let catImage = document.getElementById("catImage");
//     let bulbImage = document.getElementById("bulbImage");
//     let statusText = document.getElementById("switchstatus");
//     bulbImage.src = "https://www.w3schools.com/js/pic_bulboff.gif";
//     bulbImage.style.display = "block";
//     catImage.style.display = "block";
//     statusText.innerText = "Switched On";
// }



// function switchoff() {
//     let catImage = document.getElementById("catImage");
//     let bulbImage = document.getElementById("bulbImage");
//     let statusText = document.getElementById("switchstatus");
//     bulbImage.src = "https://www.w3schools.com/js/pic_bulboff.gif";
//     bulbImage.style.display = "block";
//     catImage.style.display = "none";
//     statusText.innerText = "Switched Off";
// }

function switchon(){
    let bulbImage = document.getElementById("bulbImage");
    let catImage = document.getElementById("catImage");
    let statusText = document.getElementById("switchstatus");
  
    bulbImage.src = "https://www.w3schools.com/js/pic_bulbon.gif"; 
    bulbImage.style.display = "block";
    catImage.style.display = "block";
    statusText.innerText = "Switched On";
}

function switchoff(){
    let bulbImage = document.getElementById("bulbImage");
    let catImage = document.getElementById("catImage");
    let statusText = document.getElementById("switchstatus");

 
    bulbImage.src = "https://www.w3schools.com/js/pic_bulboff.gif";
    bulbImage.style.display = "block";

    catImage.style.display = "none";
    statusText.innerText = "Switched Off";
}

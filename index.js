var motto = document.getElementById("motto");
motto.innerHTML = "Learning <strong>JavaScript</strong> is fun!";

// motto.style.color = "blue";

// motto.onclick = function() {
//     console.warn("You clicked the motto!");

//     motto.style.color = "red";
// }

// motto.onclick = function() {
//     var h2 = document.getElementsByTagName("h2")
//     h2[0].style.color = "green";
// }
motto.addEventListener("click", function() {
    console.warn("You clicked the motto!");
    motto.style.color = "red";
})

motto.addEventListener("click", function() {
    var h2 = document.getElementsByTagName("h2")
    h2[0].style.color = "green";
})
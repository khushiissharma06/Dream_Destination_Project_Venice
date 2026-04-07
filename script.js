const follower = document.getElementById("follower");

document.addEventListener("mousemove", function(event){
    const mouseX = event.clientX
    const mouseY = event.clientY
    
    follower.style.left = (mouseX) + "px";
    follower.style.top = (mouseY) + "px";
});
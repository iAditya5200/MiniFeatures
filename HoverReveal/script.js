var body = document.body;
var cover = document.getElementById("cov");
var main = document.getElementById("main");

main.addEventListener("mousemove", (e) => {
    //console.log(e.clientX, e.clientY);
    body.style.setProperty("--x", e.clientX + "px");
    body.style.setProperty("--y", e.clientY + "px");
});


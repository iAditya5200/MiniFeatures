var body = document.body;
var boxes = document.querySelectorAll(".box")

var audi01 = new Audio("./sounds/24.mp3");
var audi02 = new Audio("./sounds/29.mp3");
var audi03 = new Audio("./sounds/36.mp3");
var audi04 = new Audio("./sounds/41.mp3");

function playSound(audio , no) {
    audio.pause();        // stop if already playing
    audio.currentTime = 0; // rewind to start
    audio.play();
    boxes[no].style.backgroundColor = "red"
    setTimeout( function (){
        boxes[no].style.backgroundColor = "blanchedalmond" ;
    } , 200)
}

body.addEventListener("keydown", function (e) {
    switch (e.key.toLowerCase()) {
        case "a":
            playSound(audi01 ,0);
            
            break;
        case "b":
            playSound(audi02,1);
            break;
        case "c":
            playSound(audi03 ,2);
            break;
        case "d":
            playSound(audi04,3);
            break;
    }
});

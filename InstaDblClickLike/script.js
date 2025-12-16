let box = document.querySelector("#card")
var liked = document.querySelector("#yes")
var unLiked = document.querySelector("#no")
var badaDil = document.querySelector("#float")
box.addEventListener('dblclick', () => miniLiked())
var stat = true;
function miniLiked() {
    if (stat) {
        liked.style.display = "block"
        unLiked.style.display = "none"
        badaDil.style.opacity = "1"
        badaDil.style.transform = "translateX(-50%) scale(1) rotate(0deg)"
        badaDil.style.transition = "all ease 0.4s";
        setTimeout(
            function () {

                badaDil.style.transform = "translateX(-50%) scale(1) rotate(0deg) translateY(-400%)"
            }, 400

        )

        setTimeout(
            function () {

                badaDil.style.opacity = "0"
            }, 800

        )
        setTimeout(
            function () {

                badaDil.style.transform = "translateX(-50%) scale(0) rotate(60deg) translateY(400%)"
            }, 1200

        )
    }
    else {
        liked.style.display = "none"
        unLiked.style.display = "block"
    }
    stat = !stat

}

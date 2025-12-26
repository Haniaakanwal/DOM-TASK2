var box = document.querySelector(".box")
var btn = document.querySelector("button")

btn.addEventListener("click", function(){
    var c1 = Math.floor( Math.random()*256)
     var c2 = Math.floor( Math.random()*256)
      var c3 = Math.floor( Math.random()*256)
      var c4 = Math.floor( Math.random()*256)
    box.style.background = `linear-gradient(to right, rgb(${c1},${c2},${c3}),rgb(${c1},${c4},${c2}),rgb(${c2},${c3},${c4}))`
})
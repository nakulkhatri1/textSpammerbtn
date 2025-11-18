var btn = document.querySelector('button')
var main = document.querySelector('main')

var arr = ["I am Nakul Khatri","I love JS","Sheriyans are best","Love you sarthack bhaiya"]

btn.addEventListener('click',function(){
    var h1 = document.createElement('h1')
    var index = Math.floor(Math.random()*arr.length)

    var x = Math.floor(Math.random()*100)
    var y = Math.floor(Math.random()*100)
    var rot = Math.floor(Math.random()*360)
    var scl = Math.random()*3
    console.log(scl)


    h1.innerHTML = arr[index]
    h1.style.color = "white"

    h1.style.position = "absolute"
    h1.style.top = y+'%'
    h1.style.left = x+'%'
    h1.style.rotate = rot+"deg"
    h1.style.scale = scl

    main.appendChild(h1)
    console.log(h1)

})
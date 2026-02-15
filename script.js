var initialPath=`M 10 100 Q 500 100 990 100`

var finalPath=`M 10 100 Q 500 100 990 100`

var string= document.querySelector("#string")


//string.addEventListener("mouseenter",function(){
    //console.log("Clicked")
//})

//string.addEventListener("mouseleave",function(){
//    console.log("Leaved")
//})

string.addEventListener("mousemove", function(dets){
    path=`M 10 100 Q 500 ${dets.y} 990 100`

    //console.log(path)

    gsap.to("svg path",{
        attr:{d:path}
        
    })

    addEventListener("mouseleave", function(){
        gsap.to("svg path",{
            attr:{d:finalPath}
        })
    })

})

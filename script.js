

//jese apn css me likhte h vese hi isme likhege point krke id  keliye # ka use krege
// gsap.from ("#box1",{
//     x:1000,
//     durarion:2,
//     delay:1,
//     rotate:360,
//     backgroundColor:"blue",
//     borderRadius:"50%",
// });


// gsap.from ("#box2",{
//     x:500,
   
//     duration:2,
//     delay:1,
// })


//now for h1
//  gsap .from("h1",{
//     color:"red",
//     opacity:0,
//     duration:2,
//     delay:1,
//     y:30,
//     //ek hi nam ke logo  ko jb ek ek krke chalana h tb hm use krte h stagger taki vo sb element ek ek krke show ho ske
//     stagger:0.3,
// })


// 

//TimeLine wale topic me h ye
// gsap.to ("#box1",
//     {
//         x:1100,
//         duration:0.77,
//         delay:0.5,
//         rotate:360,
//     }
// )
// gsap.to ("#box2",{
//     x:1100,
//     backgroundColor:"yellow",
//     duration:1.5,
//     delay:2.5,

// })
// gsap.to("#box3",{
//     x:1000,
//     scale:0.5,
//     borderRadius:"50%",
//     duration:1.5,
//     delay:4,
// })

//time line wala use krege
var  tl=gsap .timeline()
tl.from("h2",{
    y:-20,
    opacity:0,
    duration:1,
    delay:0.5,
    
})

tl.from("h4",{
    y:-20,
    opacity:0,
    duration:1,
    delay:0.5,
    
})

tl.from("h4",{
    y:-20,
    opacity:0,
    duration:1,
    delay:0.5,
    
})

tl.from("h4",{
    y:-20,
    opacity:0,
    duration:1,
   delay:0.5
    
})
tl.from("h2",{
    y:-30,
    opacity:0,
    duration:1,
    delay:0.5,
    stragger:0.3,
})

tl.from("h1",{
    y:20,
    opacity:0,
    duration:1,
    scale:0.2,
})

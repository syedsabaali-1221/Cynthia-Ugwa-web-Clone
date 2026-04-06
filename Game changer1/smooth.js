const scroll = new LocomotiveScroll({
    el: document.querySelector('.main'),
    smooth: true
});



function firstPageAnime() {
    var tl = gsap.timeline();


    tl.from("#nav", {
        y: '-10',
        duration: 1.5,
        opacity: 0,
        ease: Expo.easeInOut

    })
   


        .to(".boundingelem", {
            y: 0,
            duration: 2,
            delay: -1,
            stagger: .2,  /// for delay before element shown
            ease: Expo.easeInOut

        })

        .from("#herofooter", {
            y: '-10',
            duration: 1.5,
            opacity: 0,
            delay: -1,
            ease: Expo.easeInOut

        })


}

 var timeout;
 function circleChaptakaro() {

    var xscale = 1;
    var yscale = 1;

    var xprev = 0;
    var yprev = 0;



    window.addEventListener("mousemove", function (detls) {
        this.clearTimeout(timeout);
        var xdiff = detls.clientX - xprev;
        var ydiff = detls.clientY - yprev;


        xprev = detls.clientX;
        yprev = detls.clientY;

        xscale=gsap.utils.clamp(.8,1.2 ,xdiff)
        yscale=gsap.utils.clamp(.8,1.2 ,ydiff)


        circleMousefollow(xscale,yscale);

        timeout=this.setTimeout(function () {
             document.querySelector("#minicircle").style.transform =`translate(${detls.clientX}px , ${detls.clientY}px) scale(1,1)`;
        },100)
    });
 
}

 circleChaptakaro();

function circleMousefollow(xscale,yscale) {
    window.addEventListener("mousemove", function (detls) {
        document.querySelector("#minicircle").style.transform =`translate(${detls.clientX}px , ${detls.clientY}px) scale(${xscale},${yscale})`;
    })
}


firstPageAnime();


////teeno element ko select karo, uske baad teno par ek mouse nove lagao ,jab mouse move ho to ye pata karo ki mouse kaha par hai,jiske matlab hai mouse ki x and y position pata karo, mouse ki x and y position ke badle us image ko show image ko move karo , move karte waqt rotate karo, and jaise jaise mouse tez chale waise waise rotate bhi tez ho jaye.

document.querySelectorAll(".elem")
.forEach(function(elem){

    var rotate=0;
    var diffrot=0;

   elem.addEventListener("mousemove",function(detls){
     
    var diff = detls.clientY - elem.getBoundingClientRect().top;
    diffrot=detls.clientX-rotate;
    rotate=detls.clientX;
   
    gsap.to(elem.querySelector("img") ,{

        opacity:1,
        ease:Power3,
        top:detls,
        left: detls.clientX,
        rotate: gsap.utils.clamp(-20, 30,diffrot*0.5),
    });

     gsap.to(elem.querySelector("h1"),{
    opacity:0.2,
 })
   
   });


 



  elem.addEventListener("mouseleave",function(detls){
     
    // var diff = detls.clientY - elem.getBoundingClientRect().top;
    // diffrot=detls.clientX-rotate;
    // rotate=detls.clientX;
   
    gsap.to(elem.querySelector("img") ,{

        opacity:0,
        ease:Power3,
        // top:detls,
        // left: detls.clientX,
        // rotate: gsap.utils.clamp(-20, 20,diffrot*0.5),
    });

   gsap.to(elem.querySelector("h1"),{
    opacity:.6,
   })
   });
});
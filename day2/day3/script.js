var path = "M 10  100 Q 500 100 900 100";
var finalPath = "M 10  100 Q 500 100 900 100";

var string = document.querySelector("#string");

string.addEventListener("mousemove", function (dets) {
  // Add comma between coordinates
  path = `M 10  100 Q ${dets.offsetX} ${dets.offsetY}, 900 100`;

  gsap.to("svg path", {
    attr: { d: path },
    duration: 0.3,
    ease: "power3.out"
  });
});

string.addEventListener("mouseleave", function () {
  // ❌ You wrote `gsa` instead of `gsap`
  gsap.to("svg path", {
    attr: { d: finalPath },
    duration: 1.5,
    ease: "elastic.out(1,0.2)"
  });
});

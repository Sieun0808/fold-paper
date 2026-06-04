const paper = document.getElementById("paper");

let rotation = 0;
let folded = false;

const q1 = document.querySelector(".q1");
const q2 = document.querySelector(".q2");
const q3 = document.querySelector(".q3");
const q4 = document.querySelector(".q4");

function resetPaper(){

    folded = false;

    q1.style.transform = "";
    q2.style.transform = "";
    q3.style.transform = "";
    q4.style.transform = "";

    q1.style.opacity = 1;
    q2.style.opacity = 1;
    q3.style.opacity = 1;
    q4.style.opacity = 1;
}

function foldTo(target){

    folded = true;

    switch(target){

        case "q1":

            q2.style.transform =
            "translateX(-100%) rotateY(-180deg)";

            q3.style.transform =
            "translateY(-100%) rotateX(180deg)";

            q4.style.transform =
            "translate(-100%,-100%) rotateY(-180deg) rotateX(180deg)";

        break;

        case "q2":

            q1.style.transform =
            "translateX(100%) rotateY(180deg)";

            q3.style.transform =
            "translate(100%,-100%) rotateY(180deg) rotateX(180deg)";

            q4.style.transform =
            "translateY(-100%) rotateX(180deg)";

        break;

        case "q3":

            q1.style.transform =
            "translateY(100%) rotateX(-180deg)";

            q2.style.transform =
            "translate(100%,100%) rotateX(-180deg) rotateY(180deg)";

            q4.style.transform =
            "translateX(-100%) rotateY(-180deg)";

        break;

        case "q4":

            q1.style.transform =
            "translate(100%,100%) rotateX(-180deg) rotateY(180deg)";

            q2.style.transform =
            "translateY(100%) rotateX(-180deg)";

            q3.style.transform =
            "translateX(100%) rotateY(180deg)";

        break;
    }
}

document.querySelectorAll(".quad")
.forEach(q=>{

    q.addEventListener("click",()=>{

        if(folded){
            resetPaper();
            return;
        }

        foldTo(q.dataset.q);
    });

});


// 회전

let rotating = false;

function startRotate(e){

    e.stopPropagation();

    rotating = true;

    const rect = paper.getBoundingClientRect();

    const cx = rect.left + rect.width/2;
    const cy = rect.top + rect.height/2;

    function move(ev){

        if(!rotating) return;

        const x = ev.touches
            ? ev.touches[0].clientX
            : ev.clientX;

        const y = ev.touches
            ? ev.touches[0].clientY
            : ev.clientY;

        rotation =
            Math.atan2(
                y-cy,
                x-cx
            ) * 180 / Math.PI;

        paper.style.transform =
            `rotate(${rotation}deg)`;
    }

    function end(){

        rotating = false;

        window.removeEventListener("mousemove",move);
        window.removeEventListener("mouseup",end);

        window.removeEventListener("touchmove",move);
        window.removeEventListener("touchend",end);
    }

    window.addEventListener("mousemove",move);
    window.addEventListener("mouseup",end);

    window.addEventListener("touchmove",move);
    window.addEventListener("touchend",end);
}

document
.querySelectorAll(".corner")
.forEach(c=>{

    c.addEventListener("mousedown",startRotate);
    c.addEventListener("touchstart",startRotate);

});
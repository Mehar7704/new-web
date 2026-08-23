/* =========================================================
   PREMIUM ROMANTIC WEBSITE
   JAVASCRIPT
========================================================= */


/* =========================================================
   LOADER
========================================================= */

window.addEventListener("load", () => {

    setTimeout(() => {

        document
            .getElementById("loader")
            .classList.add("hide");

    }, 1800);

});



/* =========================================================
   SMOOTH SECTION
========================================================= */

function scrollToSection(id) {

    const section =
        document.getElementById(id);

    if (!section) return;

    section.scrollIntoView({
        behavior: "smooth"
    });

}



/* =========================================================
   FLOATING HEARTS
========================================================= */

const heartsContainer =
    document.getElementById("floatingHearts");


function createHeart() {

    const heart =
        document.createElement("span");

    heart.className =
        "floating-heart";

    heart.innerHTML =
        Math.random() > .5
            ? "♥"
            : "❤";


    const size =
        Math.random() * 18 + 8;

    heart.style.fontSize =
        `${size}px`;


    heart.style.left =
        `${Math.random() * 100}%`;


    heart.style.animationDuration =
        `${Math.random() * 7 + 6}s`;


    heart.style.animationDelay =
        `${Math.random() * 2}s`;


    heartsContainer.appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, 14000);

}


setInterval(createHeart, 650);



/* =========================================================
   PARTICLES
========================================================= */

const canvas =
    document.getElementById("particles");

const ctx =
    canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;

}

resizeCanvas();

window.addEventListener(
    "resize",
    resizeCanvas
);


class Particle {

    constructor() {

        this.x =
            Math.random() *
            canvas.width;

        this.y =
            Math.random() *
            canvas.height;

        this.size =
            Math.random() * 1.5 + .3;

        this.speed =
            Math.random() * .25 + .05;

        this.alpha =
            Math.random() * .5 + .1;

    }


    update() {

        this.y -= this.speed;

        if (this.y < 0) {

            this.y =
                canvas.height;

            this.x =
                Math.random() *
                canvas.width;

        }

    }


    draw() {

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(255,120,150,${this.alpha})`;

        ctx.fill();

    }

}


function initParticles() {

    particles = [];

    const amount =
        Math.min(
            100,
            Math.floor(
                window.innerWidth / 10
            )
        );


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        particles.push(
            new Particle()
        );

    }

}


function animateParticles() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    particles.forEach(particle => {

        particle.update();

        particle.draw();

    });


    requestAnimationFrame(
        animateParticles
    );

}


initParticles();
animateParticles();



/* =========================================================
   3D TILT EFFECT
========================================================= */

const cards =
    document.querySelectorAll(".three-d-card");


cards.forEach(card => {

    card.addEventListener(
        "mousemove",
        (event) => {

            if (window.innerWidth < 700)
                return;


            const rect =
                card.getBoundingClientRect();


            const x =
                event.clientX -
                rect.left;


            const y =
                event.clientY -
                rect.top;


            const centerX =
                rect.width / 2;


            const centerY =
                rect.height / 2;


            const rotateX =
                ((y - centerY) /
                    centerY) *
                -5;


            const rotateY =
                ((x - centerX) /
                    centerX) *
                5;


            card.style.transform =
                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateZ(8px)`;

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)";

        }
    );

});



/* =========================================================
   YES / NO
========================================================= */

const yesBtn =
    document.getElementById("yesBtn");

const noBtn =
    document.getElementById("noBtn");


yesBtn.addEventListener(
    "click",
    () => {

        createCelebration();

        setTimeout(() => {

            openHeart();

        }, 600);

    }
);


noBtn.addEventListener(
    "mouseenter",
    moveNoButton
);


noBtn.addEventListener(
    "touchstart",
    moveNoButton
);


function moveNoButton(event) {

    event.preventDefault();

    const maxX =
        Math.min(
            130,
            window.innerWidth * .25
        );

    const maxY =
        100;


    const x =
        (Math.random() * maxX * 2) -
        maxX;


    const y =
        (Math.random() * maxY * 2) -
        maxY;


    noBtn.style.transform =
        `translate(${x}px, ${y}px)`;

}



/* =========================================================
   CELEBRATION
========================================================= */

function createCelebration() {

    for (
        let i = 0;
        i < 35;
        i++
    ) {

        const heart =
            document.createElement("div");

        heart.innerHTML =
            "❤";

        heart.style.position =
            "fixed";

        heart.style.left =
            "50%";

        heart.style.top =
            "50%";

        heart.style.zIndex =
            "99999";

        heart.style.color =
            i % 2
                ? "#ff174f"
                : "#ff8da6";

        heart.style.fontSize =
            `${Math.random() * 22 + 10}px`;


        const angle =
            Math.random() *
            Math.PI * 2;


        const distance =
            Math.random() *
            300 + 100;


        const x =
            Math.cos(angle) *
            distance;


        const y =
            Math.sin(angle) *
            distance;


        heart.animate(

            [
                {
                    transform:
                        "translate(-50%,-50%) scale(0)",
                    opacity: 1
                },

                {
                    transform:
                        `translate(
                            calc(-50% + ${x}px),
                            calc(-50% + ${y}px)
                        )
                        scale(1.3)`,

                    opacity: 0
                }
            ],

            {
                duration:
                    1200 +
                    Math.random() * 700,

                easing:
                    "cubic-bezier(.2,.8,.2,1)"
            }

        );


        document.body.appendChild(heart);


        setTimeout(() => {

            heart.remove();

        }, 2200);

    }

}



/* =========================================================
   MODAL
========================================================= */

const modal =
    document.getElementById("heartModal");


function openHeart() {

    modal.classList.add("show");

    document.body.style.overflow =
        "hidden";

    createCelebration();

}


function closeHeart() {

    modal.classList.remove("show");

    document.body.style.overflow =
        "";

}


modal.addEventListener(
    "click",
    (event) => {

        if (
            event.target === modal
        ) {

            closeHeart();

        }

    }
);



/* =========================================================
   PROMISE BUTTON
========================================================= */

function showPromise() {

    createCelebration();

    setTimeout(() => {

        openHeart();

    }, 500);

}



/* =========================================================
   ESCAPE MODAL
========================================================= */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape"
        ) {

            closeHeart();

        }

    }
);



/* =========================================================
   MUSIC
========================================================= */

const music =
    document.getElementById("bgMusic");

const musicBtn =
    document.getElementById("musicBtn");

let musicPlaying = false;


musicBtn.addEventListener(
    "click",
    async () => {

        try {

            if (!musicPlaying) {

                await music.play();

                musicPlaying = true;

                musicBtn.innerHTML =
                    "❚❚";

            } else {

                music.pause();

                musicPlaying = false;

                musicBtn.innerHTML =
                    "♫";

            }

        } catch (error) {

            alert(
                "Please add your music as music.mp3"
            );

        }

    }
);



/* =========================================================
   REVEAL ON SCROLL
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".reason-card, .memory-card, .promise-card, .letter-card"
    );


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.style.opacity =
                        "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: .12
        }
    );


revealElements.forEach(element => {

    element.style.opacity =
        "0";

    element.style.transform =
        "translateY(40px)";

    element.style.transition =
        "opacity .8s ease, transform .8s cubic-bezier(.2,.8,.2,1)";

    observer.observe(element);

});



/* =========================================================
   NAVBAR ACTIVE LINK
========================================================= */

const navLinks =
    document.querySelectorAll(
        ".nav-links a"
    );


window.addEventListener(
    "scroll",
    () => {

        const sections =
            document.querySelectorAll(
                "section[id]"
            );


        let current = "";


        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 200;


            if (
                window.scrollY >=
                sectionTop
            ) {

                current =
                    section.getAttribute(
                        "id"
                    );

            }

        });


        navLinks.forEach(link => {

            link.style.color =
                "#c9b9bd";


            if (
                link.getAttribute(
                    "href"
                ) === `#${current}`
            ) {

                link.style.color =
                    "#ff5578";

            }

        });

    }
);
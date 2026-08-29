/* =========================================================
   4 MOMENTS
   BLACK EDITION
========================================================= */


/* =========================================================
   FOTO
========================================================= */

const photos = [
    "assets/foto/foto1.jpg",
    "assets/foto/foto2.jpg",
    "assets/foto/foto3.jpg",
    "assets/foto/foto4.jpg"
];

const finalPhoto = "assets/foto/foto1.jpg";


/* =========================================================
   CAPTION
   GANTI SENDIRI BAGIAN INI
========================================================= */

const captions = [

    "selamat ulang tahun maskiii. semoga sifat sopan santun & rendah hatimu makin bersinar. rezeki lancar, cita‑cita tercapai, selalu dilindungi dan diberkahi di setiap langkah yang kau jalani yaa🤍",
    "aku harap dengan makin bertambah kedewasaan, iman dan  di beri hati tenang, segala urusan dipermudah.  tetap teguh dan jadi pribadi yang bermanfaat buat semua orang di sekitarmu yaa mass",
    "tetaplah bersenyum lebar, ceria dan tulus seperti ini ya tetap rendah hati yaa seperti maskiki yg aku kenal selama 6 tahun ini. semoga hari‑harimu penuh kejutan indah, petualangan seru, serta apa yang sedang kau usahakan perlahan tapi pasti sampai ke tujuan.",
    "kalau lelah boleh beristirahat, ingat selalu kau tidak sendirian masih banyak harapan dan hal indah yang menantimu ke depan ✨tetaplah sederhana namun berharga. semoga kau makin bijak memilih jalan, dikelilingi orang tulus yang mendukungmu, serta setiap langkah kecil hari ini membawa kau lebih dekat ke impian besar besok .",

];
/* =========================================================
   ELEMENT
========================================================= */

const intro = document.getElementById("intro");
const startBtn = document.getElementById("startBtn");

const main = document.getElementById("main");
const levels = document.getElementById("levels");

const counter = document.getElementById("counter");
const progressBar = document.getElementById("progressBar");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const musicBtn = document.getElementById("musicBtn");

const music1 = document.getElementById("music1");
const music2 = document.getElementById("music2");

const puzzleScreen = document.getElementById("puzzleScreen");
const puzzle = document.getElementById("puzzle");
const puzzleInfo = document.getElementById("puzzleInfo");
const puzzleMessage = document.getElementById("puzzleMessage");

const finalScreen = document.getElementById("finalScreen");
const finalText = document.getElementById("finalText");
const replayBtn = document.getElementById("replayBtn");


/* =========================================================
   STATE
========================================================= */

let current = 0;
let musicPlaying = false;

let selectedPiece = null;
let puzzleOrder = [];


/* =========================================================
   BACKGROUND STARS
========================================================= */

function createStars() {

    const container = document.getElementById("stars");

    for (let i = 0; i < 45; i++) {

        const star = document.createElement("div");

        star.className = "star";

        star.textContent =
            Math.random() > .5 ? "✦" : "·";

        star.style.left =
            Math.random() * 100 + "%";

        star.style.top =
            Math.random() * 100 + "%";

        star.style.fontSize =
            (5 + Math.random() * 10) + "px";

        star.style.animationDelay =
            Math.random() * 3 + "s";

        star.style.animationDuration =
            (1.5 + Math.random() * 2.5) + "s";

        container.appendChild(star);
    }
}


/* =========================================================
   FLOATING HEART
========================================================= */

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "floating-heart";

    heart.textContent =
        Math.random() > .5 ? "♡" : "♥";

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        (12 + Math.random() * 18) + "px";

    heart.style.animationDuration =
        (6 + Math.random() * 7) + "s";

    document.getElementById("app").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 14000);
}


/* =========================================================
   BUILD LEVELS
========================================================= */

function buildLevels() {

    levels.innerHTML = "";

    photos.forEach((photo, index) => {

        const level = document.createElement("article");

        level.className =
            `level l${index + 1}`;

        level.innerHTML = `

            <div class="content">

                <div class="photo-card">

                    <img
                        src="${photo}"
                        alt="Moment ${index + 1}"
                    >

                    <div class="photo-number">
                        #${String(index + 1).padStart(2, "0")}
                    </div>

                </div>

                <div class="caption">

                    <div class="caption-small">
                        MOMENT ${String(index + 1).padStart(2, "0")}
                    </div>

                    <div class="caption-main"
                         data-caption="${index}">
                    </div>

                </div>

            </div>

        `;

        levels.appendChild(level);
    });
}


/* =========================================================
   TYPING EFFECT
========================================================= */

let typingTimer = null;

function typeCaption(text) {

    clearInterval(typingTimer);

    const captionElement =
        document.querySelector(
            `.caption-main[data-caption="${current}"]`
        );

    if (!captionElement) return;

    captionElement.textContent = "";

    let index = 0;

    typingTimer = setInterval(() => {

        captionElement.textContent += text[index];

        index++;

        if (index >= text.length) {
            clearInterval(typingTimer);
        }

    }, 25);
}


/* =========================================================
   SHOW LEVEL
========================================================= */

function showLevel(index) {

    if (index < 0) return;

    if (index >= photos.length) {

        openPuzzle();

        return;
    }

    const all =
        document.querySelectorAll(".level");

    all.forEach(level => {
        level.classList.remove("active");
    });

    current = index;

    all[current].classList.add("active");

    counter.textContent =
        `MOMENTS ${String(current + 1).padStart(2, "0")}`;

    progressBar.style.width =
        `${((current + 1) / photos.length) * 100}%`;

    if (current === photos.length - 1) {

        nextBtn.textContent =
            "PUZZLE 🧩 →";

    } else {

        nextBtn.textContent =
            "lanjut →";
    }

    setTimeout(() => {

        typeCaption(captions[current]);

    }, 400);
}


/* =========================================================
   START
========================================================= */

startBtn.addEventListener("click", () => {

    intro.classList.add("hide");

    main.classList.add("active");

    showLevel(0);

    startMusic1();
});


/* =========================================================
   MUSIC 1
========================================================= */

async function startMusic1() {

    music1.volume = .5;

    try {

        await music1.play();

        musicPlaying = true;

        musicBtn.classList.add("on");

    } catch (error) {

        console.log(
            "Browser menunggu interaksi pengguna."
        );
    }
}


/* =========================================================
   MUSIC BUTTON
========================================================= */

musicBtn.addEventListener("click", async () => {

    if (musicPlaying) {

        music1.pause();
        music2.pause();

        musicPlaying = false;

        musicBtn.classList.remove("on");

    } else {

        if (!finalScreen.classList.contains("show")) {

            await startMusic1();

        } else {

            music2.volume = .5;

            await music2.play();

            musicPlaying = true;
        }

        musicBtn.classList.add("on");
    }
});


/* =========================================================
   NEXT
========================================================= */

nextBtn.addEventListener("click", () => {

    if (current < photos.length - 1) {

        showLevel(current + 1);

    } else {

        openPuzzle();
    }
});


/* =========================================================
   PREVIOUS
========================================================= */

prevBtn.addEventListener("click", () => {

    if (current > 0) {

        showLevel(current - 1);
    }
});


/* =========================================================
   CREATE PUZZLE
========================================================= */

function createPuzzle() {

    puzzle.innerHTML = "";

    selectedPiece = null;

    puzzleOrder =
        Array.from(
            { length: 16 },
            (_, i) => i
        );

    shuffle(puzzleOrder);

    puzzleOrder.forEach((pieceNumber, position) => {

        const piece =
            document.createElement("div");

        piece.className = "piece";

        const row =
            Math.floor(pieceNumber / 4);

        const col =
            pieceNumber % 4;

        const x =
            col * 33.3333;

        const y =
            row * 33.3333;

        piece.style.backgroundImage =
            `url("${finalPhoto}")`;

        piece.style.backgroundSize =
            "400% 400%";

        piece.style.backgroundPosition =
            `${x}% ${y}%`;

        piece.dataset.correct =
            pieceNumber;

        piece.dataset.position =
            position;

        piece.addEventListener(
            "click",
            () => selectPiece(piece)
        );

        puzzle.appendChild(piece);
    });

    updatePuzzleProgress();

    puzzleMessage.textContent =
        "ayo bisaaa 😭";
}


/* =========================================================
   SELECT PUZZLE PIECE
========================================================= */

function selectPiece(piece) {

    if (!selectedPiece) {

        selectedPiece = piece;

        piece.classList.add("selected");

        puzzleMessage.textContent =
            "pilih keping satunya 👀";

        return;
    }


    if (selectedPiece === piece) {

        piece.classList.remove("selected");

        selectedPiece = null;

        puzzleMessage.textContent =
            "oke dibatalin 😭";

        return;
    }


    swapPieces(
        selectedPiece,
        piece
    );

    selectedPiece.classList.remove("selected");
    piece.classList.remove("selected");

    selectedPiece = null;

    updatePuzzleProgress();

    checkPuzzle();
}


/* =========================================================
   SWAP
========================================================= */

function swapPieces(a, b) {

    const aBg =
        a.style.backgroundPosition;

    const aCorrect =
        a.dataset.correct;


    const bBg =
        b.style.backgroundPosition;

    const bCorrect =
        b.dataset.correct;


    a.style.backgroundPosition =
        bBg;

    a.dataset.correct =
        bCorrect;


    b.style.backgroundPosition =
        aBg;

    b.dataset.correct =
        aCorrect;
}


/* =========================================================
   CHECK PUZZLE
========================================================= */

function checkPuzzle() {

    const pieces =
        document.querySelectorAll(".piece");

    let correct = 0;

    pieces.forEach((piece, index) => {

        if (
            Number(piece.dataset.correct) === index
        ) {

            correct++;
        }
    });


    if (correct === 0) {

        puzzleMessage.textContent =
            "belum ada yang bener 😭";

    } else if (correct < 5) {

        puzzleMessage.textContent =
            `${correct} bener... ayo lanjut 🖤`;

    } else if (correct < 10) {

        puzzleMessage.textContent =
            `${correct} bener!! mulai keliatan 👀`;

    } else if (correct < 15) {

        puzzleMessage.textContent =
            `${correct} BENER!!! DIKIT LAGI 😭`;

    } else {

        puzzleMessage.textContent =
            "TINGGAL SATU KEPINGGG 😭";
    }


    if (correct === 16) {

        setTimeout(() => {

            completePuzzle();

        }, 1000);
    }
}


/* =========================================================
   PUZZLE PROGRESS
========================================================= */

function updatePuzzleProgress() {

    const pieces =
        document.querySelectorAll(".piece");

    let correct = 0;

    pieces.forEach((piece, index) => {

        if (
            Number(piece.dataset.correct) === index
        ) {

            correct++;
        }
    });

    puzzleInfo.textContent =
        `${correct} / 16`;
}


/* =========================================================
   SHUFFLE
========================================================= */

function shuffle(array) {

    for (
        let i = array.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(
                Math.random() * (i + 1)
            );

        [
            array[i],
            array[j]
        ] =
        [
            array[j],
            array[i]
        ];
    }
}


/* =========================================================
   OPEN PUZZLE
========================================================= */

function openPuzzle() {

    music1.volume = .15;

    puzzleScreen.classList.add("show");

    createPuzzle();
}


/* =========================================================
   COMPLETE PUZZLE
========================================================= */

async function completePuzzle() {

    puzzleMessage.textContent =
        "BERHASILLLLL 😭🖤";

    const pieces =
        document.querySelectorAll(".piece");

    pieces.forEach(piece => {

        piece.style.filter =
            "brightness(1.4)";
    });

    fadeOut(music1, 1500);

    setTimeout(() => {

        puzzleScreen.classList.remove("show");

        showFinal();

    }, 1800);
}


/* =========================================================
   FINAL
========================================================= */

async function showFinal() {

    finalScreen.classList.add("show");

    music2.volume = 0;

    try {

        await music2.play();

        musicPlaying = true;

        musicBtn.classList.add("on");

    } catch (error) {

        console.log(
            "Musik 2 menunggu interaksi."
        );
    }

    fadeIn(music2, 2500);
}


/* =========================================================
   FADE OUT
========================================================= */

function fadeOut(audio, duration) {

    const start =
        audio.volume;

    const steps = 30;

    const interval =
        duration / steps;

    let step = 0;

    const timer =
        setInterval(() => {

            step++;

            audio.volume =
                Math.max(
                    0,
                    start * (1 - step / steps)
                );

            if (step >= steps) {

                clearInterval(timer);

                audio.pause();
            }

        }, interval);
}


/* =========================================================
   FADE IN
========================================================= */

function fadeIn(audio, duration) {

    const steps = 30;

    const interval =
        duration / steps;

    let step = 0;

    const timer =
        setInterval(() => {

            step++;

            audio.volume =
                Math.min(
                    .55,
                    .55 * (step / steps)
                );

            if (step >= steps) {

                clearInterval(timer);
            }

        }, interval);
}


/* =========================================================
   REPLAY
========================================================= */

replayBtn.addEventListener("click", () => {

    finalScreen.classList.remove("show");

    music2.pause();

    music2.currentTime = 0;

    musicPlaying = false;

    musicBtn.classList.remove("on");

    current = 0;

    showLevel(0);

    setTimeout(() => {

        startMusic1();

    }, 1000);
});


/* =========================================================
   SWIPE HP
========================================================= */

let startX = 0;
let startY = 0;

document.addEventListener(
    "touchstart",
    event => {

        startX =
            event.changedTouches[0].screenX;

        startY =
            event.changedTouches[0].screenY;

    },
    {
        passive: true
    }
);


document.addEventListener(
    "touchend",
    event => {

        const endX =
            event.changedTouches[0].screenX;

        const endY =
            event.changedTouches[0].screenY;

        const diffX =
            startX - endX;

        const diffY =
            startY - endY;


        if (
            Math.abs(diffX) < 60 ||
            Math.abs(diffX) < Math.abs(diffY)
        ) {

            return;
        }


        if (
            puzzleScreen.classList.contains("show") ||
            finalScreen.classList.contains("show")
        ) {

            return;
        }


        if (diffX > 0) {

            if (current < photos.length - 1) {

                showLevel(current + 1);

            } else {

                openPuzzle();
            }

        } else {

            if (current > 0) {

                showLevel(current - 1);
            }
        }

    },
    {
        passive: true
    }
);


/* =========================================================
   KEYBOARD
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            puzzleScreen.classList.contains("show") ||
            finalScreen.classList.contains("show")
        ) {

            return;
        }


        if (event.key === "ArrowRight") {

            if (current < photos.length - 1) {

                showLevel(current + 1);

            } else {

                openPuzzle();
            }
        }


        if (event.key === "ArrowLeft") {

            if (current > 0) {

                showLevel(current - 1);
            }
        }

    }
);


/* =========================================================
   RANDOM EFFECTS
========================================================= */

setInterval(
    createHeart,
    900
);


/* =========================================================
   INITIALIZE
========================================================= */

createStars();

buildLevels();

showLevel(0);
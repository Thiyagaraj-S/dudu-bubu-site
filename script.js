
/* ==================================
   PAGE NAVIGATION
================================== */

function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* ==================================
   FLOATING HEARTS
================================== */

function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("heart");

    const heartEmojis = ["❤️", "💕", "💗", "💖", "💘"];

    heart.innerText =
        heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (4 + Math.random() * 3) + "s";

    document.getElementById("floatingHearts").appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 900);


/* ==================================
   CLICK HEART EFFECT
================================== */

function createClickHeart(event) {

    const heart = document.createElement("span");

    heart.classList.add("click-heart");
    heart.innerText = "💗";

    heart.style.left = event.clientX + "px";
    heart.style.top = event.clientY + "px";

    document.body.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 1000);
}

document.addEventListener("click", function(event) {
    createClickHeart(event);
});


/* ==================================
   FORGIVENESS PROGRESS
================================== */

let progress = 0;

const forgivenessMessages = [
    "A little smile for your Dudu? 🥺",
    "Thank you, my Bubu! 💗",
    "Sending you a big hug! 🤗",
    "Almost there, my love! ❤️",
    "Yayyyy! One big hug for you! 🥹"
];

function startForgiveness() {

    progress = 0;

    document.getElementById("progress").style.width = "0%";

    document.getElementById("percentage").innerText = "0%";

    document.getElementById("loveMessage").innerText =
        "Waiting for your little forgiveness... ❤️";

    document.getElementById("forgiveButton").style.display = "inline-block";

    document.getElementById("forgiveComplete").classList.add("hidden");

    showPage("forgive");
}


function increaseLove() {

    if (progress >= 100) {
        return;
    }

    progress += 20;

    document.getElementById("progress").style.width =
        progress + "%";

    document.getElementById("percentage").innerText =
        progress + "%";

    const messageIndex = progress / 20 - 1;

    document.getElementById("loveMessage").innerText =
        forgivenessMessages[messageIndex];

    if (progress === 100) {

        document.getElementById("forgiveButton").style.display = "none";

        document.getElementById("forgiveComplete").classList.remove("hidden");

        for (let i = 0; i < 15; i++) {
            setTimeout(createHeart, i * 120);
        }
    }
}


/* ==================================
   OUR PHOTO MEMORIES
================================== */

// Put your photos in the images folder.
// Rename them photo1.jpg through photo29.jpg.

const memories = [
    "photo1.jpg",
    "photo2.jpg",
    "photo3.jpg",
    "photo4.jpg",
    "photo5.jpg",
    "photo6.jpg",
    "photo7.jpg",
    "photo8.jpg",
    "photo9.jpg",
    "photo10.jpg",

    "photo11.jpg",
    "photo12.jpg",
    "photo13.jpg",
    "photo14.jpg",
    "photo15.jpg",
    "photo16.jpg",
    "photo17.jpg",
    "photo18.jpg",
    "photo19.jpg",
    "photo20.jpg",

    "photo21.jpg",
    "photo22.jpg",
    "photo23.jpg",
    "photo24.jpg",
    "photo25.jpg",
    "photo26.jpg",
    "photo27.jpg",
    "photo28.jpg"
];


function createGallery(galleryId, startIndex) {

    const gallery = document.getElementById(galleryId);

    gallery.innerHTML = "";

    // Each chapter contains 10 photo spaces.

    for (let i = startIndex; i < startIndex + 10; i++) {

        const frame = document.createElement("div");

        frame.classList.add("photo-frame");

        if (memories[i]) {

            const img = document.createElement("img");

            img.src = "images/" + memories[i];

            img.alt = "Our beautiful memory " + (i + 1);

            img.loading = "lazy";

            img.onerror = function() {
                frame.innerHTML =
                    '<div class="empty-photo"><span>＋</span><p>Add your photo</p></div>';
            };

            frame.appendChild(img);

            const caption = document.createElement("p");

            caption.innerText = "Memory " + (i + 1) + " ❤️";

            frame.appendChild(caption);

        } else {

            frame.classList.add("empty-photo");

            frame.innerHTML = `
                <span>＋</span>
                <p>Our next memory</p>
            `;
        }

        gallery.appendChild(frame);
    }
}


// Three separate memory chapters.

createGallery("gallery1", 0);

createGallery("gallery2", 10);

createGallery("gallery3", 20);


/* ==================================
   NEW YEAR 2027 COUNTDOWN
================================== */

// India time: January 1, 2027, midnight.

const newYearDate =
    new Date("2027-01-01T00:00:00+05:30").getTime();


function updateCountdown() {

    const now = Date.now();

    const difference = newYearDate - now;

    if (difference <= 0) {

        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        document.getElementById("countdownMessage").innerText =
            "🎆 Happy New Year 2027, My Bubu! ❤️";

        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").innerText =
        String(days).padStart(2, "0");

    document.getElementById("hours").innerText =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").innerText =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").innerText =
        String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);


/* ==================================
   BACKGROUND MUSIC
================================== */

const music = document.getElementById("backgroundMusic");

const musicButton = document.getElementById("musicButton");


async function toggleMusic() {

    if (music.paused) {

        try {

            await music.play();

            musicButton.innerText = "⏸ Pause Our Song";

        } catch (error) {

            musicButton.innerText = "Check your music file 🎵";

            console.error("Music playback error:", error);
        }

    } else {

        music.pause();

        musicButton.innerText = "🎵 Play Our Song";
    }
}

// Memorie galary functions
// CLICK PHOTO TO ENLARGE
const photoPopup = document.createElement("div");

photoPopup.className = "photo-popup";
photoPopup.style.display = "none";

const popupImage = document.createElement("img");

photoPopup.appendChild(popupImage);
document.body.appendChild(photoPopup);

// Open clicked photo
document.addEventListener("click", function (event) {

    const clickedImage = event.target.closest(
        "#gallery1 img, #gallery2 img, #gallery3 img"
    );

    if (clickedImage) {
        popupImage.src = clickedImage.src;
        popupImage.alt = clickedImage.alt;
        photoPopup.style.display = "flex";
    }

});

// Close photo when clicked
photoPopup.addEventListener("click", function () {
    photoPopup.style.display = "none";
    popupImage.src = "";
});

// Close using Escape key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        photoPopup.style.display = "none";
        popupImage.src = "";
    }
});

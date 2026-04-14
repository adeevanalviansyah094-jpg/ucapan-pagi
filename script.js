document.addEventListener("DOMContentLoaded", function () {

    // ================= ELEMENT =================
    const typingEl = document.getElementById("typing");
    const suratEl = document.getElementById("suratText");
    const hariEl = document.getElementById("hari");
    const popup = document.getElementById("popup");
    const popupText = document.getElementById("popupText");
    const music = document.getElementById("bgMusic");
    const canvas = document.getElementById("hearts");
    const sidebar = document.getElementById("sidebar");

    if (!typingEl || !suratEl || !hariEl || !canvas) {
        console.error("❌ HTML belum lengkap!");
        return;
    }

    const ctx = canvas.getContext("2d");

    // ================= STATE =================
    let isPlaying = false;
    let suratStarted = false;

    // ================= TYPING =================
    const text = "Selamat Pagi Sayangku ❤️";
    let i = 0;

    function typingJudul() {
        if (i < text.length) {
            typingEl.innerHTML += text[i++];
            setTimeout(typingJudul, 70);
        }
    }
    typingJudul();

    // ================= SURAT =================
    const suratFull = "Aku bersyukur setiap hari karena kamu 💕 Kamu rumah terbaikku.";
    let j = 0;

    function typingSurat() {
        if (j < suratFull.length) {
            suratEl.innerHTML += suratFull[j++];
            setTimeout(typingSurat, 35);
        }
    }

    // ================= HARI + JAM REALTIME =================
    const startDate = new Date("2023-03-22");

    function updateHari() {
        const now = new Date();
        const diff = now - startDate;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        const time = now.toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });

        hariEl.innerHTML = `
            Kita sudah bersama selama <b>${days}</b> hari 💖<br>
            <small style="opacity:0.8">${time}</small>
        `;
    }

    updateHari();
    setInterval(updateHari, 1000);

    // ================= MUSIC FIX =================
    window.toggleMusic = function () {
        if (!music) return;

        music.volume = 0.5;

        if (isPlaying) {
            music.pause();
            isPlaying = false;
        } else {
            music.play()
                .then(() => isPlaying = true)
                .catch(() => alert("Klik sekali lagi untuk mulai musik 💖"));
        }
    };

    // ================= POPUP =================
    window.surprise = function () {
        if (!popup || !popupText) return;

        const textPopup =
            "Aku sayang kamu lebih dari segalanya 💖 Kamu adalah rumah tempat aku pulang 🥺";

        popup.classList.add("show");
        popupText.innerHTML = "";

        let k = 0;
        function type() {
            if (k < textPopup.length) {
                popupText.innerHTML += textPopup[k++];
                setTimeout(type, 25);
            }
        }
        type();

        for (let l = 0; l < 25; l++) {
            const love = document.createElement("div");
            love.className = "love";
            love.innerHTML = Math.random() > 0.5 ? "💖" : "✨";
            love.style.left = Math.random() * window.innerWidth + "px";
            love.style.top = window.innerHeight - 20 + "px";

            document.body.appendChild(love);
            setTimeout(() => love.remove(), 2500);
        }
    };

    window.closePopup = function () {
        popup?.classList.remove("show");
    };

    // ================= PAGE SYSTEM =================
    window.showPage = function (pageId) {
        const current = document.querySelector(".page.active");
        const next = document.getElementById(pageId);

        if (!next || current === next) return;

        if (current) {
            current.classList.remove("active");
            current.classList.add("exit");
        }

        setTimeout(() => {
            current?.classList.remove("exit");
            next.classList.add("active");

            if (pageId === "surat" && !suratStarted) {
                suratStarted = true;
                typingSurat();
            }
        }, 250);

        closeSidebar();
    };

    // ================= SIDEBAR =================
    const backdrop = document.createElement("div");
    backdrop.className = "sidebar-backdrop";
    document.body.appendChild(backdrop);

    function openSidebar() {
        sidebar?.classList.add("active");
        backdrop.classList.add("active");
    }

    function closeSidebar() {
        sidebar?.classList.remove("active");
        backdrop.classList.remove("active");
    }

    window.toggleSidebar = function () {
        sidebar?.classList.toggle("active");
        backdrop.classList.toggle("active");
    };

    backdrop.addEventListener("click", closeSidebar);

    // ================= HEART ANIMATION =================
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener("resize", () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    let hearts = Array.from({ length: 50 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 18 + 8,
        speed: Math.random() * 1 + 0.5
    }));

    function drawHeart(x, y, size) {
        ctx.fillStyle = "rgba(255,255,255,0.7)";
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.bezierCurveTo(x, y - size / 2, x - size, y - size / 2, x - size, y);
        ctx.bezierCurveTo(x - size, y + size / 2, x, y + size, x, y + size);
        ctx.bezierCurveTo(x, y + size, x + size, y + size / 2, x + size, y);
        ctx.bezierCurveTo(x + size, y - size / 2, x, y - size / 2, x, y);
        ctx.fill();
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        hearts.forEach(h => {
            drawHeart(h.x, h.y, h.size);
            h.y -= h.speed;

            if (h.y < 0) {
                h.y = canvas.height;
                h.x = Math.random() * canvas.width;
            }
        });

        requestAnimationFrame(animate);
    }

    animate();
});
/* ================= CONFIG ================= */

// 08 décembre 2025 = 01/01/0000
const baseDate = new Date(2025, 11, 8);

// Calendrier custom
const daysPerMonth = 100;
const monthsPerYear = 100;
const daysPerYear = daysPerMonth * monthsPerYear;

// Heure de référence pour le compteur
const referenceHour = 12;
const referenceMinute = 9;

/* ================= UPDATE ================= */

function updateClock() {
    const now = new Date();

    /* ===== CALENDRIER DÉCIMAL ===== */

    const diffMs = now - baseDate;
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    let remainingDays = totalDays;

    const year = Math.floor(remainingDays / daysPerYear);
    remainingDays %= daysPerYear;

    const month = Math.floor(remainingDays / daysPerMonth);
    remainingDays %= daysPerMonth;

    const day = remainingDays;

    const formattedDate =
        String(day + 1).padStart(3, '0') + "/" +     // 001 → 100
        String(month).padStart(3, '0') + "/" +  // 001 → 100
        String(year).padStart(4, '0');

    document.getElementById('date').textContent = formattedDate;

    /* ===== TEMPS ÉCOULÉ DEPUIS 12:09 ===== */

    const reference = new Date();
    reference.setHours(referenceHour);
    reference.setMinutes(referenceMinute);
    reference.setSeconds(0);
    reference.setMilliseconds(0);

    let diff = now - reference;

    if (diff < 0) {
        reference.setDate(reference.getDate() - 1);
        diff = now - reference;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const formattedTime =
        String(hours).padStart(2, '0') + ":" +
        String(minutes).padStart(2, '0') + ":" +
        String(seconds).padStart(2, '0');

    document.getElementById('time').textContent = formattedTime;
}

setInterval(updateClock, 1000);
updateClock();

/* ================= SCROLL CONTROL ================= */

const sections = document.querySelectorAll("article");
let currentIndex = 0;
let isScrolling = false;

function scrollToSection(index) {
    if (index < 0 || index >= sections.length) return;
    
    isScrolling = true;
    currentIndex = index;
    
    sections[currentIndex].scrollIntoView({
        behavior: "smooth"
    });
    
    setTimeout(() => {
        isScrolling = false;
    }, 800); // durée verrouillage
}

window.addEventListener("wheel", (e) => {
    if (isScrolling) return;
    
    if (e.deltaY > 0) {
        scrollToSection(currentIndex + 1);
    } else {
        scrollToSection(currentIndex - 1);
    }
});

/* ================= GOTO TOP ================= */

document.getElementById('goTop').addEventListener('click', () => {
    scrollToSection(0);
});
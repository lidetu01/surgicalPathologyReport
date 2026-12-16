
// =========================================
// ETHIOPIAN CALENDAR PICKER
// =========================================

const ethiopianMonthNames = [
    "Meskerem",
    "Tikimt",
    "Hidar",
    "Tahsas",
    "Tir",
    "Yekatit",
    "Megabit",
    "Miyazya",
    "Ginbot",
    "Sene",
    "Hamle",
    "Nehase",
    "Pagume"
];

const ethiopianWeekDays = [
    "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"
];

let calendarYear;
let calendarMonth;
let selectedEthiopianDate = null;

const ethiopianFormatter = new Intl.DateTimeFormat(
    "en-US-u-ca-ethiopic-nu-latn",
    {
        day: "numeric",
        month: "numeric",
        year: "numeric"
    }
);


// Convert Gregorian date into Ethiopian date parts

function getEthiopianParts(date) {

    const parts = ethiopianFormatter.formatToParts(date);

    return {
        day: Number(parts.find(p => p.type === "day").value),
        month: Number(parts.find(p => p.type === "month").value),
        year: Number(parts.find(p => p.type === "year").value)
    };
}


// Convert Gregorian ISO date to Ethiopian display

function updateEthiopianDateDisplay() {

    const hiddenInput = document.getElementById("reportDate");
    const displayInput = document.getElementById("reportDateDisplay");

    if (!hiddenInput || !displayInput || !hiddenInput.value) return;

    const [year, month, day] = hiddenInput.value.split("-").map(Number);

    const date = new Date(year, month - 1, day, 12);

    const eth = getEthiopianParts(date);

    displayInput.value =
        `${String(eth.day).padStart(2, "0")}/` +
        `${String(eth.month).padStart(2, "0")}/` +
        `${eth.year}`;
}


// Find the Gregorian date corresponding to an Ethiopian date

function findGregorianDate(year, month, day) {

    const start = new Date(year + 7, 0, 1, 12);
    const end = new Date(year + 8, 11, 31, 12);

    for (
        let date = new Date(start);
        date <= end;
        date.setDate(date.getDate() + 1)
    ) {

        const eth = getEthiopianParts(date);

        if (
            eth.year === year &&
            eth.month === month &&
            eth.day === day
        ) {
            return new Date(date);
        }
    }

    return null;
}


// Find all days in the selected Ethiopian month

function getEthiopianMonthDates(year, month) {

    const dates = [];

    const start = new Date(year + 7, 0, 1, 12);
    const end = new Date(year + 8, 11, 31, 12);

    for (
        let date = new Date(start);
        date <= end;
        date.setDate(date.getDate() + 1)
    ) {

        const eth = getEthiopianParts(date);

        if (eth.year === year && eth.month === month) {
            dates.push(new Date(date));
        }
    }

    return dates;
}


// Open calendar

function openEthiopianCalendar() {

    const hiddenInput = document.getElementById("reportDate");
    const calendar = document.getElementById("ethiopianCalendar");

    if (!calendar) return;

    let date;

    if (hiddenInput.value) {

        const [year, month, day] = hiddenInput.value.split("-").map(Number);
        date = new Date(year, month - 1, day, 12);

    } else {

        date = new Date();
    }

    const eth = getEthiopianParts(date);

    calendarYear = eth.year;
    calendarMonth = eth.month;

    selectedEthiopianDate = hiddenInput.value
        ? { year: eth.year, month: eth.month, day: eth.day }
        : null;

    renderEthiopianCalendar();

    calendar.hidden = false;

    const input = document.getElementById("reportDateDisplay");
    const rect = input.getBoundingClientRect();

    calendar.style.position = "fixed";

        // Measure the calendar after displaying it
        const calendarHeight = calendar.offsetHeight;
        const calendarWidth = calendar.offsetWidth;

        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;

        // Choose the position with enough available space
        let top;

        if (calendarHeight + 10 <= spaceBelow) {
            // Open below the date field
            top = rect.bottom + 5;
        } else if (calendarHeight + 10 <= spaceAbove) {
            // Open above the date field
            top = rect.top - calendarHeight - 5;
        } else {
            // Keep the calendar inside the visible screen
            top = Math.max(
                5,
                window.innerHeight - calendarHeight - 5
            );
        }

        // Keep the calendar inside the screen horizontally
        const left = Math.max(
            5,
            Math.min(rect.left, window.innerWidth - calendarWidth - 5)
        );

        calendar.style.top = `${top}px`;
        calendar.style.left = `${left}px`;
    }


// Display calendar

function renderEthiopianCalendar() {

    const calendar = document.getElementById("ethiopianCalendar");

    if (!calendar) return;

    const dates = getEthiopianMonthDates(calendarYear, calendarMonth);

    if (!dates.length) return;

    const firstDay = dates[0].getDay();

    let html = `
        <div class="ethiopian-calendar-header">

            <button type="button" onclick="changeEthiopianMonth(-1)">
                &#10094;
            </button>

            <div class="ethiopian-calendar-title">
                ${ethiopianMonthNames[calendarMonth - 1]} ${calendarYear}
            </div>

            <button type="button" onclick="changeEthiopianMonth(1)">
                &#10095;
            </button>

        </div>

        <div class="ethiopian-calendar-grid">
    `;

    ethiopianWeekDays.forEach(day => {

        html += `<div class="ethiopian-calendar-weekday">${day}</div>`;

    });

    for (let i = 0; i < firstDay; i++) {
        html += `<div></div>`;
    }

    dates.forEach(date => {

        const eth = getEthiopianParts(date);

            const todayEth = getEthiopianParts(new Date());

    const isToday =
        todayEth.year === eth.year &&
        todayEth.month === eth.month &&
        todayEth.day === eth.day;

        const isSelected =
            selectedEthiopianDate &&
            selectedEthiopianDate.year === eth.year &&
            selectedEthiopianDate.month === eth.month &&
            selectedEthiopianDate.day === eth.day;

        html += `
            <button
                type="button"
                class="${isSelected ? "selected" : ""} ${isToday ? "today" : ""}"
                onclick="selectEthiopianDate(${eth.year}, ${eth.month}, ${eth.day})"
            >
                ${eth.day}
            </button>
        `;

    });

    html += `</div>`;

    calendar.innerHTML = html;
}


// Previous and next month

function changeEthiopianMonth(direction) {

    calendarMonth += direction;

    if (calendarMonth > 13) {
        calendarMonth = 1;
        calendarYear++;
    }

    if (calendarMonth < 1) {
        calendarMonth = 13;
        calendarYear--;
    }

    renderEthiopianCalendar();
}


// Select an Ethiopian date

function selectEthiopianDate(year, month, day) {

    const date = findGregorianDate(year, month, day);

    if (!date) {
        alert("Unable to convert the selected Ethiopian date.");
        return;
    }

    const gregorianYear = date.getFullYear();
    const gregorianMonth = String(date.getMonth() + 1).padStart(2, "0");
    const gregorianDay = String(date.getDate()).padStart(2, "0");

    const hiddenInput = document.getElementById("reportDate");

    hiddenInput.value =
        `${gregorianYear}-${gregorianMonth}-${gregorianDay}`;

    selectedEthiopianDate = { year, month, day };

    updateEthiopianDateDisplay();

    hiddenInput.dispatchEvent(new Event("change", { bubbles: true }));

    document.getElementById("ethiopianCalendar").hidden = true;

    if (typeof updatePreview === "function") {
        updatePreview();
    }
}


// Initialize calendar

document.addEventListener("DOMContentLoaded", function() {

    const displayInput = document.getElementById("reportDateDisplay");
    const hiddenInput = document.getElementById("reportDate");
    const calendar = document.getElementById("ethiopianCalendar");

    if (!displayInput || !hiddenInput || !calendar) return;

    displayInput.addEventListener("click", openEthiopianCalendar);

    displayInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openEthiopianCalendar();
        }
    });

    document.addEventListener("click", function(event) {

        if (
            !calendar.contains(event.target) &&
            event.target !== displayInput
        ) {
            calendar.hidden = true;
        }

    });

    hiddenInput.addEventListener("change", updateEthiopianDateDisplay);

});

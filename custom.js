const hourSelect = document.getElementById("hour");
const minuteSelect = document.getElementById("minute");
const ampmSelect = document.getElementById("ampm");
const audioInput = document.getElementById("audioInput");
const currentTimeEl = document.getElementById("currentTime");

const setAlarmBtn = document.getElementById("setAlarmBtn");
const stopAlarmBtn = document.getElementById("stopAlarmBtn");

let alarmTime = null;
let alarmAudio = null;
let alarmActive = false;

/* 🔹 Populate Hour & Minute */
for (let i = 1; i <= 12; i++) {
  hourSelect.innerHTML += `<option value="${i}">${i}</option>`;
}

for (let i = 0; i < 60; i++) {
  minuteSelect.innerHTML += `<option value="${i}">
    ${i.toString().padStart(2, "0")}
  </option>`;
}

/* 🔹 Select Audio */
audioInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const url = URL.createObjectURL(file);
  alarmAudio = new Audio(url);
});

/* 🔹 Set Alarm */
setAlarmBtn.addEventListener("click", () => {
  const hour = hourSelect.value;
  const minute = minuteSelect.value;
  const ampm = ampmSelect.value;

  if (!hour || !minute || !alarmAudio) {
    alert("Please select time and audio");
    return;
  }

  alarmTime = `${hour}:${minute} ${ampm}`;
  alarmActive = true;
  alert("Alarm Set Successfully");
});

/* 🔹 Stop Alarm */
stopAlarmBtn.addEventListener("click", () => {
  if (alarmAudio) {
    alarmAudio.pause();
    alarmAudio.currentTime = 0;
  }
  alarmActive = false;
});

/* 🔹 Real Time Clock + Alarm Match */
setInterval(() => {
  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12 || 12;

  const currentTime = `${hours}:${minutes
    .toString()
    .padStart(2, "0")} ${ampm}`;

  currentTimeEl.textContent =
    `${hours}:${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")} ${ampm}`;

  if (alarmActive && alarmTime === currentTime && seconds === 0) {
    alarmAudio.loop = true;
    alarmAudio.play();
  }
}, 1000);

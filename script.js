/* ==========================
   DIGITAL CLOCK
========================== */
function updateClock() {
  const now = new Date();

  const time = now.toLocaleTimeString("en-GB");
  const date = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  document.getElementById("time").innerText = time;
  document.getElementById("date").innerText = date;
}

setInterval(updateClock, 1000);
updateClock();

/* ==========================
   NOTIFICATION PERMISSION
========================== */
if ("Notification" in window) {
  Notification.requestPermission();
}

function sendNotification(title, message) {
  if (Notification.permission === "granted") {
    new Notification(title, { body: message });
  }
}

/* ==========================
   AUDIO UNLOCK (IMPORTANT)
========================== */
const alarmSound = document.getElementById("alarmSound");
let audioUnlocked = false;

document.addEventListener("click", () => {
  if (!audioUnlocked) {
    alarmSound.play().then(() => {
      alarmSound.pause();
      alarmSound.currentTime = 0;
      audioUnlocked = true;
    }).catch(() => {});
  }
});

function playAlarmSound() {
  alarmSound.currentTime = 0;
  alarmSound.play();
}

/* ==========================
   ALARM
========================== */
let alarmInterval = null;

document.getElementById("setAlarm").onclick = () => {
  const alarmTime = document.getElementById("alarmTime").value;
  const status = document.getElementById("alarmStatus");

  if (!alarmTime) {
    status.innerText = "Please select a time";
    return;
  }

  status.innerText = `Alarm set for ${alarmTime}`;

  clearInterval(alarmInterval);

  alarmInterval = setInterval(() => {
    const now = new Date();
    const current =
      now.getHours().toString().padStart(2, "0") + ":" +
      now.getMinutes().toString().padStart(2, "0");

    if (current === alarmTime) {
      clearInterval(alarmInterval);
      playAlarmSound();
      sendNotification("Alarm ⏰", "Your alarm is ringing!");

      document.getElementById("alarmStatus").innerText = "Alarm Ringing...";
      
      setTimeout(() => {
        stopAlarmSound();
        resetAlarm();
      })
    }
  }, 1000);
};

/* ==========================
   TIMER
========================== */
let timerInterval = null;

document.getElementById("startTimer").onclick = () => {
  const hours = Number(document.getElementById("timeHours").value || 0);
  const minutes = Number(document.getElementById("timeMinutes").value || 0);
  const seconds = Number(document.getElementById("timeSeconds").value || 0);

  let totalSeconds = hours * 3600 + minutes * 60 + seconds;
  const display = document.getElementById("timerStatus");

  if (totalSeconds <= 0) {
    display.innerText = "Please select time to start the timer";
    return;
  }

  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    let h = Math.floor(totalSeconds / 3600);
    let m = Math.floor((totalSeconds % 3600) / 60);
    let s = totalSeconds % 60;

    display.innerText =
      `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;

    if (totalSeconds <= 0) {
      clearInterval(timerInterval);
      playAlarmSound();
      sendNotification("Timer Finished ⏳", "Your timer has completed");
    }

    setTimeout(() => {
        stopAlarmSound();
        resetTimer();
    },1000);
});
}


function resetAlarm() {
  document.getElementById("alarmTime").value = "";
  document.getElementById("alarmStatus").innerText = "";
  clearInterval(alarmInterval);
}

function resetTimer() {
  document.getElementById("timeHours").value = "";
  document.getElementById("timeMinutes").value = "";
  document.getElementById("timeSeconds").value = "";
  document.getElementById("timerStatus").innerText = "00:00:00";
  clearInterval(timerInterval);
}

function stopAlarmSound() {
  alarmSound.pause();
  alarmSound.currentTime = 0;
}
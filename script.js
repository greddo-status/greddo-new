document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");
  const darkModeBtn = document.getElementById("dark-mode-toggle");

  // ✅ Tab Switching
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tabContents.forEach(c => c.classList.remove("active"));

      tab.classList.add("active");
      const target = tab.getAttribute("data-tab");
      document.getElementById(target).classList.add("active");
    });
  });

  // ✅ Dark Mode Toggle
  darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    darkModeBtn.innerHTML = document.body.classList.contains("dark-mode")
      ? '<i class="fas fa-sun"></i>'
      : '<i class="fas fa-moon"></i>';
  });

  // ✅ Maintenance Schedule
  const maintenanceData = [
    { name: "GREDDO | Germany", days: ["Wednesday", "Friday"], time: "16:00", duration: 60 },
    { name: "GREDDO | England", days: ["Monday", "Saturday"], time: "16:00", duration: 60 },
    { name: "GREDDO | Service Center", days: ["Sunday"], time: "15:00", duration: 60 }
  ];

  const maintenanceContainer = document.getElementById("maintenance-list");

  function updateMaintenance() {
    const now = new Date();
    const nowDay = now.toLocaleString("en-US", { weekday: "long" });

    maintenanceContainer.innerHTML = "";
    maintenanceData.forEach(entry => {
      let status = "No Maintenance Today";
      let countdown = "";

      if (entry.days.includes(nowDay)) {
        const [hour, min] = entry.time.split(":");
        const startTime = new Date();
        startTime.setHours(hour, min, 0, 0);

        const endTime = new Date(startTime);
        endTime.setMinutes(startTime.getMinutes() + entry.duration);

        if (now < startTime) {
          status = "Starting Soon";
          countdown = getCountdown(startTime);
        } else if (now >= startTime && now <= endTime) {
          status = "In Progress";
          countdown = getCountdown(endTime);
        } else {
          status = "Completed";
        }
      }

      const maintenanceCard = `
        <div class="card">
          <h4>${entry.name}</h4>
          <p>Status: <strong>${status}</strong></p>
          ${countdown ? `<p>Countdown: ${countdown}</p>` : ""}
        </div>
      `;

      maintenanceContainer.innerHTML += maintenanceCard;

      const statusElement = document.querySelector(`[data-status="${entry.name}"]`);
      if (statusElement) {
        if (status === "In Progress") {
          statusElement.className = "status issue";
        } else if (status === "Completed") {
          statusElement.className = "status online";
        } else {
          statusElement.className = "status offline";
        }
      }
    });
  }

  function getCountdown(targetTime) {
    const now = new Date();
    const diff = targetTime - now;
    if (diff <= 0) return "00:00:00";
    const hours = String(Math.floor(diff / (1000 * 60 * 60))).padStart(2, "0");
    const minutes = String(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, "0");
    const seconds = String(Math.floor((diff % (1000 * 60)) / 1000)).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  }

  setInterval(updateMaintenance, 1000);
  updateMaintenance();

  // ✅ Shift Countdown
  const shiftElement = document.getElementById("shift-info");

  function updateShift() {
    const now = new Date();
    const startShift = new Date();
    const endShift = new Date();
    startShift.setHours(21, 0, 0, 0);
    endShift.setHours(22, 0, 0, 0);

    let status = "";
    let countdown = "";

    if (now < startShift) {
      status = "Starting Soon";
      countdown = getCountdown(startShift);
    } else if (now >= startShift && now < endShift) {
      status = "In Progress";
      countdown = getCountdown(endShift);
    } else {
      status = "Shift Ended";
      countdown = "";
    }

    shiftElement.innerHTML = `
      <div class="card">
        <h4>SHIFT | GREDDO | Germany</h4>
        <p>Status: <strong>${status}</strong></p>
        ${countdown ? `<p>Countdown: ${countdown}</p>` : ""}
      </div>
    `;
  }

  setInterval(updateShift, 1000);
  updateShift();
});







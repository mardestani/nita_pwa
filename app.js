
document.addEventListener("DOMContentLoaded", () => {
  const falType = document.getElementById("falType");
  const birthInputs = document.getElementById("birthInputs");
  const btn = document.getElementById("btnBismillah");
  const result = document.getElementById("result");

  falType.addEventListener("change", () => {
    birthInputs.style.display = falType.value === "fourLayer" ? "block" : "none";
  });

  btn.addEventListener("click", () => {
    let text = "";
    if (falType.value === "hafez") {
      text = "فال حافظ شما: امروز روز خوبی برای شروع است.";
    } else {
      const d = document.getElementById("day").value;
      const m = document.getElementById("month").value;
      const y = document.getElementById("year").value;
      text = `فال ۴ لایه (${d}/${m}/${y}): مسیرهای تازه‌ای پیش رویت باز می‌شود.`;
    }
    result.textContent = text;
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js");
  }
});

const counterValue = document.getElementById("counterValue");
const statusMessage = document.getElementById("statusMessage");
const countBadge = document.getElementById("countBadge");
const totalActions = document.getElementById("totalActions");
const lastChange = document.getElementById("lastChange");
const progressBar = document.getElementById("progressBar");
const goalNumber = document.getElementById("goalNumber");
const stepInput = document.getElementById("stepInput");

const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const doubleBtn = document.getElementById("doubleBtn");
const resetBtn = document.getElementById("resetBtn");

let count = 0;
let actionCount = 0;
const demoGoal = 10;

goalNumber.textContent = demoGoal;

function getStepValue() {
  const stepValue = Number(stepInput.value);

  if (stepValue < 1 || Number.isNaN(stepValue)) {
    stepInput.value = 1;
    return 1;
  }

  return stepValue;
}

function updateScreen(changeText) {
  const progressPercent = Math.min(Math.abs(count / demoGoal) * 100, 100);

  counterValue.textContent = count;
  totalActions.textContent = actionCount;
  lastChange.textContent = changeText;
  progressBar.style.width = `${progressPercent}%`;

  if (count > 0) {
    countBadge.textContent = "Positive";
    countBadge.className = "badge rounded-pill text-bg-success";
    statusMessage.textContent = "The demo counter is moving upward.";
  } else if (count < 0) {
    countBadge.textContent = "Negative";
    countBadge.className = "badge rounded-pill text-bg-warning";
    statusMessage.textContent = "The count is below zero. Useful for subtracting test clicks.";
  } else {
    countBadge.textContent = "Neutral";
    countBadge.className = "badge rounded-pill text-bg-secondary";
    statusMessage.textContent = "Back at zero and ready for the next session.";
  }
}

increaseBtn.addEventListener("click", function () {
  const step = getStepValue();
  count = count + step;
  actionCount = actionCount + 1;
  updateScreen(`+${step}`);
});

decreaseBtn.addEventListener("click", function () {
  const step = getStepValue();
  count = count - step;
  actionCount = actionCount + 1;
  updateScreen(`-${step}`);
});

doubleBtn.addEventListener("click", function () {
  count = count * 2;
  actionCount = actionCount + 1;
  updateScreen("x2");
});

resetBtn.addEventListener("click", function () {
  count = 0;
  actionCount = 0;
  updateScreen("Reset");
});

updateScreen("None");

var gameData = {
    points: 0, 
    pointsPerClick: 1, 
    pointsPerClickCost: 50, 
    pointsPerSecond: 0, 
    pointsPerSecondLevel: 0,
    pointsPerSecondCost: 150,
    upgrades: {
        moreAutoPoints: {
            moreAutoPointsCost: 750,
            moreAutoPointsLevel: 0
        }
    },
    timePlayed: 0,
    compactize: {
        compactizeAmounts: 0,
        compactPoints: 0

    }
};

function getPointsPerSecondIncrease() {
    return Math.pow(2, gameData.upgrades.moreAutoPoints.moreAutoPointsLevel);
}

function updateUI() {
    const pointsPerSecondIncrease = getPointsPerSecondIncrease();
    document.getElementById("points").innerHTML = Math.floor(gameData.points) + " Points";
    document.getElementById("pointsPerSecond").innerHTML = gameData.pointsPerSecond + " pps";
    document.getElementById("timePlayed").innerHTML = gameData.timePlayed;
    document.getElementById("buyPointsPerClick").innerHTML = "More Points (Amount: " + gameData.pointsPerClick + ") Cost: " + Math.floor(gameData.pointsPerClickCost) + " Points";
    document.getElementById("buyPointsPerSecond").innerHTML = "Auto Points (Amount: " + gameData.pointsPerSecondLevel + ", +" + pointsPerSecondIncrease + " pps) Cost: " + Math.floor(gameData.pointsPerSecondCost) + " Points";
    document.getElementById("buyMoreAutoPoints").innerHTML = "More Auto Points " + gameData.upgrades.moreAutoPoints.moreAutoPointsLevel + ", (Auto Points adds +" + pointsPerSecondIncrease + " pps), Cost: " + Math.floor(gameData.upgrades.moreAutoPoints.moreAutoPointsCost) + " Points";
    document.getElementById("pointsPerClick").innerHTML = gameData.pointsPerClick + " ppc";
}

function getPoints() {
    gameData.points += gameData.pointsPerClick;
    updateUI();
}

function buyPointsPerClick() {
    if (gameData.points >= gameData.pointsPerClickCost) {
        gameData.points -= gameData.pointsPerClickCost;
        gameData.pointsPerClick += 1;
        gameData.pointsPerClickCost *= 2;
        gameData.pointsPerClickCost -= Math.floor(gameData.pointsPerClickCost / 4);
        updateUI();
    }
}

function buyPointsPerSecond() {
    if (gameData.points >= gameData.pointsPerSecondCost) {
        const pointsPerSecondIncrease = getPointsPerSecondIncrease();
        gameData.points -= gameData.pointsPerSecondCost;
        gameData.pointsPerSecond += pointsPerSecondIncrease;
        gameData.pointsPerSecondLevel += pointsPerSecondIncrease;
        gameData.pointsPerSecondCost *= 2;
        gameData.pointsPerSecondCost -= Math.floor(gameData.pointsPerSecondCost / 3);
        updateUI();
    }
}

function buyMoreAutoPoints() {
    if (gameData.points >= gameData.upgrades.moreAutoPoints.moreAutoPointsCost) {
        gameData.points -= gameData.upgrades.moreAutoPoints.moreAutoPointsCost;
        gameData.upgrades.moreAutoPoints.moreAutoPointsLevel += 1;
        gameData.upgrades.moreAutoPoints.moreAutoPointsCost *= 3;
        gameData.pointsPerSecond *= 2;
        updateUI();
    }
}

// --- SAVE & LOAD SYSTEM ---

function saveGame() {
    localStorage.setItem("pointmanSave", JSON.stringify(gameData));
    const saveBtn = document.getElementById("savegame");
    saveBtn.innerHTML = "Game Saved!";
    setTimeout(() => {
        saveBtn.innerHTML = "Save Game";
    }, 1500);
}

var mainGameLoop = window.setInterval(function() {
    if (gameData.pointsPerSecond > 0) {
        gameData.points += gameData.pointsPerSecond;
        updateUI();
    }
    gameData.timePlayed += 1;
    updateUI();
}, 1000);

var saveGameLoop = window.setInterval(function() {
    saveGame();
}, 15000);

var savegame = JSON.parse(localStorage.getItem("pointmanSave"));
if (savegame !== null) {
    gameData = {
        ...gameData,
        ...savegame,
        upgrades: {
            ...gameData.upgrades,
            ...(savegame.upgrades || {}),
            moreAutoPoints: {
                ...gameData.upgrades.moreAutoPoints,
                ...((savegame.upgrades && savegame.upgrades.moreAutoPoints) || {})
            }
        }
    };
    updateUI();
}

function deleteSave() {
    if (confirm("Are you sure you want to delete your save? All progress will be lost!")) {
        localStorage.removeItem("pointmanSave");
        location.reload();
    }
}

function tab(tab) {
  // hide all your tabs, then show the one the user selected.
  document.getElementById("mainMenu").style.display = "none"
  document.getElementById("compactizeMenu").style.display = "none"
  document.getElementById(tab).style.display = "inline-block"
}
// go to a tab for the first time, so not all show
tab("mainMenu")

// COMPACTIZE PRESTIGE

function compactizePrestige() {
    if (gameData.points >= 1000000) {
        let pointsPerSecond = 0, pointsPerClick = 0;
        gameData.compactize.compactizeAmounts += 1;
        gameData.compactize.compactPoints += 1;
    }
    updateUI();
}

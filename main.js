const COMPACTIZE_THRESHOLD = 1_000_000;

var gameData = {
    points: 0, 
    pointsPerClick: 1, 
    pointsPerClickCost: 50, 
    pointsPerClickLevel: 0,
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
    timePlayedCompactize: 0,
    compactize: {
        compactizeAmounts: 0,
        compactPoints: 0,
        temporalRadiationLevel: 0,
        temporalRadiationDynamic: false,
        multiclickLevel: 0,
        temporalCompactionLevel: 0,
    }
}

function getPointsPerSecondIncrease() {
    return Math.pow(2, gameData.upgrades.moreAutoPoints.moreAutoPointsLevel);
}

function getTemporalRadiationMultiplier() {
    return Math.max(1, Math.floor(Math.pow(gameData.timePlayed / 120, 0.15) * 100) / 100);
}

function getMulticlickMultiplier() {
    return Math.max(1, Math.round(Math.pow(gameData.compactize.compactizeAmounts, 0.85)));
}

function getPointsPerClickUpgradeGain() {
    return gameData.compactize.multiclickLevel > 0 ? getMulticlickMultiplier() : 1;
}

function getTemporalCompactionMultiplier() {
    return Math.max(1, Math.floor(Math.pow((gameData.timePlayedCompactize / 60 / 4), 0.25) * 100) / 100);
}

function getEffectivePointsPerSecond() {
    const temporalRadiationMultiplier = gameData.compactize.temporalRadiationLevel > 0
        ? getTemporalRadiationMultiplier()
        : 1;
    const temporalCompactionMultiplier = gameData.compactize.temporalCompactionLevel > 0
        ? getTemporalCompactionMultiplier()
        : 1;
    return gameData.pointsPerSecond * temporalRadiationMultiplier * temporalCompactionMultiplier;
}

function updateUI() {
    gameData.points = Math.min(gameData.points, COMPACTIZE_THRESHOLD);
    const reachedCompactizeThreshold = gameData.points >= COMPACTIZE_THRESHOLD;
    const pointsPerSecondIncrease = getPointsPerSecondIncrease();
    const pointsDisplay = document.getElementById("points");
    const compactizeButton = document.getElementById("compactizeButton");
    pointsDisplay.hidden = reachedCompactizeThreshold;
    compactizeButton.hidden = !reachedCompactizeThreshold;
    document.getElementById("compactizeNavButton").hidden = gameData.compactize.compactizeAmounts < 1;
    compactizeButton.innerHTML = "Compactize for +1 Compact Point";
    document.getElementById("compactPoints").innerHTML = gameData.compactize.compactPoints + " Compact Points";
    pointsDisplay.innerHTML = Math.floor(gameData.points) + " Points";
    document.getElementById("pointsPerSecond").innerHTML = Math.floor(getEffectivePointsPerSecond()) + " pps";
    document.getElementById("timePlayed").innerHTML = gameData.timePlayed;
    document.getElementById("getPoints").disabled = reachedCompactizeThreshold;
    document.getElementById("buyPointsPerClick").disabled = reachedCompactizeThreshold;
    document.getElementById("buyPointsPerSecond").disabled = reachedCompactizeThreshold;
    document.getElementById("buyMoreAutoPoints").disabled = reachedCompactizeThreshold;
    document.getElementById("buyPointsPerClick").innerHTML = "More Points (Amount: " + gameData.pointsPerClickLevel + ") Cost: " + Math.floor(gameData.pointsPerClickCost) + " Points";
    document.getElementById("buyPointsPerSecond").innerHTML = "Auto Points (Amount: " + gameData.pointsPerSecondLevel + ", +" + pointsPerSecondIncrease + " pps) Cost: " + Math.floor(gameData.pointsPerSecondCost) + " Points";
    document.getElementById("buyMoreAutoPoints").innerHTML = "More Auto Points " + gameData.upgrades.moreAutoPoints.moreAutoPointsLevel + ", (Auto Points adds +" + pointsPerSecondIncrease + " pps), Cost: " + Math.floor(gameData.upgrades.moreAutoPoints.moreAutoPointsCost) + " Points";
    document.getElementById("pointsPerClick").innerHTML = gameData.pointsPerClick + " ppc";
    const temporalRadiationLevel = gameData.compactize.temporalRadiationLevel;
    const temporalRadiationButton = document.getElementById("buyTemporalRadiation");
    const temporalRadiationDisabled = temporalRadiationLevel > 0 || gameData.compactize.compactPoints < 1 || gameData.pointsPerSecond <= 0;
    temporalRadiationButton.disabled = temporalRadiationDisabled;
    temporalRadiationButton.innerHTML = "Temporal Radiation (Cost: 1 Compact Point) - Time played increases your pps. Currently: " + getTemporalRadiationMultiplier() + "x" + (temporalRadiationLevel > 0 ? " (BOUGHT)" : gameData.pointsPerSecond <= 0 ? " (Buy Auto Points first)" : "");
    const multiclickLevel = gameData.compactize.multiclickLevel;
    const multiclickButton = document.getElementById("buyMulticlick");
    const multiclickDisabled = multiclickLevel > 0 || gameData.compactize.compactPoints < 2 || gameData.pointsPerClick <= 0;
    multiclickButton.disabled = multiclickDisabled;
    multiclickButton.innerHTML = "Multiclick (Cost: 2 Compact Points) - Compactizations increase ppc. Currently: " + getMulticlickMultiplier() + "x" + (multiclickLevel > 0 ? " (BOUGHT)" : gameData.compactize.compactPoints < 2 ? " (Need 2 Compact Points)" : gameData.pointsPerClick <= 0 ? " (Buy More Points first)" : "");
    const temporalCompactionLevel = gameData.compactize.temporalCompactionLevel;
    const temporalCompactionButton = document.getElementById("buyTemporalCompaction");
    const temporalCompactionDisabled = temporalCompactionLevel > 0 || gameData.compactize.compactPoints < 5 || gameData.pointsPerSecond <= 0;
    temporalCompactionButton.disabled = temporalCompactionDisabled;
    temporalCompactionButton.innerHTML = "Temporal Compaction (Cost: 5 Compact Points) - Time in current compactization run increases pps. Currently: " + getTemporalCompactionMultiplier() + "x" + (temporalCompactionLevel > 0 ? " (BOUGHT)" : gameData.compactize.compactPoints < 5 ? " (Need 5 Compact Points)" : gameData.pointsPerSecond <= 0 ? " (Buy Auto Points First)" : "");
}

function getPoints() {
    if (gameData.points < COMPACTIZE_THRESHOLD) {
        gameData.points = Math.min(COMPACTIZE_THRESHOLD, gameData.points + gameData.pointsPerClick);
    }
    updateUI();
}

function buyPointsPerClick() {
    if (gameData.points < COMPACTIZE_THRESHOLD && gameData.points >= gameData.pointsPerClickCost) {
        gameData.points -= gameData.pointsPerClickCost;
        gameData.pointsPerClick += getPointsPerClickUpgradeGain();
        gameData.pointsPerClickCost *= 2;
        gameData.pointsPerClickCost -= Math.floor(gameData.pointsPerClickCost / 4);
        gameData.pointsPerClickLevel += 1;
        updateUI();
    }
}

function buyPointsPerSecond() {
    if (gameData.points < COMPACTIZE_THRESHOLD && gameData.points >= gameData.pointsPerSecondCost) {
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
    if (gameData.points < COMPACTIZE_THRESHOLD && gameData.points >= gameData.upgrades.moreAutoPoints.moreAutoPointsCost) {
        gameData.points -= gameData.upgrades.moreAutoPoints.moreAutoPointsCost;
        gameData.upgrades.moreAutoPoints.moreAutoPointsLevel += 1;
        gameData.upgrades.moreAutoPoints.moreAutoPointsCost *= 3;
        gameData.pointsPerSecond *= 2;
        updateUI();
    }
}

// COMPACT UPGRADES
function buyTemporalRadiation() {
    if (gameData.compactize.compactPoints >= 1 && gameData.compactize.temporalRadiationLevel === 0 && gameData.pointsPerSecond > 0) {
        gameData.compactize.compactPoints -= 1;
        gameData.compactize.temporalRadiationLevel = 1;
        gameData.compactize.temporalRadiationDynamic = true;
    }
    updateUI();
}

function buyMulticlick() {
    if (gameData.compactize.compactPoints >= 2 && gameData.compactize.multiclickLevel === 0 && gameData.pointsPerClick > 0) {
        gameData.compactize.compactPoints -= 2;
        gameData.pointsPerClick *= getMulticlickMultiplier();
        gameData.compactize.multiclickLevel = 1;
    }
    updateUI();
}

function buyTemporalCompaction() {
    if (gameData.compactize.compactPoints >= 5 && gameData.compactize.temporalCompactionLevel === 0 && gameData.pointsPerSecond > 0) {
        gameData.compactize.compactPoints -= 5;
        gameData.compactize.temporalCompactionLevel = 1;
    }
    updateUI();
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
    if (gameData.points < COMPACTIZE_THRESHOLD) {
        gameData.timePlayed += 1;
        gameData.timePlayedCompactize += 1;
    }
    updateUI();
}, 1000);

var fastGameLoop = window.setInterval(function() {
    if (gameData.points < COMPACTIZE_THRESHOLD && gameData.pointsPerSecond > 0) {
        gameData.points = Math.min(
            COMPACTIZE_THRESHOLD,
            gameData.points + getEffectivePointsPerSecond() / 30
        );
        updateUI();
    }
}, 1000 / 30);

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
        },
        compactize: {
            ...gameData.compactize,
            ...(savegame.compactize || {})
        }
    };
    if (gameData.compactize.temporalRadiationLevel > 0 && !gameData.compactize.temporalRadiationDynamic) {
        if (gameData.pointsPerSecond > 0) {
            gameData.pointsPerSecond /= getTemporalRadiationMultiplier();
        }
        gameData.compactize.temporalRadiationDynamic = true;
    }
    updateUI();
}

function deleteSave() {
    if (confirm("Are you sure you want to delete your save? All progress will be lost!")) {
        localStorage.removeItem("pointmanSave");
        location.reload();
    }
}

function tab(menuId) {
    const selectedMenu = document.getElementById(menuId);
    if (!selectedMenu) return;

    document.querySelectorAll(".menu").forEach(menu => {
        menu.style.display = menu === selectedMenu ? "block" : "none";
    });
}
if (document.getElementById("mainMenu")) tab("mainMenu");

function compactize() {
    if (gameData.points >= COMPACTIZE_THRESHOLD) {
        gameData.compactize.compactizeAmounts += 1;
        gameData.compactize.compactPoints += 1;
        gameData.points = 0;
        gameData.pointsPerClick = 1;
        gameData.pointsPerClickCost = 50;
        gameData.pointsPerClickLevel = 0;
        gameData.pointsPerSecond = 0;
        gameData.pointsPerSecondLevel = 0;
        gameData.pointsPerSecondCost = 150;
        if (gameData.compactize.multiclickLevel > 0) {
            gameData.pointsPerClick *= getMulticlickMultiplier();
        }
        gameData.upgrades.moreAutoPoints.moreAutoPointsCost = 750;
        gameData.upgrades.moreAutoPoints.moreAutoPointsLevel = 0;
        gameData.timePlayedCompactize = 0;
        updateUI();
        saveGame();
    }
}

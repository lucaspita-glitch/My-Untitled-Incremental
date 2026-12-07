var gameData = {
    points: 0, 
    pointsPerClick: 1, 
    pointsPerClickCost: 50, 
    pointsPerSecond: 0, 
    pointsPerSecondCost: 150,
    upgrades: {
        moreAutoPoints: {
            moreAutoPointsCost: 750,
            moreAutoPointsLevel: 0
        }
    }
};

function updateUI() {
    document.getElementById("points").innerHTML = Math.floor(gameData.points) + " Points";
    document.getElementById("pointsPerSecond").innerHTML = gameData.pointsPerSecond + " pps";
    document.getElementById("buyPointsPerClick").innerHTML = "More Points (lvl " + gameData.pointsPerClick + ") Cost: " + Math.floor(gameData.pointsPerClickCost) + " Points";
    document.getElementById("buyPointsPerSecond").innerHTML = "Auto Points (lvl " + gameData.pointsPerSecond + ") Cost: " + Math.floor(gameData.pointsPerSecondCost) + " Points";
    document.getElementById("buyMoreAutoPoints").innerHTML = "More Auto Points (lvl " + gameData.upgrades.moreAutoPoints.moreAutoPointsLevel + ") Cost: " + Math.floor(gameData.upgrades.moreAutoPoints.moreAutoPointsCost) + " Points";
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
        gameData.points -= gameData.pointsPerSecondCost;
        gameData.pointsPerSecond += 1;
        gameData.pointsPerSecondCost *= 2;
        gameData.pointsPerSecondCost -= Math.floor(gameData.pointsPerSecondCost / 3);
        updateUI();
    }
}

function buyMoreAutoPoints() {
    if (gameData.points >= gameData.upgrades.moreAutoPoints.moreAutoPointsCost) {
        gameData.points -= gameData.upgrades.moreAutoPoints.moreAutoPointsCost;
        gameData.pointsPerSecond *= 2;
        gameData.upgrades.moreAutoPoints.moreAutoPointsLevel += 1;
        gameData.upgrades.moreAutoPoints.moreAutoPointsCost *= 2;
        updateUI();
    }
}

// --- SAVE & LOAD SYSTEM ---

function saveGame() {
    localStorage.setItem("pointmanSave", JSON.stringify(gameData));
    
    // Give the player visual confirmation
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
}, 1000);

// Autosave every 15 seconds
var saveGameLoop = window.setInterval(function() {
    saveGame();
}, 15000);

// Load saved game on startup
var savegame = JSON.parse(localStorage.getItem("pointmanSave"));
if (savegame !== null) {
    gameData = savegame;
    updateUI();
}

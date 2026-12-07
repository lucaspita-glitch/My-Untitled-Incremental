var gameData = {
    points: 0, 
    pointsPerClick: 1, 
    pointsPerClickCost: 50, 
    pointsPerSecond: 0, 
    pointsPerSecondCost: 150
};

function getPoints() {
    gameData.points += gameData.pointsPerClick;
    document.getElementById("points").innerHTML = gameData.points + " Points";
}

function buyPointsPerClick() {
    if (gameData.points >= gameData.pointsPerClickCost) {
        gameData.points -= gameData.pointsPerClickCost;
        gameData.pointsPerClick += 1;
        gameData.pointsPerClickCost *= 2;
        gameData.pointsPerClickCost -= Math.floor(gameData.pointsPerClickCost / 4);
        document.getElementById("points").innerHTML = gameData.points + " Points";
        document.getElementById("buyPointsPerClick").innerHTML = "More Points (lvl " + gameData.pointsPerClick + ") Cost: " + Math.floor(gameData.pointsPerClickCost) + " Points";
    }
}

function buyPointsPerSecond() {
    if (gameData.points >= gameData.pointsPerSecondCost) {
        gameData.points -= gameData.pointsPerSecondCost;
        gameData.pointsPerSecond += 1;
        gameData.pointsPerSecondCost *= 2;
        gameData.pointsPerSecondCost -= Math.floor(gameData.pointsPerSecondCost / 3);
        document.getElementById("points").innerHTML = gameData.points + " Points";
        document.getElementById("pointsPerSecond").innerHTML = gameData.pointsPerSecond + " pps";
        document.getElementById("buyPointsPerSecond").innerHTML = "More Auto Points (lvl " + gameData.pointsPerSecond + ") Cost: " + Math.floor(gameData.pointsPerSecondCost) + " Points";
    }
}

var mainGameLoop = window.setInterval(function() {
    if (gameData.pointsPerSecond > 0) {
        gameData.points += gameData.pointsPerSecond;
        document.getElementById("points").innerHTML = gameData.points + " Points";
    }
}, 1000);

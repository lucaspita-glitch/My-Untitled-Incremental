var gameData = {
    points: 0, 
    pointsPerClick: 1, 
    pointsPerClickCost: 50
};

function getPoints() {
    gameData.points += gameData.pointsPerClick;
    document.getElementById("points").innerHTML = gameData.points + " Points";
}

function buyPointsPerClick() {
    if (gameData.points >= gameData.pointsPerClickCost) {
        gameData.points -= gameData.pointsPerClickCost;
        gameData.pointsPerClick += 1;
        gameData.pointsPerClickCost *= 1.5;
        document.getElementById("points").innerHTML = gameData.points + " Points";
        document.getElementById("buyPointsPerClick").innerHTML = "More Points (lvl " + gameData.pointsPerClick + ") Cost: " + Math.floor(gameData.pointsPerClickCost) + " Points";
    }
}

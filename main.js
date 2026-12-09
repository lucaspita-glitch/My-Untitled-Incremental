<!DOCTYPE html>
<html>
    <head>
        <title>Pointman</title>
        <link rel="stylesheet" href="style.css"></link>
    </head>
    <body>
        <h1>Pointman</h1>
        <h4 id="points">0 Points</h4>
        <p class="stacked-txt" id="pointsPerClick">0 ppc</p>
        <p class="stacked-txt" id="pointsPerSecond">0 pps</p>
        
        <div id="navigateButtons" class="navigation-buttons-main">
        </div>

        <button onclick="getPoints()">click me for points plox</button>
        <button onclick="buyPointsPerClick()" id="buyPointsPerClick">More Points (Amount: 1) Cost: 50 Points</button>
        <button onclick="buyPointsPerSecond()" id="buyPointsPerSecond">Auto Points (Amount: 0, +1 pps) Cost: 150 Points</button>

        <p>Upgrades: </p>
        <button class="stacked-btn" id="buyMoreAutoPoints" onclick="buyMoreAutoPoints()">More Auto Points 1(Auto Points adds +1 pps), Cost: 750 Points</button>

        <p>Time Played: <span id="timePlayed">0</span> seconds</p>
        <p class="corner-text">v1.0.3.1 Made by <i>Lucas Pita</i></p>

        <button class="btm-right-corner-text" id="savegame" onclick="saveGame()">Save Game</button>
        <button class="btm-right-corner-text-but-a-little-higher" id="deletegame" onclick="deleteSave()">Delete Save</button>
        <img class="btm-left-corner-text" src="https://file.garden/amsE2BZRVSxwAnnZ/nutmeg.png" width="30"></img>
        <script src="main.js" charset="utf-8" type="text/javascript"></script>
    </body>
</html>

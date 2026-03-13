// Add event listener to the form
document.getElementById("lineupForm").addEventListener("submit", myLineUp);

function myLineUp(event) {
    event.preventDefault(); 

    let status = document.querySelector('input[name="status"]:checked').value;

    let date = document.getElementById("gameDate").value;

    let players = [];
    document.querySelectorAll('input[name="players"]:checked').forEach(function(player){
        players.push(player.value);
    });

    // Print data to console
    console.log("Status:", status);
    console.log("Date:", date);
    console.log("Players:", players);

    let result = "Status: " + status +
                 " | Date: " + date +
                 " | Players: " + players.join(", ");

    // Display on the web page
    document.getElementById("result").textContent = result;
}
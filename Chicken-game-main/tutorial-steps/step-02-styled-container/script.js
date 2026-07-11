// Step 2: Show the styled game container

const playButton = document.getElementById('playButton');
const startPrompt = document.getElementById('startPrompt');
const gameContainer = document.getElementById('gameContainer');

playButton.addEventListener('click', function() {
    startPrompt.style.display = 'none';
    gameContainer.classList.remove('hidden');
    alert('Beautiful! Notice the sky (blue) and ground (green) gradient. Next we\'ll add the player!');
});

// Step 1: Basic structure - just show a message when play is clicked

const playButton = document.getElementById('playButton');
const startPrompt = document.getElementById('startPrompt');
const gameContainer = document.getElementById('gameContainer');

playButton.addEventListener('click', function() {
    alert('Welcome! In the next steps, we will build the game!');
    startPrompt.style.display = 'none';
    gameContainer.classList.remove('hidden');
});

/**
 * Number Guessing Game (1 - 50)
 * Adapted from C Game Logic (main.c) to Pure Vanilla Web Application
 */

// =============================================================================
// Constants & Configuration
// =============================================================================
const MIN_NUMBER = 1;
const MAX_NUMBER = 50;
const MAX_ATTEMPTS = 5;

// =============================================================================
// DOM Element References
// =============================================================================
const guessForm = document.getElementById('guess-form');
const guessInput = document.getElementById('guess-input');
const guessBtn = document.getElementById('guess-btn');
const attemptsLeftEl = document.getElementById('attempts-left');
const feedbackBox = document.getElementById('feedback-message');
const feedbackIcon = document.getElementById('feedback-icon');
const feedbackText = document.getElementById('feedback-text');
const historySection = document.getElementById('history-section');
const guessHistoryEl = document.getElementById('guess-history');
const playAgainBtn = document.getElementById('play-again-btn');

// =============================================================================
// Game State
// =============================================================================
let randomNumber = 0;
let attemptsLeft = MAX_ATTEMPTS;
let attemptsUsed = 0;
let isGameOver = false;
let guessHistory = [];

// =============================================================================
// Game Initialization & Reset
// =============================================================================

/**
 * Initializes or resets the game to its starting state
 */
function initGame() {
  // Generate random integer between MIN_NUMBER (1) and MAX_NUMBER (50)
  // Matching: randomNumber = (rand() % MAX_NUMBER) + MIN_NUMBER;
  randomNumber = Math.floor(Math.random() * (MAX_NUMBER - MIN_NUMBER + 1)) + MIN_NUMBER;
  attemptsLeft = MAX_ATTEMPTS;
  attemptsUsed = 0;
  isGameOver = false;
  guessHistory = [];

  // Reset UI components
  updateAttemptsDisplay();
  
  guessInput.value = '';
  guessInput.disabled = false;
  guessBtn.disabled = false;

  historySection.classList.add('hidden');
  guessHistoryEl.innerHTML = '';

  playAgainBtn.classList.add('hidden');

  setFeedback(
    '💡',
    'Enter your first guess above to begin playing!',
    'default'
  );

  // Focus input field for immediate playability
  guessInput.focus();

  // Log in development console for testing transparency
  console.log(`[Game Initialized] Secret target number: ${randomNumber}`);
}

// =============================================================================
// Input Validation
// =============================================================================

/**
 * Validates the raw input value against game rules
 * @param {string} rawValue - The value from the input element
 * @returns {{ isValid: boolean, error?: string, parsedValue?: number }}
 */
function validateGuessInput(rawValue) {
  const trimmed = rawValue.trim();

  // Check for empty input
  if (trimmed === '') {
    return {
      isValid: false,
      error: `Please enter a number between ${MIN_NUMBER} and ${MAX_NUMBER}.`
    };
  }

  // Check for non-numeric or invalid decimal strings
  const parsed = Number(trimmed);
  if (isNaN(parsed)) {
    return {
      isValid: false,
      error: 'Invalid input. Please enter a valid number.'
    };
  }

  // Check for whole integer (no decimals allowed)
  if (!Number.isInteger(parsed)) {
    return {
      isValid: false,
      error: 'Please enter a whole integer number (no decimals).'
    };
  }

  // Check range boundaries (1 to 100)
  if (parsed < MIN_NUMBER || parsed > MAX_NUMBER) {
    return {
      isValid: false,
      error: `Number must be between ${MIN_NUMBER} and ${MAX_NUMBER}.`
    };
  }

  return {
    isValid: true,
    parsedValue: parsed
  };
}

// =============================================================================
// Game Logic & Feedback
// =============================================================================

/**
 * Updates feedback message box styling and content
 * @param {string} icon - Emoji or icon symbol
 * @param {string} message - Feedback description text
 * @param {'default'|'low'|'high'|'win'|'lose'|'error'} stateClass - Style modifier
 */
function setFeedback(icon, message, stateClass) {
  feedbackIcon.textContent = icon;
  feedbackText.textContent = message;

  // Clear existing state classes
  feedbackBox.className = 'feedback-box';
  if (stateClass && stateClass !== 'default') {
    feedbackBox.classList.add(`state-${stateClass}`);
  }
}

/**
 * Updates attempts remaining display and visual urgency styling
 */
function updateAttemptsDisplay() {
  attemptsLeftEl.textContent = attemptsLeft;

  attemptsLeftEl.classList.remove('warning', 'danger');
  if (attemptsLeft === 2) {
    attemptsLeftEl.classList.add('warning');
  } else if (attemptsLeft === 1) {
    attemptsLeftEl.classList.add('danger');
  }
}

/**
 * Adds a guess badge into the history list
 * @param {number} guess - The guessed number
 * @param {'low'|'high'|'win'} type - Comparison result
 */
function addGuessToHistory(guess, type) {
  historySection.classList.remove('hidden');

  const pill = document.createElement('span');
  pill.className = `history-pill pill-${type}`;

  let indicator = '';
  if (type === 'low') indicator = '📈';
  else if (type === 'high') indicator = '📉';
  else if (type === 'win') indicator = '🎯';

  pill.textContent = `${guess} ${indicator}`;
  guessHistoryEl.appendChild(pill);
}

/**
 * Triggers a shake animation on an element
 * @param {HTMLElement} element - DOM element to animate
 */
function triggerShake(element) {
  element.classList.remove('shake');
  // Trigger reflow to restart CSS animation
  void element.offsetWidth;
  element.classList.add('shake');
}

/**
 * Handles processing of a player's guess
 */
function handleGuess() {
  if (isGameOver) return;

  const rawValue = guessInput.value;
  const validation = validateGuessInput(rawValue);

  // If input is invalid, notify user without deducting an attempt
  if (!validation.isValid) {
    setFeedback('⚠️', validation.error, 'error');
    triggerShake(guessInput);
    guessInput.focus();
    return;
  }

  const guess = validation.parsedValue;
  attemptsUsed++;
  attemptsLeft--;

  updateAttemptsDisplay();

  // Evaluate guess against secret random number
  if (guess > randomNumber) {
    // Player guess is greater -> Secret number is smaller
    setFeedback('😏', `Think smaller! 😏 The secret number is below ${guess}.`, 'high');
    addGuessToHistory(guess, 'high');
  } else if (guess < randomNumber) {
    // Player guess is smaller -> Secret number is higher
    setFeedback('😜', `Think higher! 😜 The secret number is above ${guess}.`, 'low');
    addGuessToHistory(guess, 'low');
  } else {
    // Correct guess -> Win condition ("congrats!")
    const attemptWord = attemptsUsed === 1 ? 'attempt' : 'attempts';
    setFeedback('🎉', `Congrats! You found the secret number (${randomNumber}) in ${attemptsUsed} ${attemptWord}!`, 'win');
    addGuessToHistory(guess, 'win');
    endGame(true);
    return;
  }

  // Check if player has exhausted all attempts (Matching main.c game over)
  if (attemptsLeft <= 0) {
    setFeedback('😢', `OPPS! You lost your chance! The random number was ${randomNumber}.`, 'lose');
    endGame(false);
    return;
  }

  // Clear input and keep focus for next guess
  guessInput.value = '';
  guessInput.focus();
}

/**
 * Concludes the game by disabling inputs and revealing Play Again action
 * @param {boolean} won - Whether player won or lost
 */
function endGame(won) {
  isGameOver = true;
  guessInput.disabled = true;
  guessBtn.disabled = true;
  playAgainBtn.classList.remove('hidden');
  playAgainBtn.focus();
}

// =============================================================================
// Event Listeners
// =============================================================================

// Form submit event (handles button click & enter key)
guessForm.addEventListener('submit', (e) => {
  e.preventDefault();
  handleGuess();
});

// Play Again button click event
playAgainBtn.addEventListener('click', () => {
  initGame();
});

// Start the game when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
  initGame();
});

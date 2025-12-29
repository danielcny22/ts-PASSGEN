/**
 * Password Generator - Web Version
 * Uses browser's window.crypto.getRandomValues for secure randomness
 */
/**
 * Generates a random password based on the provided options
 * @param options - Configuration for password generation
 * @returns A randomly generated password string
 * @throws Error if validation fails
 */
function generatePassword(options) {
    const { length, useUpper, useLower, useNumbers, useSymbols } = options;
    // Validate length is between 4 and 64
    if (length < 4 || length > 64) {
        throw new Error('Password length must be between 4 and 64 characters');
    }
    // Validate that at least one character set is selected
    if (!useUpper && !useLower && !useNumbers && !useSymbols) {
        throw new Error('At least one character set must be selected');
    }
    // Build the character pool based on selected sets
    let characterPool = '';
    if (useUpper) {
        characterPool += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    }
    if (useLower) {
        characterPool += 'abcdefghijklmnopqrstuvwxyz';
    }
    if (useNumbers) {
        characterPool += '0123456789';
    }
    if (useSymbols) {
        characterPool += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    }
    // Generate the password using browser's crypto API
    let password = '';
    const randomValues = new Uint32Array(length);
    window.crypto.getRandomValues(randomValues);
    for (let i = 0; i < length; i++) {
        // Use modulo to get a random index within the character pool
        const randomIndex = randomValues[i] % characterPool.length;
        password += characterPool[randomIndex];
    }
    return password;
}
/**
 * Shows an error message in the error text element
 * @param message - Error message to display
 */
function showError(message) {
    const errorText = document.getElementById('errorText');
    if (errorText) {
        errorText.textContent = message;
        errorText.style.display = 'block';
    }
}
/**
 * Clears the error message
 */
function clearError() {
    const errorText = document.getElementById('errorText');
    if (errorText) {
        errorText.textContent = '';
        errorText.style.display = 'none';
    }
}
/**
 * Copies text to clipboard and shows feedback
 * @param text - Text to copy
 */
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        // Update button text to show success
        const copyBtn = document.getElementById('copyBtn');
        if (copyBtn) {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = 'Copied!';
            copyBtn.disabled = true;
            // Reset after 2 seconds
            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.disabled = false;
            }, 2000);
        }
    }
    catch (err) {
        showError('Failed to copy to clipboard');
    }
}
/**
 * Main function that wires up the DOM events
 * Runs when the DOM is fully loaded
 */
function init() {
    // Get all required DOM elements
    const lengthInput = document.getElementById('lengthInput');
    const upperCb = document.getElementById('upperCb');
    const lowerCb = document.getElementById('lowerCb');
    const numbersCb = document.getElementById('numbersCb');
    const symbolsCb = document.getElementById('symbolsCb');
    const generateBtn = document.getElementById('generateBtn');
    const passwordOutput = document.getElementById('passwordOutput');
    const copyBtn = document.getElementById('copyBtn');
    // Throw clear errors if required elements are missing
    if (!lengthInput)
        throw new Error('Required element #lengthInput not found');
    if (!upperCb)
        throw new Error('Required element #upperCb not found');
    if (!lowerCb)
        throw new Error('Required element #lowerCb not found');
    if (!numbersCb)
        throw new Error('Required element #numbersCb not found');
    if (!symbolsCb)
        throw new Error('Required element #symbolsCb not found');
    if (!generateBtn)
        throw new Error('Required element #generateBtn not found');
    if (!passwordOutput)
        throw new Error('Required element #passwordOutput not found');
    if (!copyBtn)
        throw new Error('Required element #copyBtn not found');
    // Handle generate button click
    generateBtn.addEventListener('click', () => {
        clearError();
        try {
            // Get input values
            const length = parseInt(lengthInput.value, 10);
            const useUpper = upperCb.checked;
            const useLower = lowerCb.checked;
            const useNumbers = numbersCb.checked;
            const useSymbols = symbolsCb.checked;
            // Generate password
            const password = generatePassword({
                length,
                useUpper,
                useLower,
                useNumbers,
                useSymbols,
            });
            // Display the password
            passwordOutput.value = password;
        }
        catch (error) {
            // Show error message
            if (error instanceof Error) {
                showError(error.message);
            }
            else {
                showError('An unexpected error occurred');
            }
            passwordOutput.value = '';
        }
    });
    // Handle copy button click
    copyBtn.addEventListener('click', () => {
        const password = passwordOutput.value;
        if (password) {
            copyToClipboard(password);
        }
        else {
            showError('No password to copy. Generate a password first.');
        }
    });
}
// Wait for DOM to be fully loaded before initializing
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
}
else {
    // DOM is already loaded
    init();
}

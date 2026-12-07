const input = document.getElementById("inp");
const result = document.getElementById("res");
const shiftInput = document.getElementById("shift");

const encryptButton = document.getElementById("encrypt");
const decryptButton = document.getElementById("decrypt");
const clearButton = document.getElementById("clear");
const copyButton = document.getElementById("copy");

// Function to encrypt and decrypt messages
function ccipher(message, shift) {
    let ciphered = [];

    // Going through each letter in the message
    for (let i = 0; i < message.length; i++) {
        let letter = message[i];
        let code = letter.charCodeAt(0);

        // Checking if the letter is uppercase
        if (code >= 65 && code <= 90) {
            let newCode = ((code - 65 + shift + 26) % 26) + 65;
            ciphered.push(String.fromCharCode(newCode));
        }
        // Checking if the letter is lowercase
        else if (code >= 97 && code <= 122) {
            let newCode = ((code - 97 + shift + 26) % 26) + 97;
            ciphered.push(String.fromCharCode(newCode));
        }
        // Keeping spaces, numbers and symbols unchanged
        else {
            ciphered.push(letter);
        }
    }

    // Joining everything into one message
    return ciphered.join("");
}

// Checking the shift number
function getShift() {
    let shift = Number(shiftInput.value);

    if (
        shiftInput.value.trim() === "" ||
        !Number.isInteger(shift) ||
        shift < 0 ||
        shift > 25
    ) {
        alert("Please enter a whole number between 0 and 25!");
        return null;
    }

    return shift;
}

// Encrypt button
encryptButton.addEventListener("click", function() {
    let shift = getShift();

    if (shift === null) return;

    result.value = ccipher(input.value, shift);
});

// Decrypt button
decryptButton.addEventListener("click", function() {
    let shift = getShift();

    if (shift === null) return;

    result.value = ccipher(input.value, -shift);
});

// Clear button
clearButton.addEventListener("click", function() {
    input.value = "";
    result.value = "";
    shiftInput.value = "1";
});

// Copy button
copyButton.addEventListener("click", async function() {
    if (result.value === "") {
        alert("There is no message to copy!");
        return;
    }

    try {
        await navigator.clipboard.writeText(result.value);
        alert("Message copied successfully!");
    } catch (error) {
        alert("Unable to copy. Please copy the result manually.");
    }
});

// Ctrl + Enter to encrypt
input.addEventListener("keydown", function(event) {
    if (event.ctrlKey && event.key === "Enter") {
        encryptButton.click();
    }
});
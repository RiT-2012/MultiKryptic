document.addEventListener("DOMContentLoaded", function () {

    // ==============================
    // NAVIGATION
    // ==============================

    const homeSection = document.getElementById("homeSection");
    const caesarSection = document.getElementById("caesarSection");
    const vigenereSection = document.getElementById("vigenereSection");

    const homeBtn = document.getElementById("homeBtn");
    const caesarBtn = document.getElementById("caesarBtn");
    const vigenereBtn = document.getElementById("vigenereBtn");

    function showSection(section) {
        homeSection.hidden = true;
        caesarSection.hidden = true;
        vigenereSection.hidden = true;

        homeBtn.classList.remove("active");
        caesarBtn.classList.remove("active");
        vigenereBtn.classList.remove("active");

        section.hidden = false;

        if (section === homeSection) {
            homeBtn.classList.add("active");
        } else if (section === caesarSection) {
            caesarBtn.classList.add("active");
        } else {
            vigenereBtn.classList.add("active");
        }
    }

    homeBtn.addEventListener("click", function () {
        showSection(homeSection);
    });

    caesarBtn.addEventListener("click", function () {
        showSection(caesarSection);
    });

    vigenereBtn.addEventListener("click", function () {
        showSection(vigenereSection);
    });

    document.getElementById("openCaesar").addEventListener("click", function () {
        showSection(caesarSection);
    });

    document.getElementById("openVigenere").addEventListener("click", function () {
        showSection(vigenereSection);
    });


    // ==============================
    // CAESAR CIPHER
    // ==============================

    const caesarInput = document.getElementById("caesarInput");
    const caesarShift = document.getElementById("caesarShift");
    const caesarResult = document.getElementById("caesarResult");

    function caesarCipher(message, shift) {
        let result = "";

        for (let i = 0; i < message.length; i++) {
            let code = message.charCodeAt(i);

            if (code >= 65 && code <= 90) {
                result += String.fromCharCode(
                    ((code - 65 + shift + 26) % 26) + 65
                );
            } else if (code >= 97 && code <= 122) {
                result += String.fromCharCode(
                    ((code - 97 + shift + 26) % 26) + 97
                );
            } else {
                result += message[i];
            }
        }

        return result;
    }

    function getCaesarShift() {
        let value = caesarShift.value.trim();
        let shift = Number(value);

        if (
            value === "" ||
            !Number.isInteger(shift) ||
            shift < 0 ||
            shift > 25
        ) {
            alert("Please enter a whole number between 0 and 25!");
            return null;
        }

        return shift;
    }

    // Caesar Encrypt
    document.getElementById("caesarEncrypt").addEventListener("click", function () {
        if (caesarInput.value.trim() === "") {
            alert("Please enter a message!");
            return;
        }

        let shift = getCaesarShift();

        if (shift === null) return;

        caesarResult.value = caesarCipher(caesarInput.value, shift);
    });

    // Caesar Decrypt
    document.getElementById("caesarDecrypt").addEventListener("click", function () {
        if (caesarInput.value.trim() === "") {
            alert("Please enter a message!");
            return;
        }

        let shift = getCaesarShift();

        if (shift === null) return;

        caesarResult.value = caesarCipher(caesarInput.value, -shift);
    });

    // Caesar Clear
    document.getElementById("caesarClear").addEventListener("click", function () {
        caesarInput.value = "";
        caesarResult.value = "";
        caesarShift.value = "1";
    });


    // ==============================
    // VIGENÈRE CIPHER
    // ==============================

    const vigenereInput = document.getElementById("vigenereInput");
    const vigenereKey = document.getElementById("vigenereKey");
    const vigenereResult = document.getElementById("vigenereResult");

    function vigenereCipher(message, secretKey, decrypting) {
        let result = "";
        let keyPosition = 0;

        secretKey = secretKey.toLowerCase();

        for (let i = 0; i < message.length; i++) {
            let code = message.charCodeAt(i);

            if (
                (code >= 65 && code <= 90) ||
                (code >= 97 && code <= 122)
            ) {
                let base = code >= 65 && code <= 90 ? 65 : 97;

                let keyLetter = secretKey[keyPosition % secretKey.length];
                let shift = keyLetter.charCodeAt(0) - 97;

                if (decrypting) {
                    shift = -shift;
                }

                let newCode = ((code - base + shift + 26) % 26) + base;

                result += String.fromCharCode(newCode);

                keyPosition++;
            } else {
                result += message[i];
            }
        }

        return result;
    }

    function checkVigenereInputs() {
        if (vigenereInput.value.trim() === "") {
            alert("Please enter a message!");
            return false;
        }

        let secretKey = vigenereKey.value.trim();

        if (secretKey === "") {
            alert("Please enter a secret key!");
            return false;
        }

        if (!/^[a-zA-Z]+$/.test(secretKey)) {
            alert("Your key must contain letters only!");
            return false;
        }

        return true;
    }

    // Vigenère Encrypt
    document.getElementById("vigenereEncrypt").addEventListener("click", function () {
        if (!checkVigenereInputs()) return;

        vigenereResult.value = vigenereCipher(
            vigenereInput.value,
            vigenereKey.value.trim(),
            false
        );
    });

    // Vigenère Decrypt
    document.getElementById("vigenereDecrypt").addEventListener("click", function () {
        if (!checkVigenereInputs()) return;

        vigenereResult.value = vigenereCipher(
            vigenereInput.value,
            vigenereKey.value.trim(),
            true
        );
    });

    // Vigenère Clear
    document.getElementById("vigenereClear").addEventListener("click", function () {
        vigenereInput.value = "";
        vigenereResult.value = "";
        vigenereKey.value = "";
    });


    // ==============================
    // COPY BUTTONS
    // ==============================

    async function copyResult(resultBox) {
        if (resultBox.value === "") {
            alert("There is no result to copy!");
            return;
        }

        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(resultBox.value);
            } else {
                let temporaryInput = document.createElement("textarea");

                temporaryInput.value = resultBox.value;
                temporaryInput.style.position = "fixed";
                temporaryInput.style.opacity = "0";

                document.body.appendChild(temporaryInput);
                temporaryInput.select();

                let copied = document.execCommand("copy");

                temporaryInput.remove();

                if (!copied) {
                    throw new Error("Copy failed");
                }
            }

            alert("Result copied successfully!");

        } catch (error) {
            alert("Copy failed. Please copy the result manually.");
        }
    }

    document.getElementById("caesarCopy").addEventListener("click", function () {
        copyResult(caesarResult);
    });

    document.getElementById("vigenereCopy").addEventListener("click", function () {
        copyResult(vigenereResult);
    });

});

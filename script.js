document.addEventListener("DOMContentLoaded", function () {

    const $ = id => document.getElementById(id);

    function getElement(id) {
        const element = $(id);

        if (!element) {
            console.error("Missing HTML element: " + id);
        }

        return element;
    }

    const sections = [
        getElement("homeSection"),
        getElement("caesarSection"),
        getElement("vigenereSection"),
        getElement("atbashSection"),
        getElement("trimethiusSection")
    ];

    const navButtons = [
        getElement("homeBtn"),
        getElement("caesarBtn"),
        getElement("vigenereBtn"),
        getElement("atbashBtn"),
        getElement("trimethiusBtn")
    ];

    function showSection(section) {
        if (!section) return;

        sections.forEach(item => {
            if (item) item.hidden = true;
        });

        navButtons.forEach(button => {
            if (button) button.classList.remove("active");
        });

        section.hidden = false;

        const index = sections.indexOf(section);

        if (index !== -1 && navButtons[index]) {
            navButtons[index].classList.add("active");
        }
    }

    navButtons.forEach((button, index) => {
        if (button && sections[index]) {
            button.addEventListener("click", () => {
                showSection(sections[index]);
            });
        }
    });

    const openButtons = [
        ["openCaesar", sections[1]],
        ["openVigenere", sections[2]],
        ["openAtbash", sections[3]],
        ["openTrimethius", sections[4]]
    ];

    openButtons.forEach(([id, section]) => {
        const button = getElement(id);

        if (button) {
            button.addEventListener("click", () => {
                showSection(section);
            });
        }
    });

    showSection(sections[0]);

    function validateMessage(input) {
        if (!input || input.value.trim() === "") {
            alert("Please enter a message!");
            return false;
        }

        return true;
    }

    function addClick(id, callback) {
        const button = getElement(id);

        if (button) {
            button.addEventListener("click", callback);
        }
    }

    function clearFields(ids) {
        ids.forEach(id => {
            const element = $(id);

            if (element) {
                element.value = "";
            }
        });
    }

    function caesarCipher(message, shift) {
        let result = "";

        shift = ((shift % 26) + 26) % 26;

        for (const character of message) {
            const code = character.charCodeAt(0);

            if (code >= 65 && code <= 90) {
                result += String.fromCharCode(
                    ((code - 65 + shift) % 26) + 65
                );
            } else if (code >= 97 && code <= 122) {
                result += String.fromCharCode(
                    ((code - 97 + shift) % 26) + 97
                );
            } else {
                result += character;
            }
        }

        return result;
    }

    const caesarInput = getElement("caesarInput");
    const caesarShift = getElement("caesarShift");
    const caesarResult = getElement("caesarResult");

    function getCaesarShift() {
        const value = caesarShift.value.trim();
        const shift = Number(value);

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

    addClick("caesarEncrypt", function () {
        if (!validateMessage(caesarInput)) return;

        const shift = getCaesarShift();

        if (shift === null) return;

        caesarResult.value = caesarCipher(
            caesarInput.value,
            shift
        );
    });

    addClick("caesarDecrypt", function () {
        if (!validateMessage(caesarInput)) return;

        const shift = getCaesarShift();

        if (shift === null) return;

        caesarResult.value = caesarCipher(
            caesarInput.value,
            -shift
        );
    });

    addClick("caesarClear", function () {
        clearFields(["caesarInput", "caesarResult"]);
        if (caesarShift) caesarShift.value = "1";
    });

    function vigenereCipher(message, key, decrypting) {
        let result = "";
        let keyPosition = 0;

        key = key.toUpperCase();

        for (const character of message) {
            const code = character.charCodeAt(0);

            if (
                (code >= 65 && code <= 90) ||
                (code >= 97 && code <= 122)
            ) {
                const base = code >= 65 && code <= 90 ? 65 : 97;

                const keyShift =
                    key.charCodeAt(keyPosition % key.length) - 65;

                const messagePosition = code - base;

                const newPosition = decrypting
                    ? (messagePosition - keyShift + 26) % 26
                    : (messagePosition + keyShift) % 26;

                result += String.fromCharCode(newPosition + base);

                keyPosition++;
            } else {
                result += character;
            }
        }

        return result;
    }

    const vigenereInput = getElement("vigenereInput");
    const vigenereKey = getElement("vigenereKey");
    const vigenereResult = getElement("vigenereResult");

    function validateVigenere() {
        if (!validateMessage(vigenereInput)) return false;

        const key = vigenereKey.value.trim();

        if (key === "") {
            alert("Please enter a secret key!");
            return false;
        }

        if (!/^[a-zA-Z]+$/.test(key)) {
            alert("Your key must contain letters only!");
            return false;
        }

        return true;
    }

    addClick("vigenereEncrypt", function () {
        if (!validateVigenere()) return;

        vigenereResult.value = vigenereCipher(
            vigenereInput.value,
            vigenereKey.value.trim(),
            false
        );
    });

    addClick("vigenereDecrypt", function () {
        if (!validateVigenere()) return;

        vigenereResult.value = vigenereCipher(
            vigenereInput.value,
            vigenereKey.value.trim(),
            true
        );
    });

    addClick("vigenereClear", function () {
        clearFields([
            "vigenereInput",
            "vigenereKey",
            "vigenereResult"
        ]);
    });

    function atbashCipher(message) {
        let result = "";

        for (const character of message) {
            const code = character.charCodeAt(0);

            if (code >= 65 && code <= 90) {
                result += String.fromCharCode(90 - (code - 65));
            } else if (code >= 97 && code <= 122) {
                result += String.fromCharCode(122 - (code - 97));
            } else {
                result += character;
            }
        }

        return result;
    }

    const atbashInput = getElement("atbashInput");
    const atbashResult = getElement("atbashResult");

    addClick("atbashEncrypt", function () {
        if (!validateMessage(atbashInput)) return;

        atbashResult.value = atbashCipher(atbashInput.value);
    });

    addClick("atbashDecrypt", function () {
        if (!validateMessage(atbashInput)) return;

        atbashResult.value = atbashCipher(atbashInput.value);
    });

    addClick("atbashClear", function () {
        clearFields(["atbashInput", "atbashResult"]);
    });

    function nmod(number, divisor) {
        return ((number % divisor) + divisor) % divisor;
    }

    function trimethiusCipher(message, decrypting) {
        let result = "";
        let shift = 0;

        for (const character of message) {
            const code = character.charCodeAt(0);

            if (code >= 65 && code <= 90) {
                const position = code - 65;

                const newPosition = decrypting
                    ? nmod(position - shift, 26)
                    : nmod(position + shift, 26);

                result += String.fromCharCode(newPosition + 65);
                shift++;

            } else if (code >= 97 && code <= 122) {
                const position = code - 97;

                const newPosition = decrypting
                    ? nmod(position - shift, 26)
                    : nmod(position + shift, 26);

                result += String.fromCharCode(newPosition + 97);
                shift++;

            } else {
                result += character;
            }
        }

        return result;
    }

    const trimethiusInput = getElement("inp");
    const trimethiusResult = getElement("res");

    addClick("button", function () {
        if (!validateMessage(trimethiusInput)) return;

        trimethiusResult.value = trimethiusCipher(
            trimethiusInput.value,
            false
        );
    });

    addClick("decrypt", function () {
        if (!validateMessage(trimethiusInput)) return;

        trimethiusResult.value = trimethiusCipher(
            trimethiusInput.value,
            true
        );
    });

    addClick("clear", function () {
        clearFields(["inp", "res"]);
    });

    async function copyResult(resultBox) {
        if (!resultBox || resultBox.value === "") {
            alert("There is no result to copy!");
            return;
        }

        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(resultBox.value);
            } else {
                const temporaryInput = document.createElement("textarea");

                temporaryInput.value = resultBox.value;
                temporaryInput.style.position = "fixed";
                temporaryInput.style.opacity = "0";

                document.body.appendChild(temporaryInput);
                temporaryInput.select();

                const copied = document.execCommand("copy");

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

    [
        ["caesarCopy", caesarResult],
        ["vigenereCopy", vigenereResult],
        ["atbashCopy", atbashResult],
        ["trimethiusCopy", trimethiusResult]
    ].forEach(([id, resultBox]) => {
        addClick(id, () => copyResult(resultBox));
    });

});

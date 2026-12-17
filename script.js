document.addEventListener("DOMContentLoaded", function () {



    const homeSection = document.getElementById("homeSection");
    const caesarSection = document.getElementById("caesarSection");
    const vigenereSection = document.getElementById("vigenereSection");
    const atbashSection = document.getElementById("atbashSection");
    const trimethiusSection = document.getElementById("trimethiusSection");

    const homeBtn = document.getElementById("homeBtn");
    const caesarBtn = document.getElementById("caesarBtn");
    const vigenereBtn = document.getElementById("vigenereBtn");
    const atbashBtn = document.getElementById("atbashBtn");
    const trimethiusBtn = document.getElementById("trimethiusBtn");

    const sections = [
        homeSection,
        caesarSection,
        vigenereSection,
        atbashSection,
        trimethiusSection
    ];

    const navButtons = [
        homeBtn,
        caesarBtn,
        vigenereBtn,
        atbashBtn,
        trimethiusBtn
    ];

    function showSection(section) {

        sections.forEach(function (item) {
            item.hidden = true;
        });

        navButtons.forEach(function (button) {
            button.classList.remove("active");
        });

        section.hidden = false;

        let index = sections.indexOf(section);

        if (index !== -1) {
            navButtons[index].classList.add("active");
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

    atbashBtn.addEventListener("click", function () {
        showSection(atbashSection);
    });

    trimethiusBtn.addEventListener("click", function () {
        showSection(trimethiusSection);
    });

    document.getElementById("openCaesar").addEventListener("click", function () {
        showSection(caesarSection);
    });

    document.getElementById("openVigenere").addEventListener("click", function () {
        showSection(vigenereSection);
    });

    document.getElementById("openAtbash").addEventListener("click", function () {
        showSection(atbashSection);
    });

    document.getElementById("openTrimethius").addEventListener("click", function () {
        showSection(trimethiusSection);
    });


  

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



    document.getElementById("caesarEncrypt").addEventListener("click", function () {

        if (caesarInput.value.trim() === "") {
            alert("Please enter a message!");
            return;
        }

        let shift = getCaesarShift();

        if (shift === null) return;

        caesarResult.value = caesarCipher(
            caesarInput.value,
            shift
        );

    });



    document.getElementById("caesarDecrypt").addEventListener("click", function () {

        if (caesarInput.value.trim() === "") {
            alert("Please enter a message!");
            return;
        }

        let shift = getCaesarShift();

        if (shift === null) return;

        caesarResult.value = caesarCipher(
            caesarInput.value,
            -shift
        );

    });

    

    document.getElementById("caesarClear").addEventListener("click", function () {

        caesarInput.value = "";
        caesarResult.value = "";
        caesarShift.value = "1";

    });


 

    const vigenereInput = document.getElementById("vigenereInput");
    const vigenereKey = document.getElementById("vigenereKey");
    const vigenereResult = document.getElementById("vigenereResult");

    function vigenereCipher(message, secretKey, decrypting) {

        let result = "";
        let keyPosition = 0;

        secretKey = secretKey.toUpperCase();

        for (let i = 0; i < message.length; i++) {

            let code = message.charCodeAt(i);

            if (
                (code >= 65 && code <= 90) ||
                (code >= 97 && code <= 122)
            ) {

                let base = (code >= 65 && code <= 90) ? 65 : 97;

                let keyLetter = secretKey[keyPosition % secretKey.length];

                let shift = keyLetter.charCodeAt(0) - 65;

                let position = code - base;

                if (decrypting) {

                    position = (position - shift + 26) % 26;

                } else {

                    position = (position + shift) % 26;

                }

                result += String.fromCharCode(position + base);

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

  

    document.getElementById("vigenereEncrypt").addEventListener("click", function () {

        if (!checkVigenereInputs()) return;

        vigenereResult.value = vigenereCipher(
            vigenereInput.value,
            vigenereKey.value.trim(),
            false
        );

    });



    document.getElementById("vigenereDecrypt").addEventListener("click", function () {

        if (!checkVigenereInputs()) return;

        vigenereResult.value = vigenereCipher(
            vigenereInput.value,
            vigenereKey.value.trim(),
            true
        );

    });

  

    document.getElementById("vigenereClear").addEventListener("click", function () {

        vigenereInput.value = "";
        vigenereResult.value = "";
        vigenereKey.value = "";

    });




    const atbashInput = document.getElementById("atbashInput");
    const atbashResult = document.getElementById("atbashResult");

    const alphabet = "abcdefghijklmnopqrstuvwxyz";

    const tools = {
        a: "z",
        b: "y",
        c: "x",
        d: "w",
        e: "v",
        f: "u",
        g: "t",
        h: "s",
        i: "r",
        j: "q",
        k: "p",
        l: "o",
        m: "n",
        n: "m",
        o: "l",
        p: "k",
        q: "j",
        r: "i",
        s: "h",
        t: "g",
        u: "f",
        v: "e",
        w: "d",
        x: "c",
        y: "b",
        z: "a"
    };

    function atbashCipher(message) {

        let result = "";

        for (let i = 0; i < message.length; i++) {

            let letter = message[i].toLowerCase();

            if (!alphabet.includes(letter)) {

                result += message[i];

            } else {

                let cipherLetter = tools[letter];

                if (message[i] === message[i].toUpperCase()) {
                    cipherLetter = cipherLetter.toUpperCase();
                }

                result += cipherLetter;

            }
        }

        return result;
    }

 

    document.getElementById("atbashEncrypt").addEventListener("click", function () {

        if (atbashInput.value.trim() === "") {

            alert("Please enter a message!");

            return;
        }

        atbashResult.value = atbashCipher(atbashInput.value);

    });



    document.getElementById("atbashDecrypt").addEventListener("click", function () {

        if (atbashInput.value.trim() === "") {

            alert("Please enter a message!");

            return;
        }

        atbashResult.value = atbashCipher(atbashInput.value);

    });

   

    document.getElementById("atbashClear").addEventListener("click", function () {

        atbashInput.value = "";
        atbashResult.value = "";

    });




    const inp = document.getElementById("inp");
    const res = document.getElementById("res");

    const button = document.getElementById("button");
    const decrypt = document.getElementById("decrypt");
    const clear = document.getElementById("clear");

    const trimethiusAlphabet = "abcdefghijklmnopqrstuvwxyz";

    function nmod(n, d) {

        return ((n % d) + d) % d;

    }

  

    function cipher() {

        let message = inp.value;

        let result = "";
        let shift = 0;

        for (let i = 0; i < message.length; i++) {

            let letter = message[i];
            let lowerLetter = letter.toLowerCase();

            if (trimethiusAlphabet.includes(lowerLetter)) {

                let position = trimethiusAlphabet.indexOf(lowerLetter);

                let newPosition = nmod(position + shift, 26);

                let newLetter = trimethiusAlphabet[newPosition];

                if (letter === letter.toUpperCase()) {
                    newLetter = newLetter.toUpperCase();
                }

                result += newLetter;

                shift++;

            } else {

                result += letter;

            }
        }

        res.value = result;

    }



    function decipher() {

        let message = inp.value;

        let result = "";
        let shift = 0;

        for (let i = 0; i < message.length; i++) {

            let letter = message[i];
            let lowerLetter = letter.toLowerCase();

            if (trimethiusAlphabet.includes(lowerLetter)) {

                let position = trimethiusAlphabet.indexOf(lowerLetter);

                let newPosition = nmod(position - shift, 26);

                let newLetter = trimethiusAlphabet[newPosition];

                if (letter === letter.toUpperCase()) {
                    newLetter = newLetter.toUpperCase();
                }

                result += newLetter;

                shift++;

            } else {

                result += letter;

            }
        }

        res.value = result;

    }

    

    button.addEventListener("click", function () {

        if (inp.value.trim() === "") {

            alert("Please enter a message!");

            return;
        }

        cipher();

    });

  

    decrypt.addEventListener("click", function () {

        if (inp.value.trim() === "") {

            alert("Please enter a message!");

            return;
        }

        decipher();

    });

    

    clear.addEventListener("click", function () {

        inp.value = "";
        res.value = "";

    });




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

    document.getElementById("atbashCopy").addEventListener("click", function () {
        copyResult(atbashResult);
    });

    document.getElementById("trimethiusCopy").addEventListener("click", function () {
        copyResult(res);
    });

});

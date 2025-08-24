// Setting Game Name
let gameName = 'Guess The word';
document.title = gameName;
document.querySelector('h1').innerHTML = gameName;
document.querySelector('footer').innerHTML = `${gameName} Game Created By (MG)`;

// Setting Game options
let numberOfTries = 5;
let numberOfLetters = 6;
let currentTry = 1;
let numberOfHints = 2;

//  Manage words
let wordToGuess = '';
const words = ['Create','Update','Delete','Master','Branch','Mainly','Elzero','School'];
wordToGuess = words[Math.floor(Math.random() * words.length)].toLowerCase();
let messageArea = document.querySelector('.message');

// Manage Hints
document.querySelector('.hint span').innerHTML = numberOfHints;
const getHintButton = document.querySelector('.hint');
getHintButton.addEventListener('click',getHint);


// console.log(wordToGuess);

function generateInput(){
    const inputscontaner = document.querySelector(".inputs");
    for(let i = 1; i <= numberOfTries ; i++){
        const tryDiv = document.createElement("div");
        tryDiv.classList.add(`try-${i}`);
        tryDiv.innerHTML= `<span> Try ${i} </span>`;
        if(i !==1) tryDiv.classList.add('disabled-inputs');

        for(let j = 1; j <= numberOfLetters; j++){
            const input = document.createElement('input');
            input.type = 'text';
            input.id = `guess-${i}-letter-${j}`;
            input.setAttribute("maxlength","1");
            tryDiv.appendChild(input)
        }
        inputscontaner.appendChild(tryDiv);
    }
    inputscontaner.children[0].children[1].focus();
    // Disable All Inputs Except First One
    const inputsIndisableDiv = document.querySelectorAll(".disabled-inputs input");
    inputsIndisableDiv.forEach((input) => (input.disabled) = true);
    const inputs = document.querySelectorAll("input");
    inputs.forEach((input,index) => {
        // convert Input To UpperCase
        input.addEventListener("input", function(){
            this.value = this.value.toUpperCase();
            // console.log(index);
            const nextInput = inputs[index + 1];
            if(nextInput) nextInput.focus();
        });
        input.addEventListener("keydown", function(event){
            // console.log(event);
            const currentIndex = Array.from(inputs).indexOf(event.target); // or this
            // console.log(currentIndex);
            if(event.key === "ArrowRight"){
                const nextInput = currentIndex + 1;
                if(nextInput < inputs.length) inputs[nextInput].focus();
            }
            if(event.key === "ArrowLeft"){
                const prevInput = currentIndex - 1;
                if(prevInput >= 0 ) inputs[prevInput].focus();
            }
        });
    });
}

const guessButton = document.querySelector(".check");
guessButton.addEventListener('click' , handleGuesses);

function handleGuesses (){
    let successGuess = true;
    for(let i = 1; i <= numberOfLetters; i++){
        const inputField = document.querySelector(`#guess-${currentTry}-letter-${i}`);
        const letter = inputField.value.toLowerCase();
        const actualLeter = wordToGuess[i-1];

        // console.log(actualLeter);
        // Game Logic
        if(letter === actualLeter){
            // letter ic correct and in place
            inputField.classList.add('yes-in-place');
        }else if(wordToGuess.includes(letter) && letter !== ""){
            // letter ic correct and in not place
            inputField.classList.add('not-in-place');
            successGuess = false;
        }else{
            inputField.classList.add('no');
            successGuess = false;
        }
    }
    // check if user win or lose
    if(successGuess){
        // console.log('You win');
        messageArea.innerHTML = `You Win The Word Is <span> ${wordToGuess}</span>`;
        if(numberOfHints === 2){
            messageArea.innerHTML = `<p> Congrat You Didn't Use Hints</p>`;
        };

        // add disabled class all try divs
        let allTries = document.querySelectorAll(".inputs > div");
        allTries.forEach((tryDiv) => tryDiv.classList.add("disabled-inputs"));

        // disable guess button
        guessButton.disabled = true;
        getHintButton.disabled = true;

    }else{
        document.querySelector(`.try-${currentTry}`).classList.add('disabled-inputs');
        const currentTryInput = document.querySelectorAll(`.try-${currentTry} input`);
        currentTryInput.forEach((input) => (input.disabled = true));
        
        currentTry++;

        const nextTryInputs = document.querySelectorAll(`.try-${currentTry} input`)
        nextTryInputs.forEach((input) => (input.disabled = false));

        let el = document.querySelector(`.try-${currentTry}`);
        if(el){
            document.querySelector(`.try-${currentTry}`).classList.remove('disabled-inputs');
            el.children[1].focus();
        }else{
             // disable guess button
            guessButton.disabled = true;
            getHintButton.disabled = true;

            messageArea.innerHTML = `You Lose The Word Is <span>${wordToGuess}</span>`;
        }
    }
};

function getHint(){
    if(numberOfHints > 0){
        numberOfHints--;
        document.querySelector('.hint span').innerHTML = numberOfHints
    }
    if (numberOfHints === 0){
        getHintButton.disabled = true;
    }
    const enabledInputs = document.querySelectorAll('input:not([disabled])');
     // console.log(enabledInputs);
    const emptyEnabledInputs = Array.from(enabledInputs).filter((input) => input.value === "");
    // console.log(emptyEnabledInputs);

    if(emptyEnabledInputs.length > 0){
        const randomIndex = Math.floor(Math.random() * emptyEnabledInputs.length);
        const randomInput = emptyEnabledInputs[randomIndex];
        const indexToFill = Array.from(enabledInputs).indexOf(randomInput);
        // console.log(randomIndex);
        // console.log(randomInput);
        // console.log(indexToFill);
        if(indexToFill !== -1){
            randomInput.value = wordToGuess[indexToFill].toUpperCase();
        }
    }
};

function handelBackSpace(){
    if(event.key === 'Backspace'){
        const inputs = document.querySelectorAll('input:not([disabled])');
        const currentIndex = Array.from(inputs).indexOf(document.activeElement);
        // console.log(currentIndex);
        if (currentIndex > 0){
            const currentinput = inputs[currentIndex];
            const prevInput = inputs[currentIndex - 1];
            currentinput.value = '';
            prevInput.value = '';
            prevInput.focus()
        }
    }
};
document.addEventListener('keydown' ,handelBackSpace);

window.onload = function(){
    generateInput();
};

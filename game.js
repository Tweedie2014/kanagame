function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

const hiragana = {
    "あ": ["a"],
    "い": ["i"],
    "う": ["u"],
    "え": ["e"],
    "お": ["o"],

    "か": ["ka"],
    "き": ["ki"],
    "く": ["ku"],
    "け": ["ke"],
    "こ": ["ko"],

    "さ": ["sa"],
    "し": ["shi", "si"],
    "す": ["su"],
    "せ": ["se"],
    "そ": ["so"],

    "た": ["ta"],
    "ち": ["chi", "ti"],
    "つ": ["tsu", "tu"],
    "て": ["te"],
    "と": ["to"],

    "な": ["na"],
    "に": ["ni"],
    "ぬ": ["nu"],
    "ね": ["ne"],
    "の": ["no"],

    "は": ["ha"],
    "ひ": ["hi"],
    "ふ": ["fu", "hu"],
    "へ": ["he"],
    "ほ": ["ho"],

    "ま": ["ma"],
    "み": ["mi"],
    "む": ["mu"],
    "め": ["me"],
    "も": ["mo"],

    "や": ["ya"],
    "ゆ": ["yu"],
    "よ": ["yo"],

    "ら": ["ra"],
    "り": ["ri"],
    "る": ["ru"],
    "れ": ["re"],
    "ろ": ["ro"],

    "わ": ["wa"],
    "を": ["wo", "o"],
    "ん": ["n"]
};

const katakana = {
    "ア": ["a"],
    "イ": ["i"],
    "ウ": ["u"],
    "エ": ["e"],
    "オ": ["o"],

    "カ": ["ka"],
    "キ": ["ki"],
    "ク": ["ku"],
    "ケ": ["ke"],
    "コ": ["ko"],

    "サ": ["sa"],
    "シ": ["shi", "si"],
    "ス": ["su"],
    "セ": ["se"],
    "ソ": ["so"],

    "タ": ["ta"],
    "チ": ["chi", "ti"],
    "ツ": ["tsu", "tu"],
    "テ": ["te"],
    "ト": ["to"],

    "ナ": ["na"],
    "ニ": ["ni"],
    "ヌ": ["nu"],
    "ネ": ["ne"],
    "ノ": ["no"],

    "ハ": ["ha"],
    "ヒ": ["hi"],
    "フ": ["fu", "hu"],
    "ヘ": ["he"],
    "ホ": ["ho"],

    "マ": ["ma"],
    "ミ": ["mi"],
    "ム": ["mu"],
    "メ": ["me"],
    "モ": ["mo"],

    "ヤ": ["ya"],
    "ユ": ["yu"],
    "ヨ": ["yo"],

    "ラ": ["ra"],
    "リ": ["ri"],
    "ル": ["ru"],
    "レ": ["re"],
    "ロ": ["ro"],

    "ワ": ["wa"],
    "ヲ": ["wo", "o"],
    "ン": ["n"]
};

const hiraganaModified = {
    "が": ["ga"],
    "ぎ": ["gi"],
    "ぐ": ["gu"],
    "げ": ["ge"],
    "ご": ["go"],

    "ざ": ["za"],
    "じ": ["ji", "zi"],
    "ず": ["zu"],
    "ぜ": ["ze"],
    "ぞ": ["zo"],

    "だ": ["da"],
    "ぢ": ["ji", "di"],
    "づ": ["zu", "du"],
    "で": ["de"],
    "ど": ["do"],

    "ば": ["ba"],
    "び": ["bi"],
    "ぶ": ["bu"],
    "べ": ["be"],
    "ぼ": ["bo"],

    "ぱ": ["pa"],
    "ぴ": ["pi"],
    "ぷ": ["pu"],
    "ぺ": ["pe"],
    "ぽ": ["po"],

    "ゔ": ["vu"]
};

const katakanaModified = {
    "ガ": ["ga"],
    "ギ": ["gi"],
    "グ": ["gu"],
    "ゲ": ["ge"],
    "ゴ": ["go"],

    "ザ": ["za"],
    "ジ": ["ji", "zi"],
    "ズ": ["zu"],
    "ゼ": ["ze"],
    "ゾ": ["zo"],

    "ダ": ["da"],
    "ヂ": ["ji", "di"],
    "ヅ": ["zu", "du"],
    "デ": ["de"],
    "ド": ["do"],

    "バ": ["ba"],
    "ビ": ["bi"],
    "ブ": ["bu"],
    "ベ": ["be"],
    "ボ": ["bo"],

    "パ": ["pa"],
    "ピ": ["pi"],
    "プ": ["pu"],
    "ペ": ["pe"],
    "ポ": ["po"],

    "ヴ": ["vu"]
};

const hiraganaKeys = Object.keys(hiragana);
const katakanaKeys = Object.keys(katakana);
const hiraganaModifiedKeys = Object.keys(hiraganaModified);
const katakanaModifiedKeys = Object.keys(katakanaModified);


const kanaDisplay = document.querySelector(".kanaDisplay");
kanaDisplay.textContent = "あ";
const kanaInput = document.querySelector(".kanaInput");
let currentKana = "あ";
let currentAlphabet = "hiragana";

const incorrectAnswerText = document.querySelector(".incorrectAnswerText");

const hCheckBox = document.querySelector("#h");
const kCheckBox = document.querySelector("#k");
const mhCheckBox = document.querySelector("#mh");
const mkCheckBox = document.querySelector("#mk");

hCheckBox.checked = true;

let currentScore = 0;
let highScore = 0;
const currentScoreText = document.querySelector(".score");
const highScoreText = document.querySelector(".highScore");

window.addEventListener("keydown", (e) => {
    if(e.key == "Enter"){
        checkAnswer();
    }
})

function checkAnswer(){
    if(currentAlphabet == "hiragana"){
        for(let romanization of hiragana[currentKana]){
        if(kanaInput.value == romanization){
            updateKana();
            break;
        }else{
            incorrectAnswer();
        }
        }
    }
    else if(currentAlphabet == "katakana"){
        for(let romanization of katakana[currentKana]){
        if(kanaInput.value == romanization){
            updateKana();
            break;
        }else{
            incorrectAnswer();
        }
        }
    }
    else if(currentAlphabet == "hiraganaModified"){
        for(let romanization of hiraganaModified[currentKana]){
        if(kanaInput.value == romanization){
            updateKana();
            break;
        }else{
            incorrectAnswer();
        }
        }
    }
    else if(currentAlphabet == "katakanaModified"){
        for(let romanization of katakanaModified[currentKana]){
        if(kanaInput.value == romanization){
            updateKana();
            break;
        }else{
            incorrectAnswer();
        }
        }
    }
}

function updateKana(){
    incorrectAnswerText.textContent = "";
    currentScore += 1;
    currentScoreText.textContent = "Score: " + currentScore;

    if(hCheckBox.checked == false && kCheckBox.checked == false && mhCheckBox.checked == false && mkCheckBox.checked == false){
        alert("One check box must be selected");
    }
    else{
        let possibleKana = [];

        if(hCheckBox.checked){
            possibleKana = possibleKana.concat(hiraganaKeys);
        }
        if(kCheckBox.checked){
            possibleKana = possibleKana.concat(katakanaKeys);
        }
        if(mhCheckBox.checked){
            possibleKana = possibleKana.concat(hiraganaModifiedKeys);
        }
        if(mkCheckBox.checked){
            possibleKana = possibleKana.concat(katakanaModifiedKeys);
        }  

        currentKana = possibleKana[getRandomInt(possibleKana.length-1)];
        kanaDisplay.textContent = currentKana;
        kanaInput.value = "";

        if(hiraganaKeys.includes(currentKana)){
            currentAlphabet="hiragana";
        }
        else if(katakanaKeys.includes(currentKana)){
            currentAlphabet="katakana";
        }
        else if(hiraganaModifiedKeys.includes(currentKana)){
            currentAlphabet="hiraganaModified";
        }
        else if(katakanaModifiedKeys.includes(currentKana)){
            currentAlphabet="katakanaModified";
        }
    }
}

function incorrectAnswer(){
    let correctAnswer = "";
    
    if(currentScore > highScore){
        highScore = currentScore;
        highScoreText.textContent = "High Score: " + highScore;
    }
    currentScore = 0;
    currentScoreText.textContent = "Score: 0";

    if(currentAlphabet == "hiragana"){
        for(let romanization of hiragana[currentKana]){
            if(correctAnswer == ""){
                correctAnswer += romanization;
            }
            else{
                correctAnswer = correctAnswer + " , " + romanization;
            }
        }
    }
    else if(currentAlphabet == "katakana"){
        for(let romanization of katakana[currentKana]){
            if(correctAnswer == ""){
                correctAnswer += romanization;
            }
            else{
                correctAnswer = correctAnswer + " , " + romanization;
            }
        }
    }
    else if(currentAlphabet == "hiraganaModified"){
        for(let romanization of hiraganaModified[currentKana]){
            if(correctAnswer == ""){
                correctAnswer += romanization;
            }
            else{
                correctAnswer = correctAnswer + " or " + romanization;
            }
        }
    }
    else if(currentAlphabet == "katakanaModified"){
        for(let romanization of katakanaModified[currentKana]){
            if(correctAnswer == ""){
                correctAnswer += romanization;
            }
            else{
                correctAnswer = correctAnswer + " , " + romanization;
            }
        }
    }
    correctAnswer = correctAnswer.bold();
    incorrectAnswerText.innerHTML = "Wrong Answer! The right answer is " + correctAnswer;
}
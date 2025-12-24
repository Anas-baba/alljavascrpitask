

let userInput = document.getElementById('enterInput');

function converter() {
    let birthDate = Number(userInput.value);
    let resultBox = document.getElementById('res');

    
    if (userInput.value === "") {
        resultBox.innerHTML = "Please enter a value";
        return;
    }

    
    if (birthDate < 0) {
        resultBox.innerHTML = "Please enter a positive number";
        return;
    }

    let days = 365;
    let result = birthDate * days;

    resultBox.innerHTML = result + " days";
}



 /*-------------------------------hours converter-----------------------------*/


 let userdata = document.getElementById('hoursInput');

function hoursConverter() {
    let resultBox = document.getElementById('showResult');

    
    if (userdata.value === "") {
        resultBox.innerHTML = "Please enter hours";
        return;
    }

    let time = Number(userdata.value);

    
    if (time < 0) {
        resultBox.innerHTML = "Please enter a positive number";
        return;
    }

    let m = 60;
    let result = time * m;

    resultBox.innerHTML = result + " minutes";
}





 /*-----------------------------------------find next number--------------------- */
let userEnter = document.getElementById('enterNumber');
let show = document.getElementById('showsResult');

function findNextNumber() {
    
    if (userEnter.value === "") {
        show.innerHTML = "Please enter a number";
        return;
    }

    let num = Number(userEnter.value);

    
    if (num < 0) {
        show.innerHTML = "Please enter a positive number";
        return;
    }

    let nextValue = num * 2;

    show.innerHTML = "Next number is " + nextValue;
}



 /*---------------------------- first letter capitalize ---------*/


let nameEnter = document.getElementById('enterName');
let shows = document.getElementById('showResults');

function capitalize() {
    let value = nameEnter.value.toLowerCase();

    let words = value.split(" ");

    for (let i = 0; i < words.length; i++) {
        if (words[i] !== "") {
            words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
        }
    }

    shows.innerHTML = words.join(" ");
}





  /**-------------------------- */

    function calculateBMI() {
    
      const weight = parseFloat(document.getElementById("weight").value);
      const height = parseFloat(document.getElementById("height").value);
      const result = document.getElementById("result");

    
      if (isNaN(weight) || weight <= 0) {
        result.textContent = "Please enter a valid weight.";
        return;
      }
      if (isNaN(height) || height <= 0) {
        result.textContent = "Please enter a valid height.";
        return;
      }

      
      const bmi = weight / (height * height);

    
      result.textContent = `Your BMI is ${bmi.toFixed(2)}.`;

      
      let category = "";
      if (bmi < 18.5) category = "Underweight";
      else if (bmi < 24.9) category = "Normal weight";
      else if (bmi < 29.9) category = "Overweight";
      else category = "Obese";

      result.textContent += ` Category: ${category}.`;
    }









    

    function generateArray() {
    let size = Number(document.getElementById("arraySize").value);

    
    if (size === "" || size <= 0) {
        document.getElementById("arrayOutput").innerHTML = "Please enter a valid size";
        document.getElementById("resultOutput").innerHTML = "";
        return;
    }

    let arr = [];

    
    for (let i = 0; i < size; i++) {
        arr.push(Math.floor(Math.random() * 100) + 1);
    }

    document.getElementById("arrayOutput").innerHTML =
        "Generated Array: " + arr.join(", ");

    pickFirstAndLast(arr);
}

function pickFirstAndLast(arr) {
    let first = arr[0];
    let last = arr[arr.length - 1];

    document.getElementById("resultOutput").innerHTML =
        "First Element: " + first + "<br>Last Element: " + last;
}




//  three boxes













let inputfirst = document.getElementById("firstinput");
let inputsecond = document.getElementById("secondinput");
let resultInput = document.getElementById("inputresult");
function addconvert() {
    if (inputfirst.value === "" || inputsecond.value === "") {
        resultInput.value = "NaN";
        return;
    }
    let userNum1 = Number(inputfirst.value);
    let userNum2 = Number(inputsecond.value);
    resultInput.value = userNum1 + userNum2;
}
inputfirst.addEventListener('input',addconvert)
inputsecond.addEventListener('input',addconvert)
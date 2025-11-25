// Basic Js Code

// Step 1: Remember the current number
let currentNumber = 0;
// Step 2: Find the HTML elements we need
const numberDisplay =document.getElementById('numberDisplay');
const minusBtn =document.getElementById('minusBtn');
const resetBtn =document.getElementById('resetBtn');
const plusBtn =document.getElementById('plusBtn');

 // Step 3: Make the minus button work
    minusBtn.addEventListener('click', function() {
 // When clicked: current number minus 1
    currentNumber = currentNumber - 1;
 // Show the new number
 numberDisplay.textContent = currentNumber;

});

// Step 4: Make the reset button work
resetBtn.addEventListener('click', function(){
     // When clicked: set number back to 0
    currentNumber = 0;
    // Show the new number
    numberDisplay.textContent = currentNumber;


});

// Step 5: Make the plus button work
    plusBtn.addEventListener('click', function() {
        // When clicked: current number plus 1
        currentNumber = currentNumber + 1;
        // Show the new number
        numberDisplay.textContent = currentNumber;
});


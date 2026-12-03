//your JS code here. If required.
// Helper function that returns a Promise which resolves after 'ms' milliseconds
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Async function to handle the delay and display the message
async function displayMessage() {
  // Retrieve input values and the output element
  const textInput = document.getElementById("text").value;
  const delayInput = Number(document.getElementById("delay").value);
  const outputDiv = document.getElementById("output");

  // Clear any previous message (optional, good practice)
  outputDiv.textContent = "";

  // Wait for the specified delay
  await wait(delayInput);

  // Display the message in the output div
  outputDiv.textContent = textInput;
}

// Attach the click event listener to the button
document.getElementById("btn").addEventListener("click", (event) => {
  // Prevent default form submission if the button is inside a <form> tag
  event.preventDefault(); 
  displayMessage();
});

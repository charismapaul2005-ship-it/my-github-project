function sendMessage() {
  const input = document.getElementById('userInput').value.toLowerCase();
  const chatDiv = document.getElementById('chat');

  let response = "Sorry, I don't understand.";

  if(input.includes('hello')) response = "Hello! How can I help you?";
  else if(input.includes('how are you')) response = "I'm good, thanks!";
  else if(input.includes('bye')) response = "Goodbye! Have a nice day.";

  chatDiv.innerHTML += `<p><strong>You:</strong> ${input}</p>`;
  chatDiv.innerHTML += `<p><strong>Bot:</strong> ${response}</p>`;

  document.getElementById('userInput').value = '';
}

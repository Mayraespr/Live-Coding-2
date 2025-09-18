// API
const API_ENDPOINT = 'https://yesno.wtf/api';

const input = document.getElementById('input');
const button = document.getElementById('button');
const answer = document.getElementById('answer');
const error = document.getElementById('error');

function handleKeyEnter(event) {
  if (event.key === 'Enter') {
    fetchAnswer();
  }
}

async function fetchAnswer() {
  const question = input.value.trim();

  if (!question) {
    error.textContent = 'Please enter a question!';
    return;
  }

  error.textContent = '';
  answer.textContent = 'Loading...'; 

  try {
    const response = await fetch(API_ENDPOINT);

    if (!response.ok) {
      throw new Error('Error fetching the answer');
    }

    const data = await response.json();
    answer.textContent = data.answer.toUpperCase();

    // Limpiar el resultado después de 5 segundos
    setTimeout(() => {
      answer.textContent = '';
      input.value = '';
    }, 5000);

  } catch (err) {
    answer.textContent = '';
    error.textContent = `Error: ${err.message}`;
  }
}

button.addEventListener('click', fetchAnswer);
input.addEventListener('keydown', handleKeyEnter);


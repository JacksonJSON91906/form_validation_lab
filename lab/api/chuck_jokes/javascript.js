const API_URL = 'https://md-chuck-norris-jokes.herokuapp.com/jokes';
const API_KEY = '6d581f16-d68d-4c84-850a-c45d0a6de97a';

document.addEventListener('DOMContentLoaded', function () {
  populateJokes();

  const form = document.getElementById('joke-form');
  form.addEventListener('submit', submitJoke);
});

const populateJokes = () => {
  fetch(API_URL)
    .then(response => response.json())
    .then(jokes => {
      const jokesGrid = document.getElementById('jokes-grid');
      jokesGrid.innerHTML = '';

      jokes.forEach(joke => {
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
          <div class="card-header">Joke #${joke.id}</div>
          <div class="card-body">${joke.value}</div>
          <div class="card-footer">
            <div>in ${joke.category}</div>
            <div>by ${joke.author}</div>
          </div>
        `;

        jokesGrid.appendChild(card);
      });
    })
    .catch(error => console.log(error));
};

const submitJoke = (event) => {
  event.preventDefault();

  if (!validateForm()) {
    return;
  }

  const jokeText = document.getElementById('joke-text').value;
  const category = document.getElementById('category').value;

  const xhr = new XMLHttpRequest();
  xhr.open('POST', API_URL);
  xhr.setRequestHeader('Content-Type', 'application/json');
  xhr.setRequestHeader('x-api-key', API_KEY);

  xhr.onload = function () {
    if (xhr.status === 200 || xhr.status === 201) {
      document.getElementById('joke-form').reset();
      populateJokes();
    } else {
      console.log(xhr.responseText);
    }
  };

  xhr.send(JSON.stringify({
    value: jokeText,
    category: category
  }));
};

const validateForm = () => {
  let isValid = true;

  const jokeText = document.getElementById('joke-text');
  const category = document.getElementById('category');

  const jokeError = document.getElementById('joke-error');
  const categoryError = document.getElementById('category-error');

  jokeError.textContent = '';
  categoryError.textContent = '';

  jokeText.classList.remove('invalid');
  category.classList.remove('invalid');

  if (jokeText.value.trim() === '') {
    jokeError.textContent = 'Joke text is required.';
    jokeText.classList.add('invalid');
    isValid = false;
  } else if (jokeText.value.length > 150) {
    jokeError.textContent = 'Joke text cannot be more than 150 characters.';
    jokeText.classList.add('invalid');
    isValid = false;
  }

  if (category.value === '') {
    categoryError.textContent = 'Category is required.';
    category.classList.add('invalid');
    isValid = false;
  }

  return isValid;
};
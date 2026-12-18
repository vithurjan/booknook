const searchForm = document.querySelector('form[role="search"]');
const searchInput = document.getElementById('search-input');
const bookGrid = document.querySelector('.book-grid');
const resultsCount = document.querySelector('.results-count');
const loadingMessage = document.getElementById('loading-message');
const errorMessage = document.getElementById('error-message');
const initialMessage = document.getElementById('initial-message');

function showLoading() {
  loadingMessage.style.display = 'block';
  errorMessage.style.display = 'none';
  bookGrid.style.display = 'none';
}

function hideLoading() {
  loadingMessage.style.display = 'none';
}

function showError(message) {
  hideLoading();
  errorMessage.style.display = 'block';
  errorMessage.querySelector('p').textContent = message;
  bookGrid.style.display = 'none';
  resultsCount.textContent = '';
}

function hideError() {
  errorMessage.style.display = 'none';
}

function getCoverUrl(coverId) {
  if (coverId) {
    return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
  }
  return 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="300" viewBox="0 0 200 300"%3E%3Crect fill="%23e0ddd5" width="200" height="300"/%3E%3Ctext x="50%25" y="50%25" font-family="Arial" font-size="16" fill="%23888" text-anchor="middle" dominant-baseline="middle"%3ENo Cover%3C/text%3E%3C/svg%3E';
}

function loadBooks() {
  const savedBooks = localStorage.getItem('booknookBooks');
  if (savedBooks) {
    return JSON.parse(savedBooks);
  }
  return [];
}

function saveBooks(books) {
  localStorage.setItem('booknookBooks', JSON.stringify(books));
}

function getNextId() {
  const books = loadBooks();
  if (books.length === 0) return 1;
  const maxId = Math.max(...books.map(b => b.id));
  return maxId + 1;
}

function isBookInShelf(title, author) {
  const books = loadBooks();
  return books.some(book =>
    book.title.toLowerCase() === title.toLowerCase() &&
    book.author.toLowerCase() === author.toLowerCase()
  );
}

function addToShelf(book, buttonElement) {
  const title = book.title;
  const author = book.author_name ? book.author_name[0] : 'Unknown Author';

  if (isBookInShelf(title, author)) {
    buttonElement.textContent = 'Already Added';
    buttonElement.disabled = true;
    buttonElement.style.backgroundColor = 'var(--color-text-secondary)';
    return;
  }

  const books = loadBooks();
  const newBook = {
    id: getNextId(),
    title: title,
    author: author,
    coverUrl: getCoverUrl(book.cover_i),
    status: 'want',
    dateAdded: new Date().toISOString().split('T')[0],
    details: `Published: ${book.first_publish_year || 'Unknown'}`
  };

  books.push(newBook);
  saveBooks(books);

  buttonElement.textContent = '✓ Added';
  buttonElement.disabled = true;
  buttonElement.style.backgroundColor = '#4caf50';
  buttonElement.style.color = 'white';
}

function displayBooks(books) {
  hideLoading();
  hideError();

  if (initialMessage) {
    initialMessage.style.display = 'none';
  }

  bookGrid.innerHTML = '';
  bookGrid.style.display = 'grid';

  if (books.length === 0) {
    bookGrid.innerHTML = '<p style="text-align: center; padding: 2rem; color: var(--color-text-secondary); grid-column: 1 / -1;">No books found. Try a different search term.</p>';
    resultsCount.textContent = '(0 found)';
    return;
  }

  resultsCount.textContent = `(${books.length} found)`;

  books.forEach(book => {
    const article = document.createElement('article');
    article.className = 'book-card';
    article.setAttribute('tabindex', '0');

    const cover = document.createElement('img');
    cover.src = getCoverUrl(book.cover_i);
    cover.alt = `Book cover of ${book.title}`;
    cover.className = 'book-cover';
    cover.onerror = function() {
      this.src = getCoverUrl(null);
    };

    const bookInfo = document.createElement('div');
    bookInfo.className = 'book-info';

    const title = document.createElement('h3');
    title.className = 'book-title';
    title.textContent = book.title;

    const author = document.createElement('p');
    author.className = 'book-author';
    const authorName = book.author_name ? book.author_name[0] : 'Unknown Author';
    author.textContent = authorName;

    const year = document.createElement('p');
    year.className = 'book-year';
    year.style.fontSize = '0.875rem';
    year.style.color = 'var(--color-text-secondary)';
    year.style.marginTop = '0.25rem';
    year.textContent = book.first_publish_year ? `Published: ${book.first_publish_year}` : '';

    const addButton = document.createElement('button');
    addButton.className = 'add-btn';
    addButton.textContent = 'Add to Shelf';

    if (isBookInShelf(book.title, authorName)) {
      addButton.textContent = 'Already Added';
      addButton.disabled = true;
      addButton.style.backgroundColor = 'var(--color-text-secondary)';
    }

    addButton.addEventListener('click', () => {
      addToShelf(book, addButton);
    });

    bookInfo.appendChild(title);
    bookInfo.appendChild(author);
    if (book.first_publish_year) {
      bookInfo.appendChild(year);
    }
    bookInfo.appendChild(addButton);

    article.appendChild(cover);
    article.appendChild(bookInfo);

    bookGrid.appendChild(article);
  });
}

async function handleSearch(event) {
  event.preventDefault();

  const query = searchInput.value.trim();

  if (!query) {
    console.log('Empty query');
    return;
  }

  console.log('Searching for:', query);
  showLoading();

  try {
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=20`;
    console.log('API URL:', url);

    const response = await fetch(url);
    console.log('Response status:', response.status);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('Data received:', data);
    console.log('Number of docs:', data.docs ? data.docs.length : 0);

    displayBooks(data.docs || []);

  } catch (error) {
    console.error('Search error:', error);
    showError('An error occurred while searching. Please check your connection and try again.');
  }
}

if (searchForm) {
  searchForm.addEventListener('submit', handleSearch);
}

const menuBtn = document.querySelector('.menu-btn');
const navList = document.querySelector('.nav-list');

if (menuBtn && navList) {
  menuBtn.addEventListener('click', () => {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', !isExpanded);
    navList.classList.toggle('nav-list-active');
    if (!isExpanded) {
      navList.style.display = 'flex';
    } else {
      navList.style.display = 'none';
    }
  });
}


const themeToggleBtn = document.querySelector('.theme-toggle-btn');
const themeIcon = document.querySelector('.theme-icon');

function loadTheme() {
  const savedTheme = localStorage.getItem('booknookTheme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeIcon.textContent = '☀️';
  } else {
    document.body.classList.remove('dark-mode');
    themeIcon.textContent = '🌙';
  }
}

function toggleTheme() {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  
  if (isDark) {
    themeIcon.textContent = '☀️';
    localStorage.setItem('booknookTheme', 'dark');
  } else {
    themeIcon.textContent = '🌙';
    localStorage.setItem('booknookTheme', 'light');
  }
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', toggleTheme);
  loadTheme();
}
const defaultBooks = [
  {
    id: 1,
    title: 'Dune',
    author: 'Frank Herbert',
    coverUrl: 'assets/images/cover-dune.jpg',
    status: 'reading',
    dateAdded: '2026-01-15',
    details: 'A science fiction novel set on the desert planet Arrakis, following Paul Atreides and his journey.'
  },
  {
    id: 2,
    title: '1984',
    author: 'George Orwell',
    coverUrl: 'assets/images/cover-1984.jpg',
    status: 'want',
    dateAdded: '2026-01-20',
    details: 'A dystopian novel set in a totalitarian society under constant surveillance by Big Brother.'
  },
  {
    id: 3,
    title: 'Harry Potter and the Philosopher Stone',
    author: 'J.K. Rowling',
    coverUrl: 'assets/images/cover-harrypotter.jpg',
    status: 'finished',
    dateAdded: '2026-01-10',
    details: 'A young wizard discovers his magical heritage and begins his education at Hogwarts School.'
  },
  {
    id: 4,
    title: 'Life of Pi',
    author: 'Yann Martel',
    coverUrl: 'assets/images/cover-lifeofpi.jpg',
    status: 'reading',
    dateAdded: '2026-01-25',
    details: 'A boy survives a shipwreck and is stranded on a lifeboat with a Bengal tiger named Richard Parker.'
  }
];

function loadBooks() {
  const savedBooks = localStorage.getItem('booknookBooks');
  if (savedBooks) {
    return JSON.parse(savedBooks);
  }
  return defaultBooks;
}

function saveBooks() {
  localStorage.setItem('booknookBooks', JSON.stringify(books));
}

let books = loadBooks();

function getStatusText(status) {
  if (status === 'want') return 'Want to Read';
  if (status === 'reading') return 'Currently Reading';
  if (status === 'finished') return 'Read';
  return status;
}

function updateStatistics() {
  const totalBooks = books.length;
  const wantCount = books.filter(b => b.status === 'want').length;
  const readingCount = books.filter(b => b.status === 'reading').length;
  const finishedCount = books.filter(b => b.status === 'finished').length;
  const statCards = document.querySelectorAll('.stat-card');
  if (statCards.length >= 3) {
    statCards[0].querySelector('.stat-number').textContent = totalBooks;
    statCards[1].querySelector('.stat-number').textContent = readingCount;
    statCards[2].querySelector('.stat-number').textContent = finishedCount;
  }
}

function changeBookStatus(bookId, newStatus, badgeElement, selectorElement) {
  const book = books.find(b => b.id === bookId);
  if (book) {
    book.status = newStatus;
    badgeElement.className = 'status-badge status-' + newStatus;
    badgeElement.textContent = getStatusText(newStatus);
    selectorElement.value = newStatus;
    saveBooks();
    updateStatistics();
  }
}

function removeBook(bookId) {
  const bookIndex = books.findIndex(b => b.id === bookId);
  if (bookIndex !== -1) {
    books.splice(bookIndex, 1);
    saveBooks();
    renderShelf(books);
    updateStatistics();
  }
}

function renderShelf(booksList) {
  const bookGrid = document.getElementById('bookGrid');
  if (!bookGrid) return;
  bookGrid.innerHTML = '';
  if (booksList.length === 0) {
    const emptyMessage = document.createElement('p');
    emptyMessage.textContent = 'Your shelf is empty. Start adding books to your collection!';
    emptyMessage.style.textAlign = 'center';
    emptyMessage.style.color = 'var(--color-text-secondary)';
    emptyMessage.style.padding = 'var(--space-8)';
    emptyMessage.style.gridColumn = '1 / -1';
    bookGrid.appendChild(emptyMessage);
    return;
  }
  booksList.forEach(book => {
    const bookCard = document.createElement('article');
    bookCard.className = 'book-card';
    bookCard.setAttribute('tabindex', '0');
    bookCard.setAttribute('data-book-id', book.id);
    const bookCover = document.createElement('img');
    bookCover.src = book.coverUrl;
    bookCover.alt = 'Book cover of ' + book.title + ' by ' + book.author;
    bookCover.className = 'book-cover';
    const bookInfo = document.createElement('div');
    bookInfo.className = 'book-info';
    const bookTitle = document.createElement('h3');
    bookTitle.className = 'book-title';
    bookTitle.textContent = book.title;
    const bookAuthor = document.createElement('p');
    bookAuthor.className = 'book-author';
    bookAuthor.textContent = book.author;
    const statusBadge = document.createElement('span');
    statusBadge.className = 'status-badge status-' + book.status;
    statusBadge.textContent = getStatusText(book.status);
    const statusSelector = document.createElement('select');
    statusSelector.className = 'status-selector';
    const optionWant = document.createElement('option');
    optionWant.value = 'want';
    optionWant.textContent = 'Want to Read';
    const optionReading = document.createElement('option');
    optionReading.value = 'reading';
    optionReading.textContent = 'Currently Reading';
    const optionFinished = document.createElement('option');
    optionFinished.value = 'finished';
    optionFinished.textContent = 'Read';
    statusSelector.appendChild(optionWant);
    statusSelector.appendChild(optionReading);
    statusSelector.appendChild(optionFinished);
    statusSelector.value = book.status;
    statusSelector.addEventListener('change', (e) => {
      changeBookStatus(book.id, e.target.value, statusBadge, statusSelector);
    });
    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-btn';
    removeBtn.textContent = 'Remove';
    removeBtn.setAttribute('data-book-id', book.id);
    bookInfo.appendChild(bookTitle);
    bookInfo.appendChild(bookAuthor);
    bookInfo.appendChild(statusBadge);
    bookInfo.appendChild(statusSelector);
    bookInfo.appendChild(removeBtn);
    bookCard.appendChild(bookCover);
    bookCard.appendChild(bookInfo);
    bookGrid.appendChild(bookCard);
  });
}

let currentFilter = 'all';
let currentSort = 'title';

function filterBooks(status) {
  currentFilter = status;
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    const btnText = btn.textContent.toLowerCase().replace(/\s+/g, '');
    if (btnText === status || (status === 'all' && btn.textContent === 'All')) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  applyFiltersAndSort();
}

function sortBooks(booksToSort, sortBy) {
  const sortedBooks = [...booksToSort];
  if (sortBy === 'title') {
    sortedBooks.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === 'author') {
    sortedBooks.sort((a, b) => a.author.localeCompare(b.author));
  } else if (sortBy === 'date') {
    sortedBooks.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
  }
  return sortedBooks;
}

function applyFiltersAndSort() {
  let filteredBooks = books;
  if (currentFilter !== 'all') {
    filteredBooks = books.filter(book => {
      if (currentFilter === 'wanttoread') return book.status === 'want';
      if (currentFilter === 'reading') return book.status === 'reading';
      if (currentFilter === 'finished') return book.status === 'finished';
      return true;
    });
  }
  const sortedBooks = sortBooks(filteredBooks, currentSort);
  renderShelf(sortedBooks);
  updateStatistics();
}

if (document.getElementById('bookGrid')) {
  const bookGrid = document.getElementById('bookGrid');
  bookGrid.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-btn')) {
      const bookId = parseInt(e.target.getAttribute('data-book-id'));
      removeBook(bookId);
    }
  });
  renderShelf(books);
}

if (document.querySelector('.filter-section')) {
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach((btn, index) => {
    if (index === 0) btn.classList.add('active');
    btn.addEventListener('click', () => {
      const btnText = btn.textContent.toLowerCase().replace(/\s+/g, '');
      let filterValue = 'all';
      if (btnText === 'wanttoread') filterValue = 'wanttoread';
      if (btnText === 'reading') filterValue = 'reading';
      if (btnText === 'finished') filterValue = 'finished';
      filterBooks(filterValue);
    });
  });
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      applyFiltersAndSort();
    });
  }
  updateStatistics();
}
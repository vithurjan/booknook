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

const books = [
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
  },
  {
    id: 5,
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    coverUrl: 'assets/images/cover-hobbit.jpg',
    status: 'want',
    dateAdded: '2026-01-18',
    details: 'Bilbo Baggins embarks on an unexpected adventure with dwarves to reclaim their mountain home.'
  },
  {
    id: 6,
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    coverUrl: 'assets/images/cover-mockingbird.jpg',
    status: 'finished',
    dateAdded: '2026-01-12',
    details: 'A young girl grows up in the American South during the 1930s, witnessing racial injustice.'
  }
];

function getStatusText(status) {
  if (status === 'want') {
    return 'Want to Read';
  } else if (status === 'reading') {
    return 'Currently Reading';
  } else if (status === 'finished') {
    return 'Read';
  }
  return status;
}

function changeBookStatus(bookId, newStatus, badgeElement, selectorElement) {
  const book = books.find(b => b.id === bookId);
  if (book) {
    book.status = newStatus;
    
    badgeElement.className = 'status-badge status-' + newStatus;
    badgeElement.textContent = getStatusText(newStatus);
    
    selectorElement.value = newStatus;
  }
}

function renderShelf(booksList) {
  const bookGrid = document.getElementById('bookGrid');
  
  if (!bookGrid) {
    return;
  }
  
  bookGrid.innerHTML = '';
  
  booksList.forEach(book => {
    const bookCard = document.createElement('article');
    bookCard.className = 'book-card';
    bookCard.setAttribute('tabindex', '0');
    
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
    
    bookInfo.appendChild(bookTitle);
    bookInfo.appendChild(bookAuthor);
    bookInfo.appendChild(statusBadge);
    bookInfo.appendChild(statusSelector);
    
    bookCard.appendChild(bookCover);
    bookCard.appendChild(bookInfo);
    
    bookGrid.appendChild(bookCard);
  });
}

if (document.getElementById('bookGrid')) {
  renderShelf(books);
}
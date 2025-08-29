// Select elements
const bookForm = document.getElementById("book-form");
const bookList = document.getElementById("book-list");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");
let books = JSON.parse(localStorage.getItem("books")) || [];

// Render books
function renderBooks() {
  let filteredBooks = [...books];

  // Search filter
  const searchValue = searchInput.value.toLowerCase();
  if (searchValue) {
    filteredBooks = filteredBooks.filter(book =>
      book.title.toLowerCase().includes(searchValue) ||
      book.author.toLowerCase().includes(searchValue) ||
      book.isbn.toLowerCase().includes(searchValue)
    );
  }

  // Sorting
  const sortBy = sortSelect.value;
  if (sortBy) {
    filteredBooks.sort((a, b) =>
      a[sortBy].localeCompare(b[sortBy])
    );
  }

  // Display
  bookList.innerHTML = "";
  filteredBooks.forEach((book, index) => {
    const li = document.createElement("li");
    li.className = "book-item";
    li.innerHTML = `
      <div>
        <span>${book.title} - ${book.author}</span>
        <small>ISBN: ${book.isbn}</small>
      </div>
      <div>
        <button class="edit-btn" onclick="editBook(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteBook(${index})">Delete</button>
      </div>
    `;
    bookList.appendChild(li);
  });
}

// Add or update book
bookForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const isbn = document.getElementById("isbn").value;

  if (bookForm.dataset.editIndex !== undefined) {
    books[bookForm.dataset.editIndex] = { title, author, isbn };
    delete bookForm.dataset.editIndex;
  } else {
    books.push({ title, author, isbn });
  }

  localStorage.setItem("books", JSON.stringify(books));
  renderBooks();
  bookForm.reset();
});

// Edit book
function editBook(index) {
  const book = books[index];
  document.getElementById("title").value = book.title;
  document.getElementById("author").value = book.author;
  document.getElementById("isbn").value = book.isbn;
  bookForm.dataset.editIndex = index;
}

// Delete book
function deleteBook(index) {
  books.splice(index, 1);
  localStorage.setItem("books", JSON.stringify(books));
  renderBooks();
}

// Search + Sort events
searchInput.addEventListener("input", renderBooks);
sortSelect.addEventListener("change", renderBooks);

// Initial render
renderBooks();
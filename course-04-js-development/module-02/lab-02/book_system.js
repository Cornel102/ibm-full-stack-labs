let books = [];
let editingIndex = null;

const submitBtn = document.getElementById('submitBtn');
submitBtn.addEventListener('click', addOrUpdateBook);

function addOrUpdateBook() {
    const name = document.getElementById('bookName').value.trim();
    const authorName = document.getElementById('authorName').value.trim();
    const bookDescription = document.getElementById('bookDescription').value.trim();
    const pagesNumber = parseInt(document.getElementById('pagesNumber').value, 10);

    if (!name || !authorName || !bookDescription || Number.isNaN(pagesNumber) || pagesNumber <= 0) {
        alert('Please fill in all fields correctly (pages must be greater than 0).');
        return;
    }

    const book = { name, authorName, bookDescription, pagesNumber };

    if (editingIndex !== null) {
        books[editingIndex] = book;
        editingIndex = null;
        submitBtn.textContent = 'Add Book';
    } else {
        books.push(book);
    }

    showBooks();
    clearInputs();
}

function showBooks() {
    const booksContainer = document.getElementById('books');
    booksContainer.innerHTML = '';

    books.forEach((book, index) => {
        const card = document.createElement('div');

        const heading = document.createElement('h3');
        heading.textContent = `Book #${index + 1}`;

        const namePara = createLabeledParagraph('Book Name: ', book.name);
        const authorPara = createLabeledParagraph('Author Name: ', book.authorName);
        const descPara = createLabeledParagraph('Book Description: ', book.bookDescription);
        const pagesPara = createLabeledParagraph('No. of Pages: ', `${book.pagesNumber} page(s)`);

        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', () => editBook(index));

        card.append(heading, namePara, authorPara, descPara, pagesPara, editBtn);
        booksContainer.appendChild(card);
    });
}

function createLabeledParagraph(label, value) {
    const p = document.createElement('p');
    const strong = document.createElement('strong');
    strong.textContent = label;
    p.append(strong, document.createTextNode(value));
    return p;
}

function editBook(index) {
    const book = books[index];
    document.getElementById('bookName').value = book.name;
    document.getElementById('authorName').value = book.authorName;
    document.getElementById('bookDescription').value = book.bookDescription;
    document.getElementById('pagesNumber').value = book.pagesNumber;

    editingIndex = index;
    submitBtn.textContent = 'Update Book';
}

function clearInputs() {
    document.getElementById('bookName').value = '';
    document.getElementById('authorName').value = '';
    document.getElementById('bookDescription').value = '';
    document.getElementById('pagesNumber').value = '';
}

function deletebook(index) {
    // Remove the book entry at the given index
    books.splice(index, 1);
    showbooks(); // Refresh the book list after deletion
}



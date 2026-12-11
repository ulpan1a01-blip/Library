
const API = '/api/books';
const form = document.getElementById('bookForm');

let editId = null;

async function loadBooks() {
    const response = await fetch(API);

    if (!response.ok) {
        throw new Error('Error loading books');
    }

    const books = await response.json();
    const container = document.getElementById('books');

    container.replaceChildren();

    books.forEach(book => {
        const card = document.createElement('div');
        card.className = 'card';

        const title = document.createElement('h3');
        title.textContent = book.title;

        const author = document.createElement('p');
        author.textContent = book.author;

        const price = document.createElement('p');
        price.textContent = book.price + ' ₸';

        const edit = document.createElement('button');
        edit.textContent = 'Edit';
        edit.onclick = () => editBook(book);

        const remove = document.createElement('button');
        remove.textContent = 'Delete';
        remove.className = 'delete';
        remove.onclick = () => deleteBook(book.id);

        card.append(title, author, price, edit, remove);
        container.append(card);
    });
}

form.addEventListener('submit', async e => {
    e.preventDefault();

    const book = {
        title: document.getElementById('title').value,
        author: document.getElementById('author').value,
        price: Number(document.getElementById('price').value)
    };

    const response = await fetch(
        editId ? `${API}/${editId}` : API,
        {
            method: editId ? 'PUT' : 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(book)
        }
    );

    if (!response.ok) {
        alert('Error saving book');
        return;
    }

    editId = null;
    form.reset();
    loadBooks();
});

function editBook(book) {
    editId = book.id;

    document.getElementById('title').value = book.title;
    document.getElementById('author').value = book.author;
    document.getElementById('price').value = book.price;
}

async function deleteBook(id) {
    const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
    });

    if (!response.ok) {
        alert('Error deleting book');
        return;
    }

    if (editId === id) {
        editId = null;
        form.reset();
    }

    loadBooks();
}

loadBooks().catch(err => alert(err.message));

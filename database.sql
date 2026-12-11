
CREATE TABLE books (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    price NUMERIC(10, 2) NOT NULL
);

INSERT INTO books (title, author, price)
VALUES
    ('Harry Potter', 'J.K. Rowling', 5000),
    ('The Hobbit', 'J.R.R. Tolkien', 4500),
    ('1984', 'George Orwell', 3500);

const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Your routes here

let books = [];

app.get('/whoami', (req, res) => {

    res.status(200).json({ studentNumber: '2719933' });
});


app.get('/books', (req, res) => {
    res.status(200).json(books);
});


app.get('/books/:id', (req, res) => {
    const requestedId = req.params.id;

    const book = books.find(b => b.id === requestedId);
    
    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    res.status(200).json(book);
});


app.post('/books', (req, res) => {
    const { id, title, details } = req.body;
    
    if (!id || !title) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const newBook = {
        id: id,
        title: title,
    
        details: details || []
    }

    books.push(newBook);
    res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
    const book = books.find(b => b.id === req.params.id);
    
    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }
    
    const { title } = req.body;
    
    if (!title) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    book.title = title;
    
    res.status(200).json(book);
});


app.delete('/books/:id', (req, res) => {
    
    const bookIndex = books.findIndex(b => b.id === req.params.id);
    
    if (bookIndex === -1) {
        return res.status(404).json({ error: "Book not found" });
    }
    
    books.splice(bookIndex, 1);
    
    res.status(204).send(); 
});


app.post('/books/:id/details', (req, res) => {
    const book = books.find(b => b.id === req.params.id);

    if(!book){
        return res.status(404).json({ error: "Book not found" });
    }

    const newDetail = req.body;

    if (!book.details) {
        book.details = [];
    }

    book.details.push(newDetail);
    
    res.status(201).json(book);
});


app.delete('/books/:id/details/:detailId' , (req,res) => {

    const book = books.find(b => b.id === req.params.id);

    if(!book){
        return res.status(404).json({ error: "Book not found" });
        }

    if (!book.details) {
        return res.status(404).json({ error: "Book or detail not found" });
    }
    
    const detailIndex = book.details.findIndex(d => d.id === req.params.detailId);

    if (detailIndex === -1) {
        return res.status(404).json({ error: "Book or detail not found" });
    }

    book.details.splice(detailIndex, 1);

    res.status(204).send();
})


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
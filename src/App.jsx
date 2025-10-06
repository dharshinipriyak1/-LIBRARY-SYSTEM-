import React, { useState } from 'react';
import './App.css';
import harry1 from "./assets/harry1.jpg";
import harry2 from "./assets/harry2.jpg";
import horror from "./assets/horror.jpg";
import habits from "./assets/habits.webp";
import atomic from "./assets/atomic.jpg";


function App() {
  const [currentPage, setCurrentPage] = useState('login'); 
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');


  // Simple 6 books data with all images
  const books = [
    { id: 1, title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", image: harry1, available: true },
    { id: 2, title: "Harry Potter and the Chamber of Secrets", author: "J.K. Rowling", image: harry2, available: true },
    { id: 3, title: "Horrors of the Night", author: "Tom Coleman", image: horror, available: false },
    { id: 4, title: "The 7 Habits of Highly Effective People", author: "Stephen R. Covey", image: habits, available: true },
    { id: 5, title: "Atomic Habits", author: "James Clear", image : atomic , available: true }
  ];

  const handleBookSelect = (book) => {
    setSelectedBook(book);
    setCurrentPage('bookDetails');
  };
  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage('search');
  };
  
const handleLogin = () => {
  if (email === '' || password === '') {
    alert('Please enter email & password');
  } else {
    setCurrentPage('dashboard');
  }
};

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return (
          <div className="page">
            <div className="header">
              <div className="logo">LIBRARY</div>
              <div className='nav'>
                <span className="nav-item active">Home</span>
                <span className="nav-item">Dashboard</span>
                <span className="nav-item">Book Details</span>
              </div>

            </div>
            <div className="content-container">
              <h2>Login / Signup</h2>
              <div className="form-group">
                <label>Email</label>
                <input type="text" placeholder="Enter Email" value={email} onChange={(e) => setEmail(e.target.value)}/>
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
              <button className="btn-primary" onClick={handleLogin}>Login</button>
            </div>
          </div>
        );

      case 'dashboard':
        return (
          <div className="page">
            <div className="header">
              <div className="logo">LIBRARY</div>
              <div className="nav">
                <span className="nav-item">Home</span>
                <span className="nav-item  active">Dashboard</span>
                <span className="nav-item">Book Details</span>
              </div>
            </div>
            <div className="content">
              <form onSubmit={(e) => { e.preventDefault(); setCurrentPage('search'); }} className="search-form">
                <input type="text" placeholder="Search books..." />
                <button type="submit">Search</button>
              </form>
              <div className="recent-books">
                <h3>Recent Books</h3>
                <div className="book-list">
                  {books.map(book => (
                    <div key={book.id} className="book-item" onClick={() => handleBookSelect(book)}>
                      <div className="book-image">
                        <img src={book.image} alt={book.title} />
                      </div>
                      <div className="book-info">
                        <h3>{book.title}</h3>
                        <p>{book.author}</p>
                        <span className={`status ${book.available ? 'available' : 'borrowed'}`}>
                          {book.available ? 'Available' : 'Borrowed'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'search':
        const filteredBooks = books.filter(book =>
          book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          book.author.toLowerCase().includes(searchQuery.toLowerCase())
        );

        return (
          <div className="page">
            <div className="header">
              <div className="logo">LIBRARY</div>
                <div className="nav">
                <span className="nav-item">Home</span>
                <span className="nav-item">Dashboard</span>
                <span className="nav-item active">Book Details</span>
              </div>
              </div>
            
            <div className="content">
              <h2>Search Books</h2>
              <form onSubmit={handleSearch} className="search-form">
                <input
                  type="text"
                  placeholder="Search by title or author..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit">Search</button>
              </form>
              <div className="book-list">
                {filteredBooks.map(book => (
                  <div key={book.id} className="book-item" onClick={() => handleBookSelect(book)}>
                    <div className="book-image">
                      <img src={book.image} alt={book.title} />
                    </div>
                    <div className="book-info">
                      <h3>{book.title}</h3>
                      <p>{book.author}</p>
                      <span className={`status ${book.available ? 'available' : 'borrowed'}`}>
                        {book.available ? 'Available' : 'Borrowed'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'bookDetails':
        return (
          <div className="page">
            <div className="header">
              <div className="logo">LIBRARY</div>
              <div className="nav">
                <span className="nav-item active" onClick={() => setCurrentPage('dashboard')}>Home</span>
              </div>
            </div>
            <div className="content">
              <h2>Book Details Page</h2>
              <div className="book-details">
                <div className="book-image-large">
                  <img src={selectedBook?.image} alt={selectedBook?.title} />
                </div>
                <div className="book-info">
                  <h3>{selectedBook?.title}</h3>
                  <p>{selectedBook?.author}</p>
                  <div className="actions">
                    <button className="btn-primary" onClick={() => setCurrentPage('borrow')}>Reserve</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'borrow':
        return (
          <div className="page">
            <div className="header">
              <div className="logo">LIBRARY</div>
            </div>
            <div className="content">
              <h2>Borrow Book</h2>
              <div className="borrow-section">
                <div className="book-image-large" style={{ marginBottom: '2rem' }}>
                  <img src={selectedBook?.image} alt={selectedBook?.title} />
                </div>
                <h3>{selectedBook?.title}</h3>
                <p>By {selectedBook?.author}</p>
                <p><strong>Status:</strong> Borrowed</p>
                <button className="btn-primary" onClick={() => setCurrentPage('success')}>Borrow Book</button>
              </div>
            </div>
          </div>
        );

      case 'success':
        return (
          <div className="page">
            <div className="header">
              <div className="logo">LIBRARY</div>
            </div>
            <div className="content">
              <h2>Reservation Successful</h2>
              <div className="success-message">
                <p>Your book has been reserved successfully!</p>
                <button className="btn-primary" onClick={() => setCurrentPage('dashboard')}>Back to Home</button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="App">
      {renderPage()}
    </div>
  );
}

export default App;
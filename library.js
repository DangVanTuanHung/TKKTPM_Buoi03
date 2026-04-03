class Library {
  constructor() {
    if (Library.instance) return Library.instance;
    this.books = [];
    this.observers = [];
    Library.instance = this;
  }

  addBook(book) {
    this.books.push(book);
  }

  getBooks() {
    return this.books;
  }

  addObserver(observer) {
    this.observers.push(observer);
  }

  notify(book) {
    this.observers.forEach(o => o.update(book));
  }
}

module.exports = new Library();
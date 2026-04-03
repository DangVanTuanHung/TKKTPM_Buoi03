class Book {
  constructor(title, author, type) {
    this.title = title;
    this.author = author;
    this.type = type;
  }
}

class BookFactory {
  static createBook(type, title, author) {
    switch (type) {
      case "paper":
        return new Book(title, author, "Sách giấy");
      case "ebook":
        return new Book(title, author, "Sách điện tử");
      case "audio":
        return new Book(title, author, "Sách nói");
      default:
        throw new Error("Loại sách không hợp lệ");
    }
  }
}

module.exports = BookFactory;
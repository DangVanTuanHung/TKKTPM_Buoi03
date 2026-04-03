class User {
  constructor(name) {
    this.name = name;
  }

  update(book) {
    console.log(`${this.name} nhận thông báo: Sách "${book.title}" đã hết hạn!`);
  }
}

module.exports = User;
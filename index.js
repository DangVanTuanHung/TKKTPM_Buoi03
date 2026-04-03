const library = require("./library");
const BookFactory = require("./bookFactory");
const { SearchByTitle, SearchContext } = require("./searchStrategy");
const User = require("./observer");
const { Borrow, ExtendTimeDecorator } = require("./decorator");

// Singleton + Factory
const book1 = BookFactory.createBook("paper", "Doraemon", "Fujiko");
const book2 = BookFactory.createBook("ebook", "NodeJS", "Ryan");

library.addBook(book1);
library.addBook(book2);

// Strategy
const search = new SearchContext();
search.setStrategy(new SearchByTitle());
console.log("Search:", search.execute(library.getBooks(), "Doraemon"));

// Observer
const user1 = new User("TuanHung");
library.addObserver(user1);
library.notify(book1);

// Decorator
let borrow = new Borrow();
borrow = new ExtendTimeDecorator(borrow);
console.log("Borrow:", borrow.cost());
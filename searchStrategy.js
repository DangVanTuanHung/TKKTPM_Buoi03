class SearchByTitle {
  search(books, keyword) {
    return books.filter(b => b.title.includes(keyword));
  }
}

class SearchByAuthor {
  search(books, keyword) {
    return books.filter(b => b.author.includes(keyword));
  }
}

class SearchByType {
  search(books, keyword) {
    return books.filter(b => b.type.includes(keyword));
  }
}

class SearchContext {
  setStrategy(strategy) {
    this.strategy = strategy;
  }

  execute(books, keyword) {
    return this.strategy.search(books, keyword);
  }
}

module.exports = {
  SearchByTitle,
  SearchByAuthor,
  SearchByType,
  SearchContext
};
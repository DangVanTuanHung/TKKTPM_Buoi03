class Borrow {
  cost() {
    return "Mượn sách";
  }
}

class ExtendTimeDecorator {
  constructor(borrow) {
    this.borrow = borrow;
  }

  cost() {
    return this.borrow.cost() + " + Gia hạn";
  }
}

class SpecialEditionDecorator {
  constructor(borrow) {
    this.borrow = borrow;
  }

  cost() {
    return this.borrow.cost() + " + Bản đặc biệt";
  }
}

module.exports = {
  Borrow,
  ExtendTimeDecorator,
  SpecialEditionDecorator
};
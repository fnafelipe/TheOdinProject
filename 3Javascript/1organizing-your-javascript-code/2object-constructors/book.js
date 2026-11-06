function Book(title, author, numberOfPages, wasRead) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.title = title;
  this.author = author;
  this.numberOfPages = numberOfPages;
  this.wasRead = wasRead;
  this.info = function () {
    return `${this.title} by ${this.author}, ${this.numberOfPages} pages, ${
      wasRead ? "already read" : "not riden yet"
    }`;
  };
}

let book1 = new Book("The Hobbit", "J R R", 295, true);
let book2 = new Book("The Hobbit 2", "J R R", 311, false);

console.log(book1.info());
console.log(book2.info());

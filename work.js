// Array of book objects
const books = [
  {
    title: "1984",
    authorName: "George Orwell",
    releaseYear: 1949
  },
  {
    title: "Brave New World",
    authorName: "Aldous Huxley",
    releaseYear: 1932
  },
  {
    title: "Fahrenheit 451",
    authorName: "Ray Bradbury",
    releaseYear: 1953
  },
  {
    title: "The Great Gatsby",
    authorName: "F. Scott Fitzgerald",
    releaseYear: 1925
  }
];

// Callback function for sorting by release year
function sortByYear(book1, book2) {
  if (book1.releaseYear < book2.releaseYear) {
    return -1;
  } else if (book1.releaseYear > book2.releaseYear) {
    return 1;
  } else {
    return 0;
  }
}

// Filter books released on or before 1950
const filteredBooks = books.filter(book => book.releaseYear <= 1950);

// Sort the filtered books by release year (ascending)
filteredBooks.sort(sortByYear);
console.log(filteredBooks);
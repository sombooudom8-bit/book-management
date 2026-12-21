let books = [
  { id: 1, title: "JavaScript Basics", price: 12.5, category: "Programming" },
  { id: 2, title: "Angkor History", price: 8, category: "History" },
];
let editId = null;
let deleteId = null;

const el = (id) => document.getElementById(id);

function showBooks() {
  const keyword = el("search").value.toLowerCase();
  el("tableBody").innerHTML = "";

  books
    .filter((book) => book.title.toLowerCase().includes(keyword))
    .forEach((book) => {
      const row = el("tableBody").insertRow();
      if (book.id === editId) row.className = "editing";

      [book.id, book.title, "$" + book.price.toFixed(2), book.category].forEach(
        (value) => (row.insertCell().textContent = value),
      );

      const actions = row.insertCell();
      if (book.id === deleteId) {
        actions.append(
          makeButton("Yes, delete", "delete", () => deleteBook(book.id)),
          " ",
          makeButton("No", "gray", () => {
            deleteId = null;
            showBooks();
          }),
        );
      } else {
        actions.append(
          makeButton("✏️ Edit", "", () => editBook(book.id)),
          " ",
          makeButton("🗑️ Delete", "delete", () => {
            deleteId = book.id;
            showBooks();
          }),
        );
      }
    });

  el("total").textContent = "Total books: " + books.length;
}

function makeButton(text, className, action) {
  const button = document.createElement("button");
  button.textContent = text;
  button.className = className;
  button.onclick = action;
  return button;
}

function saveBook() {
  const book = {
    id: Number(el("bookId").value),
    title: el("title").value.trim(),
    price: Number(el("price").value),
    category: el("category").value,
  };

  if (
    !Number.isInteger(book.id) ||
    book.id < 1 ||
    !book.title ||
    el("price").value === "" ||
    book.price < 0 ||
    !book.category
  ) {
    el("message").textContent = "Please fill in all fields correctly.";
    return;
  }

  if (editId === null) {
    if (books.some((b) => b.id === book.id)) {
      el("message").textContent = "This ID already exists.";
      return;
    }
    books.push(book);
  } else {
    const index = books.findIndex((b) => b.id === editId);
    books[index] = book;
  }
  clearForm();
}

function editBook(id) {
  const book = books.find((b) => b.id === id);
  editId = id;
  deleteId = null;
  el("bookId").value = book.id;
  el("bookId").disabled = true;
  el("title").value = book.title;
  el("price").value = book.price;
  el("category").value = book.category;
  el("saveBtn").textContent = "Update Book";
  el("cancelBtn").hidden = false;
  el("message").textContent = "";
  showBooks();
}

function deleteBook(id) {
  books = books.filter((b) => b.id !== id);
  deleteId = null;
  if (id === editId) clearForm();
  else showBooks();
}

function clearForm() {
  editId = null;
  ["bookId", "title", "price", "category", "message"].forEach((id) => {
    if (id === "message") el(id).textContent = "";
    else el(id).value = "";
  });
  el("bookId").disabled = false;
  el("saveBtn").textContent = "Add Book";
  el("cancelBtn").hidden = true;
  showBooks();
}

showBooks();

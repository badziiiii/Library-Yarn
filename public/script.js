document.getElementById("loadBooks").addEventListener("click", async () => {
  const response = await fetch("/books");
  const data = await response.json();
  const list = document.getElementById("bookList");
  list.innerHTML = "";

  Object.keys(data).forEach((isbn) => {
    const book = data[isbn];
    const div = document.createElement("div");
    div.classList.add("book");
    div.innerHTML = `<strong>${book.title}</strong> by ${book.author}`;
    list.appendChild(div);
  });
});

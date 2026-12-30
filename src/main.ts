import { deleteBook, setFinished, sortBooks, type BookSort } from "./books.ts"
import { renderPage } from "./page.ts"
import { search } from "./search.ts"
import { loadBooks, saveBooks } from "./storage.ts"

const root = document.querySelector("#shelf")!

let books = loadBooks()

let query = ""

let sort: BookSort = "title"

const show = () => {
  root.innerHTML = renderPage(sortBooks(search(books, query), sort), {
    query,
    sort,
  })
}

root.addEventListener("input", (event) => {
  const target = event.target as HTMLInputElement

  if (target.matches(".sort")) {
    sort = target.value as BookSort
  } else {
    query = target.value
  }

  show()
})

root.addEventListener("click", (event) => {
  const dataset = (event.target as HTMLElement).dataset
  const finishedId = dataset["finished"]

  if (finishedId !== undefined) {
    const book = books.find(({ id }) => id === Number(finishedId))
    const finished = book && book.finished === null
      ? new Date().toISOString().slice(0, 10)
      : null
    books = setFinished(books, Number(finishedId), finished)
    saveBooks(books)
    show()
    return
  }

  const id = dataset["delete"]

  if (id === undefined) return

  books = deleteBook(books, Number(id))
  saveBooks(books)
  show()
})

show()

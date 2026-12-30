import { setFinished, setRating, sortBooks, type BookSort } from "./books.ts"
import { renderPage } from "./page.ts"
import { search } from "./search.ts"
import { loadBooks, saveBooks } from "./storage.ts"
import { removeBook, restoreBook, type UndoDelete } from "./undo.ts"

const root = document.querySelector("#shelf")!

let books = loadBooks()

let query = ""

let sort: BookSort = "title"

let undo: UndoDelete | null = null

let undoTimer: ReturnType<typeof setTimeout> | undefined

const UNDO_MS = 10000

const clearUndo = () => {
  if (undoTimer !== undefined) clearTimeout(undoTimer)
  undoTimer = undefined
}

const expireUndo = () => {
  clearUndo()
  undo = null
  show()
}

const show = () => {
  root.innerHTML = renderPage(sortBooks(search(books, query), sort), {
    query,
    sort,
    undo: undo === null ? null : { title: undo.book.title },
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

  if (dataset["undo"] !== undefined) {
    if (undo === null) return
    clearUndo()
    books = restoreBook(books, undo)
    undo = null
    saveBooks(books)
    show()
    return
  }

  const rateId = dataset["rate"]

  if (rateId !== undefined) {
    const value = dataset["value"]
    const rating = value === undefined || value === "" ? null : Number(value)
    books = setRating(books, Number(rateId), rating)
    saveBooks(books)
    show()
    return
  }

  const id = dataset["delete"]

  if (id === undefined) return

  const removed = removeBook(books, Number(id))

  if (removed === null) return

  books = removed.books
  undo = removed.undo
  saveBooks(books)
  clearUndo()
  undoTimer = setTimeout(expireUndo, UNDO_MS)
  show()
})

show()

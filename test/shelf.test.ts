import assert from "node:assert/strict"
import { test } from "node:test"
import { addBook, byTitle, deleteBook, setFinished } from "../src/books.ts"
import { toCsv } from "../src/export.ts"
import { renderPage } from "../src/page.ts"
import { search } from "../src/search.ts"

const dune = {
  title: "Dune",
  author: "Frank Herbert",
  notes: "",
  cover: "covers/dune.jpg",
  added: "2026-01-02",
  finished: null,
  rating: null,
}

const emma = {
  title: "Emma",
  author: "Jane Austen",
  notes: "",
  cover: null,
  added: "2026-01-03",
  finished: "2026-02-01",
  rating: null,
}

const books = addBook(addBook([], emma), dune)

test("sorts by title", () => {
  assert.deepEqual(
    byTitle(books).map(({ title }) => title),
    ["Dune", "Emma"],
  )
})

test("searches titles and authors", () => {
  assert.equal(search(books, "herbert")[0]?.title, "Dune")
  assert.equal(search(books, "emma")[0]?.title, "Emma")
})

test("deletes a book", () => {
  assert.equal(deleteBook(books, 1).length, 1)
})

test("exports every book", () => {
  assert.equal(toCsv(books).split("\n").length, 3)
})

test("exports ratings with empty cells when unrated", () => {
  const rated = addBook(addBook([], dune), { ...emma, rating: 4 })
  const rows = toCsv(rated).split("\n")
  assert.equal(rows[0], '"Title","Author","Added","Author","Rating"')
  assert.equal(rows[1], '"Dune","Frank Herbert","2026-01-02","Frank Herbert",""')
  assert.equal(rows[2], '"Emma","Jane Austen","2026-01-03","Jane Austen","4"')
})

test("shows each book", () => {
  assert.match(renderPage(books, { query: "" }), /covers\/dune\.jpg/)
})

test("marks a book as finished", () => {
  const marked = setFinished(books, 1, "2026-12-30")
  assert.equal(marked.find(({ id }) => id === 1)?.finished, "2026-12-30")
  assert.deepEqual(marked.find(({ id }) => id === 2), books[1])
})

test("unmarks a finished book", () => {
  const unmarked = setFinished(books, 2, null)
  assert.equal(unmarked.find(({ id }) => id === 2)?.finished, null)
  assert.deepEqual(unmarked.find(({ id }) => id === 1), books[0])
})

test("renders finished state and toggle button", () => {
  const html = renderPage(setFinished(books, 1, "2026-12-30"), { query: "" })
  assert.match(html, new RegExp(`data-finished="1">Mark not finished`))
  assert.match(html, new RegExp(`data-finished="2">Mark finished`))
})

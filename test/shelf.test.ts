import assert from "node:assert/strict"
import { test } from "node:test"
import {
  addBook,
  byRating,
  byTitle,
  deleteBook,
  finishedOnly,
  setFinished,
  sortBooks,
} from "../src/books.ts"
import { toCsv } from "../src/export.ts"
import { renderPage } from "../src/page.ts"
import { search } from "../src/search.ts"
import { removeBook, restoreBook } from "../src/undo.ts"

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

test("sorts by rating, highest first, unrated last, ties by title", () => {
  const rated = [
    { ...dune, title: "Dune", rating: null },
    { ...emma, title: "Emma", rating: null },
    { ...dune, title: "Beloved", rating: 5 },
    { ...dune, title: "Atonement", rating: 5 },
    { ...dune, title: "Circe", rating: 3 },
    { ...dune, title: "Dracula", rating: 4 },
  ]
  assert.deepEqual(
    byRating(rated).map(({ title }) => title),
    ["Atonement", "Beloved", "Dracula", "Circe", "Dune", "Emma"],
  )
})

test("sortBooks defaults to title and switches to rating", () => {
  const rated = [
    { ...dune, title: "Dune", rating: 2 },
    { ...emma, title: "Emma", rating: 5 },
  ]
  assert.deepEqual(
    sortBooks(rated, "title").map(({ title }) => title),
    ["Dune", "Emma"],
  )
  assert.deepEqual(
    sortBooks(rated, "rating").map(({ title }) => title),
    ["Emma", "Dune"],
  )
})

test("renders a title/rating sort control defaulting to title", () => {
  const html = renderPage(books, { query: "" })
  assert.match(html, /<option value="title" selected>Title<\/option>/)
  const ratedHtml = renderPage(books, { query: "", sort: "rating" })
  assert.match(ratedHtml, /<option value="rating" selected>Rating<\/option>/)
})

test("searches titles and authors", () => {
  assert.equal(search(books, "herbert")[0]?.title, "Dune")
  assert.equal(search(books, "emma")[0]?.title, "Emma")
})

test("searches regardless of accents in titles and authors", () => {
  const accented = [
    addBook([], { ...dune, title: "Café", author: "René Garçon" })[0],
  ]
  assert.equal(search(accented, "cafe")[0]?.title, "Café")
  assert.equal(search(accented, "Garcon")[0]?.author, "René Garçon")
  assert.equal(search(accented, "CAFÉ")[0]?.title, "Café")
})

test("deletes a book", () => {
  assert.equal(deleteBook(books, 1).length, 1)
})

test("undo restores a deleted book with the same id and position", () => {
  const shelf = [
    { ...dune, id: 1, title: "Dune" },
    { ...emma, id: 2, title: "Emma" },
    { ...dune, id: 3, title: "Beloved" },
  ]
  const removed = removeBook(shelf, 2)
  assert.ok(removed)
  assert.deepEqual(removed.books.map(({ id }) => id), [1, 3])
  assert.deepEqual(restoreBook(removed.books, removed.undo), shelf)
})

test("renders the undo affordance only while a delete can be undone", () => {
  assert.doesNotMatch(renderPage(books, { query: "" }), /data-undo/)
  const html = renderPage(books, { query: "", undo: { title: "Dune" } })
  assert.match(html, /data-undo/)
  assert.match(html, /Deleted Dune/)
})

test("exports every book", () => {
  assert.equal(toCsv(books).split("\n").length, 3)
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

test("keeps only finished books", () => {
  assert.deepEqual(
    finishedOnly(books).map(({ title }) => title),
    ["Emma"],
  )
  assert.deepEqual(
    finishedOnly(setFinished(books, 2, "2026-12-31")).map(({ title }) => title),
    ["Emma", "Dune"],
  )
  assert.deepEqual(finishedOnly([]), [])
})

test("finished-only filter composes with search and sort", () => {
  const shelf = [
    { id: 1, ...dune, title: "Dune", finished: "2026-12-30", rating: 2 },
    { id: 2, ...emma, title: "Emma", finished: "2026-12-30", rating: 5 },
    { id: 3, ...dune, title: "Beloved", author: "Toni Morrison", finished: null, rating: 5 },
  ]
  assert.deepEqual(
    sortBooks(
      finishedOnly(search(shelf, "dune")),
      "title",
    ).map(({ title }) => title),
    ["Dune"],
  )
  assert.deepEqual(
    sortBooks(finishedOnly(search(shelf, "")), "rating").map(({ title }) => title),
    ["Emma", "Dune"],
  )
})

test("renders the finished-only control off by default", () => {
  const html = renderPage(books, { query: "" })
  assert.match(html, /<input type="checkbox" class="finished-only" \/> Finished only/)
  const filtered = renderPage(books, { query: "", finishedOnly: true })
  assert.match(filtered, /<input type="checkbox" class="finished-only" checked \/> Finished only/)
})

test("renders finished state and toggle button", () => {
  const html = renderPage(setFinished(books, 1, "2026-12-30"), { query: "" })
  assert.match(html, new RegExp(`data-finished="1">Mark not finished`))
  assert.match(html, new RegExp(`data-finished="2">Mark finished`))
})

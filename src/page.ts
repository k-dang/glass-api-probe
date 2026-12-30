import type { Book, BookSort } from "./books.ts"

export interface View {
  readonly query: string
  readonly sort?: BookSort
  readonly finishedOnly?: boolean
  readonly undo?: { readonly title: string } | null
}

const escape = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;")

const card = ({ id, author, notes, cover, finished }: Book) => `<li class="card">
    <img class="cover" src="${escape(cover ?? "")}" alt="" />
    <span>${escape(author)}</span> <span>${escape(notes)}</span>
    <span>${finished === null ? "Not finished" : "Finished"}</span>
    <button data-finished="${id}">${finished === null ? "Mark finished" : "Mark not finished"}</button>
    <button data-delete="${id}">Delete</button>
  </li>`

const sortControl = (sort: BookSort) => `<select class="sort">
    <option value="title"${sort === "title" ? " selected" : ""}>Title</option>
    <option value="rating"${sort === "rating" ? " selected" : ""}>Rating</option>
  </select>`

export const renderPage = (
  books: ReadonlyArray<Book>,
  { query, sort = "title", finishedOnly = false, undo = null }: View,
) => `
  <input class="search" value="${escape(query)}" placeholder="Search" />
  ${sortControl(sort)}
  <label><input type="checkbox" class="finished-only"${finishedOnly ? " checked" : ""} /> Finished only</label>
  ${undo === null ? "" : `<p class="undo" role="status">Deleted ${escape(undo.title)}. <button data-undo>Undo</button></p>`}
  ${books.length === 0 ? "<p>Nothign here yet</p>" : `<ul>${books.map(card).join("")}</ul>`}`

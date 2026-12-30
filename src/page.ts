import type { Book, BookSort } from "./books.ts"

export interface View {
  readonly query: string
  readonly sort?: BookSort
  readonly undo?: { readonly title: string } | null
}

const escape = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;")

const STARS = [1, 2, 3, 4, 5]

const stars = (rating: number | null) =>
  rating === null
    ? `<span class="stars" data-stars="unrated">Unrated</span>`
    : `<span class="stars" data-stars="${rating}">${"★".repeat(rating)}${"☆".repeat(5 - rating)}</span>`

const ratingControls = (id: number, rating: number | null) => `
    <span class="rating">
      ${STARS.map((value) =>
        `<button data-rate="${id}" data-value="${value}"${rating === value ? " aria-pressed=\"true\"" : ""}>${value}</button>`,
      ).join("")}
      <button data-rate="${id}" data-value="">Clear</button>
    </span>`

const card = ({ id, author, notes, cover, finished, rating }: Book) => `<li class="card">
    <img class="cover" src="${escape(cover ?? "")}" alt="" />
    <span>${escape(author)}</span> <span>${escape(notes)}</span>
    <span>${finished === null ? "Not finished" : "Finished"}</span>
    ${stars(rating)}
    ${ratingControls(id, rating)}
    <button data-finished="${id}">${finished === null ? "Mark finished" : "Mark not finished"}</button>
    <button data-delete="${id}">Delete</button>
  </li>`

const sortControl = (sort: BookSort) => `<select class="sort">
    <option value="title"${sort === "title" ? " selected" : ""}>Title</option>
    <option value="rating"${sort === "rating" ? " selected" : ""}>Rating</option>
  </select>`

export const renderPage = (
  books: ReadonlyArray<Book>,
  { query, sort = "title", undo = null }: View,
) => `
  <input class="search" value="${escape(query)}" placeholder="Search" />
  ${sortControl(sort)}
  ${undo === null ? "" : `<p class="undo" role="status">Deleted ${escape(undo.title)}. <button data-undo>Undo</button></p>`}
  ${books.length === 0 ? "<p>Nothign here yet</p>" : `<ul>${books.map(card).join("")}</ul>`}`

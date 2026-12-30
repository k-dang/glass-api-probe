import type { Book } from "./books.ts"

const normalize = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()

const buildIndex = (books: ReadonlyArray<Book>) =>
  books.map((book) => ({ book, text: normalize(`${book.title} ${book.author}`) }))

export const search = (books: ReadonlyArray<Book>, query: string) =>
  buildIndex(books)
    .filter(({ text }) => text.includes(normalize(query)))
    .map(({ book }) => book)

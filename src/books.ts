export interface Book {
  readonly id: number
  readonly title: string
  readonly author: string
  readonly notes: string
  readonly cover: string | null
  readonly added: string
  readonly finished: string | null
  readonly rating: number | null
}

export type BookSort = "title" | "rating"

export const byTitle = (books: ReadonlyArray<Book>) =>
  [...books].sort((a, b) => a.title.localeCompare(b.title))

export const byRating = (books: ReadonlyArray<Book>) =>
  [...books].sort(
    (a, b) =>
      (b.rating ?? 0) - (a.rating ?? 0) || a.title.localeCompare(b.title),
  )

export const finishedOnly = (books: ReadonlyArray<Book>) =>
  books.filter((book) => book.finished !== null)

export const sortBooks = (books: ReadonlyArray<Book>, sort: BookSort) =>
  sort === "rating" ? byRating(books) : byTitle(books)

export const addBook = (books: ReadonlyArray<Book>, book: Omit<Book, "id">) => [
  ...books,
  { ...book, id: Math.max(0, ...books.map(({ id }) => id)) + 1 },
]

export const deleteBook = (books: ReadonlyArray<Book>, id: number) =>
  books.filter((book) => book.id !== id)

export const setFinished = (
  books: ReadonlyArray<Book>,
  id: number,
  finished: string | null,
) => books.map((book) => (book.id === id ? { ...book, finished } : book))

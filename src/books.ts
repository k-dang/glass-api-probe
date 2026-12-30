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

export const byTitle = (books: ReadonlyArray<Book>) =>
  [...books].sort((a, b) => a.title.localeCompare(b.title))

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

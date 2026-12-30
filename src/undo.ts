import type { Book } from "./books.ts"

export interface UndoDelete {
  readonly book: Book
  readonly index: number
}

export const removeBook = (
  books: ReadonlyArray<Book>,
  id: number,
): { readonly books: ReadonlyArray<Book>; readonly undo: UndoDelete } | null => {
  const index = books.findIndex((book) => book.id === id)
  if (index === -1) return null
  const book = books[index]
  return {
    books: [...books.slice(0, index), ...books.slice(index + 1)],
    undo: { book, index },
  }
}

export const restoreBook = (
  books: ReadonlyArray<Book>,
  undo: UndoDelete,
): ReadonlyArray<Book> => [
  ...books.slice(0, undo.index),
  undo.book,
  ...books.slice(undo.index),
]

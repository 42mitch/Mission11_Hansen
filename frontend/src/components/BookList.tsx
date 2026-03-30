import { useEffect, useState } from 'react'
import type { Book } from '../types/Book'

interface ApiResponse {
  books: Book[]
  totalNumBooks: number
}

const BookList = () => {
  const [books, setBooks] = useState<Book[]>([])
  const [pageSize, setPageSize] = useState<number>(5)
  const [pageNum, setPageNum] = useState<number>(1)
  const [totalNumBooks, setTotalNumBooks] = useState<number>(0)
  const [sortOrder, setSortOrder] = useState<string>('asc')

  useEffect(() => {
    const fetchBooks = async () => {
      const response = await fetch(
        `http://localhost:5089/Books?pageSize=${pageSize}&pageNum=${pageNum}&sortOrder=${sortOrder}`
      )

      const data: ApiResponse = await response.json()
      setBooks(data.books)
      setTotalNumBooks(data.totalNumBooks)
    }

    fetchBooks()
  }, [pageSize, pageNum, sortOrder])

  const totalPages = Math.ceil(totalNumBooks / pageSize)

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Online Bookstore</h1>

      <div className="row mb-3">
        <div className="col-md-4 mb-2">
          <label className="form-label">Results per page</label>
          <select
            className="form-select"
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value))
              setPageNum(1)
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
          </select>
        </div>

        <div className="col-md-4 mb-2">
          <label className="form-label">Sort by title</label>
          <select
            className="form-select"
            value={sortOrder}
            onChange={(e) => {
              setSortOrder(e.target.value)
              setPageNum(1)
            }}
          >
            <option value="asc">A to Z</option>
            <option value="desc">Z to A</option>
          </select>
        </div>
      </div>

      <div className="row">
        {books.map((b) => (
          <div className="col-md-6 col-lg-4 mb-4" key={b.bookID}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{b.title}</h5>
                <p className="card-text mb-1"><strong>Author:</strong> {b.author}</p>
                <p className="card-text mb-1"><strong>Publisher:</strong> {b.publisher}</p>
                <p className="card-text mb-1"><strong>ISBN:</strong> {b.isbn}</p>
                <p className="card-text mb-1"><strong>Classification:</strong> {b.classification}</p>
                <p className="card-text mb-1"><strong>Category:</strong> {b.category}</p>
                <p className="card-text mb-1"><strong>Pages:</strong> {b.pageCount}</p>
                <p className="card-text"><strong>Price:</strong> ${b.price.toFixed(2)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <nav>
        <ul className="pagination">
          <li className={`page-item ${pageNum === 1 ? 'disabled' : ''}`}>
            <button
              className="page-link"
              onClick={() => setPageNum(pageNum - 1)}
            >
              Previous
            </button>
          </li>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <li
              key={num}
              className={`page-item ${pageNum === num ? 'active' : ''}`}
            >
              <button
                className="page-link"
                onClick={() => setPageNum(num)}
              >
                {num}
              </button>
            </li>
          ))}

          <li className={`page-item ${pageNum === totalPages ? 'disabled' : ''}`}>
            <button
              className="page-link"
              onClick={() => setPageNum(pageNum + 1)}
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default BookList
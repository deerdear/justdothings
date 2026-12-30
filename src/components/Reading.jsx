import { Link } from 'react-router-dom';
import allBooks from '../content/books/books.json';
import Section from './Section';

// books.json is in review order, so sort before slicing — otherwise "recent"
// is just whichever five happen to sit at the top of the file.
const books = [...allBooks]
  .filter((book) => !book.removed)
  .sort((a, b) => b.borrowed.localeCompare(a.borrowed));

const Reading = () => (
  <Section id="reading" title="Reading">
    <ul className="space-y-2">
      {books.slice(0, 5).map((book) => (
        <li key={`${book.title}|${book.author}`}>
          {/* Books read outside Libby have no link, so they render as text. */}
          {book.url ? <a href={book.url}>{book.title}</a> : book.title}
          {book.highlight && (
            <span className="font-bold text-sea" title="Especially good">
              *
            </span>
          )}
          <span className="text-slate">, {book.author}</span>
        </li>
      ))}
    </ul>
    <p className="mt-5">
      <Link to="/reading">All {books.length} books</Link>
    </p>
  </Section>
);

export default Reading;

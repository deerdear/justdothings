import { useState } from 'react';
import allBooks from '../content/books/books.json';
import { themeLabel } from '../content/books/themes';
import Page from '../components/Page';

// Titles marked "didn't actually read" during review stay in the file but
// never reach the page.
const books = [...allBooks]
  .filter((book) => !book.removed)
  // books.json is in review order, not date order, so sort here rather than
  // trusting the file to already be newest-first.
  .sort((a, b) => b.borrowed.localeCompare(a.borrowed));

// Not every book has a Libby URL, so identity is title + author.
const bookKey = (book) => `${book.title}|${book.author}`;

// Collapsed, the list reads as an index of titles. Native <details> rather than
// React state, so keyboard and find-in-page behaviour come for free.
const Book = ({ book }) => (
  <details>
    <summary className="cursor-pointer py-1 hover:text-ink">
      {book.title}
      {book.highlight && <span title="Especially good">*</span>}
      <span className="text-slate">, {book.author}</span>
    </summary>

    <div className="mb-4 mt-1 space-y-2 pl-5">
      {/* Books read outside Libby have no format or link, so the line is
          assembled from whatever is actually present. */}
      <p className="text-slate">
        {[
          book.format,
          book.series,
          themeLabel(book.theme),
          book.unfinished && 'unfinished',
        ]
          .filter(Boolean)
          .join(', ')}
      </p>
      {book.blurb && <p>{book.blurb}</p>}
      {book.note && <p>My note: {book.note}</p>}
      {book.url && (
        <p>
          <a href={book.url}>Libby</a>
        </p>
      )}
    </div>
  </details>
);

// Anything read before 2019 — including books whose read date is lost, filed
// under a 1900 sentinel — lands in a single "Earlier" bucket rather than a
// long tail of thin year sections.
const groupByYear = (entries) => {
  const years = new Map();
  for (const book of entries) {
    const year = book.borrowed.slice(0, 4);
    const key = year < '2019' ? 'Earlier' : year;
    if (!years.has(key)) years.set(key, []);
    years.get(key).push(book);
  }
  return [...years.entries()].sort(([a], [b]) => {
    if (a === 'Earlier') return 1;
    if (b === 'Earlier') return -1;
    return b.localeCompare(a);
  });
};

// The twelve fine-grained themes stay on each book's detail line; the filter
// row works in broader strokes, plus the starred books as their own view.
const FILTERS = [
  { key: 'highlights', label: 'Highlights', test: (b) => b.highlight },
  { key: 'scifi', label: 'Sci-Fi', themes: ['scifi'] },
  { key: 'fantasy', label: 'Fantasy', themes: ['fantasy'] },
  { key: 'fiction', label: 'Fiction', themes: ['literary', 'spy', 'thriller'] },
  { key: 'biographies', label: 'Biographies', themes: ['memoir'] },
  {
    key: 'nonfiction',
    label: 'Non-Fiction',
    themes: ['history', 'geopolitics', 'business', 'ideas', 'science', 'craft'],
  },
];

const FilterRow = ({ active, onPick }) => (
  <div className="flex flex-wrap -mx-2 gap-x-2 gap-y-1">
    {[{ key: null, label: 'All' }, ...FILTERS].map((f) => (
      <button
        key={f.key ?? 'all'}
        type="button"
        aria-pressed={active === f.key}
        onClick={() => onPick(f.key)}
        className={
          active === f.key
            ? 'bg-ink px-2 text-white'
            : 'px-2 hover:text-ink hover:underline'
        }
      >
        {f.label}
      </button>
    ))}
  </div>
);

const Reading = () => {
  const [filterKey, setFilterKey] = useState(null);
  const filter = FILTERS.find((f) => f.key === filterKey);
  const shown = filter
    ? books.filter(filter.test || ((b) => filter.themes.includes(b.theme)))
    : books;

  return (
    <Page title="Reading">
      <header className="space-y-4">
        <h1 className="text-5xl font-bold tracking-tight">Reading</h1>
        <p>
          {books.length} books, newest first. Click one for details and what I
          thought. * marks the especially good ones.
        </p>
        <FilterRow active={filterKey} onPick={setFilterKey} />
      </header>

      {groupByYear(shown).map(([year, yearBooks]) => (
        <section
          key={year}
          className="mt-12 gap-8 sm:grid sm:grid-cols-[9rem_1fr]"
        >
          <h2 className="mb-2">
            {year}{' '}
            <span className="font-normal text-slate">{yearBooks.length}</span>
          </h2>
          <div className="max-w-[42rem]">
            {yearBooks.map((book) => (
              <Book key={bookKey(book)} book={book} />
            ))}
          </div>
        </section>
      ))}
    </Page>
  );
};

export default Reading;

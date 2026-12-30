import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const SITE = 'Jonatan Luther-Bergquist';

const Page = ({ title, children }) => {
  useEffect(() => {
    document.title = title ? `${title} - ${SITE}` : SITE;
  }, [title]);

  return (
    <div className="max-w-[42rem] px-5 py-8 sm:px-12 sm:py-12">
      {title && (
        <p className="mb-8">
          <Link to="/">{SITE}</Link>
        </p>
      )}
      {children}
    </div>
  );
};

export default Page;

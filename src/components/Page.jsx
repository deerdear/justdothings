import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const SITE = 'Jonatan Luther-Bergquist';

export const SHELL = 'mx-auto max-w-[62rem] px-5 sm:px-10';

// Subpages get a slim band with the name; the homepage passes its own.
const Page = ({ title, banner, children }) => {
  useEffect(() => {
    document.title = title ? `${title} - ${SITE}` : SITE;
  }, [title]);

  return (
    <>
      {banner || (
        <div className="bg-sea text-white">
          <p className={`${SHELL} py-4 font-bold`}>
            <Link to="/" className="no-underline hover:text-white hover:underline">
              {SITE}
            </Link>
          </p>
        </div>
      )}
      <div className={`${SHELL} py-12 sm:py-16`}>{children}</div>
    </>
  );
};

export default Page;

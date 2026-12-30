import Page from './Page';

const Essay = ({ title, date, children }) => (
  <Page title={title}>
    <article className="space-y-4 [&_h2]:pt-4 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
      <header className="mb-6">
        <h1>{title}</h1>
        <p className="mt-1 text-neutral-600">{date}</p>
      </header>
      {children}
    </article>
  </Page>
);

export default Essay;

import Page from './Page';

const Essay = ({ title, date, children }) => (
  <Page title={title}>
    <article className="max-w-[40rem] space-y-4 [&_h2]:pt-4 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
      <header className="mb-8">
        <h1 className="text-4xl font-bold leading-tight tracking-tight">{title}</h1>
        <p className="mt-1 text-slate">{date}</p>
      </header>
      {children}
    </article>
  </Page>
);

export default Essay;

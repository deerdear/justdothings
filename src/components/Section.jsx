const Section = ({ id, title, children }) => (
  <section id={id} className="gap-8 sm:grid sm:grid-cols-[9rem_1fr]">
    <h2 className="mb-3">{title}</h2>
    <div className="min-w-0 max-w-[42rem]">{children}</div>
  </section>
);

export default Section;

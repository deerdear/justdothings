const Section = ({ id, title, children }) => (
  <section id={id} className="mt-10">
    <h2>{title}</h2>
    {children}
  </section>
);

export default Section;

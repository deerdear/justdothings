import Page from '../components/Page';
import Writing from '../components/Writing';
import Projects from '../components/Projects';
import Reading from '../components/Reading';
import Contact from '../components/Contact';

const Index = () => (
  <Page>
    <header className="space-y-4">
      <h1>Jonatan Luther-Bergquist</h1>
      <p>
        Investing at <a href="https://inflection.fund">Inflection</a>.
        Engineering physics. Building the{' '}
        <a href="https://eurodefense.tech">European Defense Tech Hub</a>.
      </p>
      <p>
        Most people realize too late that you can <i>just do things</i>: build a
        landing page, invest in startups, start a defense-tech community. The
        window is open longer than it looks.
      </p>
    </header>
    <main>
      <Writing />
      <Projects />
      <Reading />
      <Contact />
    </main>
  </Page>
);

export default Index;

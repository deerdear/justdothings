import Page, { SHELL } from '../components/Page';
import Wake from '../components/Wake';
import Writing from '../components/Writing';
import Projects from '../components/Projects';
import Reading from '../components/Reading';
import Contact from '../components/Contact';

const LINK = 'decoration-white/50 hover:text-white hover:decoration-white';

const Banner = () => (
  <header className="relative overflow-hidden bg-ink text-white">
    <div className={`${SHELL} relative z-10 pb-6 pt-12 lg:py-20`}>
      <div className="lg:max-w-[29rem]">
        <h1 className="whitespace-nowrap text-[clamp(2rem,11vw,2.6rem)] font-bold leading-none tracking-tight sm:text-6xl">
          Jonatan
          <br />
          Luther-Bergquist
        </h1>
        <p className="mt-6 text-lg sm:text-xl">
          Investing at{' '}
          <a href="https://inflection.fund" className={LINK}>
            Inflection
          </a>
          . Engineering physics. Building the{' '}
          <a href="https://eurodefense.tech" className={LINK}>
            European Defense Tech Hub
          </a>
          .
        </p>
      </div>
    </div>
    <Wake className="h-44 w-full sm:h-64 text-white/70 lg:absolute lg:inset-y-0 lg:left-[56%] lg:h-full lg:w-[44%]" />
  </header>
);

const Index = () => (
  <Page banner={<Banner />}>
    <p className="max-w-[46rem] text-2xl leading-snug">
      Most people realize too late that you can <i>just do things</i>: build a
      landing page, invest in startups, start a defense-tech community. The
      window is open longer than it looks.
    </p>
    <main className="mt-14 space-y-14">
      <Writing />
      <Projects />
      <Reading />
      <Contact />
    </main>
  </Page>
);

export default Index;

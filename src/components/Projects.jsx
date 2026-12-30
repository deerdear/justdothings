import Section from './Section';

const PROJECTS = [
  {
    href: 'https://patterns.justdothings.xyz/',
    title: 'Pattern Atlas',
    note: 'A Pattern Language, explorable',
  },
  {
    href: 'https://copper.justdothings.xyz/',
    title: 'Copper',
    note: 'investment analyzer',
  },
  {
    href: 'https://deerdear.github.io/data-center-networking/',
    title: 'Scale-Up vs Scale-Out',
    note: 'the XPU networking hierarchy',
  },
  {
    href: 'https://jlb-2048.netlify.app/',
    title: '2048',
    note: 'the tile game',
  },
];

const Projects = () => (
  <Section id="projects" title="Projects">
    <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
      {PROJECTS.map(({ href, title, note }) => (
        <li key={href}>
          <a href={href} className="text-xl font-bold">
            {title}
          </a>
          <p className="text-slate">{note}</p>
        </li>
      ))}
    </ul>
  </Section>
);

export default Projects;

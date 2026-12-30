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
    <ul className="space-y-1">
      {PROJECTS.map(({ href, title, note }) => (
        <li key={href}>
          <a href={href}>{title}</a>, {note}
        </li>
      ))}
    </ul>
  </Section>
);

export default Projects;

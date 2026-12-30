import { Link } from 'react-router-dom';
import Section from './Section';

const INFLECTION = 'https://inflection.fund/writings';

// Newest first. Everything bylined Jonatan on inflection.fund/writings, dated
// as it is there, plus the two essays that only live on this site (`to`).
const WRITING = [
  { date: '2026-10', title: 'The Four Seasons of Defense: robot-robot missions and operations', href: `${INFLECTION}/the-four-seasons-of-defense` },
  // The next piece and the two dashboards are in Inflection's feed, but their
  // /writings/ URLs 404, so link to where they are hosted.
  { date: '2026-04', title: 'Free power at high cost', href: 'https://hardfutures.inflection.fund/p/wireless-power-transfers' },
  { date: '2026-03', title: 'Observations from Earth', href: `${INFLECTION}/observations-from-earth` },
  { date: '2026-03', title: 'Maritime Surveillance Economics', note: 'interactive', href: 'https://maritime-economics.inflection.fund' },
  { date: '2026-02', title: 'Economics of the Stratosphere', note: 'interactive', href: 'https://haps-economics.inflection.fund' },
  { date: '2025-12', title: 'Depth vs. Breadth', href: `${INFLECTION}/depth-vs-breadth` },
  { date: '2025-03', title: 'Europe’s New Defense', href: `${INFLECTION}/europes-new-defense` },
  { date: '2025-02', title: 'European Fellowship', to: '/essays/two' },
  { date: '2024-12', title: 'Address to Machine Offensive 2.0', to: '/essays/one' },
  { date: '2024-11', title: 'Ubitium – ubiquitous compute', href: `${INFLECTION}/ubitium-ubiquitous-compute` },
  { date: '2024-07', title: 'European dynamism through sovereign compute in space', href: `${INFLECTION}/european-dynamism-sovereign-compute-space` },
  { date: '2024-05', title: 'European Defense Tech Hackathon', href: `${INFLECTION}/european-defense-tech-hackathon` },
  { date: '2023-11', title: 'Less trust, more truth in AI through verifiable compute', href: `${INFLECTION}/less-trust-more-truth-ai-verifiable-compute` },
  { date: '2023-10', title: 'New Frontiers in Defense Tech', href: `${INFLECTION}/new-frontiers-in-defense-tech` },
  { date: '2023-06', title: 'Join Augment - a Decentralized AI hackathon', href: `${INFLECTION}/join-augment-decentralized-ai-hackathon` },
  { date: '2022-10', title: 'DAOday.wtf was a blast', href: `${INFLECTION}/daoday-wtf-was-a-blast` },
  { date: '2022-09', title: 'Eth post-merge data tools', href: `${INFLECTION}/eth-post-merge-data-tools` },
  { date: '2022-06', title: 'Rethinking asset ownership through a user control and experience lens', href: `${INFLECTION}/rethinking-asset-ownership-user-control-experience` },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const stamp = (date) => {
  const [year, month] = date.split('-');
  return `${MONTHS[Number(month) - 1]} ${year}`;
};

const Writing = () => (
  <Section id="writing" title="Writing">
    <ul className="space-y-1">
      {WRITING.map(({ date, title, note, href, to }) => (
        <li key={href || to} className="flex gap-4">
          <span className="w-[4.75rem] shrink-0 text-neutral-600">
            {stamp(date)}
          </span>
          <span>
            {to ? <Link to={to}>{title}</Link> : <a href={href}>{title}</a>}
            {note && ` (${note})`}
          </span>
        </li>
      ))}
    </ul>
  </Section>
);

export default Writing;

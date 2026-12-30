import { Link } from 'react-router-dom';
import Section from './Section';

const INFLECTION = 'https://inflection.fund/writings';

// Newest first. Everything bylined Jonatan on inflection.fund/writings, dated
// as it is there, plus the one that only lives on this site (`to`).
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

const year = (item) => item.date.slice(0, 4);

const Writing = () => (
  <Section id="writing" title="Writing">
    <ul className="-mt-1">
      {WRITING.map((item, i) => {
        const startsYear = i === 0 || year(WRITING[i - 1]) !== year(item);
        return (
          <li
            key={item.href || item.to}
            className={`flex gap-5 py-1 ${startsYear && i > 0 ? 'mt-4' : ''}`}
          >
            <span className="w-10 shrink-0 tabular-nums text-slate">
              {startsYear && year(item)}
            </span>
            <span>
              {item.to ? (
                <Link to={item.to}>{item.title}</Link>
              ) : (
                <a href={item.href}>{item.title}</a>
              )}
              {item.note && <span className="text-slate"> ({item.note})</span>}
            </span>
          </li>
        );
      })}
    </ul>
  </Section>
);

export default Writing;

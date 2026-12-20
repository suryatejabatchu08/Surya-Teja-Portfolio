import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const profiles = [
  ['LeetCode', 'leetcode.com/u/suryateja6295'],
  ['CodeChef', 'www.codechef.com/users/suryateja6295'],
  ['HackerRank', 'www.hackerrank.com/profile/AP23110010549'],
  ['Code360', 'www.naukri.com/code360/profile/2ca4cddb-79f5-46c2-a844-d2e4e610b371']
];

export default function Achievements() {
  return (
    <section id="achievements" className="chapter">
      <h2>Achievements</h2>
      <div className="spread">
        <div className="winner ink-panel">
          <img src="/trophy.svg" alt="" width="224" height="164"/>
          <h3>1st place</h3>
          <p>We built BondBox and took first place out of 220+ teams at Code for Connection, hosted by Coding Club, SRM University AP.</p>
          <a href="#bondbox">Explore BondBox <ArrowUpRight/></a>
        </div>
        <div className="recognition">
          <h3>Hackathons & programs</h3>
          <ul>
            <li><strong>5th of 120+ teams</strong> at Hackverse, JNTU Kakinada</li>
            <li><strong>Finalist</strong> at the 2026 Odoo × SNS Coimbatore Hackathon</li>
            <li><strong>Selected for</strong> Amazon ML Summer School 2026</li>
          </ul>
          <h3>Certifications</h3>
          <ul>
            <li>Oracle Certified: Java SE 17 Developer</li>
            <li>AI Primer, Infosys Springboard</li>
          </ul>
        </div>
      </div>
      <div className="coding">
        <h3>350+ DSA problems solved</h3>
        <div className="profiles">
          {profiles.map(([label, url]) =>
            <a key={label} href={'https://' + url} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight/></a>
          )}
        </div>
      </div>
    </section>
  );
}

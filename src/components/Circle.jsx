import React from 'react';

const groups = [
  ['Languages', ['Python', 'Java', 'HTML', 'CSS', 'JavaScript']],
  ['Tools', ['VS Code', 'Pygame', 'Unity']],
  ['Runtime', ['Node.js']],
];

export default function Skills() {
  return (
    <section>
      <h2>Skills</h2>
      {groups.map(([title, items]) => (
        <div className="row" key={title}>
          <h3>{title}</h3>
          <p>{items.join(', ')}</p>
        </div>
      ))}
    </section>
  );
}
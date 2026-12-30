const teamMembers = [
  {
    id: 1,
    name: 'Jan Kowalski',
    role: 'Główny Architekt',
    description: 'Specjalizuje się w minimalistycznych formach, dbając o idealne proporcje i zrównoważony rozwój.',
  },
  {
    id: 2,
    name: 'Anna Nowak',
    role: 'Architekt Wnętrz',
    description: 'Łączy surowość betonu z ciepłem naturalnego drewna. Tworzy przestrzenie pełne światła.',
  },
  {
    id: 3,
    name: 'Piotr Wiśniewski',
    role: 'Inżynier Krajobrazu',
    description: 'Dba o to, by każdy zaprojektowany budynek idealnie wpisywał się w otaczającą go naturę.',
  }
];

export default function Team() {
  return (
    <section id="team" className="block" tabIndex={-1}>
      <div className="wrap">
        <h2>Poznaj nasz <em>zespół</em></h2>
        <p>Ludzie, którzy tworzą Twoją przestrzeń.</p>
        <div className="team-grid">
          {teamMembers.map(member => (
            <article key={member.id}>
              <div className="initials" aria-hidden="true">{member.name.split(' ').map(part => part[0]).join('')}</div>
              <h3>{member.name}</h3>
              <div className="role">{member.role}</div>
              <p>{member.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

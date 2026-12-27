const matches = [
  {
    id: 1,
    match: "Arsenal vs Chelsea",
    sport: "Football",
    time: "2027-01-10T18:00",
    note: "Watch with friends"
  },
  {
    id: 2,
    match: "Lakers vs Celtics",
    sport: "Basketball",
    time: "2027-01-12T09:30",
    note: ""
  },
  {
    id: 3,
    match: "NAVI vs G2",
    sport: "CS2",
    time: "2027-01-15T20:00",
    note: "Best of three"
  }
];

let nextId = 4;

export function findAll({ search, sport, limit }) {
  let result = matches;

  if (search) {
    result = result.filter((item) =>
      item.match.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (sport) {
    result = result.filter((item) => item.sport === sport);
  }

  if (limit) {
    result = result.slice(0, limit);
  }

  return result;
}

export function findById(id) {
  return matches.find((item) => item.id === id);
}

export function create(data) {
  const newMatch = { id: nextId, ...data };
  nextId += 1;
  matches.push(newMatch);
  return newMatch;
}

export function update(id, data) {
  const match = findById(id);

  if (!match) {
    return null;
  }

  Object.assign(match, data);
  return match;
}

export function remove(id) {
  const index = matches.findIndex((item) => item.id === id);

  if (index === -1) {
    return false;
  }

  matches.splice(index, 1);
  return true;
}

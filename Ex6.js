function calculateAverage(scores) {
  if (scores.length === 0) return 0;
  return scores.reduce((acc, val) => acc + val, 0) / scores.length;
}

function evaluate(players) {
  const result = [];

  for (let player of players) {
    if (player.isActive === true) {
      if (player.levelScores.length > 0)  {
        const avg = calculateAverage(player.levelScores);
        result.push({ name: player.name, avg, active: player.isActive});
      }
    }
  }

  result.sort((a, b) => b.avg - a.avg);

  for (let i = 0; i < result.length; i++) {
    result[i].rank = i + 1;
  }

  return result.map((p) => {
    return {
      name: p.name,
      rank: p.rank,
      avg: p.avg,
      active: p.active
    };
  });
}

const players = [
  { name: "Alice", isActive: true, levelScores: [50, 60, 80] },
  { name: "Bob", isActive: false, levelScores: [90, 95, 100] },
  { name: "Charlie", isActive: true, levelScores: [100] },
  { name: "Dylan", isActive: true, levelScores: [] },
];

console.log(evaluate(players));
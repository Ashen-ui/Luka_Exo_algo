function findTopUser(users, minimum_score) {
  let working_user = [];
  
  for (let i = 0; i < users.length; i++) {
    let user = users[i];
    let totalScores = 0;
    
    for (let j = 0; j < user.scores.length; j++) {
      if (user.scores[j] >= minimum_score) {
        totalScores += user.scores[j];
      }
    }
    
    if (totalScores > 0) {
      working_user.push({ 
        name: user.name, 
        total: totalScores 
      });
    }
  }
  
  working_user.sort(function(a, b) {
    return b.total - a.total;
  });
  
  let top_user = working_user[0] ? working_user[0].name : null;
  console.log("Top user:", top_user);
}

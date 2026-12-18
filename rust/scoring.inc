award(data) {
    const score=gameRequest(3,data);
    coins(score.credits);
    for(const entry of score.points)this.add(...entry);
    if(score.record)rec(score.record,data.d);
    for(const id of score.goals)goal(id);
    return score;
  },
  end(key,a){
    quests.trick(key,a);
    this.award({type:key,d:a.d,tricks:[...(a.tricks||[])]});
  },

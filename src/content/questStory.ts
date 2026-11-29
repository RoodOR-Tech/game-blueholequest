export interface QuestStoryPage {
  readonly heading: string;
  readonly body: string;
}

/** The short backstory shown from the title screen's QUEST STORY option. */
export const QUEST_STORY: readonly QuestStoryPage[] = [
  {
    heading: 'THE BLUE HOLE',
    body:
      'Every holiday the Rood family gathers at the Blue Hole, a weathered ' +
      'cabin on 2nd Street in Rockaway Beach, Oregon. Five relics sit on its ' +
      'mantel, one from each household. Together they light the holiday hearth.',
  },
  {
    heading: 'THE STORM',
    body:
      'This year a winter storm rolled in past Twin Rocks. It blew out the ' +
      'fire, swept the relics off the mantel and scattered them across the ' +
      'Pacific Northwest. Wherever a relic landed, something old woke up to ' +
      'guard it.',
  },
  {
    heading: 'THE QUEST',
    body:
      'Only one couple made it to the cabin. The rest of the family is ' +
      'waiting at home. Head inland through Hillsboro, Milwaukie, Walla Walla ' +
      'and Bend, beat the guardians and bring all five relics back so the ' +
      'family can celebrate together. And keep an eye out for Budda. Nobody ' +
      'knows where the cat went either.',
  },
];

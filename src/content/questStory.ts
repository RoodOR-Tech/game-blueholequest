export interface QuestStoryPage {
  readonly heading: string;
  readonly body: string;
}

/** The short backstory shown from the title screen's QUEST STORY option. */
export const QUEST_STORY: readonly QuestStoryPage[] = [
  {
    heading: 'CHRISTMAS EVE',
    body:
      'It is Christmas Eve, and the Rood family has gathered at Dad and ' +
      "Paula's home in West Hillsboro. Then the news comes in: a great " +
      'storm has moved past Twin Rocks and into Rockaway Beach.',
  },
  {
    heading: 'THE BLUE HOLE',
    body:
      "Rockaway is home to the Blue Hole, the family's cabin on 2nd Street. " +
      'Its mantel holds the five family relics, one from each household. ' +
      'Together they light the holiday hearth. One couple sets out for the ' +
      'coast to check on it.',
  },
  {
    heading: 'THE STORM',
    body:
      'The cabin still stands, but the hearth is cold and the mantel is ' +
      'bare. The storm has scattered the relics across the Pacific ' +
      'Northwest, and something old now guards each one.',
  },
  {
    heading: 'THE QUEST',
    body:
      'Recover all five relics from Hillsboro, Milwaukie, Walla Walla and ' +
      'Bend and bring Christmas back to the Blue Hole. And keep an eye out ' +
      'for Budda. Nobody knows where the cat went either.',
  },
];

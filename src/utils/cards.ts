export type PlayingCardSuit = 'hearts' | 'diamonds' | 'spades' | 'clubs'

export interface PlayingCard {
  rank: number;
  suit: PlayingCardSuit | null;
  image: string;
  joker?: boolean;
}

export const CARDS: PlayingCard[] = [
  {
    rank: 1,
    suit: 'hearts',
    image: require('../images/cards/card_hearts_A.png'),
  },
  {
    rank: 2,
    suit: 'hearts',
    image: require('../images/cards/card_hearts_02.png'),
  },
  {
    rank: 8,
    suit: 'hearts',
    image: require('../images/cards/card_hearts_08.png'),
  },
  {
    rank: 9,
    suit: 'hearts',
    image: require('../images/cards/card_hearts_09.png'),
  },
  {
    rank: 10,
    suit: 'hearts',
    image: require('../images/cards/card_hearts_10.png'),
  },
  {
    rank: 11,
    suit: 'hearts',
    image: require('../images/cards/card_hearts_J.png'),
  },
  {
    rank: 12,
    suit: 'hearts',
    image: require('../images/cards/card_hearts_Q.png'),
  },
  {
    rank: 13,
    suit: 'hearts',
    image: require('../images/cards/card_hearts_K.png'),
  },
  {
    rank: 1,
    suit: 'diamonds',
    image: require('../images/cards/card_diamonds_A.png'),
  },
  {
    rank: 2,
    suit: 'diamonds',
    image: require('../images/cards/card_diamonds_02.png'),
  },
  {
    rank: 8,
    suit: 'diamonds',
    image: require('../images/cards/card_diamonds_08.png'),
  },
  {
    rank: 9,
    suit: 'diamonds',
    image: require('../images/cards/card_diamonds_09.png'),
  },
  {
    rank: 10,
    suit: 'diamonds',
    image: require('../images/cards/card_diamonds_10.png'),
  },
  {
    rank: 11,
    suit: 'diamonds',
    image: require('../images/cards/card_diamonds_J.png'),
  },
  {
    rank: 12,
    suit: 'diamonds',
    image: require('../images/cards/card_diamonds_Q.png'),
  },
  {
    rank: 13,
    suit: 'diamonds',
    image: require('../images/cards/card_diamonds_K.png'),
  },
  {
    rank: 1,
    suit: 'spades',
    image: require('../images/cards/card_spades_A.png'),
  },
  {
    rank: 2,
    suit: 'spades',
    image: require('../images/cards/card_spades_02.png'),
  },
  {
    rank: 8,
    suit: 'spades',
    image: require('../images/cards/card_spades_08.png'),
  },
  {
    rank: 9,
    suit: 'spades',
    image: require('../images/cards/card_spades_09.png'),
  },
  {
    rank: 10,
    suit: 'spades',
    image: require('../images/cards/card_spades_10.png'),
  },
  {
    rank: 11,
    suit: 'spades',
    image: require('../images/cards/card_spades_J.png'),
  },
  {
    rank: 12,
    suit: 'spades',
    image: require('../images/cards/card_spades_Q.png'),
  },
  {
    rank: 13,
    suit: 'spades',
    image: require('../images/cards/card_spades_K.png'),
  },
  {
    rank: 1,
    suit: 'clubs',
    image: require('../images/cards/card_clubs_A.png'),
  },
  {
    rank: 2,
    suit: 'clubs',
    image: require('../images/cards/card_clubs_02.png'),
  },
  {
    rank: 8,
    suit: 'clubs',
    image: require('../images/cards/card_clubs_08.png'),
  },
  {
    rank: 9,
    suit: 'clubs',
    image: require('../images/cards/card_clubs_09.png'),
  },
  {
    rank: 10,
    suit: 'clubs',
    image: require('../images/cards/card_clubs_10.png'),
  },
  {
    rank: 11,
    suit: 'clubs',
    image: require('../images/cards/card_clubs_J.png'),
  },
  {
    rank: 12,
    suit: 'clubs',
    image: require('../images/cards/card_clubs_Q.png'),
  },
  {
    rank: 13,
    suit: 'clubs',
    image: require('../images/cards/card_clubs_K.png'),
  },
]

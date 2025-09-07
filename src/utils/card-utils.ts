import { PlayingCard, PlayingCardSuit } from './cards';

const OPPOSING_SUITS = {
  hearts: 'diamonds',
  diamonds: 'hearts',
  clubs: 'spades',
  spades: 'clubs',
}

export const getCardSuit = (card: PlayingCard, trump: PlayingCardSuit) => {
  if (card.rank === 11 && card.suit === OPPOSING_SUITS[trump]) {
    return trump
  }

  return card.suit
}

export const isValidPlay = (card: PlayingCard, target: PlayingCard, trump: PlayingCardSuit) => {
  if (getCardSuit(card, trump) === trump) {
    return true
  }

  return card.suit === target.suit
}

export const getCardScore = (card: PlayingCard, trump: PlayingCardSuit) => {
  const isTrump = getCardSuit(card, trump) === trump
  let score = card.rank

  if (card.rank === 1) {
    score = 14
  } else if (isTrump) {
    if (card.suit === OPPOSING_SUITS[trump]) {
      score = 15
    } else {
      score = 16
    }
  }

  if (isTrump) {
    return score + 100
  }

  return score
}

export const isItemCard = (card: PlayingCard): 'life' | 'mana' | null => {
  if (card.rank !== 2) {
    return null
  }

  if (card.suit === 'hearts' || card.suit === 'diamonds') {
    return 'life'
  }

  return 'mana'
}

export const isWinningPlay = (card: PlayingCard, target: PlayingCard, trump: PlayingCardSuit) => {
  if (!isValidPlay(card, target, trump)) {
    return false
  }

  if (isItemCard(card)) {
    return true
  }

  return getCardScore(card, trump) > getCardScore(target, trump)
}

export const CARD_RANK_NAMES = [
  '',
  'A',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  'J',
  'Q',
  'K',
]

export const CARD_SUIT_SYMBOLS = {
  hearts: '♥︎',
  spades: '♠︎',
  diamonds: '♦︎',
  clubs: '♣︎',
}

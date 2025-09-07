import { FunctionComponent } from 'preact';
import cardBack from '../images/cards/card_back.png'
import cls from 'classnames'
import { PlayingCard } from '../utils/cards';
import { PlayingCardEntity } from '../types/playing-card-entity';
import s from './card.module.css'
import { CARD_RANK_NAMES, CARD_SUIT_SYMBOLS } from '../utils/card-utils';

interface CardProps {
  card: PlayingCard | PlayingCardEntity;
  faded?: boolean;
  onClick?: (card: PlayingCard | PlayingCardEntity) => void;
}

export const Card: FunctionComponent<CardProps> = ({
  card,
  faded = false,
  onClick,
}) => {
  let character = 0x1F0A1

  return (
    <div
      className={cls(s.container, {
        [s.red]: card.suit === 'hearts' || card.suit === 'diamonds',
        [s.down]: 'up' in card && !card.up,
        [s.faded]: faded,
      })}
    >
      <div className={s.card} onClick={() => onClick?.(card)}>
        {card.joker && <p>J</p>}
        {!card.joker && <p>{CARD_RANK_NAMES[card.rank] || card.rank}</p>}
        {card.suit && !card.joker && <p>{CARD_SUIT_SYMBOLS[card.suit]}</p>}
      </div>
    </div>
  )

  return (
    <img
      className={cls(s.container, {
        [s.faded]: faded,
      })}
      src={('up' in card && !card.up) ? cardBack : card.image}
      alt=""
      onClick={() => onClick?.(card)}
    />
  )
}

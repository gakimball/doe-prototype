
import { useState } from 'preact/hooks'
import { Card } from './card'
import { CARD_SUIT_SYMBOLS } from '../utils/card-utils'
import { GameState } from '../utils/game-state'
import s from './app.module.css'

export const App = () => {
  const [state] = useState(() => new GameState())

  return (
    <div className={s.container}>
      <div style={{ paddingLeft: '10px' }}>
        <p className={s.readout}>
          <span className={s.red}>&hearts; {state.life}</span> &nbsp; &spades; {state.mana}
          &nbsp;&nbsp;&nbsp;P {state.score}
        </p>
        <p className={s.readout}>
          {CARD_SUIT_SYMBOLS[state.trump.value]} Round {state.round} ({state.tricksWon}/{state.roundTarget} tricks)
        </p>

        <p>Your hand:</p>
        {state.hand1.value.map((card, index) => (
          <Card
            key={card.value.rank + String(card.value.suit)}
            card={card.value}
            faded={state.activeCardIndex.value !== null && state.activeCardIndex.value !== index}
            onClick={() => {
              state.pickUpCard(index)
            }}
          />
        ))}

        <p>Partner hand:</p>
        {state.hand2.value.map(card => (
          <Card
            key={card.value.rank + String(card.value.suit)}
            card={card.value}
            faded
          />
        ))}

        <p>Upcard:</p>
        {state.kitty.value[0] && (
          <Card card={state.kitty.value[0].value} />
        )}

        {state.actions.value.length > 0 && (
          <>
            <p>Actions:</p>
            {state.actions.value.map(action => (
              <button
                key={action.title}
                className={s.action}
                disabled={action.inactive}
                onClick={action.onClick}
              >
                {action.title}
              </button>
            ))}
          </>
        )}
      </div>

      <div>
        <p>Field:</p>
        <div className={s.field}>
          {state.field.value.map((card, index) => {
            if (card) {
              return (
                <Card
                  key={card.value.rank + String(card.value.suit)}
                  card={card.value}
                  onClick={() => state.handleFieldClick(index)}
                />
              )
            }

            return <div className={s.blankCard} />
          })}
        </div>
      </div>
    </div>
  )
}

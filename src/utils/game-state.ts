import { Signal, computed, signal } from '@preact/signals'
import { PlayingCardEntity } from '../types/playing-card-entity'
import { CARDS, PlayingCardSuit } from './cards'
import { isItemCard, isValidPlay, isWinningPlay } from './card-utils'
import { randomInt } from './random-int'

export class GameState {
  readonly hand1 = signal<Signal<PlayingCardEntity>[]>([])
  readonly hand2 = signal<Signal<PlayingCardEntity>[]>([])
  readonly kitty = signal<Signal<PlayingCardEntity>[]>([])
  readonly field = signal<Array<Signal<PlayingCardEntity> | null>>([])
  readonly trump = signal<PlayingCardSuit>('clubs')

  readonly round = signal(1)
  readonly roundTarget = signal(1)
  readonly tricksWon = signal(0)
  readonly tricksLost = signal(0)
  readonly score = signal(0)
  readonly life = signal(8)
  readonly mana = signal(4)
  readonly trumpCalled = signal(false)

  readonly activeHandIndex = signal(0)
  readonly activeCardIndex = signal<number | null>(null)

  readonly firstMoveMade = computed(() => {
    return this.field.value.some(card => card?.value.up)
  })

  private get activeHand() {
    return this.activeHandIndex.value === 0 ? this.hand1 : this.hand2
  }

  readonly actions = computed(() => {
    if (!this.firstMoveMade.value) {
      const upcardSuit = this.kitty.value[0].value.suit!

      return [
        {
          title: 'Call Hearts',
          inactive: upcardSuit === 'hearts',
          onClick: () => this.callTrump('hearts'),
        },
        {
          title: 'Call Diamonds',
          inactive: upcardSuit === 'diamonds',
          onClick: () => this.callTrump('diamonds'),
        },
        {
          title: 'Call Spades',
          inactive: upcardSuit === 'spades',
          onClick: () => this.callTrump('spades'),
        },
        {
          title: 'Call Clubs',
          inactive: upcardSuit === 'clubs',
          onClick: () => this.callTrump('clubs'),
        },
      ]
    }

    const card = this.activeHand.value[this.activeCardIndex.value ?? -1]?.value
    const itemType = card ? isItemCard(card) : null

    if (itemType === 'life') {
      return [{
        title: 'Restore life',
        inactive: this.life.value === 8,
        onClick: () => this.addLife(1),
      }]
    }

    if (itemType === 'mana') {
      return [{
        title: 'Restore mana',
        inactive: this.mana.value === 8,
        onClick: () => this.addMana(1),
      }]
    }

    return []
  })

  constructor() {
    this.beginRound()
  }

  pickUpCard(index: number) {
    console.log(index)
    this.activeCardIndex.value = index
  }

  putDownCard() {
    this.activeCardIndex.value = null
  }

  handleFieldClick(index: number) {
    if (!this.firstMoveMade.value) {
      const card = this.field.value[index]!
      card.value = { ...card.value, up: true }
      console.log('first turn')

      if (card.value.joker) {
        this.revealCardsAround(index)
      }

      return
    }

    const targetCard = this.field.value[index]!

    if (targetCard.value.joker) {
      this.nextRound()
      return
    }

    const itemType = isItemCard(targetCard.value)

    if (itemType) {
      if (itemType === 'life') {
        this.addLife(1)
      } else {
        this.addMana(1)
      }

      this.removeFieldCard(index)
      this.revealCardsAround(index)
      return
    }

    if (this.activeCardIndex.value === null) {
      console.log('no card selected')
      return
    }

    const activeCard = this.activeHand.value[this.activeCardIndex.value]

    if (!targetCard) {
      console.log('no target card')
      return
    }

    this.activeHand.value = this.activeHand.value.toSpliced(this.activeCardIndex.value, 1)
    this.activeCardIndex.value = null
    this.removeFieldCard(index)
    this.revealCardsAround(index)

    if (isWinningPlay(activeCard.value, targetCard.value, this.trump.value!)) {
      this.tricksWon.value += 1
      console.log('trick won')
    } else {
      this.tricksLost.value += 1

      if (isValidPlay(activeCard.value, targetCard.value, this.trump.value)) {
        this.damage(2)
      } else {
        this.damage(3)
      }

      console.log('trick lost')
    }
  }

  beginRound() {
    const deck = [...CARDS]
    const draw = (up = false) => {
      const card = deck.splice(randomInt(0, deck.length - 1), 1)[0]

      console.log(`Drawing ${card.rank} of ${card.suit}`)

      return signal<PlayingCardEntity>({
        ...card,
        up,
      })
    }

    this.hand1.value = [1, 2, 3, 4, 5, 6].map(() => draw(true))
    this.hand2.value = [1, 2, 3, 4, 5, 6].map((n) => draw(n > 3))
    this.kitty.value = [1, 2, 3, 4, 5].map((n) => draw(n === 1))
    this.trump.value = this.kitty.value[0].value.suit!
    this.field.value = []
    this.tricksWon.value = 0
    this.roundTarget.value = randomInt(4, 7)
    this.trumpCalled.value = false

    deck.push({
      rank: 0,
      suit: 'hearts',
      joker: true,
      image: require('../images/cards/card_joker_black.png'),
    })

    while (deck.length > 0) {
      this.field.value.push(draw())
    }
  }

  private removeFieldCard(index: number) {
    this.field.value[index] = null;
  }

  private revealCardsAround(index: number) {
    const isOnLeftEdge = index % 4 === 0
    const isOnRightEdge = (index - 3) % 4 === 0

    const up = index - 4
    const down = index + 4
    const left = isOnLeftEdge ? -1 : index - 1
    const right = isOnRightEdge ? -1 : index + 1

      ;[up, down, left, right].forEach(idx => {
        const card = this.field.value[idx]
        if (card) card.value = { ...card.value, up: true }
      })
  }

  private damage(amount: number) {
    this.life.value -= amount
  }

  private addLife(amount: number) {
    this.life.value = Math.min(this.life.value + amount, 8)
  }

  private addMana(amount: number) {
    this.mana.value = Math.min(this.mana.value + amount, 8)
  }

  private nextRound() {
    let points = 1

    if (this.tricksWon.value >= this.roundTarget.value) {
      points += 1
    }

    if (this.hand1.value.length === 0 && this.tricksWon.value === 0) {
      points += 1
    }

    this.score.value += points
    this.round.value += 1
    this.beginRound()
  }

  private callTrump(suit: PlayingCardSuit) {
    if (this.mana.value < 2) {
      return
    }

    this.mana.value -= 2
    this.trumpCalled.value = true
    this.trump.value = suit
    this.kitty.value[0].value = {
      ...this.kitty.value[0].value,
      up: false,
    }
  }
}

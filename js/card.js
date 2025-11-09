export default class Card {
    _open = false
    _success = false
    constructor(container,number, action) {
        this.card = document.createElement('div');
        const cardNumber = document.createElement('p');
        this.card.classList.add('card');
        this.number = number
        cardNumber.classList.add('card-number');
        cardNumber.textContent = number;

        this.card.addEventListener('click', () => {
            if (this.open === false && this.success === false) {
                this.open = true;
                action(this);
            }
        })

        document.getElementById('game').append(this.card);
        this.card.append(cardNumber);
        container.append(this.card);
    }

    set open(value) {
        this._open = value
        value ? this.card.classList.add('open') : this.card.classList.remove('open')
    }

    get open() {
        return this._open
    }

    set success(value) {
        this._success = value
        value ? this.card.classList.add('success') : this.card.classList.remove('success')
    }

    get success() {
        return this._success
    }
}
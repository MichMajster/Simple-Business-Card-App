document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('business-card-form');
    const cardList = document.getElementById('business-card-list');

    // Funkcja do załadowania wizytówek z localStorage
    const loadBusinessCards = () => {
        const cards = JSON.parse(localStorage.getItem('businessCards')) || [];
        cardList.innerHTML = '';
        cards.forEach((card, index) => {
            const cardDiv = document.createElement('div');
            cardDiv.classList.add('business-card');
            cardDiv.innerHTML = `
                <img src="./zdj.gif" class="zdje" alt="zdjecie">
                <strong>${card.firstName} ${card.lastName}</strong>
                <p>Firma: ${card.company}</p>
                <p>Email: ${card.email}</p>
                <p>Adres: ${card.address}</p>
                <p>Telefon: ${card.phone}</p>
                <button class="delete-button" data-index="${index}">Usuń</button>
            `;
            cardList.appendChild(cardDiv);
        });
    };
                
    // Funkcja do dodania wizytówki
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const company = document.getElementById('company').value;
        const email = document.getElementById('email').value;
        const address = document.getElementById('address').value;
        const phone = document.getElementById('phone').value;

        const newCard = { firstName, lastName, company, email, address, phone };
        const cards = JSON.parse(localStorage.getItem('businessCards')) || [];
        cards.push(newCard);
        localStorage.setItem('businessCards', JSON.stringify(cards));

        form.reset();
        loadBusinessCards();
    });

    // Funkcja do usuwania wizytówki
    cardList.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-button')) {
            const index = e.target.getAttribute('data-index');
            const cards = JSON.parse(localStorage.getItem('businessCards'));
            cards.splice(index, 1);
            localStorage.setItem('businessCards', JSON.stringify(cards));
            loadBusinessCards();
        }
    });

    // Załaduj wizytówki przy starcie apki
    loadBusinessCards();
});

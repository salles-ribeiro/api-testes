async function buscarDados() {
    let characters = await fetch("https://api.attackontitanapi.com/characters")
    let jsonCharacters = await characters.json()
    let finalCharacters = await jsonCharacters.results
    console.log(finalCharacters)
    
    let body = document.querySelector("body")
    finalCharacters.map((character) => {
        if(character.img !== undefined) {
       
        body.innerHTML += `
        <div class="card" id="userCard">
            <div class="card__image-wrapper">
                <img class="card__image" id="cardImage" src="${character.image}" alt="Foto do usuário">
            </div>
            <div class="card__body">
                <h2 class="card__name" id="cardName">${character.name}</h2>
                <span class="card__age" id="cardAge">${character.age}</span>
                <p class="card__occupation" id="cardOccupation">${character.occupationId}</p>
                <div class="card__roles" id="cardRoles">
                <!-- roles (badges) inseridos via JS -->
                </div>
            </div>
        </div>      
        `
    }
    })

}

buscarDados()
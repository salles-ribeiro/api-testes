async function buscarDados() {
    let characters = await fetch("https://dragonball-api.com/api/characters")
    let jsonCharacters = await characters.json()
    let finalCharacters = await jsonCharacters
    console.log(finalCharacters)
    
    let body = document.querySelector("body")
    finalCharacters.map((character) => {
        if(character.image !== undefined) {
       
        body.innerHTML += `
        <div class="card" id="userCard">
            <div class="card__image-wrapper">
                <img class="card__image" id="cardImage" src="${character.image}" alt="Foto do usuário">
            </div>
            <div class="card__body">
                <h2 class="card__name" id="cardName">${character.name}</h2>
                <span class="card__age" id="cardAge">${character.age}</span>
                <p class="card__occupation" id="cardOccupation">${character.description}</p>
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
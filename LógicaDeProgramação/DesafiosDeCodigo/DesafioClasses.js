class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome
        this.idade = idade
        this.tipo = tipo
    }

    
    atacar() {
        let ataque

   
        if (this.tipo === "mago") {
            ataque = "Bola de fogo"
        } else if (this.tipo === "guerreiro") {
            ataque = "Brandir sua espada"
        } else if (this.tipo === "monge") {
            ataque = "Chute alto"
        } else if (this.tipo === "ninja") {
            ataque = "Bomba de fumaça"
        } else {
            ataque = "um ataque desconhecido"
        }

       
        console.log(`O ${this.tipo} atacou usando ${ataque}`)
    }
}


const herois = [
    new Heroi("Arthur", 25, "mago"),
    new Heroi("Felipão", 30, "guerreiro"),
    new Heroi("Tiago", 20, "monge"),
    new Heroi("Ryu", 22, "ninja")
]


for (let i = 0; i < herois.length; i++) {
    herois[i].atacar()
}

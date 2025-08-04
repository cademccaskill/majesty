/*
    Define a function with a single parameter. When the function
    is invoked, an argument is required.
*/
const tributeChest = []

const queens = []

const createQueen = (queenId, queenName) => {
    const queenObject = {
        id: queenId,
        name: queenName
    }

    queens.push(queenObject)
}

const payTribute = (tributeId, tributeDescripition, queenId) => {
    // Create a tribute object
    const tributeObject = {
        id: tributeId,
        description: tributeDescripition,
        queenId: queenId
    }
    // Add the tribute object to the tribute chest
    tributeChest.push(tributeObject)
}



createQueen(1, "Trinity Terry")
createQueen(2, "Sydney Noh")
createQueen(3, "Christina Ashworth")
createQueen(4, "Aja Washington")

const hailTheQueen = (nameString) => {
    return `Hail Her Majesty, ${nameString}.`  // This function returns a string
}

for (const queen of queens) {

    const hailMessage = hailTheQueen(queen.name)  // What should be passed as an argument?
    console.log(hailMessage)
}

payTribute(1, "Ton of wheat", 3)
payTribute(2, "First born child", 2)
payTribute(1, "Acre of land", 1)
payTribute(1, "Keg of bear", 4)
payTribute(1, "Treasure chest", 3)


// iterate the queen object to show tribute for each one
for (const queen of queens) {

    // Each queen will look at every item to see if it is hers
    for (const tribute of tributeChest) {
        if (tribute.queenId === queen.id) {
            console.log(`${queen.name} the tribute ${tribute.description}`)
        }
            
}
}

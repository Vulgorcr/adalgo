import { fullName, filtrerParAge, trierParNom, grouperParVille, statistiques, prixTotal, plusCher } from "./05-objets.js"

// Les fonctions retournent des objets et des tableaux d'objets.
// Utilise .toBe() pour une string, .toEqual() pour un objet ou un tableau.
// Plus d'indications sur les cas — choisis toi-même ce qui est pertinent à tester.

describe("fullName", () => {
  it("retourne le prénom et le nom complet", () => {
    expect(fullName({ prenom: "Ada", nom: "Lovelace" })).toBe("Ada Lovelace")
  })
})

describe("filtrerParAge", () => {
  it("retourne les personnes dont l'âge est supérieur ou égal à ageMin", () => {
    const personnes = [
      { nom: "Ada", age: 28 },
      { nom: "Alan", age: 17 },
      { nom: "Grace", age: 35 }
    ]

    expect(filtrerParAge(personnes, 18)).toEqual([
      { nom: "Ada", age: 28 },
      { nom: "Grace", age: 35 }
    ])
  })
})

describe("trierParNom", () => {
  it("retourne les personnes dans l'ordre alphabétique", () => {
    const personnes = [
      { nom: "Turing" },
      { nom: "Lovelace" },
      { nom: "Hopper" }
    ]

    expect(trierParNom(personnes)).toEqual([
      { nom: "Hopper" },
      { nom: "Lovelace" },
      { nom: "Turing" }
    ])
  })
})


// [FACULTATIF]
describe("grouperParVille", () => {
  it.todo("à compléter")
})

// [FACULTATIF]
describe("statistiques", () => {
  it.todo("à compléter")
})

// [FACULTATIF]
describe("prixTotal", () => {
  it.todo("à compléter")
})

// [FACULTATIF]
describe("plusCher", () => {
  it.todo("à compléter")
})
import { tousLesPrenoms, totalPoints, aMaitriseCompetence, projetsEnRetard, resumePromo } from "./06-imbriques.js"

// À ce stade tu sais écrire des tests complets.
// Écris tes propres describe et it pour chaque fonction.
// Pense aux cas limites : tableau vide, aucun résultat, un seul élément.

describe("tousLesPrenoms", () => {
  it.todo("à compléter")

  it("retourne tous les prénoms dans un tableau plat", () => {
    const personnes = [
      { nom: "Lovelace", prenoms: ["Ada", "Augusta"] },
      { nom: "Hopper", prenoms: ["Grace"] }
    ]

    expect(tousLesPrenoms(personnes)).toEqual(["Ada", "Augusta", "Grace"])
  })

  it("retourne un tableau vide si le tableau est vide", () => {
    expect(tousLesPrenoms([])).toEqual([])
  })

  it("retourne les prénoms d'une seule personne", () => {
    const personnes = [
      { nom: "Lovelace", prenoms: ["Ada"] }
    ]

    expect(tousLesPrenoms(personnes)).toEqual(["Ada"])
  })
})

describe("totalPoints", () => {
  it.todo("à compléter")

  it("calcule le total des notes de chaque étudiante", () => {
    const etudiantes = [
      { nom: "Ada", notes: [12, 15, 18] },
      { nom: "Grace", notes: [10, 14] }
    ]

    expect(totalPoints(etudiantes)).toEqual([
      { nom: "Ada", total: 45 },
      { nom: "Grace", total: 24 }
    ])
  })

  it("retourne un tableau vide si le tableau est vide", () => {
    expect(totalPoints([])).toEqual([])
  })

  it("calcule le total d'une seule étudiante", () => {
    const etudiantes = [
      { nom: "Ada", notes: [10, 20] }
    ]

    expect(totalPoints(etudiantes)).toEqual([
      { nom: "Ada", total: 30 }
    ])
  })
})

describe("aMaitriseCompetence", () => {
  it.todo("à compléter")

  it("retourne les noms des étudiantes qui maîtrisent la compétence", () => {
    const etudiantes = [
      { nom: "Ada", competences: ["HTML", "CSS", "JS"] },
      { nom: "Grace", competences: ["HTML", "Python"] }
    ]

    expect(aMaitriseCompetence(etudiantes, "JS")).toEqual(["Ada"])
  })

  it("retourne un tableau vide si aucune étudiante ne maîtrise la compétence", () => {
    const etudiantes = [
      { nom: "Ada", competences: ["HTML", "CSS"] },
      { nom: "Grace", competences: ["Python"] }
    ]

    expect(aMaitriseCompetence(etudiantes, "JS")).toEqual([])
  })

  it("retourne un tableau vide si le tableau est vide", () => {
    expect(aMaitriseCompetence([], "JS")).toEqual([])
  })

  it("retourne le nom d'une seule étudiante si elle maîtrise la compétence", () => {
    const etudiantes = [
      { nom: "Ada", competences: ["HTML", "JS"] }
    ]

    expect(aMaitriseCompetence(etudiantes, "JS")).toEqual(["Ada"])
  })
})

describe("projetsEnRetard", () => {
  it.todo("à compléter")
})

describe("resumePromo", () => {
  it.todo("à compléter")
})

import { expect, test, describe } from "@jest/globals";
import { Pokemon } from "../pokemon.js";

describe("Pokemon domain tests", () => {
    test("Should create a Pokemon instance with correct name and type", () => {
        const pikachu = new Pokemon("Pikachu", "Electric");
        expect(pikachu.getName()).toBe("Pikachu");
        expect(pikachu.getType()).toBe("Electric");
    });

    test("Should create another Pokemon instance with correct name and type", () => {
        const charmander = new Pokemon("Charmander", "Fire");
        expect(charmander.getName()).toBe("Charmander");
        expect(charmander.getType()).toBe("Fire");
    });

    test("Should return correct weakness for Electric type", () => {
        const pikachu = new Pokemon("Pikachu", "Electric");
        expect(pikachu.getWeakness()).toBe("Ground");
    });

    // ToEqual example: Comprueba igualdad profunda
    test("GetNumber method should return 0", () => {
        const squirtle = new Pokemon("Squirtle", "Water");
        expect(squirtle.getNumber()).toEqual(0);
    });
    // ToStrictEqual example: Parecido a ToEqual, pero más estricto
    test("ToString method should return correct string representation", () => {
        const bulbasaur = new Pokemon("Bulbasaur", "Grass");
        expect(bulbasaur.toString()).toStrictEqual("Bulbasaur is a Grass-type Pokemon.");
    });
    // ToContain example: Comprueba si un array o string contiene un elemento
    test("Array of Pokemon names should contain 'Squirtle'", () => {
        const pokemonNames = ["Bulbasaur", "Charmander", "Squirtle"];
        expect(pokemonNames).toContain("Squirtle");
    });
    test("Pokemon has 'mon' in its name", () => {
        const pokemonString = "Pokemon";
        expect(pokemonString).toContain("mon");
    });
    // ToThrow example: Comprueba si una función lanza un error

    test("Should throw error for unrecognized type in getWeakness", () => {
        const unknownPokemon = new Pokemon("Mewtwo", "Psychic");
        expect(() => unknownPokemon.getWeakness()).toThrow("Type not recognized");
    });

    // Test parametrizado con test.each

    // test.each([
    //     {name: "Pikachu", type: "Electric", weakness: "Ground"},
    //     {name: "Charmander", type: "Fire", weakness: "Water"}
    // ])("Should return correct weakness for %s type", ({name, type, weakness}) => {
    //     const pokemon = new Pokemon(name, type);
    //     expect(pokemon.getWeakness()).toBe(weakness);
    // });
});
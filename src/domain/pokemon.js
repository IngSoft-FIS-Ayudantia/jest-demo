export class Pokemon {
    #name;
    #type;

    constructor(name, type) {
        this.#name = name;
        this.#type = type;
    }

    getName() {
        return this.#name;
    }

    getType() {
        return this.#type;
    }

    getWeakness() {
        if (this.#type === "Electric") {
            return "Ground";
        } else if (this.#type === "Fire") {
            return "Water";
        } else {
            throw new Error("Type not recognized");
        }
    }

    getNumber() {
        return 0; // Placeholder implementation
    }

    toString() {
        return `${this.#name} is a ${this.#type}-type Pokemon.`;
    }
}

import { getRandomIndex } from './crypto.js';

const NAMES = [
    'Fire', 'Water', 'Air', 'Earth', 'Lightning', 'Ice', 'Shadow', 'Light',
    'Osiris', 'Anubis', 'Zeus', 'Thor', 'Odin', 'Loki', 'Hades', 'Ra',
    'Dragon', 'Phoenix', 'Hydra', 'Kraken', 'Sphinx', 'Griffin', 'Medusa', 'Golem',
    'Borg', 'Robot', 'Wizard', 'Knight', 'Ninja', 'Pirate', 'Samurai', 'Vampire',
    'Lizard', 'Spock', 'Wolf', 'Tiger', 'Eagle', 'Cobra', 'Shark', 'Bear',
    'Comet', 'Meteor', 'Volcano', 'Tornado', 'Tsunami', 'Glacier', 'Moon', 'Sun',
    'Hammer', 'Shield', 'Arrow', 'Laser', 'Magnet', 'Mirror', 'Sponge', 'Cannon',
];

export function createMoveName(usedNames) {
    const used = new Set(usedNames.map((name) => name.trim().toLowerCase()));
    const freeNames = NAMES.filter((name) => !used.has(name.toLowerCase()));
    if (freeNames.length > 0) {
        return freeNames[getRandomIndex(freeNames.length)];
    }
    let first;
    let second;
    do {
        first = NAMES[getRandomIndex(NAMES.length)];
        second = NAMES[getRandomIndex(NAMES.length)];
    } while (first === second || used.has(`${first} ${second}`.toLowerCase()));
    return `${first} ${second}`;
}

/**
 * Sort the packages using the following criteria:

- A package is **bulky** if its volume (Width x Height x Length) is greater than or equal to 1,000,000 cm³ or when one of its dimensions is greater or equal to 150 cm.
- A package is **heavy** when its mass is greater or equal to 20 kg.

You must dispatch the packages in the following stacks:

- **STANDARD**: standard packages (those that are not bulky or heavy) can be handled normally.
- **SPECIAL**: packages that are either heavy or bulky can't be handled automatically.
- **REJECTED**: packages that are **both** heavy and bulky are rejected.
 */

function checkPackage(width, length, height, mass) {
    if (!parseVal(width) ||
        !parseVal(length) ||
        !parseVal(height) ||
        !parseVal(mass)
    ) {
        return 'Invalid Type, expected numeric values'
    }

    const BULKY_VOL = 1000000;
    const HEAVY_MASS = 20;

    const volume = width * height * length;

    if (mass > HEAVY_MASS && volume > BULKY_VOL) {
        return 'REJECTED'
    } else if(mass > HEAVY_MASS) {
        return 'SPECIAL'
    } else if(volume > BULKY_VOL) {
        return 'SPECIAL'
    } 
    
    return 'STANDARD'
}

function parseVal(val) {
    return parseFloat(val) && val > 0
}

module.exports = checkPackage;
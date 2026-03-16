
const fs = require('fs');

function getPNGSize(filePath) {
    const buffer = fs.readFileSync(filePath);
    const width = buffer.readUInt32BE(16);
    const height = buffer.readUInt32BE(20);
    return { width, height };
}

try {
    const size = getPNGSize('c:/Users/Marcin_Palka/frrfrfrfrfrfr/apps/frontend/public/logo.png');
    console.log(`Dimensions: ${size.width}x${size.height}`);
} catch (e) {
    console.error(e);
}

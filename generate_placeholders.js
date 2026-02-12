const https = require('https');
const fs = require('fs');
const path = require('path');

const dir = 'images';
if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
}

const colors = [
    'FFC0CB', 'FF69B4', 'FF1493', 'DB7093', 'C71585', // Pinks
    'FFA07A', 'FA8072', 'E9967A', 'F08080', 'CD5C5C', // Salmons
    'DC143C', 'B22222', '8B0000', 'FF0000', '800080'  // Reds/Purples
];

// Function to download a single image
const downloadImage = (index) => {
    if (index > 15) return; // Stop after 15

    const color = colors[(index - 1) % colors.length];
    const url = `https://placehold.co/600x800/${color}/white.png?text=Memory+${index}`;
    const filePath = path.join(dir, `${index}.jpg`);
    const file = fs.createWriteStream(filePath);

    https.get(url, function (response) {
        response.pipe(file);
        file.on('finish', () => {
            file.close();
            console.log(`Downloaded ${index}.jpg`);
            downloadImage(index + 1); // Process next image
        });
    }).on('error', function (err) {
        fs.unlink(filePath, () => { }); // Delete the file async
        console.error(`Error downloading ${index}.jpg: ${err.message}`);
    });
};

// Start downloading
downloadImage(1);

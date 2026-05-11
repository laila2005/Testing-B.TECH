const fs = require('fs');
const pdf = require('pdf-parse');

async function extract() {
    const p1 = 'C:/Users/lolo/Downloads/CET217-Software-Testing-and-Quality-Assurance-2025-2-Eng_FinalProject_Guidelines.pdf';
    const p2 = 'C:/Users/lolo/OneDrive/Desktop/Exploratory Testing Bug Hunt.pdf';
    
    try {
        const d1 = await pdf(fs.readFileSync(p1));
        fs.writeFileSync('guidelines.txt', d1.text);
        console.log('guidelines.txt written');
    } catch (e) {
        console.error('Error with guidelines:', e);
    }
    
    try {
        const d2 = await pdf(fs.readFileSync(p2));
        fs.writeFileSync('phase1.txt', d2.text);
        console.log('phase1.txt written');
    } catch (e) {
        console.error('Error with phase1:', e);
    }
}

extract();

#!/usr/bin/env node

const fs = require('fs-extra');
const path = require('path');

const currentDir = process.cwd();
const templateDir = path.join(__dirname, 'template');

async function init() {
    try {
        await fs.copy(templateDir, currentDir);
        console.log("✅ Express server files copied!");
        console.log("➡ Now run:");
        console.log("   npm install");
        console.log("   npm run dev");
    } catch (err) {
        console.error("❌ Error copying files:", err);
    }
}

init();

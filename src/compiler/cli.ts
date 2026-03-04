#!/usr/bin/env node
// jbasic compile — compile a .BAS file to standalone JavaScript.
// Usage: npx ts-node src/compiler/cli.ts <input.bas> [-o output.js]

import * as fs from 'fs';
import * as path from 'path';
import Parser from '../language/Parser';
import Compiler from './Compiler';

function main(): void {
    const args = process.argv.slice(2);

    if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
        console.log('Usage: jbasic-compile <input.bas> [-o output.js]');
        console.log('');
        console.log('Compiles a QBasic .BAS file to standalone JavaScript.');
        console.log('The output file can be run with: node output.js');
        process.exit(0);
    }

    const inputFile = args[0];
    let outputFile: string | null = null;

    const oIdx = args.indexOf('-o');
    if (oIdx !== -1 && oIdx + 1 < args.length) {
        outputFile = args[oIdx + 1];
    }

    if (!fs.existsSync(inputFile)) {
        console.error(`Error: File not found: ${inputFile}`);
        process.exit(1);
    }

    const source = fs.readFileSync(inputFile, 'utf-8');

    // Parse
    const parser = new Parser(source);
    let module;
    try {
        module = parser.parse();
    } catch (err: any) {
        console.error(`Parse error: ${err.message}`);
        process.exit(1);
    }

    // Compile
    const compiler = new Compiler();
    const result = compiler.compile(module);

    if (result.errors.length > 0) {
        for (const err of result.errors) {
            console.error(`Compile error: ${err}`);
        }
        process.exit(1);
    }

    // Output
    if (!outputFile) {
        const basename = path.basename(inputFile, path.extname(inputFile));
        outputFile = basename + '.js';
    }

    // Write the runtime alongside if not already present
    const runtimeDest = path.join(path.dirname(outputFile), 'QBRuntime.js');
    if (!fs.existsSync(runtimeDest)) {
        // Build runtime from source (simplified — in production this would be pre-compiled)
        const runtimeSource = fs.readFileSync(path.join(__dirname, 'QBRuntime.js'), 'utf-8');
        fs.writeFileSync(runtimeDest, runtimeSource);
        console.log(`Runtime written to: ${runtimeDest}`);
    }

    fs.writeFileSync(outputFile, result.code);
    console.log(`Compiled: ${inputFile} → ${outputFile}`);
    console.log(`Run with: node ${outputFile}`);
}

main();

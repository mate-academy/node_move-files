/* eslint-disable no-console */
'use strict';

const fs = require('fs');
const path = require('path');

function moveFile(source, destination) {
  if (!fs.existsSync(source) || !fs.statSync(source).isFile()) {
    throw new Error(`Source file "${source}" does not exist or is not a file`);
  }

  const endsWithSlash = destination.endsWith('/') || destination.endsWith('\\');
  const destinationIsDir =
    fs.existsSync(destination) && fs.statSync(destination).isDirectory();

  if (endsWithSlash && !destinationIsDir) {
    throw new Error(
      `Destination directory "${destination}" does not exist or is not a directory`,
    );
  }

  const target = destinationIsDir
    ? path.join(destination, path.basename(source))
    : destination;

  if (path.resolve(source) === path.resolve(target)) {
    return;
  }

  fs.renameSync(source, target);
}

function main() {
  const args = process.argv.slice(2);

  if (args.length !== 2) {
    console.error('Usage: node app.js <source> <destination>');

    return;
  }

  const [source, destination] = args;

  try {
    moveFile(source, destination);
  } catch (error) {
    console.error(error.message);
  }
}

main();

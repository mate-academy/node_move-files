'use strict';

const fs = require('fs');
const path = require('path');

function moveFiles() {
  try {
    const args = process.argv.slice(2);

    if (args.length !== 2) {
      throw new Error('Usage: node app.js <source> <destination>');
    }

    const [source, destination] = args;
    const absoluteSource = path.resolve(source);
    const absoluteDestination = path.resolve(destination);

    if (absoluteSource === absoluteDestination) {
      return;
    }

    if (fs.statSync(absoluteSource).isDirectory()) {
      throw new Error('Source path is a directory.');
    }

    const endsWithSeparator =
      destination.endsWith('/') || destination.endsWith('\\');

    let targetPath = absoluteDestination;

    if (endsWithSeparator) {
      if (
        !fs.existsSync(absoluteDestination) ||
        !fs.statSync(absoluteDestination).isDirectory()
      ) {
        throw new Error('Destination directory does not exist.');
      }

      targetPath = path.join(
        absoluteDestination,
        path.basename(absoluteSource),
      );
    } else if (fs.existsSync(absoluteDestination)) {
      const destinationStats = fs.statSync(absoluteDestination);

      if (destinationStats.isDirectory()) {
        targetPath = path.join(
          absoluteDestination,
          path.basename(absoluteSource),
        );
      }
    } else {
      const parentDir = path.dirname(absoluteDestination);

      if (!fs.existsSync(parentDir) || !fs.statSync(parentDir).isDirectory()) {
        throw new Error('Destination directory does not exist.');
      }
    }

    if (absoluteSource === targetPath) {
      return;
    }

    fs.renameSync(absoluteSource, targetPath);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error moving file: ${error.message}`);
  }
}

moveFiles();

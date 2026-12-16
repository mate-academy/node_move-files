'use strict';

const fs = require('fs');
const path = require('path');

function moveFiles() {
  const args = process.argv.slice(2);

  if (args.length !== 2) {
    // eslint-disable-next-line no-console
    console.error('Usage: node app.js <source> <destination>');
    process.exitCode = 1;

    return;
  }

  const [source, destination] = args;
  const absoluteSource = path.resolve(source);
  const absoluteDestination = path.resolve(destination);

  if (absoluteSource === absoluteDestination) {
    return;
  }

  // if (!fs.statSync(absoluteSource).isFile()) {
  //   // eslint-disable-next-line no-console
  //   console.error('Source path is not a file.');
  //   process.exitCode = 1;

  //   return;
  // }

  if (!fs.existsSync(absoluteSource)) {
    // eslint-disable-next-line no-console
    console.error('Source file does not exist.');
    process.exitCode = 1;

    return;
  }

  if (!fs.statSync(absoluteSource).isFile()) {
    // eslint-disable-next-line no-console
    console.error('Source path is not a file.');
    process.exitCode = 1;

    return;
  }

  const endsWithSeparator =
    destination.endsWith('/') || destination.endsWith('\\');

  let targetPath = absoluteDestination;

  if (endsWithSeparator) {
    if (
      !fs.existsSync(absoluteDestination) ||
      !fs.statSync(absoluteDestination).isDirectory()
    ) {
      // eslint-disable-next-line no-console
      console.error('Destination directory does not exist.');
      process.exitCode = 1;

      return;
    }

    targetPath = path.join(absoluteDestination, path.basename(absoluteSource));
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
      // eslint-disable-next-line no-console
      console.error('Destination directory does not exist.');
      process.exitCode = 1;

      return;
    }
  }

  if (absoluteSource === targetPath) {
    return;
  }

  try {
    fs.renameSync(absoluteSource, targetPath);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error moving file: ${error.message}`);
    process.exitCode = 1;
  }
}

moveFiles();

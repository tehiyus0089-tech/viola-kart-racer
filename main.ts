// Viola Kart Racer — entry program for the make.fun contest.
//
// The grader runs this file with Node 22 (`node main.ts`) and then inspects
// /output. Our job is therefore small and exact:
//
//   1. mirror the playable game (game/) into the output directory,
//   2. mirror the cover art (screenshots/) next to it, and
//   3. ask make.fun's vendored library to describe that output as a
//      dossier, and store the bytes it returns as dossier.json.
//
// Nothing here reaches the network or uses anything beyond Node's standard
// library. For local runs, MAKEFUN_OUTPUT_DIR points the same work at a
// scratch directory instead of /output, so the graded path and the tested
// path stay one and the same code.

import {
  copyFileSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildDossier } from './vendor/makefun-game.ts';

// The folders we ship live beside this file, wherever the process was
// started from, so anchor every source path to the repository root.
const repoRoot = dirname(fileURLToPath(import.meta.url));

// The contest caps, spelled out once. Passing the refusal caps as well as
// the text cap means this program fails locally on exactly the inputs the
// scorer would refuse, rather than producing an output it then rejects.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

/**
 * Copy a directory tree file by file, in name order.
 *
 * A hand-rolled walk (instead of a bulk copy) lets us refuse anything that
 * is not a plain file or directory — a stray symlink, say — with a message
 * naming the offending path, and keeps the traversal order deterministic.
 */
function mirrorTree(sourceDir: string, targetDir: string): void {
  mkdirSync(targetDir, { recursive: true });

  const names = readdirSync(sourceDir).sort();
  for (const name of names) {
    const from = join(sourceDir, name);
    const to = join(targetDir, name);
    const info = lstatSync(from);

    if (info.isDirectory()) {
      mirrorTree(from, to);
    } else if (info.isFile()) {
      copyFileSync(from, to);
    } else {
      throw new Error(
        `refusing to ship ${from}: only plain files and directories belong in the entry`,
      );
    }
  }
}

function main(): void {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  const outputDir = override ? resolve(override) : '/output';

  // Writing the entry on top of the repository itself would delete the
  // very folders we are about to copy, so treat that as a usage error.
  if (outputDir === repoRoot) {
    throw new Error('output directory must not be the repository root');
  }

  mkdirSync(outputDir, { recursive: true });

  // Clear only the three things this program owns inside the output, so a
  // repeat run into the same directory cannot leave stale files behind,
  // while anything else the grader keeps there is left untouched.
  for (const owned of ['game', 'screenshots', 'dossier.json']) {
    rmSync(join(outputDir, owned), { recursive: true, force: true });
  }

  mirrorTree(join(repoRoot, 'game'), join(outputDir, 'game'));
  mirrorTree(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'));

  // The dossier is built from the output as written, not from the source
  // tree, so what we hand in is exactly what gets described.
  const dossier = buildDossier(outputDir, CAPS);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);

  console.log(
    `wrote game/, screenshots/ and dossier.json (${dossier.length} bytes) to ${outputDir}`,
  );
}

main();

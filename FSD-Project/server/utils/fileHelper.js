const fs = require('fs');
const path = require('path');

/**
 * Ensures a target directory exists.
 */
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

/**
 * Safely resolves a relative path inside a base directory.
 * Returns null if the resolved path escapes baseDir.
 */
function resolveSafePath(baseDir, fileName) {
  if (!fileName || typeof fileName !== 'string') return null;
  const resolvedBase = path.resolve(baseDir);
  const resolvedTarget = path.resolve(baseDir, path.basename(fileName));
  if (!resolvedTarget.startsWith(resolvedBase + path.sep)) {
    return null;
  }
  return resolvedTarget;
}

/**
 * Removes a file from disk if it exists inside baseDir.
 */
function safeUnlink(baseDir, fileName) {
  const target = resolveSafePath(baseDir, fileName);
  if (!target) return;
  fs.unlink(target, (err) => {
    if (err && err.code !== 'ENOENT') {
      console.error('Failed to delete file:', target, err.message);
    }
  });
}

module.exports = { ensureDir, resolveSafePath, safeUnlink };

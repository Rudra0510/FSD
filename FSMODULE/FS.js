import fs from 'fs/promises';

const fileName = 'student.txt';
const renamedFile = 'student_updated.txt';

// 1. CREATE
async function createFile(target = fileName) {
  try {
    await fs.writeFile(target, 'Name: Rudra\nCourse: B.Tech CSE', 'utf8');
    console.log('File created successfully:', target);
  } catch (error) {
    console.log('Error:', error.message);
  }
}

// 2. READ
async function readFile(target = fileName) {
  try {
    const data = await fs.readFile(target, 'utf8');
    console.log('\nFile Content:');
    console.log(data);
  } catch (error) {
    console.log('Error:', error.message);
  }
}

// 3. UPDATE
async function updateFile(target = fileName) {
  try {
    await fs.appendFile(target, '\nCollege: ABES Engineering College', 'utf8');
    console.log('\nFile updated successfully:', target);
  } catch (error) {
    console.log('Error:', error.message);
  }
}

// 4. INFO
async function showFileInfo(target = fileName) {
  try {
    const stats = await fs.stat(target);
    console.log(`\nFile size: ${stats.size} bytes`);
  } catch (error) {
    console.log('Error:', error.message);
  }
}

// 5. RENAME
async function renameFile(oldPath = fileName, newPath = renamedFile) {
  try {
    await fs.rename(oldPath, newPath);
    console.log(`\nFile renamed: ${oldPath} -> ${newPath}`);
  } catch (error) {
    console.log('Error:', error.message);
  }
}

// 6. DELETE
async function deleteFile(target = renamedFile) {
  try {
    await fs.unlink(target);
    console.log('\nFile deleted successfully:', target);
  } catch (error) {
    console.log('Error:', error.message);
  }
}

// Execute CRUD operations
async function main() {
  await createFile(fileName);
  await readFile(fileName);
  await updateFile(fileName);
  await readFile(fileName);
  await showFileInfo(fileName);
  await renameFile(fileName, renamedFile);
  await deleteFile(renamedFile);
}

main();
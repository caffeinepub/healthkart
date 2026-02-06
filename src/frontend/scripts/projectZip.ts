import { createWriteStream, createReadStream, statSync, readdirSync, readFileSync } from 'fs';
import { join, relative, sep } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import archiver from 'archiver';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Directories and files to exclude from the ZIP
const EXCLUDE_PATTERNS = [
  'node_modules',
  '.git',
  '.dfx',
  'dist',
  'build',
  '.cache',
  'coverage',
  '.env',
  '.env.local',
  '.DS_Store',
  'Thumbs.db',
  '*.log',
  '.vscode',
  '.idea',
];

/**
 * Check if a path should be excluded from the ZIP
 */
function shouldExclude(filePath: string): boolean {
  const pathParts = filePath.split(sep);
  
  for (const pattern of EXCLUDE_PATTERNS) {
    // Check if any part of the path matches the exclude pattern
    if (pathParts.some(part => {
      if (pattern.includes('*')) {
        // Simple wildcard matching
        const regex = new RegExp('^' + pattern.replace(/\*/g, '.*') + '$');
        return regex.test(part);
      }
      return part === pattern;
    })) {
      return true;
    }
  }
  
  return false;
}

/**
 * Recursively get all files in a directory
 */
function getAllFiles(dirPath: string, arrayOfFiles: string[] = []): string[] {
  const files = readdirSync(dirPath);

  files.forEach((file) => {
    const filePath = join(dirPath, file);
    
    if (shouldExclude(filePath)) {
      return;
    }

    try {
      const stat = statSync(filePath);
      if (stat.isDirectory()) {
        arrayOfFiles = getAllFiles(filePath, arrayOfFiles);
      } else {
        arrayOfFiles.push(filePath);
      }
    } catch (error) {
      console.warn(`⚠️  Skipping file ${filePath}:`, error);
    }
  });

  return arrayOfFiles;
}

/**
 * Create a ZIP file of the entire project
 * Returns a Uint8Array suitable for upload to the backend
 */
export async function createProjectZip(): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    // Find the project root (go up two levels from scripts directory)
    const projectRoot = join(__dirname, '..', '..');
    
    console.log(`📂 Project root: ${projectRoot}`);

    // Create a buffer to store the ZIP data
    const chunks: Buffer[] = [];
    
    // Create archiver instance
    const archive = archiver('zip', {
      zlib: { level: 9 } // Maximum compression
    });

    // Listen for data chunks
    archive.on('data', (chunk: Buffer) => {
      chunks.push(chunk);
    });

    // Handle completion
    archive.on('end', () => {
      console.log('✅ ZIP archive finalized');
      const buffer = Buffer.concat(chunks);
      resolve(new Uint8Array(buffer));
    });

    // Handle errors
    archive.on('error', (err) => {
      console.error('❌ Error creating ZIP:', err);
      reject(err);
    });

    // Get all files to include
    const files = getAllFiles(projectRoot);
    console.log(`📄 Found ${files.length} files to include in ZIP`);

    // Add each file to the archive
    let addedCount = 0;
    for (const filePath of files) {
      try {
        const relativePath = relative(projectRoot, filePath);
        const fileContent = readFileSync(filePath);
        archive.append(fileContent, { name: relativePath });
        addedCount++;
        
        if (addedCount % 50 === 0) {
          console.log(`  📦 Added ${addedCount}/${files.length} files...`);
        }
      } catch (error) {
        console.warn(`⚠️  Failed to add file ${filePath}:`, error);
      }
    }

    console.log(`✅ Added ${addedCount} files to archive`);

    // Finalize the archive
    archive.finalize();
  });
}

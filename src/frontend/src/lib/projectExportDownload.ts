import type { backendInterface, ChunkRequest } from '../backend';

/**
 * Downloads the complete project as a ZIP file from the backend.
 * Handles chunked downloads if the file is too large for a single response.
 */
export async function downloadProjectZip(actor: backendInterface, projectId: string): Promise<void> {
  try {
    let zipData: Uint8Array;
    
    // First, try to get the full ZIP in one call
    try {
      zipData = await actor.getFullExportZip(projectId);
    } catch (singleCallError) {
      // If the single call fails (likely due to size), fall back to chunked download
      console.log('Single-call download failed, falling back to chunked download');
      
      const chunks: Uint8Array[] = [];
      let currentChunk = 0n;
      const chunkSize = 1_900_000n; // ~1.9MB chunks to stay under 2MB limit
      let isLastChunk = false;
      
      // Fetch chunks until we get the last one
      while (!isLastChunk) {
        try {
          const request: ChunkRequest = {
            projectId: projectId,
            currentChunk: BigInt(currentChunk),
            chunkSize: chunkSize,
          };
          
          const response = await actor.requestNextChunkBlobs(request);
          
          if (response.chunkBlob.length > 0) {
            chunks.push(response.chunkBlob);
          }
          
          isLastChunk = response.isLastChunk;
          currentChunk++;
          
          // Safety check to prevent infinite loops
          if (currentChunk > 1000n) {
            throw new Error('Download exceeded maximum chunk count. The project may be too large.');
          }
        } catch (chunkError) {
          // Handle chunk-specific errors
          const errorMessage = chunkError instanceof Error 
            ? chunkError.message 
            : String(chunkError);
          
          if (errorMessage.includes('not found') || errorMessage.includes('bug')) {
            throw new Error('Export is not available. The project files are still being prepared after deployment. Please wait a moment and try again.');
          }
          
          throw new Error(`Failed to download project chunk ${currentChunk}: ${errorMessage}`);
        }
      }
      
      if (chunks.length === 0) {
        throw new Error('No data received from the server. The project export may be empty.');
      }
      
      // Combine all chunks into a single Uint8Array
      const totalLength = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
      zipData = new Uint8Array(totalLength);
      let offset = 0;
      
      for (const chunk of chunks) {
        zipData.set(chunk, offset);
        offset += chunk.length;
      }
      
      console.log(`Successfully downloaded ${chunks.length} chunks, total size: ${totalLength} bytes`);
    }
    
    // Verify we have data
    if (!zipData || zipData.length === 0) {
      throw new Error('Downloaded file is empty. Please try again or contact support.');
    }
    
    // Create a new Uint8Array with standard ArrayBuffer to ensure type compatibility with Blob
    const blobData = new Uint8Array(zipData);
    
    // Create blob and trigger download
    const blob = new Blob([blobData], { type: 'application/zip' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${projectId}-${Date.now()}.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
  } catch (error) {
    console.error('Failed to download project ZIP:', error);
    
    // Normalize error to a user-friendly English message
    if (error instanceof Error) {
      throw error;
    }
    
    // Handle non-Error throws (e.g., raw strings or objects)
    const errorString = String(error);
    if (errorString.includes('not found')) {
      throw new Error('Export is not available. The project files are still being prepared after deployment. Please wait a moment and try again.');
    }
    
    throw new Error('Failed to download project files. Please try again or contact support.');
  }
}

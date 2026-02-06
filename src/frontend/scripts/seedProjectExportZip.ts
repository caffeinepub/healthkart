import { HttpAgent, Actor } from '@dfinity/agent';
import { idlFactory } from '../src/declarations/backend/backend.did.js';
import type { backendInterface } from '../src/backend';
import { createProjectZip } from './projectZip.js';
import fetch from 'isomorphic-fetch';

const PROJECT_ID = 'healthkart-main';

async function seedProjectExportZip() {
  console.log('🌱 Starting project export ZIP seeding...');

  try {
    // Determine the host based on environment
    const network = process.env.DFX_NETWORK || 'local';
    const host = network === 'ic' 
      ? 'https://icp-api.io' 
      : 'http://127.0.0.1:4943';

    console.log(`📡 Connecting to ${network} network at ${host}`);

    // Create the agent
    const agent = new HttpAgent({ 
      fetch, 
      host 
    });

    // Fetch root key for local development (required for certificate validation)
    if (network !== 'ic') {
      console.log('🔑 Fetching root key for local development...');
      await agent.fetchRootKey().catch((err) => {
        console.warn('⚠️  Unable to fetch root key. Ensure your local replica is running.');
        throw err;
      });
    }

    // Get canister ID from environment
    const canisterId = process.env.BACKEND_CANISTER_ID || 
                       process.env.CANISTER_ID_BACKEND;
    
    if (!canisterId) {
      throw new Error('Backend canister ID not found. Please set BACKEND_CANISTER_ID or CANISTER_ID_BACKEND environment variable.');
    }

    console.log(`🎯 Target canister: ${canisterId}`);

    // Create the actor
    const backend = Actor.createActor<backendInterface>(idlFactory, {
      agent,
      canisterId,
    });

    // Check if a ZIP already exists (idempotency check)
    console.log(`🔍 Checking if project "${PROJECT_ID}" already has a ZIP...`);
    try {
      const existingZip = await backend.getFullExportZip(PROJECT_ID);
      if (existingZip && existingZip.length > 0) {
        console.log(`✅ Project "${PROJECT_ID}" already has a ZIP (${existingZip.length} bytes). Skipping upload.`);
        return;
      }
    } catch (error) {
      // Expected error if no ZIP exists yet
      const errorMessage = error instanceof Error ? error.message : String(error);
      if (errorMessage.includes('not found')) {
        console.log(`📦 No existing ZIP found for "${PROJECT_ID}". Proceeding with upload...`);
      } else {
        console.warn('⚠️  Unexpected error checking for existing ZIP:', errorMessage);
      }
    }

    // Create the project ZIP
    console.log('📦 Creating project ZIP...');
    const zipBlob = await createProjectZip();
    console.log(`✅ ZIP created successfully (${zipBlob.length} bytes)`);

    // Upload the ZIP to the backend
    console.log(`⬆️  Uploading ZIP to backend for project "${PROJECT_ID}"...`);
    await backend.addProjectZip(PROJECT_ID, zipBlob);
    console.log(`🎉 Successfully uploaded project ZIP for "${PROJECT_ID}"!`);

    // Verify the upload
    console.log('🔍 Verifying upload...');
    const verifyZip = await backend.getFullExportZip(PROJECT_ID);
    if (verifyZip && verifyZip.length > 0) {
      console.log(`✅ Verification successful! ZIP is available (${verifyZip.length} bytes)`);
    } else {
      throw new Error('Verification failed: ZIP was uploaded but cannot be retrieved');
    }

  } catch (error) {
    console.error('❌ Failed to seed project export ZIP:', error);
    process.exit(1);
  }
}

// Run the seeding script
seedProjectExportZip();

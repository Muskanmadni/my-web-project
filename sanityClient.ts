// sanityClient.ts
import {config} from 'dotenv';
import { createClient } from '@sanity/client';


config()
export const client = createClient({
  projectId:"zhlf5y5x", // Replace with your project ID
  dataset: "production",        // Or your dataset name
  apiVersion: '2025-07-29',     // Today's date or latest API version
  token: 'skQBDXwQwYRlmBtA7MmnVDk5fCChbJjt66hdEwZdG398PhXpazSAL1451J3qTrhL0bDLNEhHCD7ArQPM3a8HbkYdgtKNwYIynA7odbenhrmesARJpyDGguMobD9v1hGcfimNnkT1laYyBRYxaeVRgvgEE5gymdVaV4yd71lDivonN0HHJPCM', // API token for private datasets
  useCdn: true,                // Disable CDN for real-time updates
  
});
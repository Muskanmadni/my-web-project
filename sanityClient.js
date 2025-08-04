"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.client = void 0;
// sanityClient.ts
var dotenv_1 = require("dotenv");
var client_1 = require("@sanity/client");
(0, dotenv_1.config)();
exports.client = (0, client_1.createClient)({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID, // Replace with your project ID
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET, // Or your dataset name
    apiVersion: '2025-07-29', // Today's date or latest API version
    token: 'skQBDXwQwYRlmBtA7MmnVDk5fCChbJjt66hdEwZdG398PhXpazSAL1451J3qTrhL0bDLNEhHCD7ArQPM3a8HbkYdgtKNwYIynA7odbenhrmesARJpyDGguMobD9v1hGcfimNnkT1laYyBRYxaeVRgvgEE5gymdVaV4yd71lDivonN0HHJPCM', // API token for private datasets
    useCdn: false, // Disable CDN for real-time updates
});

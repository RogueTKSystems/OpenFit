/*
 * Module: studio.ts | Role: Centralized studio branding, repo URL, and unbranded build flag constants.
 * Constraints: Zero PII or secrets; supports VITE_BRANDING_MODE=unbranded for white-label builds.
 */

const rawBrandingMode =
  typeof import.meta !== 'undefined' && (import.meta as { env?: Record<string, string> }).env
    ? (import.meta as { env: Record<string, string> }).env.VITE_BRANDING_MODE
    : undefined;

export const isUnbrandedMode = rawBrandingMode === 'unbranded';

export const STUDIO_CONFIG = {
  studioName: 'RogueTK Systems',
  appName: 'OpenFit',
  appSubtitle: 'Modern Wii Fit & Multi-Sensor Companion',
  appVersion: '0.1.0',
  projectTier: 'TIER_2_STANDARD',
  supportEmail: 'support@roguetksystems.example',
  repositoryUrl: 'https://github.com/RogueTKSystems/OpenFit',
  maxSupportMessageChars: 5000,
  backupSchemaVersion: 1,
} as const;

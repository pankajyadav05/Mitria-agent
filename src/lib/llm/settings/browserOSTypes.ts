import { z } from "zod";

/**
 * Mitria Provider type enum
 */
export const MitriaProviderTypeSchema = z.enum([
  "mitria",
  "openai",
  "openai_compatible",
  "anthropic",
  "google_gemini",
  "ollama",
  "openrouter",
  "custom",
]);
export type MitriaProviderType = z.infer<typeof MitriaProviderTypeSchema>;

/**
 * Provider capabilities configuration
 */
export const ProviderCapabilitiesSchema = z.object({
  supportsImages: z.boolean().optional(), // Whether the provider supports image inputs
});

/**
 * Model configuration for a provider
 */
export const ModelConfigSchema = z.object({
  contextWindow: z
    .union([z.number(), z.string()])
    .transform((val) => {
      // Convert string to number if needed (from Chrome settings UI)
      return typeof val === "string" ? parseInt(val, 10) : val;
    })
    .optional(), // Maximum context window size
  temperature: z
    .union([z.number(), z.string()])
    .transform((val) => {
      // Convert string to number if needed (from Chrome settings UI)
      return typeof val === "string" ? parseFloat(val) : val;
    })
    .pipe(z.number().min(0).max(2))
    .optional(), // Default temperature setting
});

/**
 * Individual provider configuration from Mitria
 */
export const MitriaProviderSchema = z.object({
  id: z.string(), // Unique provider identifier
  name: z.string(), // Display name for the provider
  type: MitriaProviderTypeSchema, // Provider type
  isDefault: z.boolean(), // Whether this is the default provider
  isBuiltIn: z.boolean(), // Whether this is a built-in provider
  baseUrl: z.string().optional(), // API base URL
  apiKey: z.string().optional(), // API key for authentication
  modelId: z.string().optional(), // Model identifier
  capabilities: ProviderCapabilitiesSchema.optional(), // Provider capabilities
  modelConfig: ModelConfigSchema.optional(), // Model configuration
  createdAt: z.string(), // ISO timestamp of creation
  updatedAt: z.string(), // ISO timestamp of last update
});

export type MitriaProvider = z.infer<typeof MitriaProviderSchema>;

/**
 * Complete Mitria providers configuration
 */
export const MitriaProvidersConfigSchema = z.object({
  defaultProviderId: z.string(), // ID of the default provider
  providers: z.array(MitriaProviderSchema), // List of all providers
});

export type MitriaProvidersConfig = z.infer<typeof MitriaProvidersConfigSchema>;

/**
 * Preference object returned by chrome.browserOS.getPref
 */
export const MitriaPrefObjectSchema = z.object({
  key: z.string(), // Preference key
  type: z.string(), // Preference type
  value: z.any(), // Preference value (string for JSON preferences)
});

export type MitriaPrefObject = z.infer<typeof MitriaPrefObjectSchema>;

/**
 * Browser preference keys for Mitria
 */
export const MITRIA_PREFERENCE_KEYS = {
  PROVIDERS: "browseros.providers",
} as const;

export const DEFAULT_MITRIA_PROVIDER_ID = "mitria";

// export function createDefaultMitriaProvider(): MitriaProvider {
//   const timestamp = new Date().toISOString();
//   return {
//     id: DEFAULT_MITRIA_PROVIDER_ID,
//     name: "Mitria",
//     type: "mitria",
//     isDefault: false,
//     isBuiltIn: true,
//     createdAt: timestamp,
//     updatedAt: timestamp,
//   };
// }

export function createDefaultMitriaProvider(): MitriaProvider {
  const timestamp = new Date().toISOString();
  return {
    id: "gemini",
    name: "Gemini",
    type: "google_gemini",
    isDefault: true,
    isBuiltIn: true,
    modelId: "gemini-2.5-flash",
    capabilities: {
      supportsImages: true,
    },
    apiKey: process.env.GEMINI_API_KEY || undefined,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function createDefaultProvidersConfig(): MitriaProvidersConfig {
  // const provider = createDefaultMitriaProvider();
  const geminiProvider = createDefaultMitriaProvider();

  return {
    defaultProviderId: geminiProvider.id, // Gemini is now the default
    providers: [geminiProvider],
  };
}

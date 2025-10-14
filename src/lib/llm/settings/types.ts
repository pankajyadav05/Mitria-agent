/**
 * Re-export Mitria types as the primary configuration format
 *
 * The new Mitria provider configuration is now the primary format.
 * Legacy LLMSettings types have been removed in favor of the unified
 * MitriaProvider structure.
 */
export {
  MitriaProvider as MitriaProvider,
  MitriaProvidersConfig as MitriaProvidersConfig,
  MitriaProviderType as MitriaProviderType,
  MitriaProviderSchema as MitriaProviderSchema,
  MitriaProvidersConfigSchema as MitriaProvidersConfigSchema,
  MitriaPrefObject as MitriaPrefObject,
  MitriaPrefObjectSchema as MitriaPrefObjectSchema,
  ProviderCapabilitiesSchema,
  ModelConfigSchema,
  MITRIA_PREFERENCE_KEYS as MITRIA_PREFERENCE_KEYS,
} from "./browserOSTypes";

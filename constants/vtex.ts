import Constants from 'expo-constants'

/**
 * Base URL del servicio VTEX IO (ej: https://{workspace}--{account}.myvtex.com).
 *
 * Configurala en `app.json` usando `expo.extra.VTEX_IO_BASE_URL`.
 */
export const VTEX_IO_BASE_URL =
  (Constants.expoConfig?.extra as { VTEX_IO_BASE_URL?: string } | undefined)
    ?.VTEX_IO_BASE_URL ?? ''

export function productDetailsUrl(code: string) {
  // Endpoint del service: `/_v/product/:code`
  return `${VTEX_IO_BASE_URL}/_v/product/${encodeURIComponent(code)}`
}


/**
 * Datos de contacto compartidos.
 * ─────────────────────────────────────────────────────────────
 * Viven aquí y no en cada componente porque los usan varios sitios.
 */

/** El correo va partido para que no aparezca literal en el HTML servido. */
export const EMAIL_PARTS: [string, string, string] = ["rickyjimenez1820", "gmail", "com"];

export const buildEmail = ([user, domain, tld]: [string, string, string]): string => `${user}@${domain}.${tld}`;

/**
 * La forma legible para personas pero no para un rastreador de HTML plano.
 * Es la que queda en el HTML prerenderizado (T4-04) y la del <noscript>.
 */
export const buildEmailOfuscado = ([user, domain, tld]: [string, string, string]): string =>
  `${user} [at] ${domain} [dot] ${tld}`;

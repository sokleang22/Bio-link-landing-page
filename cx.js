/**
 * Combine class names against a CSS module's `styles` object.
 * Any name not found in the module is passed through unchanged, so
 * external classes (FontAwesome icons, etc.) still work untouched.
 *
 * cx(styles, 'card', isActive && 'active', link.className)
 */
export function cx(styles, ...args) {
  return args
    .filter(Boolean)
    .flatMap((a) => String(a).split(' '))
    .filter(Boolean)
    .map((name) => styles[name] || name)
    .join(' ');
}

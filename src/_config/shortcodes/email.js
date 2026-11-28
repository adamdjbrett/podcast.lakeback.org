/**
 * A mailto link that simple harvesters cannot read: {% email meta.author.email %}, {% email address, "Link text" %}.
 * The href is all decimal entities; the visible address gets a decoy "email." subdomain (hidden by the
 * a.email-enc span rule in global-styles.css) and a decoy HTML comment. The browser decodes it all, so no JavaScript.
 * After https://www.philiprenich.com/blog/2026/10/obfuscating-email-addresses-with-eleventy/
 */
const encode = text => [...text].map(c => `&#${c.codePointAt(0)};`).join('');

export const emailShortcode = (address, text = '', className = '', hidden = false) => {
  const email = String(address).trim();
  const label = String(text).trim() || email;
  const at = label.lastIndexOf('@');
  let shown = encode(label);
  if (at > 0) {
    const domain = label.slice(at + 1);
    const [, host, tld] = domain.match(/^(.+?)(\..+)$/) || [, domain, ''];
    shown = `${encode(label.slice(0, at))}@<span>email.</span>${encode(host)}<!--.totallyreal-->${encode(tld)}`;
  }
  const classes = ['email-enc', className].filter(Boolean).join(' ');
  return `<a class="${classes}" href="${encode(`mailto:${email}`)}"${hidden ? ' hidden' : ''}>${shown}</a>`;
};

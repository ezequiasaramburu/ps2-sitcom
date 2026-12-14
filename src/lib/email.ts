import { UI, CONTACT, type Lang } from '../i18n.ts';

// HTML email in the landing page style. Email clients only support tables + inline styles,
// so this mirrors the page (dark fog, HUD panel, yellow button, "Mm." subtitle) without CSS classes or web fonts.
export type Mail = { subject: string; html: string; text: string };
type Kind = 'welcome' | 'login';

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const FONT = "Arial, Helvetica, sans-serif";

export function buildEmail(kind: Kind, lang: Lang, link: string, site: string): Mail {
  const t = UI[lang];
  const guide = `${site}/${lang}/guide`;
  const c = {
    subject: t[`${kind}_subject`],
    title: t[`${kind}_title`],
    body: t[`${kind}_text`],
    button: t[`${kind}_button`],
    note: t[`${kind}_note`].replace('{guide}', guide),
  };

  const text = `${c.title}\n\n${c.body}\n\n${c.button}: ${link}\n\n${c.note}\n\n${CONTACT}\n${t.footer}`;

  const html = `<!doctype html>
<html lang="${lang}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><title>${esc(c.subject)}</title></head>
<body style="margin:0;padding:0;background:#02030a;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#02030a" style="background:#02030a;background-image:radial-gradient(ellipse at 50% 0%,#102c86 0%,#02030a 65%);">
<tr><td align="center" style="padding:40px 16px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
    <tr><td align="center" style="padding-bottom:28px;">
      <a href="${esc(site)}/${lang}/"><img src="${esc(site)}/email/logo.png" width="260" alt="Sitcom Course" style="display:block;width:260px;max-width:100%;height:auto;border:0;"></a>
    </td></tr>
    <tr><td bgcolor="#0b1640" style="background:#0b1640;background-image:linear-gradient(180deg,#14296b 0%,#060c28 100%);border:1px solid #33467d;border-radius:4px;padding:36px 32px;">
      <p style="margin:0 0 14px;font:bold 12px/1.3 ${FONT};letter-spacing:3px;text-transform:uppercase;color:#cfe0ff;"><span style="color:#ffe100;">&#9654;</span>&nbsp; ${esc(t.g_title)}</p>
      <h1 style="margin:0 0 16px;font:bold 28px/1.2 ${FONT};color:#ffffff;">${esc(c.title)}</h1>
      <p style="margin:0 0 28px;font:16px/1.6 ${FONT};color:#a3b3d9;">${esc(c.body)}</p>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
        <td bgcolor="#ffe100" style="background:#ffe100;border:1px solid #fff6a0;border-bottom:4px solid #8a7000;border-radius:4px;">
          <a href="${esc(link)}" style="display:inline-block;padding:16px 32px;font:bold 16px/1 ${FONT};letter-spacing:1.5px;text-transform:uppercase;color:#1c1500;text-decoration:none;">${esc(c.button)} &#9654;</a>
        </td>
      </tr></table>
      <p style="margin:28px 0 0;font:13px/1.6 ${FONT};color:#a3b3d9;">${esc(c.note)}</p>
      <p style="margin:16px 0 0;font:12px/1.6 ${FONT};color:#7083b3;">${esc(t.mail_fallback)}<br><a href="${esc(link)}" style="color:#cfe0ff;word-break:break-all;">${esc(link)}</a></p>
    </td></tr>
    <tr><td align="center" style="padding:32px 0 8px;">
      <p style="margin:0;font:bold 26px/1.2 ${FONT};color:#ffe100;text-shadow:-2px -2px 0 #000,2px -2px 0 #000,-2px 2px 0 #000,2px 2px 0 #000;">Mm.</p>
    </td></tr>
    <tr><td align="center" style="padding-top:16px;">
      <p style="margin:0;font:12px/1.6 ${FONT};color:#7083b3;">© 2026 PS2 Sitcom Course · <a href="${esc(site)}/${lang}/" style="color:#7083b3;">${esc(site.replace(/^https?:\/\//, ''))}</a> · <a href="mailto:${CONTACT}" style="color:#7083b3;">${CONTACT}</a><br>${esc(t.footer)}</p>
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;

  return { subject: c.subject, html, text };
}

import type { CardData } from '@/types';

export function generateCardHtml(data: CardData): string {
  const fontFamily = data.theme.fontFamily === 'georgia' ? 'Georgia, serif' :
    data.theme.fontFamily === 'montserrat' ? 'Montserrat, sans-serif' : 'Inter, system-ui, sans-serif';

  const socialIcons: Record<string, string> = {
    facebook: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>',
    instagram: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
    x: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    linkedin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    tiktok: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.88-2.88 2.89 2.89 0 012.88-2.88c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.33 6.34 6.34 6.34 0 006.33-6.33V9.91a8.27 8.27 0 004.83 1.55V7.99a4.85 4.85 0 01-1.05-.3z"/></svg>',
    youtube: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19.13C5.12 19.56 12 19.56 12 19.56s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.43z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>',
    pinterest: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/></svg>',
    snapchat: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.206 1c.577 0 2.553.387 3.71 3.416.335.876.37 1.78.105 2.689a.495.495 0 00.023.346c.064.132.2.213.347.213h.059c.276 0 .5-.224.5-.5 0-.055-.01-.107-.027-.156-.174-.532-.27-1.087-.287-1.648 0-3.5-2.686-6.36-5.43-6.36S5.776 2.06 5.776 5.56c-.017.561-.113 1.116-.287 1.648a.497.497 0 00-.027.156c0 .276.224.5.5.5h.059a.385.385 0 00.347-.213.495.495 0 00.023-.346c-.265-.909-.23-1.813.105-2.689C7.753 1.387 9.73 1 10.306 1h1.9zm7.178 15.4c-.128-.654-.627-1.16-1.277-1.318-.295-.072-.593-.115-.89-.18-.412-.09-.823-.2-1.223-.34a.51.51 0 01-.33-.43.497.497 0 01.21-.456c.38-.28.773-.545 1.178-.793.57-.356 1.084-.778 1.53-1.257.63-.677.89-1.49.762-2.388-.128-.9-.607-1.634-1.39-2.126-.53-.337-1.11-.548-1.72-.673a.504.504 0 01-.39-.45v-.03c0-2.18-1.59-4.18-3.75-4.48-.3-.04-.6-.04-.9 0-2.16.3-3.75 2.3-3.75 4.48v.03a.505.505 0 01-.39.45c-.61.125-1.19.336-1.72.673-.783.492-1.262 1.226-1.39 2.126-.128.898.132 1.71.762 2.388.446.48.96.9 1.53 1.257.405.248.798.513 1.178.793a.497.497 0 01.21.456.51.51 0 01-.33.43c-.4.14-.81.25-1.223.34-.297.065-.595.108-.89.18-.65.158-1.15.664-1.277 1.318-.127.653.133 1.314.677 1.697.67.474 1.47.687 2.283.687.4 0 .8-.05 1.19-.15.33-.08.66-.18.98-.3.29-.11.59-.2.9-.27.33-.07.67-.07 1 0 .31.07.61.16.9.27.32.12.65.22.98.3.39.1.79.15 1.19.15.813 0 1.613-.213 2.283-.687.544-.383.804-1.044.677-1.697z"/></svg>',
  };

  const enabledSocials = Object.entries(data.socials).filter(([, v]) => v.enabled);

  const renderServices = () => {
    return data.services.map((s) => `
      <div class="service-row" style="border-bottom:1px solid #e5e7eb;padding:10px 0;cursor:pointer;" onclick="this.classList.toggle('expanded');this.querySelector('.chevron').style.transform=this.classList.contains('expanded')?'rotate(180deg)':'rotate(0deg)';this.querySelector('.desc').style.maxHeight=this.classList.contains('expanded')?'200px':'0';this.querySelector('.desc').style.opacity=this.classList.contains('expanded')?'1':'0';">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:13px;color:#1A1A2E;">${s.name}</span>
          <span class="chevron" style="transition:transform 0.3s ease;">&#9662;</span>
        </div>
        ${s.description ? `<div class="desc" style="max-height:0;overflow:hidden;opacity:0;transition:all 0.3s ease;font-size:12px;color:#6B7280;padding-top:4px;">${s.description}</div>` : ''}
      </div>
    `).join('');
  };

  const renderSocials = (style: 'dark-circle' | 'light-circle' | 'plain' | 'dark-bar') => {
    if (enabledSocials.length === 0) return '';

    const icons = enabledSocials.map(([platform]) => {
      const icon = socialIcons[platform] || '';
      const url = data.socials[platform as keyof typeof data.socials]?.url || '#';
      const href = url.startsWith('http') ? url : `https://${url}`;
      return `<a href="${href}" target="_blank" rel="noopener" style="text-decoration:none;">${icon}</a>`;
    }).join('');

    if (style === 'dark-bar') {
      return `<div style="display:flex;gap:10px;padding:10px 20px;background:#1A1A2E;">${icons}</div>`;
    }

    const circleStyle = style === 'dark-circle'
      ? 'width:36px;height:36px;border-radius:9999px;background:#1A1A2E;display:flex;align-items:center;justify-content:center;color:white;'
      : style === 'light-circle'
      ? 'width:40px;height:40px;border-radius:9999px;border:2px solid rgba(255,255,255,0.4);display:flex;align-items:center;justify-content:center;color:white;'
      : 'color:#6B7280;';

    return `<div style="display:flex;gap:${style === 'plain' ? '16px' : '10px'};justify-content:center;padding:12px 20px;">
      ${enabledSocials.map(([platform]) => {
        const icon = socialIcons[platform] || '';
        const url = data.socials[platform as keyof typeof data.socials]?.url || '#';
        const href = url.startsWith('http') ? url : `https://${url}`;
        return `<a href="${href}" target="_blank" rel="noopener" style="${circleStyle}text-decoration:none;transition:all 0.2s;" onmouseover="this.style.opacity='0.8';this.style.transform='scale(1.1)'" onmouseout="this.style.opacity='1';this.style.transform='scale(1)'">${icon}</a>`;
      }).join('')}
    </div>`;
  };

  const renderContacts = (style: 'pill' | 'plain' | 'pill-gray') => {
    const items: { icon: string; label: string; value: string; visible: boolean }[] = [
      { icon: '&#9742;', label: 'Phone', value: data.contacts.phone.value, visible: data.contacts.phone.visible },
      { icon: '&#128241;', label: 'Mobile', value: data.contacts.mobile.value, visible: data.contacts.mobile.visible },
      { icon: '&#9993;', label: 'Email', value: data.contacts.email.value, visible: data.contacts.email.visible },
      { icon: '&#127758;', label: 'Website', value: data.contacts.website.value, visible: data.contacts.website.visible },
      { icon: '&#128205;', label: 'Address', value: data.contacts.address.value, visible: data.contacts.address.visible },
    ];

    const visible = items.filter((i) => i.visible && i.value);
    if (visible.length === 0) return '';

    if (style === 'pill') {
      return `<div style="padding:16px 20px;display:flex;flex-direction:column;gap:10px;">
        ${visible.map((i) => `<div style="background:#F8F9FB;border-radius:9999px;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;">
          <span style="font-size:20px;color:#6B7280;">${i.icon}</span>
          <span style="font-size:14px;color:#1A1A2E;">${i.value}</span>
        </div>`).join('')}
      </div>`;
    }

    if (style === 'pill-gray') {
      return `<div style="padding:12px 20px;display:flex;flex-direction:column;gap:8px;">
        ${visible.map((i) => `<div style="background:#F8F9FB;border-radius:10px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;">
          <span style="font-size:20px;color:#6B7280;">${i.icon}</span>
          <span style="font-size:14px;color:#1A1A2E;">${i.value}</span>
        </div>`).join('')}
      </div>`;
    }

    return `<div style="padding:8px 20px;">
      ${visible.map((i) => `<div style="display:flex;align-items:center;gap:8px;padding:4px 0;">
        <span style="font-size:16px;color:#6B7280;">${i.icon}</span>
        <span style="font-size:13px;color:#1A1A2E;">${i.value}</span>
      </div>`).join('')}
    </div>`;
  };

  const templateContent = () => {
    switch (data.template) {
      case 'apex':
        return `
          <div style="position:relative;">
            <div style="width:100%;height:180px;background:${data.personal.bannerPhoto ? `url('${data.personal.bannerPhoto}')center/cover` : 'linear-gradient(135deg,#667EEA 0%,#764BA2 100%)'};"></div>
            <div style="position:absolute;bottom:-40px;right:30px;width:80px;height:80px;border-radius:9999px;border:4px solid white;background:${data.personal.profilePhoto ? `url('${data.personal.profilePhoto}')center/cover` : 'linear-gradient(135deg,#667EEA 0%,#764BA2 100%)'};box-shadow:0 4px 12px rgba(0,0,0,0.08);display:flex;align-items:center;justify-content:center;">
              ${!data.personal.profilePhoto ? `<span style="color:white;font-weight:700;font-size:20px;">${data.personal.companyName.charAt(0)}</span>` : ''}
            </div>
          </div>
          <div style="padding:16px 20px 0;">
            <h1 style="font-size:24px;font-weight:700;color:#1A1A2E;margin:0;">${data.personal.fullName}</h1>
            <p style="font-size:14px;color:#6B7280;margin:2px 0 0;">${data.personal.jobTitle}</p>
          </div>
          ${renderContacts('pill')}
          ${renderSocials('dark-circle')}
          <div style="padding:16px 20px;">
            <p style="font-size:11px;font-weight:700;letter-spacing:0.08em;color:#1A1A2E;margin:0 0 8px;">WHAT WE DO</p>
            ${renderServices()}
          </div>
          <div style="padding:16px 20px 20px;border-top:1px solid #F3F4F6;margin-top:8px;display:flex;gap:12px;">
            <button onclick="downloadVCard()" style="flex:1;background:white;border:1px solid #E5E7EB;border-radius:10px;padding:12px;font-size:11px;font-weight:600;text-transform:uppercase;color:#1A1A2E;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;">
              <span style="font-size:16px;">&#128100;&#43;</span>ADD TO CONTACT
            </button>
            <button onclick="shareCard()" style="flex:1;background:white;border:1px solid #E5E7EB;border-radius:10px;padding:12px;font-size:11px;font-weight:600;text-transform:uppercase;color:#1A1A2E;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;">
              <span style="font-size:16px;">&#128279;</span>SHARE CONTACT
            </button>
          </div>
        `;

      case 'horizon':
        return `
          <div style="position:relative;min-height:700px;background:${data.personal.bannerPhoto ? `url('${data.personal.bannerPhoto}')center/cover` : 'linear-gradient(180deg,#1A1A2E 0%,#16213E 50%,#0F3460 100%)'};">
            <div style="position:absolute;inset:0;background:rgba(26,26,46,0.6);"></div>
            <div style="position:relative;z-index:1;">
              ${renderSocials('light-circle')}
              <div style="padding:24px 20px 16px;text-align:center;">
                <h1 style="font-size:36px;font-weight:700;color:white;margin:0;text-shadow:0 2px 8px rgba(0,0,0,0.4);">${data.personal.fullName}</h1>
                <p style="font-size:14px;color:rgba(255,255,255,0.8);margin:4px 0 0;">${data.personal.jobTitle}</p>
              </div>
              ${data.whatsapp.enabled ? `<div style="padding:0 20px 20px;text-align:center;">
                <a href="https://wa.me/${data.whatsapp.phone.replace(/\D/g,'')}" target="_blank" style="display:inline-block;background:#22C55E;color:white;border-radius:10px;padding:14px 28px;font-size:14px;font-weight:600;text-decoration:none;box-shadow:0 4px 16px rgba(34,197,94,0.4);">&#128172; ${data.whatsapp.buttonText}</a>
              </div>` : ''}
              <div style="margin:0 16px 16px;background:rgba(255,255,255,0.92);backdrop-filter:blur(12px);border-radius:16px;padding:16px 20px;">
                <p style="font-size:18px;font-weight:600;color:#1A1A2E;margin:0 0 8px;">What We Do</p>
                ${renderServices()}
              </div>
              <div style="padding:16px 20px 24px;border-top:1px solid rgba(255,255,255,0.15);display:flex;gap:16px;align-items:center;">
                <button onclick="downloadVCard()" style="flex:1;background:transparent;color:white;border:none;padding:10px;font-size:11px;font-weight:600;text-transform:uppercase;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;">
                  <span style="font-size:18px;">&#128100;&#43;</span>ADD TO Contact
                </button>
                <div style="width:1px;height:40px;background:rgba(255,255,255,0.2);"></div>
                <button onclick="shareCard()" style="flex:1;background:transparent;color:white;border:none;padding:10px;font-size:11px;font-weight:600;text-transform:uppercase;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;">
                  <span style="font-size:18px;">&#128279;</span>SHARE Contact
                </button>
              </div>
            </div>
          </div>
        `;

      case 'pure':
        return `
          <div style="text-align:center;padding-top:16px;">
            <div style="display:inline-flex;align-items:center;justify-content:center;width:60px;height:60px;border-radius:8px;background:linear-gradient(135deg,#667EEA 0%,#764BA2 100%);color:white;font-weight:700;font-size:18px;">${data.personal.companyName.charAt(0)}</div>
          </div>
          <div style="text-align:center;margin-top:16px;">
            <div style="width:140px;height:140px;border-radius:9999px;border:3px solid #E5E7EB;margin:0 auto;overflow:hidden;background:#F8F9FB;display:flex;align-items:center;justify-content:center;">
              ${data.personal.profilePhoto ? `<img src="${data.personal.profilePhoto}" style="width:100%;height:100%;object-fit:cover;" alt="">` : '<span style="font-size:60px;color:#9CA3AF;">&#128100;</span>'}
            </div>
          </div>
          <div style="padding:16px 20px 12px;text-align:center;">
            <h1 style="font-size:24px;font-weight:700;color:#1A1A2E;margin:0;">${data.personal.fullName}</h1>
            <p style="font-size:14px;color:#6B7280;margin:2px 0 0;">${data.personal.jobTitle}</p>
          </div>
          ${renderContacts('plain')}
          ${renderSocials('plain')}
          <div style="padding:16px 20px;">
            <p style="font-size:11px;font-weight:700;letter-spacing:0.08em;color:#1A1A2E;margin:0 0 8px;">WHAT WE DO</p>
            ${renderServices()}
          </div>
          <div style="padding:16px 20px 20px;border-top:1px solid #F3F4F6;margin-top:8px;display:flex;gap:16px;">
            <button onclick="downloadVCard()" style="flex:1;background:white;border:1.5px solid #1A1A2E;border-radius:9999px;padding:12px;font-size:11px;font-weight:600;color:#1A1A2E;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;">
              <span style="font-size:16px;">&#128100;&#43;</span>Add To Contact
            </button>
            <button onclick="shareCard()" style="flex:1;background:white;border:1.5px solid #1A1A2E;border-radius:9999px;padding:12px;font-size:11px;font-weight:600;color:#1A1A2E;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;">
              <span style="font-size:16px;">&#128279;</span>Share Contact
            </button>
          </div>
        `;

      case 'edge':
        return `
          <div style="padding:16px 20px;display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="display:flex;align-items:center;gap:8px;">
                <div style="width:32px;height:32px;border-radius:8px;background:linear-gradient(135deg,#667EEA 0%,#764BA2 100%);display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:14px;">${data.personal.companyName.charAt(0)}</div>
                <div>
                  <p style="font-size:14px;font-weight:700;color:#1A1A2E;margin:0;">${data.personal.companyName}</p>
                  <p style="font-size:11px;color:#9CA3AF;margin:0;">${data.personal.tagline}</p>
                </div>
              </div>
            </div>
            <div style="width:56px;height:56px;border-radius:9999px;border:2px solid #E5E7EB;overflow:hidden;background:#F8F9FB;">
              ${data.personal.profilePhoto ? `<img src="${data.personal.profilePhoto}" style="width:100%;height:100%;object-fit:cover;" alt="">` : ''}
            </div>
          </div>
          ${renderSocials('dark-bar')}
          <div style="padding:12px 20px;display:flex;gap:8px;">
            <button onclick="downloadVCard()" style="flex:1;background:#F8F9FB;color:#1A1A2E;border:none;border-radius:6px;padding:10px;font-size:11px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;">
              <span>&#128100;&#43;</span> Add To Contact
            </button>
            <button onclick="shareCard()" style="flex:1;background:#1A1A2E;color:white;border:none;border-radius:6px;padding:10px;font-size:11px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;">
              <span>&#128279;</span> Share Contact
            </button>
          </div>
          ${renderContacts('pill-gray')}
          <div style="padding:12px 20px 16px;">
            <p style="font-size:18px;font-weight:600;color:#1A1A2E;margin:0 0 8px;">What We Do</p>
            ${renderServices()}
          </div>
          ${data.whatsapp.enabled ? `<div style="padding:0 20px 20px;">
            <a href="https://wa.me/${data.whatsapp.phone.replace(/\D/g,'')}" target="_blank" style="display:block;background:#22C55E;color:white;border-radius:10px;padding:14px;font-size:14px;font-weight:600;text-decoration:none;text-align:center;">&#128172; ${data.whatsapp.buttonText}</a>
          </div>` : ''}
        `;

      default:
        return '';
    }
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${data.personal.fullName} - Digital Card</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Montserrat:wght@400;600;700&display=swap" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/qrcode@1.5.3/build/qrcode.min.js"></scr` + `ipt>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: ${fontFamily}; background: ${data.theme.cardBackground}; min-height: 100vh; }
  .card-wrapper { max-width: 390px; margin: 0 auto; background: ${data.theme.cardBackground}; overflow: hidden; }
  .service-row:last-child { border-bottom: none !important; }
  .qr-section { text-align: center; padding: 24px; border-top: 1px solid #e5e7eb; }
  .qr-section canvas { margin: 0 auto; }
</style>
</head>
<body>
<div class="card-wrapper">
  ${templateContent()}
  <div class="qr-section">
    <canvas id="qrcode"></canvas>
    <p style="font-size: 12px; color: #6B7280; margin-top: 8px;">Scan to save contact</p>
  </div>
</div>
<script>
function generateVCard() {
  var lines = ['BEGIN:VCARD', 'VERSION:3.0'];
  if ('${data.personal.fullName}') { lines.push('FN:${data.personal.fullName}'); lines.push('N:${data.personal.fullName.split(' ').slice(1).join(' ')};${data.personal.fullName.split(' ')[0]};;;'); }
  if ('${data.personal.jobTitle}') lines.push('TITLE:${data.personal.jobTitle}');
  if ('${data.personal.companyName}') lines.push('ORG:${data.personal.companyName}');
  ${data.contacts.phone.visible && data.contacts.phone.value ? `lines.push('TEL;TYPE=WORK,VOICE:${data.contacts.phone.value}');` : ''}
  ${data.contacts.mobile.visible && data.contacts.mobile.value ? `lines.push('TEL;TYPE=CELL,VOICE:${data.contacts.mobile.value}');` : ''}
  ${data.contacts.email.visible && data.contacts.email.value ? `lines.push('EMAIL;TYPE=WORK:${data.contacts.email.value}');` : ''}
  ${data.contacts.website.visible && data.contacts.website.value ? `lines.push('URL:${data.contacts.website.value.startsWith('http') ? data.contacts.website.value : 'https://' + data.contacts.website.value}');` : ''}
  ${data.contacts.address.visible && data.contacts.address.value ? `lines.push('ADR;TYPE=WORK:;;${data.contacts.address.value};;;;');` : ''}
  lines.push('END:VCARD');
  return lines.join('\\r\\n');
}
function downloadVCard() {
  var vcard = generateVCard();
  var blob = new Blob([vcard], {type: 'text/vcard;charset=utf-8'});
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = '${data.personal.fullName.replace(/\s+/g, '_')}_contact.vcf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
function shareCard() {
  if (navigator.share) {
    navigator.share({ title: '${data.personal.fullName}', text: 'Check out my digital card!', url: window.location.href });
  } else {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard!');
  }
}
// Generate QR code
var cardUrl = window.location.href;
QRCode.toCanvas(document.getElementById('qrcode'), cardUrl, { width: 160, margin: 2 }, function(err) {
  if (err) console.error('QR Error:', err);
});
${data.analyticsEnabled ? `
// Analytics tracking pixel
(function() {
  var img = new Image();
  img.src = 'https://cardcraft.app/api/track?url=' + encodeURIComponent(window.location.href) + '&t=' + Date.now();
})();` : ''}
</script>
</body>
</html>`;
}

export function downloadHtmlFile(data: CardData) {
  const html = generateCardHtml(data);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${data.personal.fullName.replace(/\s+/g, '_')}_card.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

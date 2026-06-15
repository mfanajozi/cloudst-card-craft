import type { CardData } from '@/types';

export function generateVCard(data: CardData): string {
  const { personal, contacts } = data;
  const lines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
  ];

  if (personal.fullName) {
    lines.push(`FN:${personal.fullName}`);
    const parts = personal.fullName.split(' ');
    lines.push(`N:${parts.slice(1).join(' ')};${parts[0]};;;`);
  }

  if (personal.jobTitle) {
    lines.push(`TITLE:${personal.jobTitle}`);
  }

  if (personal.companyName) {
    lines.push(`ORG:${personal.companyName}`);
  }

  if (contacts.phone.visible && contacts.phone.value) {
    lines.push(`TEL;TYPE=WORK,VOICE:${contacts.phone.value}`);
  }

  if (contacts.mobile.visible && contacts.mobile.value) {
    lines.push(`TEL;TYPE=CELL,VOICE:${contacts.mobile.value}`);
  }

  if (contacts.email.visible && contacts.email.value) {
    lines.push(`EMAIL;TYPE=WORK:${contacts.email.value}`);
  }

  if (contacts.website.visible && contacts.website.value) {
    const url = contacts.website.value.startsWith('http')
      ? contacts.website.value
      : `https://${contacts.website.value}`;
    lines.push(`URL:${url}`);
  }

  if (contacts.address.visible && contacts.address.value) {
    lines.push(`ADR;TYPE=WORK:;;${contacts.address.value};;;;`);
  }

  // Add social URLs as URLs
  Object.entries(data.socials).forEach(([platform, link]) => {
    if (link.enabled && link.url) {
      const url = link.url.startsWith('http') ? link.url : `https://${link.url}`;
      lines.push(`URL;TYPE=${platform.toUpperCase()}:${url}`);
    }
  });

  lines.push('END:VCARD');
  return lines.join('\r\n');
}

export function downloadVCard(data: CardData) {
  const vcard = generateVCard(data);
  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${data.personal.fullName.replace(/\s+/g, '_')}_contact.vcf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

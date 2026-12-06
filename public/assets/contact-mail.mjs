// Only prepare a local mail draft; never send or store form data.
export function makeMailto(recipient, name, subject, message) {
  const cleanSubject = subject.replace(/[\r\n]/g, ' ').trim();
  const body = [name.trim() ? 'Name: ' + name.trim() : '', message.trim()].filter(Boolean).join('\r\n\r\n').replace(/\r?\n/g, '\r\n');
  return recipient + '?subject=' + encodeURIComponent(cleanSubject) + '&body=' + encodeURIComponent(body);
}

if (typeof document !== 'undefined') {
  const form = document.querySelector('#contact-form');
  const recipient = document.querySelector('#contact-email');
  if (form && recipient) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const fields = new FormData(form);
      const link = document.createElement('a');
      link.href = makeMailto(recipient.getAttribute('href'), String(fields.get('name') ?? ''), String(fields.get('subject') ?? ''), String(fields.get('message') ?? ''));
      document.body.append(link);
      link.click();
      link.remove();
    });
    form.querySelector('button[type="submit"]').disabled = false;
  }
}

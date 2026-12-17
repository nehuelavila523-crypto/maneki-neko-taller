// Nodo de código «Preparar mensaje» (va justo después del webhook).
// Con base64:true, Evolution manda el archivo de cada foto, sticker o audio en data.message.base64.
// Se saca de ahí para que no viaje a todos los nodos; si es un AUDIO del grupo, se guarda en _audio para transcribirlo.
const GRUPO = '<ID del grupo>@g.us';
return $input.all().map(it => {
  const j = JSON.parse(JSON.stringify(it.json));
  const b = j.body || {};
  let audio = '', mime = '';
  const lista = Array.isArray(b.data) ? b.data : [b.data];
  for (const d of lista) {
    if (!d || !d.message) continue;
    const m = d.message;
    if (m.audioMessage && d.key && d.key.remoteJid === GRUPO && !d.key.fromMe && m.base64) {
      audio = m.base64;
      mime = String(m.audioMessage.mimetype || 'audio/ogg').split(';')[0].trim();
    }
    delete m.base64;
  }
  return { json: Object.assign(j, { _audio: audio, _mime: mime }) };
});

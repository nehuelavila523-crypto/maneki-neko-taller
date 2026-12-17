// Nodo de código «Audio a texto» (después de «Transcribir audio»).
// La transcripción entra como si fuera un mensaje escrito: «[audio] …». Si no se pudo transcribir, queda vacía y se ignora.
return $input.all().map((it, i) => {
  const o = $('Preparar mensaje').itemMatching(i).json;
  const r = it.json;
  let t = '';
  try { t = r.candidates[0].content.parts.filter(p => !p.thought).map(p => p.text || '').join('').trim(); } catch (e) { t = ''; }
  const j = JSON.parse(JSON.stringify(o));
  delete j._audio; delete j._mime;
  const b = j.body || {};
  const lista = Array.isArray(b.data) ? b.data : [b.data];
  for (const d of lista) {
    if (d && d.message && d.message.audioMessage) d.message.conversation = t ? '[audio] ' + t : '';
  }
  return { json: j };
});

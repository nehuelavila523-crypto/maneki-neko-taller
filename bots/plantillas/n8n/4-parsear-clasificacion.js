// Nodo de código «Parsear clasificación». Lee la respuesta del modelo principal o del respaldo.
// Puede venir UN objeto o una LISTA: se anota una fila por cada cosa. Gemma manda su razonamiento en partes
// con thought:true: se ignoran. Si nadie contestó, el mensaje NO se pierde: queda como «Sin clasificar».
// La charla («otro») no se guarda. Si no hay nada para anotar sale {_nada:true}, para que «contestar» corra igual.
const tipos = { tarea_hecha: 'Tarea hecha', pedido: 'Pedido', sin_clasificar: 'Sin clasificar' };
const validos = ['tarea_hecha', 'pedido', 'otro'];
const salida = [];
$input.all().forEach((it, i) => {
  const o = $('Leer mensaje del grupo').itemMatching(i).json;
  const r = it.json;
  let raw = '';
  try { raw = r.candidates[0].content.parts.filter(p => !p.thought).map(p => p.text || '').join('').trim(); } catch (e) { raw = ''; }
  raw = raw.replace(/^```(json)?/i, '').replace(/```$/, '').trim();
  let lista = null;
  try { lista = JSON.parse(raw); } catch (e) {
    const m = raw.match(/\[[\s\S]*\]/) || raw.match(/\{[\s\S]*\}/);
    if (m) { try { lista = JSON.parse(m[0]); } catch (e2) { lista = null; } }
  }
  if (lista && !Array.isArray(lista)) lista = [lista];
  lista = (lista || []).filter(d => d && validos.indexOf(d.tipo) !== -1);
  if (!lista.length) {
    const err = r.error ? (r.error.message || r.error) : '';
    lista = [{ tipo: 'sin_clasificar', tarea: '', item: '', detalle: '',
      razon: err ? 'El modelo no respondió: ' + String(err).slice(0, 80) : 'El modelo no devolvió un JSON válido' }];
  }
  lista.forEach(d => {
    if (d.tipo === 'otro') return;
    salida.push({ json: { 'Fecha': o.fecha, 'Hora': o.hora, 'Quién': o.quien, 'Mensaje': o.texto,
      'Tipo': tipos[d.tipo], 'Tarea o pedido': d.tarea || d.item || '', 'Detalle': d.detalle || '', 'Por qué': d.razon || '' } });
  });
});
return salida.length ? salida : [{ json: { _nada: true } }];

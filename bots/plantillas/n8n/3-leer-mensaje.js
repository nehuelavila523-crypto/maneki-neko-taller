// Nodo de código «Leer mensaje del grupo». Reemplaza al nodo Filter (que colgaba en producción).
// Se queda SOLO con mensajes de texto del grupo del cliente que no mandó el bot, y arma el prompt del clasificador.
// CONFIG: el grupo, el nombre del local y las tareas con su nombre EXACTO (el mismo de la planilla).
const GRUPO = '<ID del grupo>@g.us';
const LOCAL = 'la barra de un café';
const TAREAS = [
  'Cold brew: armar la tanda',
  'Heladera: limpiar y ordenar',
  'Contar leche, café y frutas',
  'Pasar el pedido al encargado',
];
const INSTRUCCIONES = [
  `Sos el asistente del grupo de WhatsApp del equipo de ${LOCAL}. Leés UN mensaje y decidís si sirve para anotar. Respondé SOLO un JSON válido, sin markdown ni texto extra, con esta forma:`,
  '{"tipo":"tarea_hecha" | "pedido" | "otro","tarea":"","item":"","detalle":"","razon":""}',
  '',
  '- "tarea_hecha": alguien avisa que hizo una tarea. En "tarea" poné el nombre EXACTO de la lista de abajo que mejor corresponda, o "" si no está (y describila en "item").',
  '- "pedido": falta algo o hay que pedir un insumo. En "item" qué falta y en "detalle" la cantidad o la urgencia si la dicen.',
  '- "otro": saludos, charla, horarios, chistes, preguntas, todo lo demás. Ante la duda, "otro".',
  '- "razon": una frase corta de por qué.',
  '- Si el mensaje trae MÁS DE UNA cosa (una tarea hecha Y algo que falta), respondé una LISTA JSON con un objeto por cada una.',
  '',
  'Tareas: ' + TAREAS.join(' · '),
  '',
  'Ejemplos:',
  '"ya hice el cold brew" -> {"tipo":"tarea_hecha","tarea":"Cold brew: armar la tanda","item":"","detalle":"","razon":"avisa que armó el cold brew"}',
  '"falta leche de almendras, quedan 2" -> {"tipo":"pedido","tarea":"","item":"leche de almendras","detalle":"quedan 2","razon":"avisa que falta un insumo"}',
  '"limpié la heladera pero falta crema" -> [{"tipo":"tarea_hecha","tarea":"Heladera: limpiar y ordenar","item":"","detalle":"","razon":"avisa que limpió la heladera"},{"tipo":"pedido","tarea":"","item":"crema","detalle":"","razon":"avisa que falta crema"}]',
  '"mañana entro a las 10" -> {"tipo":"otro","tarea":"","item":"","detalle":"","razon":"es un horario"}',
].join('\n');
const salida = [];
for (const it of $input.all()) {
  const b = it.json.body || {};
  if (b.event !== 'messages.upsert') continue;
  const lista = Array.isArray(b.data) ? b.data : [b.data];
  for (const d of lista) {
    if (!d || !d.key) continue;
    if (d.key.remoteJid !== GRUPO) continue;
    if (d.key.fromMe) continue;
    const m = d.message || {};
    const texto = (m.conversation || (m.extendedTextMessage && m.extendedTextMessage.text) || (m.imageMessage && m.imageMessage.caption) || '').trim();
    if (!texto) continue;
    const ts = Number(d.messageTimestamp) || Math.floor(Date.now() / 1000);
    const f = DateTime.fromSeconds(ts).setZone('America/Argentina/Buenos_Aires');
    const quien = d.pushName || (d.key.participant || '').split('@')[0] || 'sin nombre';
    salida.push({ json: { fecha: f.toFormat('dd/LL/yyyy'), hora: f.toFormat('HH:mm'), quien, texto,
      prompt: INSTRUCCIONES + '\n\nMensaje de ' + quien + ':\n' + texto } });
  }
}
return salida;

// Descarga de OpenStreetMap las rutas de cada zona y las guarda en datos/.
//   node herramientas/datos.mjs            solo lo que falte
//   node herramientas/datos.mjs --todo     vuelve a descargarlo todo
import {readFile,writeFile,mkdir,access} from 'node:fs/promises';

const html = await readFile('index.html','utf8');
const bloque = html.match(/\/\*<datos>[\s\S]*?\/\*<\/datos>\*\//)?.[0];
if (!bloque) throw Error('No encuentro el bloque <datos> en index.html');
const D = new Function(bloque + ';return {CAJAS,CIMAS,REFUGIOS,cajaDe,claveDe,consulta,consultaPueblos,compacta};')();

const SERVIDORES = (process.env.OVERPASS || 'https://overpass.private.coffee/api/interpreter,https://overpass-api.de/api/interpreter').split(',');
const PAUSA = +(process.env.PAUSA ?? 5000), todo = process.argv.includes('--todo');
const agente = `mapa-montana-3d/1.0 (+https://github.com/${process.env.GITHUB_REPOSITORY || 'local'})`;
const espera = ms => new Promise(ok => setTimeout(ok, ms));

const tareas = [['pueblos', D.consultaPueblos()], ['ordesa', D.consulta(D.CAJAS.ordesa)], ['picos', D.consulta(D.CAJAS.picos)]];
for (const [n,x,y] of [...D.CIMAS, ...D.REFUGIOS]) { const p = {n,x,y}; tareas.push([D.claveDe(p), D.consulta(D.cajaDe(p))]); }

async function pide(q) {
  let error;
  for (let intento = 0; intento < 2; intento++) {
    for (const u of SERVIDORES) {
      try {
        const r = await fetch(u, {method:'POST', body:new URLSearchParams({data:q}), headers:{'User-Agent':agente}, signal:AbortSignal.timeout(150000)});
        if (!r.ok) throw Error('HTTP ' + r.status);
        const j = await r.json();
        if (j.remark) throw Error(j.remark);
        if (!j.elements?.length) throw Error('respuesta vacía');
        return j.elements;
      } catch (e) { error = e; await espera(PAUSA); }
    }
    await espera(PAUSA * 6);
  }
  throw error;
}

await mkdir('datos', {recursive:true});
let bien = 0, mal = 0, seguidos = 0;
for (const [clave, q] of tareas) {
  const f = `datos/${clave}.json`;
  if (!todo && await access(f).then(() => true, () => false)) continue;
  try {
    const e = D.compacta(await pide(q));
    // si no ha cambiado nada, se deja el archivo como está
    const antes = await readFile(f, 'utf8').then(JSON.parse, () => null);
    if (!antes || JSON.stringify(antes.e) !== JSON.stringify(e)) await writeFile(f, JSON.stringify({fecha:new Date().toISOString().slice(0,10), e}));
    bien++; seguidos = 0; console.log('bien ', clave, e.length);
  } catch (e) {
    // un fallo no borra lo que ya había
    mal++; console.log('fallo', clave, e.message);
    if (++seguidos === 6) { console.log('Los servidores no responden: lo dejo para la próxima vez.'); break; }
  }
  await espera(PAUSA);
}
console.log(`${bien} descargadas, ${mal} con fallo`);

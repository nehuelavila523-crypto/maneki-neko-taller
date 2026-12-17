# Recordatorios al grupo de un local, por cron en el servidor (NO en n8n: gasta cupo).
# Sale del de la barra que anda desde el 27/11/2026. Lee su config de un JSON por cliente.
#   Probar sin mandar:   python3 recordatorios.py cliente1.json --probar [AAAA-MM-DD]
#   Cron (8:00 de Argentina = 11:00 UTC):
#   0 11 * * * cd /opt/bots && /usr/bin/python3 recordatorios.py cliente1.json >> cliente1.log 2>&1
# "por_dia": 0 = lunes ... 6 = domingo. Lo que se hace TODOS los días no se recuerda: satura el grupo.
import json, sys, time, urllib.request
from datetime import datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]

def clave_evolution():
    for linea in Path("/opt/evolution/.env").read_text().splitlines():
        if linea.startswith("AUTHENTICATION_API_KEY="):
            return linea.split("=", 1)[1].strip()
    raise SystemExit("sin clave de Evolution")

def lista(tareas):
    return "\n".join("- " + t for t in tareas)

def tareas_de(cfg, d):
    clave = d.strftime("%Y-%m-%d")
    if clave < cfg.get("desde", "0000"):
        return []
    return cfg["por_dia"].get(str(d.weekday()), []) + cfg.get("fechas", {}).get(clave, [])

def mapa_semana(cfg, lunes):
    filas = []
    for i in range(7):
        d = lunes + timedelta(days=i)
        cosas = tareas_de(cfg, d)
        if cosas:
            filas.append(f"*{DIAS[i]} {d.day}*\n" + lista(cosas))
    if not filas:
        return ""
    return (f"Así viene la semana del {lunes.day}/{lunes.month:02d}\n\n" + "\n\n".join(filas) +
            "\n\nTodos los días llega lo que toca ese día. Se tilda acá:\n" + cfg["planilla"])

def enviar(cfg, texto):
    cuerpo = json.dumps({"number": cfg["grupo"], "text": texto, "delay": 1200}).encode()
    req = urllib.request.Request(f"http://127.0.0.1:8080/message/sendText/{cfg['instancia']}", data=cuerpo,
                                 headers={"apikey": clave_evolution(), "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.status, json.loads(r.read()).get("status")

def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    probar = "--probar" in sys.argv
    cfg = json.loads(Path(args[0]).read_text(encoding="utf-8"))
    fecha = args[1] if len(args) > 1 else datetime.now(ZoneInfo(cfg["zona"])).strftime("%Y-%m-%d")
    hoy = datetime.strptime(fecha, "%Y-%m-%d")
    salida = []
    if hoy.weekday() == 0 and cfg.get("mapa_los_lunes"):
        mapa = mapa_semana(cfg, hoy)
        if mapa:
            salida.append(mapa)
    tareas = tareas_de(cfg, hoy)
    if tareas:
        salida.append("Lo de hoy\n\n" + lista(tareas) + "\n\nCuando lo hagan, avisen en el grupo o tilden acá:\n" + cfg["planilla"])
    if not salida:
        print(f"{fecha}: sin tareas"); return
    for i, texto in enumerate(salida):
        if probar:
            print(texto + "\n=====")
            continue
        if i:
            time.sleep(20)
        print(datetime.now().isoformat(timespec="seconds"), fecha, *enviar(cfg, texto))

if __name__ == "__main__":
    main()

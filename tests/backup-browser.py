"""Respaldo de la partida digital y cuadernillo con datos ficticios."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from functools import partial
from threading import Thread
import json
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(args=['--no-sandbox'])
  ctx=browser.new_context(viewport={'width':390,'height':844},accept_downloads=True)
  page=ctx.new_page()
  url=f'http://127.0.0.1:{server.server_port}/'
  page.goto(url)
  assert page.locator('#pwa-dock').evaluate("e=>getComputedStyle(e).position==='fixed' && Math.abs(e.getBoundingClientRect().bottom-innerHeight)<1 && e.getBoundingClientRect().width<=innerWidth")
  for selector in ('#shareOpen','#update','#pwa-settings-open'): expect(page.locator('#pwa-dock '+selector)).to_be_visible()
  page.locator('#pwa-settings-open').click();expect(page.locator('#pwa-settings-menu #theme')).to_be_visible();expect(page.locator('#pwa-settings-menu #pwa-offline-readiness')).to_be_visible()
  page.locator('#pwa-settings-close').click();expect(page.locator('#pwa-settings-open')).to_be_focused()
  page.locator('#shareOpen').click();expect(page.locator('#shareDialog')).to_be_visible();page.locator('#shareClose').click()
  page.locator('.setup-names input').nth(0).fill('Jugador A')
  page.locator('.setup-names input').nth(1).fill('Jugador B')
  page.get_by_role('button',name='Comenzar partida').click()
  page.get_by_role('button',name='Ver tablero').click()
  page.locator('#gameBackupPanel summary').click()
  expect(page.locator('#vvBackupExport')).to_be_visible()
  with page.expect_download() as info:
   page.locator('#vvBackupExport').click()
  backup=json.loads(info.value.path().read_text())
  assert backup['format']=='via-veritatis-game'
  old=json.loads(page.evaluate("localStorage.getItem('vv-game-v2')"))
  def upload(obj):
   page.locator('#vvBackupFile').set_input_files({'name':'test.json','mimeType':'application/json','buffer':json.dumps(obj).encode()})
  upload({'format':'invalid','version':1})
  expect(page.locator('#vvBackupStatus')).to_contain_text('No se pudo importar')
  assert json.loads(page.evaluate("localStorage.getItem('vv-game-v2')"))==old
  backup['state']['players'][0]['name']='Jugador restaurado'
  upload(backup)
  page.locator('#vvBackupConfirm button[value=cancel]').click()
  assert json.loads(page.evaluate("localStorage.getItem('vv-game-v2')"))==old
  upload(backup)
  page.locator('#vvBackupConfirm button[value=restore]').click()
  page.wait_for_function("JSON.parse(localStorage.getItem('vv-game-v2')).players[0].name==='Jugador restaurado'")
  page.reload()
  page.get_by_role('button',name='Ver tablero').wait_for()
  assert json.loads(page.evaluate("localStorage.getItem('vv-game-v2')"))['players'][0]['name']=='Jugador restaurado'
  # Otro perfil, sin datos de la partida digital.
  ctx.close()
  ctx=browser.new_context(accept_downloads=True)
  page=ctx.new_page()
  page.goto(url)
  page.locator('#bookletOpen').click()
  page.get_by_text('Copia de seguridad del cuadernillo',exact=True).click()
  with page.expect_download() as info:
   page.get_by_role('button',name='Exportar registro').click()
  backup=json.loads(info.value.path().read_text())
  assert backup['format']=='via-veritatis-booklet'
  backup['state']['used']=['111']
  backup['state']['current']=None
  page.locator('#bookletContent input[type=file]').set_input_files({'name':'test.json','mimeType':'application/json','buffer':json.dumps(backup).encode()})
  page.get_by_role('button',name='Importar y reemplazar').click()
  expect(page.get_by_text('1 de 258 preguntas utilizadas')).to_be_visible()
  assert json.loads(page.evaluate("localStorage.getItem('vv-booklet-v1')"))['used']==['111']
  browser.close()
finally:
 server.shutdown()
print('OK: partida digital y cuadernillo, exportación y recuperación.')

"""Rebuild the typeset cover, ads, sample and full edition using local Chromium."""
import sys,http.server,threading,functools,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
class Handler(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pl:
 b=pl.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 def page(url,w,h,print_pdf=False,scale=1):
  p=b.new_page(viewport={'width':w,'height':h},device_scale_factor=scale)
  if print_pdf:p.emulate_media(media='print')
  p.goto(base+url)
  p.evaluate('document.fonts.ready')
  p.evaluate('Promise.all([...document.images].map(i=>i.decode()))')
  return p
 if 'books' not in sys.argv:
  p=page('verktoy/avis.html',680,1200,scale=2.5)
  for selector,year in [('#old',1926),('#later',1962)]:
   p.locator(selector).screenshot(path=root/f'docs/assets/avis-{year}.jpg',type='jpeg',quality=95)
  p.close()
 if 'books' not in sys.argv and 'press' not in sys.argv:
  p=page('verktoy/omslag.html',1122,1402)
  p.screenshot(path=root/'docs/assets/omslag.jpg',type='jpeg',quality=95)
  p.close()
  p=page('annonser/motiver.html',1080,1350)
  for name in ('bursdag','kaia','familieboka'):
   p.locator('#'+name).screenshot(path=root/f'annonser/{name}.png',scale='css')
  p.close()
 if 'cover' not in sys.argv and 'press' not in sys.argv:
  for slug,output,n in [('bok','provebok',8),('utgave','familieboka',48)]:
   if 'sample' in sys.argv and n==48:continue
   if 'full' in sys.argv and n==8:continue
   p=page(f'docs/{slug}.html',1270,950,True)
   margins=p.evaluate('''()=>Array.from(document.querySelectorAll('main section')).map((s,i)=>{
   const bot = (s.querySelector('footer')?.getBoundingClientRect()||{top:s.getBoundingClientRect().bottom-16}).top
   const margin=bot-Math.max(...Array.from(s.children).filter(x=>x.tagName!=='FOOTER').map(el=>el.getBoundingClientRect().bottom))
   return [i+1,Math.round(margin)]})''')
   print(slug,'pages',len(margins),'narrow margins',[x for x in margins if x[1]<12],flush=True)
   assert len(margins)==n and min(x[1] for x in margins)>2
   p.pdf(path=root/f'docs/{output}.pdf',prefer_css_page_size=True,print_background=True,tagged=True)
   p.close()
 b.close()
server.shutdown()

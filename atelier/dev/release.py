#!/usr/bin/env python3
"""Выпуск новой версии: python3 atelier/dev/release.py
Проверяет совместимость со старыми сохранениями и ставит новый номер версии в index.html, admin.html и version.json.
После этого файлы нужно закоммитить и отправить в main: открытые игры обновятся сами примерно за минуту после публикации."""
import json,re,subprocess,sys,time
from pathlib import Path
R=Path(__file__).resolve().parent.parent
if subprocess.run(['node',str(R/'dev'/'check.js')]).returncode: sys.exit('Выпуск остановлен: старые сохранения не проходят проверку')
v=time.strftime('%y%m%d%H%M',time.gmtime())
for n in('index.html','admin.html'):
    p=R/n;s=p.read_text('utf8')
    s=re.sub(r'<html lang="ru"[^>]*>',f'<html lang="ru" data-v="{v}">',s,count=1)
    s=re.sub(r'((?:src|href)="[\w-]+\.(?:js|css))(?:\?v=\d+)?"',rf'\1?v={v}"',s)
    p.write_text(s,'utf8')
(R/'version.json').write_text(json.dumps({'v':v})+'\n','utf8')
print('Версия',v)

#!/usr/bin/env python3
"""Собирает весь курс в ОДИН html-файл (без сайта): python3 tools/build-standalone.py [выход.html]"""
import re, sys, os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
def rd(p): return open(os.path.join(D, p), encoding='utf-8').read()
out = sys.argv[1] if len(sys.argv) > 1 else 'orken_python_kurs.html'

reg = rd('courses/registry.js')
files = re.search(r'COURSE_FILES = \[(.*?)\]', reg).group(1)
ids = re.findall(r'"(\w+)"', files)
courses = '\n'.join(rd('courses/%s.js' % i) for i in ids)

def body_of(html):
    b = html.split('<body>', 1)[1]
    return b[:b.index('<script')]
tpl_hub = body_of(rd('index.html'))
tpl_tr = body_of(rd('trainer.html'))
tpl_hub = tpl_hub.replace('<footer>Прогресс хранится в этом браузере. Проект с открытым кодом, см. README в папке курса.</footer>', '<footer>Прогресс хранится в этом браузере. Результаты можно перенести кодом прогресса.</footer>')

hub_js = re.search(r'<script>\s*\(function\(\)\{\s*var EMBED(.*?)\}\)\(\);\s*</script>', rd('index.html'), re.S).group(0)
hub_js = hub_js[len('<script>'):-len('</script>')]
# убираем динамическую загрузку модулей: все модули уже внутри файла
hub_js = re.sub(r'var loaded = 0;\s*COURSE_FILES\.forEach\(.*?\}\);\s*document\.getElementById\("orken"\)', 'document.getElementById("orken")', hub_js, flags=re.S)
hub_js = hub_js.replace('a.href = "trainer.html?c=" + encodeURIComponent(c.id);', 'a.href = "#" + encodeURIComponent(c.id);')
hub_js = hub_js.replace('  if (window.ResizeObserver) new ResizeObserver(postH).observe(document.body);', '  render();')
assert 'render();' in hub_js and 'loaded' not in hub_js

eng = rd('engine.js')
eng = eng.replace('location.href = COURSE.next ? "trainer.html?c=" + encodeURIComponent(COURSE.next.id) : "./"; return;', 'go(COURSE.next ? COURSE.next.id : ""); return;')
eng = eng.replace('sel.addEventListener("change", function(){ location.href = "trainer.html?c=" + encodeURIComponent(sel.value); });', 'sel.addEventListener("change", function(){ go(sel.value); });')
assert 'trainer.html' not in eng
tpl_tr = tpl_tr.replace('href="./" id="linkHub"', 'href="#" id="linkHub"')

import json
def js_str(name, s):
    return 'window.%s = ' % name + json.dumps(s, ensure_ascii=False).replace('</', '<\\/') + ';'
index_js = re.search(r'window\.COURSE_INDEX = \[.*?\];', reg, re.S).group(0)
core = rd('core.js').split('if (typeof module')[0]
registry = ('window.COURSES = [];\nwindow.COURSE = null;\nwindow.COURSE_FILES = %s;\n%s\n'
            'function registerCourse(c){ window.COURSES.push(c); window.COURSE = c; }\n') % (json.dumps(ids), index_js)

parts = [rd('poses.js'), core, rd('progress.js'), registry + courses,
         js_str('__ENGINE', eng) + '\n' + js_str('__HUB', hub_js)]
scripts = '\n'.join('<script>\n%s\n</script>' % p for p in parts)

html = """<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Python шаг за шагом с Оркеном</title>
<style>
%s
</style>
</head>
<body>
<template id="tplHub">%s</template>
<template id="tplTrainer">%s</template>
<script>window.skFail=false;</script>
<script src="https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js" onerror="window.skFail=true"></script>
<script src="https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js" onerror="window.skFail=true"></script>
%s
<script>
function go(id){ location.hash = id ? "#" + id : ""; }
window.addEventListener("hashchange", function(){ location.reload(); });
(function(){
  var id = decodeURIComponent((location.hash || "").replace("#", ""));
  var c = COURSES.filter(function(x){ return x.id === id; })[0];
  var tpl = document.getElementById(c ? "tplTrainer" : "tplHub");
  document.body.insertBefore(tpl.content.cloneNode(true), document.body.firstChild);
  var s = document.createElement("script");
  if (c){ window.COURSE = c; s.textContent = window.__ENGINE; } else { s.textContent = window.__HUB; }
  document.body.appendChild(s);
})();
</script>
</body>
</html>
""" % (rd('style.css'), tpl_hub, tpl_tr, scripts)
open(out, 'w', encoding='utf-8').write(html)
print('готово:', out, round(len(html) / 1024), 'КБ')

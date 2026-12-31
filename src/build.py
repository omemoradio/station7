import base64
f=lambda p:base64.b64encode(open('node_modules/'+p,'rb').read()).decode()
K='@fontsource/karantina/files/karantina-%s-700-normal.woff2';A='@fontsource-variable/assistant/files/assistant-%s-wght-normal.woff2'
HE='U+0307-0308,U+0590-05FF,U+200C-2010,U+20AA,U+25CC,U+FB1D-FB4F'
ff=''
for n,p,w in(('Karantina',K,'700'),('Assistant',A,'200 800')):
  for sub in('latin','hebrew'):
    ff+="@font-face{font-family:%s;font-weight:%s;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')%s}\n"%(n,w,f(p%sub),';unicode-range:'+HE if sub=='hebrew' else '')
# latin declared first; hebrew range wins for Hebrew letters
h='''<!DOCTYPE html>
<html lang="he" dir="rtl"><head><meta charset="utf-8"><title>תחנה 7 לא עונה</title>
<meta name="claude:search" content="חדר בריחה בתחנת חלל לתרגול מתמטיקה לכיתה ז׳. פותרים תרגילים ומקלידים תשובות כדי להחזיר לפעולה שבע מערכות: מערכת צירים, מספרים מכוונים, זוויות, משולשים ומרובעים. Hebrew space station escape room math practice game.">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230f2c3a'/%3E%3Ccircle cx='16' cy='16' r='9' fill='none' stroke='%23ffcf45' stroke-width='4'/%3E%3C/svg%3E">
<style>
'''+open('style.css').read()+ff+'''</style></head><body>
<svg id="sky" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg><div id="app"></div><div id="toast" role="status"></div><dialog id="dlg"></dialog>
<script>
'''+open('engine.js').read()+open('app.js').read()+'''</script></body></html>'''
open('index.html','w').write(h);print(len(h))

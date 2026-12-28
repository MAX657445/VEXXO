// Связь с базой: сохранения, общие настройки и подарки. Ключ публичный, права проверяет сервер (server/game.sql).
// Если сервер не подключён или нет интернета, игра идёт сама по себе
const NET={url:'https://cnkergfsrmvvvbsubqnv.supabase.co',key:'sb_publishable_y_PN61X0Fnrupm3tuKU5sQ_uStCwgok',
 async rpc(fn,args,last){const r=await fetch(`${NET.url}/rest/v1/rpc/${fn}`,{method:'POST',headers:{apikey:NET.key,'Content-Type':'application/json'},body:JSON.stringify(args),...(last?{keepalive:true}:{signal:AbortSignal.timeout?.(12000)})}),t=await r.text();
  if(!r.ok)throw Object.assign(Error('http '+r.status),{missing:r.status==404,status:r.status});return t?JSON.parse(t):null}};

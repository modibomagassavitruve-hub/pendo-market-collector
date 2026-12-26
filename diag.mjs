const UA='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
for (const u of ['https://english.mubasher.info/markets/EGX','https://english.mubasher.info/markets/EGX/indices/EGX30','https://tradingeconomics.com/egypt/stock-market']) {
  try {
    const r=await fetch(u,{headers:{'User-Agent':UA,'Accept':'text/html,*/*','Accept-Language':'en-US,en;q=0.9'}}); const h=await r.text();
    console.log('\n#####',u,r.status,h.length);
    const seen=[]; for (const m of h.matchAll(/5\d,?\d{3}\.\d+|EGX ?30|"type":"Index"/g)) { if (seen.some(i=>Math.abs(i-m.index)<300)) continue; seen.push(m.index); if (seen.length>9) break; console.log('>>',JSON.stringify(h.slice(Math.max(0,m.index-200),m.index+260))); }
  } catch(e){console.log(u,e.message)}
}

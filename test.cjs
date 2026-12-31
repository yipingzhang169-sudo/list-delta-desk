const test = require('node:test')
const assert = require('node:assert/strict')
const html = require('node:fs').readFileSync(__dirname + '/index.html', 'utf8')
const core = html.split('<script id="core">')[1].split('</script>')[0]
const {compare,select,csv} = require('node:vm').runInNewContext(core + ';({compare,select,csv})')

test('counts, direction, blank lines and duplicates', () => {
  const {rows,totals,distinct}=compare('01\r\n01\r\n \n1\nX\nZ\nZ','01\rX\rY\rZ\rZ')
  assert.equal(totals.join(), '6,5')
  assert.equal(distinct.join(), '4,4')
  assert.equal(rows.map(r=>r.type).join(), 'diff,left,same,same,right')
  assert.equal(select(rows,'dup','').map(r=>r.name).join(), '01,Z')
  assert.match(csv(rows), /"01",2,1,-1,次数不同/)
})
test('case, whitespace and literal keys', () => {
  assert.equal(compare(' A ','a',true,true).rows.length,1)
  assert.equal(compare(' A ','A',false).rows.length,2)
  assert.equal(compare('A','a').rows.length,2)
  const {rows}=compare('__proto__\n[1]\nAbC','',true,true)
  assert.equal(select(rows,'left','BC',true)[0].name,'AbC')
  assert.equal(select(rows,'all','[').length,1)
  assert.equal(rows.length,3)
})
test('rejects multi-column paste from either side', () => {
  assert.throws(()=>compare('a\tb',''),/A /)
  assert.throws(()=>compare('','a\tb'),/B /)
})
test('UTF-8 BOM, quotes and formula prefixes', () => {
  const body=csv(compare('a,"b"\n  =1\n+1\n@a\n-1','',false).rows)
  assert.ok(body.startsWith('\ufeff'))
  assert.ok(body.includes('"a,""b"""'))
  for(const s of ['  =1','+1','@a','-1'])assert.ok(body.includes('"'+ "'" +s+'"'))
})
test('export all filtered pages', () => {
  const {rows}=compare('',Array.from({length:501},(_,i)=>'A'+i).join('\n'))
  assert.equal(csv(select(rows,'right','A')).split('\r\n').length,502)
})

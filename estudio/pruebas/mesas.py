js("mE.S.cash=9000;mE.S.cas.pts=13000;0");AUTO=False
def T(s,dt=.05):
    pg.evaluate("""async([n,dt])=>{J.sinPinta=true;for(let i=0;i<n;i++){J.paso(dt,performance.now());for(let k=0;k<12;k++)await null}J.sinPinta=false}""",[int(s/dt),dt]);pg.wait_for_timeout(10)
def B(rx):return js("(()=>{const b=[...document.querySelectorAll('.mesa button')].find(b=>new RegExp(%r,'i').test(b.textContent)&&!b.disabled);if(b){b.click();return b.textContent}return null})()"%rx)
def msg():return js("[document.querySelector('.mMs')?.textContent,[...document.querySelectorAll('.mBo button')].map(b=>b.textContent).join('|')]")
K=0
def F(n=None):
    global K
    foto('k%d'%K);K+=1
import os
g=os.environ.get('JU','blackjack')
js("mCS.%s();0"%g);pg.wait_for_timeout(1500);T(2.5);pg.wait_for_timeout(1200);T(.5);print(msg());F()
exec(os.environ.get('PASOS',''))

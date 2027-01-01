cd /home/user/w; { cat src/lv31.js; cat src/ib31{a,k,b,c,d,e,f,h,i,j,g}.js; } > /tmp/x.js; node --check /tmp/x.js 2>&1 | cut -c1-600 | head -12

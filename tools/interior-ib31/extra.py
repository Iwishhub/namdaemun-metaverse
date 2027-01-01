a="const FOOD=/^(r_galchi|";assert s.count(a)==1 or "const FOOD=/^(r_gom|" in s;s=s.replace(a,"const FOOD=/^(r_gom|r_galchi|");a="const AT9FOOD=/^(r_(st_\\w+|";assert s.count(a)==1 or "const AT9FOOD=/^(r_(gom|" in s;s=s.replace(a,"const AT9FOOD=/^(r_(gom|st_\\w+|")

# 앉아서 먹을 때 무릎에 손을 얹는 자세가 먹는 팔을 덮어쓰지 않게(v10.326)
a="   for(const a of P.arms){a.rotation.set(-.42,0,";b="   if(!(typeof eating!=='undefined'&&eating))for(const a of P.arms){a.rotation.set(-.42,0,";assert s.count(a)==1 or b in s;s=s.replace(a,b)

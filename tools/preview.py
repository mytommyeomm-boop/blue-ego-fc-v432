# หลังรัน tools/export.ts: python3 tools/preview.py [v2.png v3.png]
import sys
from PIL import Image,ImageDraw
raw=open('/tmp/sheet.raw','rb').read()
new=Image.frombytes('RGBA',(1536,len(raw)//6144),raw);new.save('public/assets/characters/sheet_samples.png')
BG=(40,60,100,255)
def cell(im,w,h,r,f,s): return im.crop((f*w,r*h,f*w+w,r*h+h)).resize((w*s,h*s),0)
g=Image.new('RGBA',(288*5,384*3),BG)
for i in range(10): g.alpha_composite(cell(new,96,128,i,0,3),(i%5*288,i//5*384))
for i,f in enumerate((13,14,10,15,4)): g.alpha_composite(cell(new,96,128,i%4,f,3),(i*288,768))
g.save('/tmp/v.png')
if len(sys.argv)>2:
    v=Image.new('RGBA',(288*6,400*3),BG);d=ImageDraw.Draw(v)
    for y,(path,w,h,s,name) in enumerate(((sys.argv[1],64,96,4,'V2'),(sys.argv[2],64,96,4,'V3'),(None,96,128,3,'V4'))):
        im=Image.open(path).convert('RGBA') if path else new
        d.text((8,y*400+2),name,fill='white')
        for x,(r,f) in enumerate(((0,0),(1,0),(2,0),(3,0),(2,13),(2,14))): v.alpha_composite(cell(im,w,h,r,f,s),(x*288+(288-w*s)//2,y*400+14))
    v.save('public/assets/characters/compare_v2_v3_v4.png')

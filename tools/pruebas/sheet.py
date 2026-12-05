import sys, os
from PIL import Image, ImageDraw
out=sys.argv[1]; ids=sys.argv[2:]; cols=4
rows=(len(ids)+cols-1)//cols
sheet=Image.new("RGB",(cols*480,rows*384),"white"); d=ImageDraw.Draw(sheet)
for i,n in enumerate(ids):
    im=Image.open(f"public/aprende/models/{n}.webp").convert("RGBA"); bg=Image.new("RGBA",im.size,(240,242,246,255)); bg.alpha_composite(im)
    x,y=(i%cols)*480,(i//cols)*384
    sheet.paste(bg.convert("RGB"),(x,y)); d.text((x+8,y+362),n,fill="black")
sheet.save(out)

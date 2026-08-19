from PIL import Image, ImageDraw
import os
OUT="assets/icons"; S=32; SCALE=4
# cohesive palette helpers
def new(): 
    im=Image.new("RGBA",(S,S),(0,0,0,0)); return im, ImageDraw.Draw(im)
def save(im,name):
    im=im.resize((S*SCALE,S*SCALE),Image.NEAREST)
    im.save(f"{OUT}/{name}.png")
def outline_rect(d,x0,y0,x1,y1,fill,line=(10,12,18,255)):
    d.rectangle([x0-1,y0-1,x1+1,y1+1],fill=line)
    d.rectangle([x0,y0,x1,y1],fill=fill)
def hi(d,x0,y0,x1,y1,c=(255,255,255,60)):
    d.rectangle([x0,y0,x1,y1],fill=c)
OL=(12,14,20,255)

# 1 projects — folder (blue)
im,d=new()
d.rectangle([4,11,27,25],fill=OL)
d.rectangle([5,12,26,24],fill=(58,132,255,255))
d.polygon([(5,9),(13,9),(15,12),(5,12)],fill=(96,160,255,255))
d.rectangle([5,12,26,14],fill=(120,178,255,255))
hi(d,6,13,25,13,(255,255,255,70))
save(im,"projects")

# 2 results — bar chart on podium (green)
im,d=new()
outline_rect(d,5,26,27,28,(40,46,58,255))
for (x,h,c) in [(7,10,(80,220,140)),(13,15,(60,200,120)),(19,20,(120,235,170))]:
    outline_rect(d,x,26-h,x+4,25,c+(255,))
hi(d,8,17,8,24,(255,255,255,80))
save(im,"results")

# 3 systems — gear (cyan)
im,d=new()
cx,cy=16,16
d.ellipse([6,6,26,26],fill=OL)
d.ellipse([7,7,25,25],fill=(60,200,220,255))
for a in range(0,360,45):
    import math
    x=cx+math.cos(math.radians(a))*11; y=cy+math.sin(math.radians(a))*11
    d.rectangle([x-2,y-2,x+2,y+2],fill=(60,200,220,255),outline=OL)
d.ellipse([12,12,20,20],fill=(16,22,30,255))
d.ellipse([13,13,19,19],fill=(150,240,250,255))
save(im,"systems")

# 4 proof — screen with play (red)
im,d=new()
outline_rect(d,4,7,28,24,(30,34,44,255))
d.rectangle([6,9,26,22],fill=(20,24,32,255))
d.polygon([(13,12),(13,19),(20,15.5)],fill=(255,90,84,255))
outline_rect(d,13,25,19,27,(40,46,58,255))
hi(d,6,9,25,9,(255,255,255,40))
save(im,"proof")

# 5 journey — compass (amber)
im,d=new()
d.ellipse([5,5,27,27],fill=OL)
d.ellipse([6,6,26,26],fill=(245,180,70,255))
d.ellipse([9,9,23,23],fill=(30,26,20,255))
d.polygon([(16,10),(19,16),(16,15)],fill=(255,120,90,255))
d.polygon([(16,22),(13,16),(16,17)],fill=(240,240,245,255))
d.ellipse([15,15,17,17],fill=(255,255,255,255))
save(im,"journey")

# 6 socials — broadcast (pink)
im,d=new()
outline_rect(d,14,16,18,27,(235,120,180,255))
d.ellipse([12,12,20,20],fill=OL); d.ellipse([13,13,19,19],fill=(250,150,200,255))
d.ellipse([14.5,14.5,17.5,17.5],fill=(20,20,28,255))
for r,c in [(7,(250,150,200,180)),(10,(250,150,200,110))]:
    d.arc([16-r,16-r,16+r,16+r],200,340,fill=c,width=1)
    d.arc([16-r,16-r,16+r,16+r],20,160,fill=c,width=1)
save(im,"socials")

# 7 voice — microphone (violet)
im,d=new()
outline_rect(d,12,5,20,17,(150,120,245,255))
for y in range(7,16,3): d.line([13,y,19,y],fill=(20,20,30,120))
d.arc([9,9,23,23],20,160,fill=(190,170,255,255),width=2)
outline_rect(d,15,20,17,26,(120,100,210,255))
outline_rect(d,12,26,20,28,(150,120,245,255))
save(im,"voice")

# 8 founder — notepad (yellow)
im,d=new()
outline_rect(d,7,5,25,28,(245,225,110,255))
for y in range(10,26,4): d.line([10,y,22,y],fill=(120,110,40,255))
d.rectangle([7,5,25,8],fill=(210,150,60,255))
hi(d,8,6,24,6,(255,255,255,80))
save(im,"founder")

# 9 whiteboard — easel/board (teal)
im,d=new()
outline_rect(d,4,5,28,21,(60,210,200,255))
d.rectangle([6,7,26,19],fill=(235,245,245,255))
d.line([9,11,16,11],fill=(60,140,200,255),width=1); d.line([9,14,20,14],fill=(230,120,120,255),width=1)
d.line([12,22,9,28],fill=OL,width=1); d.line([20,22,23,28],fill=OL,width=1)
save(im,"whiteboard")

# 10 browser — globe (sky)
im,d=new()
d.ellipse([5,5,27,27],fill=OL); d.ellipse([6,6,26,26],fill=(70,150,240,255))
d.ellipse([6,6,26,26],outline=(200,230,255,200))
d.line([6,16,26,16],fill=(210,235,255,220))
d.arc([10,6,22,26],270,90,fill=(210,235,255,200))
d.arc([10,6,22,26],90,270,fill=(210,235,255,200))
d.polygon([(9,12),(13,13),(11,16),(8,15)],fill=(120,220,160,255))
d.polygon([(18,18),(22,19),(20,22)],fill=(120,220,160,255))
save(im,"browser")

# 11 contact — envelope (mint)
im,d=new()
outline_rect(d,4,8,28,24,(120,230,190,255))
d.polygon([(5,9),(16,17),(27,9)],fill=(90,200,160,255),outline=OL)
d.line([5,23,13,16],fill=(90,200,160,255)); d.line([27,23,19,16],fill=(90,200,160,255))
hi(d,6,9,26,9,(255,255,255,70))
save(im,"contact")

# 12 casefiles — drawer (orange)
im,d=new()
outline_rect(d,5,7,27,26,(245,160,70,255))
d.rectangle([5,7,27,15],fill=(255,185,100,255))
d.rectangle([5,15,27,16],fill=OL)
d.ellipse([14,10,18,12],fill=(30,24,18,255))
d.ellipse([14,20,18,22],fill=(30,24,18,255))
save(im,"casefiles")

# 13 fieldnotes — open book (rose)
im,d=new()
d.polygon([(4,8),(16,11),(16,26),(4,23)],fill=(240,140,170,255),outline=OL)
d.polygon([(28,8),(16,11),(16,26),(28,23)],fill=(255,170,195,255),outline=OL)
for y in range(14,24,3):
    d.line([7,y,14,y+0.6],fill=(150,60,90,255))
    d.line([18,y+0.6,25,y],fill=(150,60,90,255))
save(im,"fieldnotes")

# home (for dock) — house
im,d=new()
d.polygon([(16,5),(28,15),(4,15)],fill=(90,170,255,255),outline=OL)
outline_rect(d,7,15,25,27,(60,132,235,255))
outline_rect(d,13,19,19,27,(30,40,60,255))
save(im,"home")

print("icons:", sorted(os.listdir(OUT)))

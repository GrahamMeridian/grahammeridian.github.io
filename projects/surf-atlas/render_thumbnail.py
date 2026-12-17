import json, math
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.collections import LineCollection
from matplotlib.patches import Circle
from matplotlib import patheffects
root=Path(__file__).resolve().parent / "data"
roads=json.loads((root/"coastal_roads.geojson").read_text())["features"]
sites=json.loads((root/"surf_locations.geojson").read_text())["features"]
theta=math.radians(43)
def xy(p):
    x=(p[0]+85.85)*math.cos(math.radians(11.23))
    y=p[1]-11.23
    return (x*math.cos(theta)-y*math.sin(theta),x*math.sin(theta)+y*math.cos(theta))
classes={}
for f in roads:
    k=f["properties"]["map_class"]
    for line in f["geometry"]["coordinates"]:
        classes.setdefault(k,[]).append([xy(p) for p in line])
points=[xy(f["geometry"]["coordinates"]) for f in sites]
all_coords=[p for lines in classes.values() for line in lines for p in line]+points
xs,ys=zip(*all_coords)
fig,ax=plt.subplots(figsize=(10.34,3.96),dpi=100)
bg="#123b43"
fig.patch.set_facecolor(bg)
ax.set_facecolor(bg)
fig.subplots_adjust(0,0,1,1)
ax.set_aspect("equal")
cx=(min(xs)+max(xs))/2;cy=(min(ys)+max(ys))/2
w=max((max(xs)-min(xs))*1.12,(max(ys)-min(ys))*1.30*1034/396)
h=w*396/1034
ax.set_xlim(cx-w/2,cx+w/2);ax.set_ylim(cy-h/2,cy+h/2)
for k,col,lw,z,alpha in [("local","#77a8a1",.45,2,.58),("major","#d9ded0",1.15,3,.92),("costanera","#e4b36a",2.0,4,1)]:
    ax.add_collection(LineCollection(classes[k],colors=col,linewidths=lw,alpha=alpha,capstyle="round",joinstyle="round",zorder=z))
# actual surf point locations; no geographic coastline fabricated.
for x,y in points:
    ax.scatter(x,y,s=100,facecolors=bg,edgecolors="#f5ddd0",linewidths=1.3,zorder=6)
    ax.scatter(x,y,s=42,facecolors="#f87b55",edgecolors="none",zorder=7)
ax.axis("off")
fig.savefig(Path(__file__).resolve().parents[2] / "assets/maps/surf-atlas.png",dpi=100,facecolor=bg)

import os,random
from PIL import Image
os.makedirs('photos',exist_ok=True)
for i in range(56):
    im=Image.effect_noise((1000,750),60).resize((4000,3000)).convert('RGB')
    im.paste((i*5,120,255-i*5),(200,200,1800,1400)); im.save(f'photos/IMG_{i:02d}.jpg',quality=92); os.utime(f'photos/IMG_{i:02d}.jpg',(1797000000+i*3600,)*2)
print(sum(os.path.getsize('photos/'+f) for f in os.listdir('photos'))/56/1e6,'MB each')

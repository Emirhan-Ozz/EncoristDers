# İşaret görsellerini slayt ekran görüntülerinden (1920x1080) keser: py -3 misg101/tools/isaret.py <zip klasörü>
# Koordinatlar 800x450 ölçeğinde: (zip, slayt, x0, y0, x1, y1)
import sys, os, io, zipfile
from PIL import Image
K = {
 'manyetik':('3_aralik_2',15,183,118,311,233),'engel':('3_aralik_2',15,335,118,463,233),'dusme':('3_aralik_2',15,487,118,615,233),
 'biyolojik':('3_aralik_2',15,183,273,311,387),'soguk':('3_aralik_2',15,335,273,463,387),'zararli':('3_aralik_2',15,487,273,615,387),
 'gozluk':('3_aralik_2',17,94,100,223,229),'baret':('3_aralik_2',17,331,100,460,229),'maske':('3_aralik_2',17,94,256,223,385),'yaya':('3_aralik_2',17,574,256,703,385),
 'siper':('3_aralik_2',18,331,93,456,216),'kemer':('3_aralik_2',18,562,93,686,216),'kulak':('3_aralik_2',18,108,242,232,366),'genel':('3_aralik_2',18,331,244,456,369),
 'cikis':('3_aralik_3',3,248,112,363,187),'sedye':('3_aralik_3',4,346,128,436,217),'gozdusu':('3_aralik_3',4,195,241,285,330),'telefon':('3_aralik_3',4,497,241,586,330),
 'hortum':('3_aralik_3',6,111,150,196,234),'merdiven':('3_aralik_3',6,270,150,355,234),'ytelefon':('3_aralik_3',6,587,150,673,234),
 'baslat':('3_aralik_3',8,498,133,679,217),'dur':('3_aralik_3',8,546,219,630,344),'tamam':('3_aralik_3',8,544,346,633,434),
 'kaldir':('3_aralik_3',9,553,131,627,235),'indir':('3_aralik_3',9,538,238,627,322),'kes':('3_aralik_3',12,550,172,663,316),
 'toksik':('24_aralik_2',92,492,110,621,226),'asiliyuk':('24_aralik_2',92,492,266,621,380),'oksitleyici':('24_aralik_2',93,335,249,465,364),
}
src = sys.argv[1]; out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'isaret')
for ad, (z, n, *b) in K.items():
    son = z == '24_aralik_2'  # 17 ve 24 Aralık tek zip'te
    zf = zipfile.ZipFile(os.path.join(src, 'isg__aralik_son.zip' if son else 'isg__%s__%s.zip' % (z[:-2], z)))
    im = Image.open(io.BytesIO(zf.read(('%s/slayt_%03d.jpg' % (z, n)) if son else 'isg__%s__%s__slayt_%03d.jpg' % (z[:-2], z, n)))).convert('RGB')
    im = im.crop([round(v * 2.4) for v in b]); im.thumbnail((260, 260), Image.LANCZOS)
    im.save(os.path.join(out, ad + '.webp'), quality=82)
if '--kontrol' in sys.argv:
    s = Image.new('RGB', (270 * 7, 270 * 5), 'gray')
    for i, ad in enumerate(K): s.paste(Image.open(os.path.join(out, ad + '.webp')), (i % 7 * 270, i // 7 * 270))
    s.save(sys.argv[-1])

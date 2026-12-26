"""Gerçek .NET ve tarayıcı yorumlayıcısı (cs.js) ile program çalıştırır; ikisini karşılaştırmak için kullanılır.
Program: dict(kod, girdi=[...], rastgele=[...]). SDK'daki csc doğrudan çağrılır, paket indirilmez."""
import glob, json, os, subprocess, tempfile
from pathlib import Path
MBP = Path(__file__).resolve().parents[1]
KOK = Path(r'C:\Program Files\dotnet')
CSC = sorted(glob.glob(str(KOK / r'sdk\*\Roslyn\bincore\csc.dll')))[-1]
REF = sorted(glob.glob(str(KOK / r'packs\Microsoft.NETCore.App.Ref\*\ref\net*')))[-1]
SURUM = sorted(os.listdir(KOK / 'shared/Microsoft.NETCore.App'), key=lambda v: [int(x) for x in v.split('-')[0].split('.')])[-1]
BAS = 'using System; using System.Collections.Generic; using System.IO; using System.Linq; using System.Threading;\n'
EK = '''namespace Deneme {
  class Random { public static Queue<int> S = new(); static int say = 7; public Random() { } public Random(int x) { }
    public int Next() => Next(0, int.MaxValue); public int Next(int u) => Next(0, u);
    public int Next(int a, int u) { if (S.Count > 0) { int v = S.Dequeue(); if (v >= a && v < u) return v; } say = (say * 31 + 11) %% 1009; return a + (int)((long)say * (u - a) / 1009); }
    public double NextDouble() => 0.5; }
  static class Thread { public static void Sleep(int ms) { } }
%s
  static class Giris { static void Main() {
    System.Globalization.CultureInfo.CurrentCulture = new System.Globalization.CultureInfo("tr-TR");
    var o = Console.OpenStandardOutput(); var l = new List<string>();
    var p = new (Action f, string g, int[] r)[] { %s };
    foreach (var x in p) { var w = new StringWriter(); w.NewLine = "\\n"; Console.SetOut(w); Console.SetIn(new StringReader(x.g)); Random.S = new Queue<int>(x.r); string h = "";
      try { x.f(); } catch (Exception e) { h = e.GetType().Name; } l.Add(System.Text.Json.JsonSerializer.Serialize(new[] { w.ToString().Replace("\\r\\n", "\\n"), h })); }
    var b = System.Text.Encoding.UTF8.GetBytes("[" + string.Join(",", l) + "]"); o.Write(b, 0, b.Length); } }
}'''
def cs(s): return json.dumps(s, ensure_ascii=True)
def derle(kaynak, d):
    Path(d, 'k.cs').write_text(kaynak, encoding='utf-8')
    Path(d, 'k.rsp').write_text('\n'.join(['-nologo', '-nowarn:0162,0168,0219,0164,8632,1717,0665,0642', '-out:"%s"' % Path(d, 'k.dll')] + ['-r:"%s"' % r for r in glob.glob(REF + r'\*.dll')] + ['"%s"' % Path(d, 'k.cs')]), encoding='utf-8')
    r = subprocess.run(['dotnet', 'exec', CSC, '@' + str(Path(d, 'k.rsp'))], capture_output=True, text=True, encoding='utf-8', errors='replace', env={**os.environ, 'DOTNET_CLI_TELEMETRY_OPTOUT': '1'})
    return [x for x in r.stdout.splitlines() if 'error' in x]
def net(progs):
    """[(çıktı, hata türü)]; derlenmeyen program varsa durur."""
    with tempfile.TemporaryDirectory() as d:
        g = '\n'.join('  static class P%d { public static void Calis() {\n#line 1 "P%d"\n%s\n#line hidden\n  } }' % (i, i, p['kod']) for i, p in enumerate(progs))
        a = ', '.join('(P%d.Calis, %s, new int[] { %s })' % (i, cs(''.join(str(x) + '\r\n' for x in p.get('girdi') or [])), ', '.join(map(str, p.get('rastgele') or []))) for i, p in enumerate(progs))
        h = derle(BAS + EK % (g, a), d)
        if h: raise SystemExit('Derlenmedi:\n' + '\n'.join(h[:20]))
        Path(d, 'k.runtimeconfig.json').write_text(json.dumps({'runtimeOptions': {'tfm': 'net10.0', 'framework': {'name': 'Microsoft.NETCore.App', 'version': SURUM}}}))
        r = subprocess.run(['dotnet', 'exec', str(Path(d, 'k.dll'))], capture_output=True, timeout=120)
        if r.returncode: raise SystemExit(r.stderr.decode('utf-8', 'replace')[:2000])
        return [tuple(x) for x in json.loads(r.stdout.decode('utf-8'))]
def derlenir_mi(kod):
    with tempfile.TemporaryDirectory() as d: return derle(BAS + EK % ('  static class P0 { public static void Calis() {\n#line 1 "P0"\n%s\n#line hidden\n  } }' % kod, '(P0.Calis, "", new int[0])'), d)
def js(progs):
    k = "const CS=require(process.argv[1]);let s='';process.stdin.on('data',d=>s+=d).on('end',()=>process.stdout.write(JSON.stringify(JSON.parse(s).map(p=>CS.calistir(p.kod,{girdi:p.girdi||[],rastgele:p.rastgele||[]})))))"
    r = subprocess.run(['node', '-e', k, str(MBP / 'cs.js')], input=json.dumps(progs), capture_output=True, text=True, encoding='utf-8')
    if r.returncode: raise SystemExit(r.stderr[:3000])
    return json.loads(r.stdout)

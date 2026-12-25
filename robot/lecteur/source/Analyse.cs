using System.Globalization;
// Évènements -> atterrissages, trajets, coffres, armes sorties, candidats pour les objets de décor
record Mort(double T, int Qui, int? Par);
record Joueur(int Id, string Compte, string Nom, int Place, int Kills, int Equipe);
static class Analyse {
  static readonly double FEN = double.Parse(Environment.GetEnvironmentVariable("FEN") ?? "30");
  static double D(string s) => double.Parse(s, CultureInfo.InvariantCulture);
  static double[] XY(string s) => string.IsNullOrEmpty(s) || s[0] == ',' ? null : s.Split(',').Select(D).ToArray();
  static double Dist(double[] a, double[] b) => Math.Sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1]) + (a[2] - b[2]) * (a[2] - b[2]));
  static double Arr(double v) => Math.Round(v, 2);
  record struct Pt(double T, double X, double Y, double Z) { public double[] P => [X, Y, Z]; }
  static int? Land(List<Pt> v) { int top = 0; for (int i = 1; i < v.Count; i++) if (v[i].Z >= v[top].Z) top = i; for (int i = top; i < v.Count - 3; i++) { var a = v[i]; var b = v[i + 2]; if (b.T - a.T > .3 && Math.Abs(b.Z - a.Z) / (b.T - a.T) < 220 && a.Z < v[top].Z - 10000) return i; } return null; }
  static double[] Milieu(List<double[]> L) => [.. Enumerable.Range(0, 3).Select(a => { var s = L.Select(p => p[a]).Order().ToList(); return Math.Round(s[s.Count / 2]); })];
  public static object Faire(List<string[]> L, List<Joueur> J, List<Mort> M = null) {
    var G = new Dictionary<string, int>(); foreach (var l in L) if (l[0] == "JOU") G[l[1]] = int.Parse(l[2]); var PD = J.GroupBy(j => j.Id).ToDictionary(g => g.Key, g => g.First());
    var pawn = new Dictionary<string, int>(); foreach (var l in L) if (l[0] == "PS" && G.TryGetValue(l[3], out var g)) pawn[l[2]] = g;
    var pos = new Dictionary<string, List<Pt>>(); foreach (var l in L) if (l[0] == "P" && pawn.ContainsKey(l[2])) { if (!pos.TryGetValue(l[2], out var v)) pos[l[2]] = v = new(); var p = XY(l[3]); v.Add(new(D(l[1]), p[0], p[1], p[2])); }
    var best = new Dictionary<int, string>(); foreach (var (a, v) in pos) { var k = pawn[a]; if (v.Count > 40 && v.Max(q => q.Z) > 20000 && (!best.TryGetValue(k, out var o) || v[0].T < pos[o][0].T)) best[k] = a; }
    var idx = new Dictionary<int, List<(string a, Pt q)>>(); foreach (var (a, v) in pos) foreach (var q in v) { if (!idx.TryGetValue((int)q.T, out var o)) idx[(int)q.T] = o = new(); o.Add((a, q)); }
    IEnumerable<(string a, Pt q)> Autour(double t) { foreach (var s in new[] { (int)t, (int)t - 1, (int)t + 1 }) if (idx.TryGetValue(s, out var o)) foreach (var x in o) yield return x; }
    var pr = new HashSet<int>(); var C = new List<object>();
    for (int i = 0; i < L.Count; i++) {
      var l = L[i]; if (l[0] != "CON") continue; var t = D(l[1]); var ca = new List<int>();
      for (int j = Math.Max(0, i - 60); j < Math.Min(L.Count, i + 60); j++) { var q = L[j]; if (q[0] == "LOOT" && q[6] == "True" && Math.Abs(D(q[1]) - t) < .12 && XY(q[7]) != null && !pr.Contains(j)) ca.Add(j); }
      if (ca.Count == 0) continue; var an = XY(L[ca.OrderBy(j => Math.Abs(j - i)).ThenBy(j => j).First()][7]); var b = new List<(string n, double[] p)>();
      foreach (var j in ca) { var p = XY(L[j][7]); if (Dist(p, an) < 120) { b.Add((L[j][3], p)); pr.Add(j); } }
      if (b.Count == 0) continue; double[] c = [b.Average(x => x.p[0]), b.Average(x => x.p[1]), b.Average(x => x.p[2])]; double m = 600; int? qui = null;
      foreach (var (a, q) in Autour(t)) { var e = Dist(q.P, c); if (e < m) { m = e; qui = pawn[a]; } }
      C.Add(new { i = l[3], t = Arr(t), k = l[4].Contains("RareChest") ? 3 : l[4].Contains("AlwaysSpawn") ? 2 : l[4].Contains("Chest") ? 0 : 1, p = c.Select(z => Math.Round(z)).ToArray(), d = qui is null ? -1 : (int)Math.Round(m), q = qui, b = b.Select(x => x.n).ToArray() });
    }
    var n = new Dictionary<string, string>(); foreach (var l in L) if (l[0] == "OUV") n[l[3]] = l[4]; var use = new Dictionary<int, List<string>>();
    foreach (var l in L) if (l[0] == "ARM" && pawn.TryGetValue(l[2], out var k) && n.TryGetValue(l[3], out var w) && w != "" && D(l[1]) > 85) { if (!use.TryGetValue(k, out var u)) use[k] = u = new(); if (!u.Contains(w)) u.Add(w); }
    var O = new List<object>(); var coups = L.Where(l => l[0] == "COUP").GroupBy(l => l[2]).ToDictionary(g => g.Key, g => (k: g.First()[1], p: Milieu(g.Select(l => XY(l[3])).ToList()))); foreach (var (i, h) in coups) O.Add(new { h.k, i, h.p }); foreach (var l in L) if (l[0] == "PECHE") O.Add(new { k = "peche", i = l[1], p = XY(l[1]) });
    foreach (var l in L) if (l[0] == "OBJ" && !coups.ContainsKey(l[3])) { var t = D(l[1]); O.Add(new { k = l[2], i = l[3], t = Arr(t), c = Autour(t).Where(x => Math.Abs(x.q.T - t) < 1.2).GroupBy(x => x.a).Select(g => g.OrderBy(x => Math.Abs(x.q.T - t)).First().q).Select(q => new[] { Math.Round(q.X / 10), Math.Round(q.Y / 10), Math.Round(q.Z / 10) }).ToArray() }); }
    // --- stats de combat : tirs, coups, vie, constructions
    var debut = best.Select(b => Land(pos[b.Value]) is int z ? pos[b.Value][z].T : 1e9).Append(88).Where(x => x < 1e8).Where(x => x > 88).DefaultIfEmpty(88).Min() - 3; int Eq(int k) => PD.TryGetValue(k, out var j) ? j.Equipe : -k;
    var inf = new Dictionary<int, double>(); var sub = new Dictionary<int, double>(); var tou = new Dictionary<int, int>(); var tet = new Dictionary<int, int>(); var tirs = new Dictionary<int, int>(); var der = new Dictionary<int, (double, string)>(); var coupsSur = new Dictionary<int, List<(double t, int par, double m)>>(); void Plus(Dictionary<int, double> d, int k, double v) => d[k] = d.GetValueOrDefault(k) + v; void Un(Dictionary<int, int> d, int k) => d[k] = d.GetValueOrDefault(k) + 1;
    foreach (var l in L) if (l[0] == "TIR" && pawn.TryGetValue(l[2], out var tk)) { var t = D(l[1]); n.TryGetValue(l[6], out var arme); if (arme is null || arme.Contains("Pickaxe")) { if (!pawn.ContainsKey(l[3])) continue; }
      else if (t > debut && (!der.TryGetValue(tk, out var d) || t - d.Item1 > .025 || d.Item2 != l[6])) { Un(tirs, tk); der[tk] = (t, l[6]); }
      if (pawn.TryGetValue(l[3], out var ck) && Eq(ck) != Eq(tk) && D(l[4]) is > 0 and var m) { Plus(inf, tk, m); Plus(sub, ck, m); Un(tou, tk); if (l[5] == "1") Un(tet, tk); if (!coupsSur.TryGetValue(ck, out var cs)) coupsSur[ck] = cs = new(); cs.Add((t, tk, m)); } }
    var vie = new Dictionary<int, (double h, double b)>(); var bou = new Dictionary<int, double>(); var soi = new Dictionary<int, double>(); var pertes = new Dictionary<int, List<(double t, double v)>>();
    foreach (var l in L) if (l[0] == "VIE" && G.TryGetValue(l[2], out var vk)) { var t = D(l[1]); var (h0, b0) = vie.GetValueOrDefault(vk, (100, 0)); var h1 = l[3] == "" ? h0 : D(l[3]); var b1 = l[4] == "" ? b0 : D(l[4]); vie[vk] = (h1, b1); if (t <= debut) continue; if (b1 > b0) Plus(bou, vk, b1 - b0); if (h1 > h0 && h0 > 0 && h1 - h0 < 100) Plus(soi, vk, h1 - h0); var perte = Math.Max(0, h0 - h1) + Math.Max(0, b0 - b1); if (perte > 0 && h0 > 0) { var c0 = coupsSur.TryGetValue(vk, out var cv) ? cv.Where(c => c.t > t - 1.2 && c.t < t + .15).Sum(c => c.m) : 0; if (c0 < perte * .6) { if (b1 < b0 && h1 >= 0) Plus(sub, vk, perte - c0); else { if (!pertes.TryGetValue(vk, out var pv)) pertes[vk] = pv = new(); pv.Add((t, h0 - h1)); } } } }
    // cases de 5 m : métal, pierre, bois cassés à la pioche ; tags : d'où l'on touche un adversaire à plus de 50 m
    static string Case(double x, double y) => $"{(int)Math.Floor(x / 500)},{(int)Math.Floor(y / 500)}"; var cases = new[] { "M", "P", "B", "T" }.ToDictionary(k => k, _ => new Dictionary<string, int>());
    foreach (var l in L) if (l[0] == "MAT" && n.TryGetValue(l[3], out var pi) && pi.Contains("ickaxe")) { var p = l[4].Split(',').Select(D).ToArray(); var c = Case(p[0], p[1]); cases[l[1]][c] = cases[l[1]].GetValueOrDefault(c) + 1; }
    Pt? Ou(int k, double t) { Pt? b = null; var m = 2.5; foreach (var (a, q) in Autour(t)) if (pawn[a] == k && Math.Abs(q.T - t) < m) { m = Math.Abs(q.T - t); b = q; } return b; }
    foreach (var (vk, cs) in coupsSur) foreach (var (t, par, mm) in cs) if (Ou(par, t) is { } a && Ou(vk, t) is { } b && Dist(a.P, b.P) is > 5000 and < 40000) { var c = Case(a.X, a.Y); cases["T"][c] = cases["T"].GetValueOrDefault(c) + 1; }
    static int[] Plat(Dictionary<string, int> d) => d.SelectMany(q => q.Key.Split(',').Select(int.Parse).Append(q.Value)).ToArray();
    var tempD = new Dictionary<int, double>(); var tempT = new Dictionary<int, int>(); var chute = new Dictionary<int, double>();
    foreach (var (k, v) in pertes) for (int i = 0; i < v.Count; i++) { bool Pres(int o) => o >= 0 && o < v.Count && v[o].v <= 12.5 && Math.Abs(v[o].t - v[i].t) < 4; bool tic = v[i].v <= 12.5 && (Pres(i - 1) || Pres(i + 1)); if (tic) { Plus(tempD, k, v[i].v); Un(tempT, k); } else if (v[i].v >= 5) Plus(chute, k, v[i].v); }
    var pose = new Dictionary<int, int>(); foreach (var l in L) if (l[0] == "POSE" && D(l[1]) is var t && t > debut && XY(l[3]) is { } p && int.TryParse(l[2], out var e)) { double m = 3000; int? q = null; foreach (var (a, x) in Autour(t)) if (Eq(pawn[a]) == e && Dist(x.P, p) is var d2 && d2 < m) { m = d2; q = pawn[a]; } if (q is int qq) Un(pose, qq); }
    var ass = new Dictionary<int, int>(); foreach (var mo in M ?? new()) if (coupsSur.TryGetValue(mo.Qui, out var cm)) foreach (var par in cm.Where(c => c.t >= mo.T - FEN && c.t <= mo.T + 1 && c.par != mo.Par).Select(c => c.par).Distinct()) Un(ass, par);
    object Stats(int k) => new { inf = Math.Round(inf.GetValueOrDefault(k)), sub = Math.Round(sub.GetValueOrDefault(k)), k = PD[k].Kills, a = ass.GetValueOrDefault(k), to = tou.GetValueOrDefault(k), ti = tirs.GetValueOrDefault(k), te = tet.GetValueOrDefault(k), td = Math.Round(tempD.GetValueOrDefault(k)), tt = tempT.GetValueOrDefault(k), ch = Math.Round(chute.GetValueOrDefault(k)), so = Math.Round(soi.GetValueOrDefault(k)), bo = Math.Round(bou.GetValueOrDefault(k)), co = pose.GetValueOrDefault(k), du = Math.Round(Math.Max(0, pos.Where(p => pawn[p.Key] == k).Select(p => p.Value[^1].T).DefaultIfEmpty(debut).Max() - debut)) };
    var stats = pos.Keys.Select(a => pawn[a]).Distinct().Where(PD.ContainsKey).Select(k => new { c = PD[k].Compte, n = PD[k].Nom, e = PD[k].Equipe, p = PD[k].Place, s = Stats(k) }).ToList();
    // trajet complet, un point toutes les 6 s, toutes les vies du joueur
    var parJ = pos.GroupBy(q => pawn[q.Key]).ToDictionary(g => g.Key, g => g.SelectMany(q => q.Value).OrderBy(q => q.T).ToList());
    int[] Long(int k, double t0) { var o = new List<int>(); double der = -99; if (parJ.TryGetValue(k, out var v)) foreach (var q in v) if (q.T >= t0 && q.T - der >= 6) { der = q.T; o.Add((int)Math.Round(q.T - t0)); o.Add((int)Math.Round(q.X / 100)); o.Add((int)Math.Round(q.Y / 100)); } return o.ToArray(); }
    var R = new List<object>(); foreach (var (k, a) in best) { if (!PD.TryGetValue(k, out var j)) continue; var v = pos[a]; if (Land(v) is not int z) continue; var f = v.Skip(z).TakeWhile(q => q.T <= v[z].T + 180).SelectMany(q => new[] { Math.Round(q.T - v[z].T, 1), Math.Round(q.X), Math.Round(q.Y) }).ToArray();
      R.Add(new { q = k, c = j.Compte, n = j.Nom, p = j.Place, k = j.Kills, e = j.Equipe, t = Arr(v[z].T), l = new[] { v[z].X, v[z].Y, v[z].Z }, r = f, f = Long(k, v[z].T), a = use.GetValueOrDefault(k) ?? new() }); }
    return new { v = 4, x = (M ?? new()).Select(q => new[] { Math.Round(q.T, 1), q.Qui, q.Par ?? -1 }).ToArray(), s = stats, j = R, c = C, o = O, m = Plat(cases["M"]), p = Plat(cases["P"]), b = Plat(cases["B"]), tg = Plat(cases["T"]) }; } }

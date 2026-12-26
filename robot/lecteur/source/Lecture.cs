using Unreal.Core; using FortniteReplayReader; using Unreal.Core.Models.Enums; using Unreal.Core.Models; using Unreal.Core.Contracts; using FortniteReplayReader.Models.NetFieldExports; using FortniteReplayReader.Models.NetFieldExports.Items; using FortniteReplayReader.Models.NetFieldExports.RPC; using FortniteReplayReader.Models.NetFieldExports.Builds; using static System.FormattableString;
// Lit un replay serveur et garde les évènements utiles, dans l'ordre
class Lecteur() : ReplayReader(null, ParseMode.Full) {
  public Film Fi; public List<string[]> S = new(); HashSet<uint> vus = new(); HashSet<uint> larg = new(); float t; public double T0 = -1; Dictionary<uint, float> vu = new(); Dictionary<uint, uint> arme = new(); HashSet<string> ouverts = new(), pris = new(), objets = new(); HashSet<uint> poses = new();
  void E(FormattableString s) => S.Add(Invariant(s).Split('\t'));
  string N(uint? g) => g is uint u && _netGuidCache.NetGuidToPathName.TryGetValue(u, out var s) ? s : "";
  // les objets de la map qu'une balle ou une pioche a touchés : le replay donne leur nom et le point d'impact. Aucun joueur ici, seulement le décor
  public Dictionary<string, long[]> Obj = new(); public HashSet<(int, int, int)> Terre = new();
  void Objet(string n, FVector l) { if (n == "" || n.Contains("Pawn") || n.StartsWith("PBWA") || n.StartsWith("Fort") && !n.Contains("Static")) return; int x = (int)Math.Round(l.X * 10), y = (int)Math.Round(l.Y * 10), z = (int)Math.Round(l.Z * 10); if (n.StartsWith("Landscape")) { Terre.Add((x, y, z)); return; }
    if (!Obj.TryGetValue(n, out var o)) Obj[n] = o = new long[] { 0, x, y, z, x, y, z, 0, 0, 0 }; o[0]++; o[1] = Math.Min(o[1], x); o[2] = Math.Min(o[2], y); o[3] = Math.Min(o[3], z); o[4] = Math.Max(o[4], x); o[5] = Math.Max(o[5], y); o[6] = Math.Max(o[6], z); o[7] += x; o[8] += y; o[9] += z; }
  static string V(FVector v) => v is null ? "" : Invariant($"{v.X:F0},{v.Y:F0},{v.Z:F0}");
  // ce qu'on casse à la pioche, d'après le nom de l'objet. Un nom ambigu (mur, sol) ne compte pas
  static readonly System.Text.RegularExpressions.Regex ME = new(@"\b(Apollo_|Neo_|BP_)?(Car|Bus|Van|Truck)_|Truck|Metal|Steel|Chain_?[Ll]ink|Railing|Catwalk|Girder|StorageTank|GasTank|\bIND_|_IND_|IDN_|Rusty|Shelves|Industrial|_Loader|Tractor|Conveyor|Fridge|Refriger|HVAC|Vending|Dumpster|Barbed|Shelving|Lamp_?Post|Street_?Light|Generator|Machine|Locker|Forklift|Crane_|Antenna|Scaffold|Oven_|Stove|Washer|Dryer|_RV_|Satellite|Server|ShippingContainer|Cargo|Silo|Trailer_|Robot"), BR = new(@"Crypt|Pueblo|Rock|Stone|Brick|Rubble|Cliff|Concrete|Cement|Boulder|Ancients|Statue|Grave|Cobble|Marble|Chimney"), BO = new(@"Boardwalk|Rural|Cactus|Tree|Pine|Oak|Palm|Cypress|Conifer|Banyan|Willow|Wood|Barn|_Log_|Crate|_Hay|Bookshel|Cabinet|Couch|Sofa|Chair|Table|Desk|_Bed_|Dresser|Bench|Picnic|Stump|Birch|Maple|Spruce|Bamboo");
  static string Mat(string n) { n = n[(n.LastIndexOf('.') + 1)..]; return n == "" || n.Contains("Silky") || n.Contains("Landscape") || n.StartsWith("PBWA") ? null : n.Contains("Wood") ? "B" : ME.IsMatch(n) ? "M" : BR.IsMatch(n) ? "P" : BO.IsMatch(n) ? "B" : null; }
  // objets de décor utiles : le replay dit quand on les touche, pas où
  static string Type(string n) => n.Contains("SilkyBingo") ? "baril" : n.Contains("SilkyTanker") ? "camion" : n.Contains("SilkyDino") || n.Contains("SlurpSilo") || n.Contains("SlurpTank") ? "cuve" : n.Contains("Outdoor_Campfire") ? "feu" : n.Contains("FoodBox_Produce") ? "fruit" : null;
  protected override void OnChannelOpened(uint i, NetworkGUID? a) {
    base.OnChannelOpened(i, a); var c = Channels[i]?.Actor; var n = N(c?.Archetype?.Value); if (Fi != null && n != "") { if (n.Contains("PBWA")) { if (t > 40) Fi.Ouvre(i, t, n, c?.Location, c?.Rotation); } else if (a?.Value is uint ga) Fi.Noms[ga] = n.Replace("Default__", ""); } if (n != "" && !n.StartsWith("PBWA") && !n.StartsWith("FortPickup")) E($"OUV\t{t:F2}\t{i}\t{a?.Value}\t{n.Replace("Default__", "")}\t{V(c?.Location)}");
    if (n.Contains("StationProp_VendingMachine") && c?.Location is { } vm) E($"VENTE\t{V(vm)}");
    if (n.Contains("FlopperSpawn_Default") && c?.Location is { } fl) E($"PECHE\t{V(fl)}");
    var m = N(a?.Value); if (m != "" && t > 62 && Type(m) is { } k && objets.Add(m)) E($"OBJ\t{t:F2}\t{k}\t{m}"); }
  protected override void OnChannelClosed(uint i, NetworkGUID? a) { base.OnChannelClosed(i, a); Fi?.Ferme(i, t); }
  public override bool ReceiveProperties(FBitArchive ar, NetFieldExportGroup g, uint i, out INetFieldExportGroup e, bool b = true, bool d = false) {
    var k = base.ReceiveProperties(ar, g, i, out e, b, d); var id = Channels[i]?.Actor?.ActorNetGUID.Value ?? 0;
    switch (e) {
      case PlayerPawn p:
        if (p.ReplayLastTransformUpdateTimeStamp is float z && z > t) { t = z; if (T0 < 0) T0 = z; }
        Fi?.Joueur(id, t, p);
        if (p.PlayerState is not null) E($"PS\t{t:F2}\t{id}\t{p.PlayerState}");
        if (p.ReplicatedMovement?.Location is { } L && (!vu.TryGetValue(id, out var q) || t - q >= .4f)) { vu[id] = t; E($"P\t{t:F2}\t{id}\t{V(L)}"); }
        if (p.CurrentWeapon is { } w && w != 0 && (!arme.TryGetValue(id, out var y) || y != w)) { arme[id] = w; E($"ARM\t{t:F2}\t{id}\t{w}"); }
        break;
      case BatchedDamageCues h when h.HitActor is uint hx && t > 62: { if (Fi != null && h.Location is { } hl) Fi.Tir(t, id, new(hx, (int)(hl.X * 10), (int)(hl.Y * 10), (int)(hl.Z * 10), (int)(h.Magnitude ?? 0), (h.bIsCritical == true ? 1 : 0) | (h.bIsShield == true ? 2 : 0) | (h.bIsFatal == true ? 4 : 0) | (h.bIsShieldDestroyed == true ? 8 : 0))); if (h.Location is not null) Objet(N(hx), h.Location); E($"TIR\t{t:F2}\t{id}\t{hx}\t{h.Magnitude ?? 0}\t{(h.bIsCritical == true ? 1 : 0)}\t{h.SourceWeapon}"); if (h.Location is not null && N(hx) is var hn && Type(hn) is { } hk) E($"COUP\t{hk}\t{hn}\t{h.Location.X * 10:F0},{h.Location.Y * 10:F0},{h.Location.Z * 10:F0}"); if (h.Location is not null && Mat(N(hx)) is { } hm) E($"MAT\t{hm}\t{id}\t{h.SourceWeapon}\t{h.Location.X * 10:F0},{h.Location.Y * 10:F0}"); break; }
      case HealthSet hs: E($"VIE\t{t:F2}\t{id}\t{hs.HealthCurrentValue}\t{hs.ShieldCurrentValue}"); break;
      case PlayerBuild pb: Fi?.Mur(i, pb); if (pb.TeamIndex is int ti && poses.Add(id) && System.Text.RegularExpressions.Regex.IsMatch(N(Channels[i]?.Actor?.Archetype?.Value), "PBWA_[A-Z]1_(Solid|Floor|StairW|RoofC)_C") && Channels[i]?.Actor?.Location is { } pl) E($"POSE\t{t:F2}\t{ti}\t{V(pl)}"); break;
      case FortPlayerState q2: if ((q2.PlayerID ?? (int?)q2.PlayerId) is int pid) E($"JOU\t{id}\t{pid}"); break;
      case BaseContainer c: if (c.bAlreadySearched == true && ouverts.Add(N(id))) E($"CON\t{t:F2}\t{i}\t{N(id)}\t{g.PathName}"); break;
      case FortniteReplayReader.Models.NetFieldExports.Weapons.BaseWeapon aw: if (aw.WeaponData is not null && (aw.WeaponData.Name ?? N(aw.WeaponData.Value)) is { Length: > 0 } wn) { if (Fi != null) Fi.Noms[id] = wn; E($"WID\t{t:F2}\t{id}\t{wn}"); } break;
      case SupplyDrop sd: if (sd.Opened && larg.Add(id)) E($"LARG\t{t:F2}\t{V(sd.LandingLocation ?? Channels[i]?.Actor?.Location)}"); break;
      case FortPickup f: if (f.ItemDefinition is not null && vus.Add(id)) { var ob = f.ItemDefinition.Name ?? N(f.ItemDefinition.Value); // premier passage de l'objet : au sol dès le début, lâché par un joueur éliminé, ou tombé d'un largage
          if (f.bTossedFromContainer == true && f.bServerStoppedSimulation == true && f.FlyTime is null or 0 && t < 90) E($"SOL\t{t:F2}\t{ob}\t{V(Channels[i]?.Actor?.Location)}");
          else if (f.bTossedFromContainer != true && f.ItemOwner is null or 0 && $"{(int)f.TossState}" == "1") E($"LACHE\t{t:F2}\t{(f.PawnWhoDroppedPickup is null or 0 ? "" : $"{f.PawnWhoDroppedPickup}")}\t{ob}\t{f.Count}\t{V(Channels[i]?.Actor?.Location)}"); }
        if (f.ItemDefinition is not null) E($"LOOT\t{t:F2}\t{id}\t{f.ItemDefinition.Name ?? N(f.ItemDefinition.Value)}\t{f.Count}\t{V(f.LootInitialPosition)}\t{f.bTossedFromContainer}\t{V(Channels[i]?.Actor?.Location)}\t"); break; }
    return k; } }
[Unreal.Core.Attributes.NetFieldExportGroup("/Game/Building/ActorBlueprints/Containers/AlwaysSpawn_NormalChest.AlwaysSpawn_NormalChest_C", minimalParseMode: ParseMode.Full)] public class CoffreSur : BaseContainer { }
[Unreal.Core.Attributes.NetFieldExportGroup("/Game/Building/ActorBlueprints/Containers/AlwaysSpawn_RareChest.AlwaysSpawn_RareChest_C", minimalParseMode: ParseMode.Full)] public class CoffreRare : BaseContainer { }
[Unreal.Core.Attributes.NetFieldExportGroup("/Game/Building/ActorBlueprints/Containers/Tiered_Chest_Sunflower.Tiered_Chest_Sunflower_C", minimalParseMode: ParseMode.Full)] public class CoffreReload : BaseContainer { }
[Unreal.Core.Attributes.NetFieldExportGroup("/ArmeGenerique", minimalParseMode: ParseMode.Full)] public class ArmeGenerique : FortniteReplayReader.Models.NetFieldExports.Weapons.BaseWeapon { }
[Unreal.Core.Attributes.NetFieldExportGroup("/Vega/Environment/Scripted/ChrisK/LLama/Vega_AthenaSupplyDrop_Llama_Scripted.Vega_AthenaSupplyDrop_Llama_Scripted_C", minimalParseMode: ParseMode.Full)] public class LamaVega : SupplyDropLlama { }

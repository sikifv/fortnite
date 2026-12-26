// Lit un replay dans la page, à part de l'affichage. Le fichier reste sur l'ordinateur
globalThis.dotnetSidecar = true; let pret; // le moteur tourne dans ce fil à part, l'appli reste fluide
const lance = async () => { const { dotnet } = await import('./lecteur/dotnet.js'); const r = await dotnet.withDiagnosticTracing(false).create(); return (await r.getAssemblyExports('AppliReplayReader.dll')).Web; };
onmessage = async e => { const { id, b } = e.data; try { const w = await (pret ??= lance()); if (!b) return postMessage({ id, pret: 1 }); const t = performance.now(), j = w.Lis(new Uint8Array(b)); postMessage({ id, j, ms: performance.now() - t }); } catch (x) { postMessage({ id, err: String(x?.message || x).slice(0, 300) }); } };

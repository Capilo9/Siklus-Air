// Penguasaan berbeda dari status aktivitas yang sudah diperiksa.
export const badgeNames = ['Evaporasi','Transpirasi','Kondensasi','Presipitasi','Infiltrasi','Aliran Permukaan'];
export const missionTitles = ['Misteri Genangan yang Mengecil','Gerbang Awan','Awan yang Semakin Berat','Tiga Jalan Air Hujan','Menghidupkan Roda Siklus Air','Kota di Persimpangan','Gerbang Pengetahuan'];
export function masteredMissions(a) {
  const ok = id => a[id]?.checked === true && a[id]?.ok === true;
  const seen = (id, count) => Array.from({length:count}, (_,i)=>i).every(i=>a[id]?.seen?.includes(i));
  return [
    ok('puddle-answer') && ok('similarity') && seen('explore',3) && ok('sources'),
    seen('cloud-stages',4) && ok('cloud-order'),
    seen('rain-stages',4) && ok('rain-answer'),
    seen('paths',3) && ok('choose-path') && ok('rain-match'),
    seen('cycle',6) && ok('build-cycle'),
    ok('env-a') && ok('env-b') && a.environment?.reveal === true && [0,1,2,3,4].every(i=>ok(`detective-${i}`)),
    a.eval?.finished === true && Array.from({length:8},(_,i)=>ok(`eval-${i}`)).every(Boolean) && ok('eval-case-reasons')
  ].flatMap((yes,i)=>yes?[i+1]:[]);
}
export function awardProgress(profile) {
  const mastered = [...new Set([...profile.mastered,...masteredMissions(profile.activities)])];
  const badges = [1,1,2,3,4,4].flatMap((mission,i)=>mastered.includes(mission)?[i]:[]);
  const fresh = badges.filter(i=>!profile.badges.includes(i));
  return {...profile,mastered,badges,pendingRewards:[...new Set([...profile.pendingRewards,...fresh])]};
}

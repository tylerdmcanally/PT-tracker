const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const crypto=require('node:crypto');

// Workout-like records in this file are synthetic compatibility fixtures.
// Never paste real user exports, Health snapshots, or private coaching records here.

const root=path.resolve(__dirname,'..');
const storage=new Map();
const context={
 console,
 Date,
 Math,
 JSON,
 Number,
 String,
 Boolean,
 Array,
 Object,
 Map,
 Set,
 Intl,
 setTimeout,
 clearTimeout,
 setInterval,
 clearInterval,
 confirm:()=>true,
 alert:()=>{},
 crypto:{randomUUID:()=>`test-${Math.random()}`},
 localStorage:{
  getItem:key=>storage.has(key)?storage.get(key):null,
  setItem:(key,value)=>storage.set(key,String(value)),
  removeItem:key=>storage.delete(key)
 },
 navigator:{},
 window:{}
};
context.window.window=context.window;
context.window.navigator=context.navigator;
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root,'program-config.js'),'utf8'),context,{filename:'program-config.js'});
vm.runInContext(fs.readFileSync(path.join(root,'app.js'),'utf8'),context,{filename:'app.js'});

const evaluate=source=>vm.runInContext(source,context);

evaluate(`globalThis.frozenV1522Strength2Snapshot=()=>{
 const snapshot=frozenV1528Strength2Snapshot();
 const deadlift=snapshot.exercises.find(exercise=>exercise.id==='deadlift');
 const legPress=snapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress');
 const plank=snapshot.exercises.find(exercise=>exercise.id==='plank');
 Object.assign(deadlift,{
  prescription:'195 lb total for 3 × 5',
  targetLoad:195,
  targetLoadVariation:'Trap / hex bar',
  targetRpe:'6–8',
  coachingNotes:'Use the trap/hex bar when available. Hold 195 lb for confirmation before any later coach-directed increase. Keep every repetition technically clean and do not grind. Record the actual bar weight and plate weight per side; use another listed variation when equipment requires it. Future progression remains coach-directed and performance-based.'
 });
 Object.assign(legPress,{
  prescription:'160 lb on the same confirmed leg-press machine/setup for 3 × 10',
  targetLoad:160,
  targetLoadVariation:'Leg press',
  variations:['Leg press','Lying leg press','Upright leg press','Plate-loaded leg press','Selectorized leg press','Other leg press'],
  defaultVariation:'Leg press',
  targetRpe:'7',
  coachingNotes:'Complete all three sets cleanly at approximately RPE 7 on the same confirmed leg-press machine and setup, and do not increase the load again yet. Do not treat the displayed value as comparable on another leg-press variation or setup.'
 });
 Object.assign(plank,{
  prescription:'3 × 50 sec',
  prescribedTimes:['0:50','0:50','0:50'],
  targetRpe:'6–8',
  coachingNotes:'Maintain a clean position throughout and stop a set rather than extending through lumbar compensation.'
 });
 return snapshot;
}`);

evaluate(`globalThis.frozenV1524Strength2Snapshot=()=>{
 const snapshot=frozenV1525Strength2Snapshot();
 const deadlift=snapshot.exercises.find(exercise=>exercise.id==='deadlift');
 Object.assign(deadlift,{
  prescription:'195 lb total for 3 × 5',
  targetLoad:195,
  targetLoadVariation:'Trap / hex bar',
  targetRpe:'6–8',
  coachingNotes:'Use the trap/hex bar when available. Hold 195 lb for confirmation before any later coach-directed increase. Keep every repetition technically clean and do not grind. Record the actual bar weight and plate weight per side; use another listed variation when equipment requires it. Future progression remains coach-directed and performance-based.'
 });
 return snapshot;
}`);

evaluate(`globalThis.frozenV1525Strength2Snapshot=()=>{
 const snapshot=frozenV1528Strength2Snapshot();
 const legPress=snapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress');
 const plank=snapshot.exercises.find(exercise=>exercise.id==='plank');
 Object.assign(legPress,{
  prescription:'154 lb displayed on the same exact seated leg-press machine/setup for 3 × 10',
  targetLoad:154,
  targetLoadVariation:'Seated leg press',
  variations:['Seated leg press','Leg press','Lying leg press','Upright leg press','Plate-loaded leg press','Selectorized leg press','Other leg press'],
  defaultVariation:'Seated leg press',
  targetRpe:'7',
  coachingNotes:'Use 154 lb displayed only on the same exact seated leg-press machine and setup for three clean sets of 10 at approximately RPE 7. Hold this load for confirmation. Do not transfer 154 lb to the unavailable prior Leg press, Upright leg press, Plate-loaded leg press, Selectorized leg press, Other leg press, or any other machine/setup. Future progression remains coach-directed.'
 });
 Object.assign(plank,{
  prescription:'3 × 50 sec',
  prescribedTimes:['0:50','0:50','0:50'],
  targetRpe:'6–8',
  coachingNotes:'Maintain a clean position throughout and stop a set rather than extending through lumbar compensation.'
 });
 return snapshot;
}`);

evaluate(`globalThis.frozenV1527Strength2Snapshot=()=>{
 const snapshot=frozenV1528Strength2Snapshot();
 const legPress=snapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress');
 Object.assign(legPress,{
  prescription:'Next smallest displayed increment above 154 lb on the same exact seated leg-press machine/setup (approximately 165 lb only if that stack uses 11-lb increments) for 3 × 8–10',
  targetLoad:165,
  targetLoadVariation:'Seated leg press',
  targetRpe:'7',
  coachingNotes:'Use the next smallest displayed increment above 154 lb only on the same exact seated leg-press machine and setup, approximately 165 lb only if that stack uses 11-lb increments, for 3 sets of 8–10 at target RPE 7. Cap every set at 10 and hold the new increment for confirmation. Do not transfer the displayed value to the unavailable prior leg press, Upright leg press, Plate-loaded leg press, Selectorized leg press, Other leg press, or any other machine or setup. Future progression remains coach-directed.'
 });
 delete legPress.adherenceTarget;
 return snapshot;
}`);

evaluate(`globalThis.v1532Isolation=${JSON.stringify(require('./v1532-isolation.json'))}`);
evaluate(`globalThis.frozenV1531Strength1Snapshot=()=>{
 const snapshot=snapshotSession(SESSIONS.strengthUpperAft);
 snapshot.exercises=snapshot.exercises.filter(e=>e.id!=='reversePecDeckRearDeltFly')
  .map(e=>JSON.parse(JSON.stringify(v1532Isolation[e.id]||e)));
 const pushups=snapshot.exercises.find(exercise=>exercise.id==='handReleasePushups');
 Object.assign(pushups,{
  prescription:'Set 1: 20 continuous reps; Sets 2–5: 10 reps',
  sets:5,
  prescribedReps:[20,10,10,10,10],
  targetRpe:'Set 1 ≤8; sets 2–5 6–7',
  coachingNotes:'Use controlled, test-standard repetitions. Complete set 1 continuously and stop at 20; stop rather than pause in-set, grind, or reach technical failure. Rest 3 minutes after set 1, then 90–120 seconds between sets 2–5. Complete the four exact 10-repetition back-off sets without adding repetitions. Do not repeat the two-minute diagnostic, add a maximal set, or add bonus push-ups. Future first-set progression remains coach-directed after clean responses at no more than RPE 8.'
 });
 delete pushups.notesPrompt;
 return snapshot;
}`);

evaluate(`globalThis.frozenV1530Strength1Snapshot=()=>{
 const snapshot=frozenV1531Strength1Snapshot();
 const overheadPress=snapshot.exercises.find(exercise=>exercise.id==='overheadPress');
 const lateralRaise=snapshot.exercises.find(exercise=>exercise.id==='lateralRaise');
 const preacherCurl=snapshot.exercises.find(exercise=>exercise.id==='preacherCurl');
 Object.assign(overheadPress,{
  prescription:'30 lb per hand for 3 × 8',targetRpe:'7–8',
  coachingNotes:'Hand-release push-ups remain the AFT-priority first movement. Use controlled, technically clean, submaximal repetitions. Do not add make-up repetitions, grind, or train to failure. Hold 30 lb per hand for confirmation before any later repetition or load progression.'
 });
 delete overheadPress.adherenceTarget;
 Object.assign(lateralRaise,{
  prescription:'Next smallest comparable increment above 33 lb displayed per side on the same pain-free cable setup (approximately 44 lb if applicable) for 2 × 12–15',targetRpe:'7–8',
  coachingNotes:'Use the next smallest comparable increment above 33 lb displayed per side only on the same pain-free cable setup. Approximately 44 lb is setup-specific guidance, not a universal target. Maintain pain-free technique.'
 });
 delete lateralRaise.adherenceTarget;
 delete lateralRaise.targetLoad;
 delete lateralRaise.targetLoadVariation;
 Object.assign(preacherCurl,{
  prescription:'30 lb total on the same EZ-bar setup, or the next smallest comparable load below 40 lb if 30 lb is unavailable, for 2 × 10–15',targetRpe:'7–9',
  coachingNotes:'Use 30 lb total on the same EZ-bar setup when available; otherwise use the next smallest comparable load below 40 lb. Other variations are not directly load-comparable. Use controlled full repetitions and return to 40 lb only after a future coach-directed progression.'
 });
 delete preacherCurl.adherenceTarget;
 return snapshot;
}`);

evaluate(`globalThis.frozenV1530Strength2Snapshot=()=>{
 const snapshot=snapshotSession(SESSIONS.strengthHeavyCarry);
 const deadlift=snapshot.exercises.find(exercise=>exercise.id==='deadlift');
 Object.assign(deadlift,{
  prescription:'205 lb total for 3 × 5',targetLoad:205,targetRpe:'6–8',
  coachingNotes:'Use the trap/hex bar when available. Hold 205 lb for confirmation before any later coach-directed increase. Keep every repetition technically clean and do not grind. Record the actual bar weight and plate weight per side; use another listed variation when equipment requires it. Future progression remains coach-directed and performance-based.'
 });
 delete deadlift.adherenceTarget;
 return snapshot;
}`);

evaluate(`globalThis.frozenV1530Strength3Snapshot=()=>{
 const snapshot=snapshotSession(SESSIONS.strengthLowerSdc);
 snapshot.exercises=snapshot.exercises.filter(e=>e.id!=='reversePecDeckRearDeltFly')
  .map(e=>JSON.parse(JSON.stringify(v1532Isolation[e.id]||e)));
 const hammerCurl=snapshot.exercises.find(exercise=>exercise.id==='hammerCurl');
 Object.assign(hammerCurl,{
  prescription:'Next smallest comparable dumbbell increment above 25 lb per hand (expected 30 lb per hand if available) for 2 × 10–12',targetRpe:'7–9',
  coachingNotes:'Use the next increment only for the same dumbbell variation. Keep repetitions controlled and hold the new load for confirmation. Do not transfer 30 lb per hand to the rope-cable variation.'
 });
 delete hammerCurl.adherenceTarget;
 return snapshot;
}`);

evaluate(`globalThis.frozenV1528Strength1Snapshot=()=>{
 const snapshot=frozenV1530Strength1Snapshot();
 const machinePressIndex=snapshot.exercises.findIndex(exercise=>exercise.id==='machineChestPress');
 snapshot.exercises.splice(machinePressIndex,1,clone(LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='chestFly')));
 const preacherIndex=snapshot.exercises.findIndex(exercise=>exercise.id==='preacherCurl');
 snapshot.exercises.splice(preacherIndex,1,clone(LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='preacherCurl')));
 snapshot.exercises.push(clone(LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='tricepsPressdown')));
 return snapshot;
}`);

evaluate(`globalThis.frozenV1529Strength1Snapshot=()=>{
 const snapshot=frozenV1530Strength1Snapshot();
 const machinePress=snapshot.exercises.find(exercise=>exercise.id==='machineChestPress');
 Object.assign(machinePress,{
  prescription:'2 × 10–12 at RPE 6–7 on a conservative setup-specific starting load',
  targetRpe:'6–7',
  coachingNotes:'Choose a conservative starting load on the actual chest-press machine that meets RPE 6–7; no numeric load is prescribed or transferable from dumbbell bench or pec deck. Record the machine and seat or handle setup in the existing notes. Use a controlled pain-free range and stop before grinding or technical failure. This replaces pec deck; do not perform both. Hold the initial dose for two completed exposures with a normal next-day and next-primary-push-up response before any later coach-directed progression.'
 });
 delete machinePress.targetLoad;
 delete machinePress.targetLoadVariation;
 return snapshot;
}`);

evaluate(`globalThis.frozenV1528Strength2Snapshot=()=>{
 const snapshot=frozenV1530Strength2Snapshot();
 snapshot.exercises=snapshot.exercises.filter(exercise=>exercise.id!=='seatedLegCurl');
 const pressIndex=snapshot.exercises.findIndex(exercise=>exercise.id==='horizontalPress');
 const carryIndex=snapshot.exercises.findIndex(exercise=>exercise.id==='loadedCarry');
 snapshot.exercises.splice(pressIndex,1,clone(LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='horizontalPress')));
 snapshot.exercises.splice(carryIndex,1,{
  id:'loadedCarry',name:'Farmer carry',prescription:'45 lb per hand for 4 trips of approximately 40 yd',
  type:'carry',unit:'lb per hand',sets:4,targetRpe:'6–8',
  variations:['Farmer carry','Heavy static hold','Suitcase carry'],defaultVariation:'Farmer carry',
  coachingNotes:'Aim for approximately 40 yd per trip. Keep 45 lb per hand as the primary loaded-carry and grip exposure. Do not progress load, distance, or trips.'
 });
 return snapshot;
}`);

evaluate(`globalThis.frozenV1528Strength3Snapshot=()=>{
 const snapshot=frozenV1530Strength3Snapshot();
 const assistedDipIndex=snapshot.exercises.findIndex(exercise=>exercise.id==='assistedDip');
 snapshot.exercises.splice(assistedDipIndex,1,{
  id:'overheadTricepsExtension',name:'Overhead cable triceps extension',
  prescription:'Next smallest comparable increment above 110 lb displayed on the same confirmed rope/cable setup (approximately 121 lb displayed if it uses 11-lb increments) for 2 × 10–12',
  type:'weighted',unit:'lb total',sets:2,targetRpe:'7–9',
  variations:['Rope overhead cable extension','Single-arm overhead cable extension','Other equivalent cable variation'],
  defaultVariation:'Rope overhead cable extension',
  variationUnits:{'Rope overhead cable extension':'lb total','Single-arm overhead cable extension':'lb per side','Other equivalent cable variation':'lb total'},
  group:'armSuperset',optional:true,
  coachingNotes:'Use the next increment above 110 lb only on the same confirmed rope, cable, pulley, and machine setup. Approximately 121 lb is setup-specific guidance, not a transferable load. Maintain a pain-free shoulder position and controlled stretch, and hold the new increment for confirmation before any later progression.'
 });
 return snapshot;
}`);

assert.equal(evaluate('PROGRAM.name'),'AFT Foundation Block 1');
assert.equal(evaluate('PROGRAM.version'),'1.5.33');
assert.equal(evaluate('PROGRAM.effectiveDate'),'2026-12-30');
assert.equal(evaluate('PROGRAM.currentRunStage'),null,'the strength-only AFT program has no active run stage');
assert.equal(evaluate('currentProgramMeta().runStage'),null,'program metadata preserves an absent run stage without coercion');
const activeRotation=['strengthUpperAft','strengthHeavyCarry','strengthLowerSdc'];
assert.deepEqual(JSON.parse(evaluate('JSON.stringify(ROTATION)')),activeRotation,'the active rotation uses exactly the three coach-directed strength sessions in order');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(ROTATION.map(key=>SESSIONS[key].key))`)),activeRotation);
assert.equal(evaluate(`ROTATION.every(key=>SESSIONS[key].sessionType==='primary'&&SESSIONS[key].advancesPrimaryRotation===true&&SESSIONS[key].optional===false)`),true,'every active rotation container is explicitly primary, advancing, and nonoptional');
assert.equal(evaluate(`['day1','day2','day3','day4','day1IllnessRecovery','runStageA','aerobicBase','runStageB'].some(key=>key in SESSIONS)`),false,'retired session keys are absent from active definitions');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(Object.keys(LEGACY_SESSIONS).sort())`)),['aerobicBase','day1','day2','day3','day4','runStageA','runStageB'],'legacy Day 1–Day 4 and the retired v1.5.10 sessions remain available only for history compatibility');
assert.equal(evaluate(`['runStageA','aerobicBase','runStageB'].every(key=>ALL_SESSIONS[key]===LEGACY_SESSIONS[key])`),true,'retired sessions remain available through merged historical lookup');

assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(SESSIONS.strengthUpperAft.exercises.map(exercise=>exercise.id))`)),[
 'handReleasePushups','verticalPull','overheadPress','chestSupportedRow','lateralRaise','reversePecDeckRearDeltFly','machineChestPress','trunkStability','preacherCurl'
]);
assert.equal(evaluate(`SESSIONS.strengthUpperAft.targetDuration`),'Approximately 60–75 minutes');
assert.equal(evaluate(`SESSIONS.strengthUpperAft.targetSessionRpe`),'6–7');
assert.equal(evaluate(`SESSIONS.strengthUpperAft.exercises.some(exercise=>['cardio','interval','run'].includes(exercise.type))`),false,'Strength 1 has no cardio or run');
const activeStrength1Pushups=`SESSIONS.strengthUpperAft.exercises.find(exercise=>exercise.id==='handReleasePushups')`;
assert.equal(evaluate(`${activeStrength1Pushups}.prescription`),'Set 1: 20 continuous reps; Sets 2–5: 10 reps');
assert.equal(evaluate(`${activeStrength1Pushups}.sets`),5);
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength1Pushups}.prescribedReps)`)),[20,10,10,10,10]);
assert.equal(evaluate(`${activeStrength1Pushups}.diagnosticRepSets`),undefined,'the consumed diagnostic is absent from the active definition');
assert.equal(evaluate(`${activeStrength1Pushups}.targetRpe`),'Set 1 ≤8; sets 2–5 6–7');
assert.equal(evaluate(`${activeStrength1Pushups}.notesPrompt`),'___ straight, set 1 RPE ___/10, stopped because ___');
assert.match(evaluate(`${activeStrength1Pushups}.coachingNotes`),/consecutive test-standard repetitions.*full arm extension.*steady rhythm.*Stop at 20.*RPE 8.*first need to rest.*form loss.*pain/i);
assert.match(evaluate(`${activeStrength1Pushups}.coachingNotes`),/Do not rest at the top or on the floor.*grind.*add repetitions.*routine max tests.*Rest 3 minutes.*90–120 seconds.*four exact 10-repetition sets/i);
assert.match(evaluate(`${activeStrength1Pushups}.coachingNotes`),/Only the coach may change the opener.*normal recovery.*RPE ≤7.*consider \+2.*at 8 repeat.*at 9\+.*hold or reduce.*Never exceed.*20-repetition cap/i);
assert.match(evaluate(`${activeStrength1Pushups}.coachingNotes`),/review steps 22, 24, 26, 28, and 30 are inactive.*No diagnostic is active.*separately directed diagnostic may replace set 1 later/i);
assert.equal(evaluate(`${activeStrength1Pushups}.nextTarget`),undefined,'coach review does not create an automatic next target');
assert.equal(evaluate(`${activeStrength1Pushups}.progression`),undefined,'coach review does not create automatic progression metadata');
assert.equal(evaluate(`SESSIONS.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='handReleasePushups').notesPrompt`),undefined,'Strength 2 does not receive the long-set notes cue');
assert.equal(evaluate(`SESSIONS.strengthLowerSdc.exercises.find(exercise=>exercise.id==='handReleasePushups').notesPrompt`),undefined,'Strength 3 does not receive the long-set notes cue');
assert.equal(evaluate(`SESSIONS.skillMicrodose.exercises.find(exercise=>exercise.id==='handReleasePushups').notesPrompt`),undefined,'the original skill template does not receive the long-set notes cue');
assert.equal(evaluate(`SESSIONS.hrpuVolumeMicrodose.exercises.find(exercise=>exercise.id==='handReleasePushups').notesPrompt`),undefined,'the volume template does not receive the long-set notes cue');
const activeStrength1Pulldown=`SESSIONS.strengthUpperAft.exercises.find(exercise=>exercise.id==='verticalPull')`;
assert.equal(evaluate(`${activeStrength1Pulldown}.prescription`),'Machine lat pulldown: 110 lb displayed on the same machine for 3 × 8–10; seated lat pulldown: 198 lb displayed on its own prior setup for 3 × 8–10');
assert.equal(evaluate(`${activeStrength1Pulldown}.sets`),3);
assert.equal(evaluate(`${activeStrength1Pulldown}.targetRpe`),'6–8');
assert.equal(evaluate(`${activeStrength1Pulldown}.targetLoad`),undefined,'the setup-specific pulldown cue is not a universal load target');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength1Pulldown}.variations)`)),['Machine lat pulldown','Seated lat pulldown','Modified standing lat pulldown','Assisted pull-up','Band-assisted pull-up']);
assert.equal(evaluate(`${activeStrength1Pulldown}.defaultVariation`),'Machine lat pulldown');
assert.match(evaluate(`${activeStrength1Pulldown}.coachingNotes`),/110 lb displayed only on the same confirmed machine-lat-pulldown setup.*198 lb displayed only on that setup.*cap every set at 10.*Never transfer displayed loads or previous-result history/);
const activeStrength1Press=`SESSIONS.strengthUpperAft.exercises.find(exercise=>exercise.id==='overheadPress')`;
assert.equal(evaluate(`SESSIONS.strengthUpperAft.exercises.findIndex(exercise=>exercise.id==='overheadPress')`),2,'the press remains third after HRPU and pulldowns');
assert.equal(evaluate(`${activeStrength1Press}.prescription`),'30 lb per hand for 3 × 9');
assert.equal(evaluate(`${activeStrength1Press}.unit`),'lb per hand');
assert.equal(evaluate(`${activeStrength1Press}.sets`),3);
assert.equal(evaluate(`${activeStrength1Press}.targetLoad`),30);
assert.equal(evaluate(`${activeStrength1Press}.targetLoadVariation`),'Seated dumbbell press');
assert.equal(evaluate(`${activeStrength1Press}.targetRpe`),'7–8');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength1Press}.adherenceTarget)`)),{kind:'reps',sets:3,minReps:9,maxReps:9});
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength1Press}.variations)`)),['Seated dumbbell press','Standing dumbbell press','Machine shoulder press']);
assert.equal(evaluate(`${activeStrength1Press}.defaultVariation`),'Seated dumbbell press');
assert.match(evaluate(`${activeStrength1Press}.coachingNotes`),/Keep hand-release push-ups first.*three sets of 9 controlled repetitions.*no grinding or back arch/i);
assert.match(evaluate(`${activeStrength1Press}.coachingNotes`),/Stop at 8 if needed.*record the actual repetitions.*do not add make-up repetitions or extra sets/i);
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Press},{type:'weighted',variation:'Seated dumbbell press',load:'30',sets:'3',reps:'8, 9, 9',completed:true})`),'below_target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Press},{type:'weighted',variation:'Seated dumbbell press',load:'30',sets:'3',reps:'9, 9, 9',completed:true})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Press},{type:'weighted',variation:'Seated dumbbell press',load:'30',sets:'3',reps:'10, 9, 9',completed:true})`),'modified');
const activeStrength1Row=`SESSIONS.strengthUpperAft.exercises.find(exercise=>exercise.id==='chestSupportedRow')`;
assert.equal(evaluate(`${activeStrength1Row}.prescription`),'Next smallest comparable increment above 110 lb displayed on the same confirmed machine/setup (approximately 121 lb displayed if it uses 11-lb increments) for 3 × 8–10');
assert.equal(evaluate(`${activeStrength1Row}.sets`),3);
assert.equal(evaluate(`${activeStrength1Row}.targetRpe`),'7–8');
assert.equal(evaluate(`${activeStrength1Row}.targetLoad`),undefined,'the setup-specific row cue is not a universal load target');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength1Row}.variations)`)),['Dumbbell row','Machine row','T-bar row']);
assert.equal(evaluate(`${activeStrength1Row}.defaultVariation`),'Machine row');
assert.match(evaluate(`${activeStrength1Row}.coachingNotes`),/next increment above 110 lb only on the same confirmed machine and setup.*121 lb.*not a transferable load.*Hold the new increment for confirmation/);
const activeStrength1LateralRaise=`SESSIONS.strengthUpperAft.exercises.find(exercise=>exercise.id==='lateralRaise')`;
assert.equal(evaluate(`${activeStrength1LateralRaise}.prescription`),'44 lb displayed per side on the same pain-free cable setup for 3 × 15–18');
assert.equal(evaluate(`${activeStrength1LateralRaise}.targetLoad`),44);
assert.equal(evaluate(`${activeStrength1LateralRaise}.targetLoadVariation`),'Cable lateral raise');
assert.equal(evaluate(`${activeStrength1LateralRaise}.targetRpe`),'Sets 1–2 7–8; set 3 8–9');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength1LateralRaise}.adherenceTarget)`)),{kind:'reps',sets:3,minReps:15,maxReps:18});
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1LateralRaise},{type:'weighted',variation:'Cable lateral raise',load:'44',sets:'3',reps:'14, 15, 15',completed:true})`),'below_target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1LateralRaise},{type:'weighted',variation:'Cable lateral raise',load:'44',sets:'3',reps:'15, 18, 18',completed:true})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1LateralRaise},{type:'weighted',variation:'Cable lateral raise',load:'44',sets:'3',reps:'19, 18, 18',completed:true})`),'modified');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1LateralRaise},{type:'weighted',variation:'Dumbbell lateral raise',load:'44',sets:'3',reps:'15, 18, 18',completed:true})`),'modified','a different lateral-raise setup is not comparable with the cable target');
assert.match(evaluate(`${activeStrength1LateralRaise}.coachingNotes`),/same pain-free cable setup.*cap each set at 18.*do not swing, shrug, or force repetitions.*Stop for shoulder discomfort.*do not transfer this load/i);
const activeStrength1MachinePress=`SESSIONS.strengthUpperAft.exercises.find(exercise=>exercise.id==='machineChestPress')`;
assert.equal(evaluate(`${activeStrength1MachinePress}.name`),'Machine chest press');
assert.equal(evaluate(`${activeStrength1MachinePress}.prescription`),'132 lb displayed on the same chest-press machine and setup for 2 × 10–12');
assert.equal(evaluate(`${activeStrength1MachinePress}.targetLoad`),132);
assert.equal(evaluate(`${activeStrength1MachinePress}.targetLoadVariation`),'Chest-press machine');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength1MachinePress}.adherenceTarget)`)),{kind:'reps',sets:2,minReps:10,maxReps:12});
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1MachinePress},{type:'weighted',variation:'Chest-press machine',load:'132',sets:'2',reps:'10, 12',completed:true})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1MachinePress},{type:'weighted',variation:'Chest-press machine',load:'121',sets:'2',reps:'10, 12',completed:true})`),'modified','a lower same-machine load is Modified');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1MachinePress},{type:'weighted',variation:'Chest-press machine',load:'143',sets:'2',reps:'10, 12',completed:true})`),'modified','a higher same-machine load is Modified');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1MachinePress},{type:'weighted',variation:'Other chest press',load:'132',sets:'2',reps:'10, 12',completed:true})`),'modified','the numeric target applies only to the prescribed machine variation');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1MachinePress},{type:'weighted',variation:'Chest-press machine',load:'132',sets:'2',reps:'13, 12',completed:true})`),'modified','the definition-local 12-rep cap remains enforced');
const lighterActiveMachinePress=JSON.parse(evaluate(`JSON.stringify(prescriptionAdherenceDetail(${activeStrength1MachinePress},{type:'weighted',variation:'Chest-press machine',load:'121',sets:'2',reps:'10, 12',completed:true}))`));
const heavierActiveMachinePress=JSON.parse(evaluate(`JSON.stringify(prescriptionAdherenceDetail(${activeStrength1MachinePress},{type:'weighted',variation:'Chest-press machine',load:'143',sets:'2',reps:'10, 12',completed:true}))`));
const substitutedActiveMachinePress=JSON.parse(evaluate(`JSON.stringify(prescriptionAdherenceDetail(${activeStrength1MachinePress},{type:'weighted',variation:'Other chest press',load:'132',sets:'2',reps:'10, 12',completed:true}))`));
assert.ok(lighterActiveMachinePress.reasons.some(reason=>reason.code==='load_below_target'&&reason.actual===121&&reason.expected===132&&reason.loadUnit==='lb displayed'));
assert.ok(heavierActiveMachinePress.reasons.some(reason=>reason.code==='load_above_target'&&reason.actual===143&&reason.expected===132&&reason.loadUnit==='lb displayed'));
assert.ok(substitutedActiveMachinePress.reasons.some(reason=>reason.code==='exercise_substituted'&&reason.expected==='Chest-press machine'&&reason.actual==='Other chest press'));
assert.match(evaluate(`${activeStrength1MachinePress}.coachingNotes`),/132 lb displayed only on the exact chest-press machine, seat, and handle setup.*two completed same-setup exposures.*different equipment.*do not transfer 132 lb.*replaces pec deck.*do not perform both/i);
assert.equal(evaluate(`SESSIONS.strengthUpperAft.exercises.find(exercise=>exercise.id==='trunkStability').prescription`),'3 × 10 each side');
const activeStrength1PreacherCurl=`SESSIONS.strengthUpperAft.exercises.find(exercise=>exercise.id==='preacherCurl')`;
assert.equal(evaluate(`${activeStrength1PreacherCurl}.prescription`),'30 lb total on the same EZ-bar setup for 3 × 12–15');
assert.equal(evaluate(`${activeStrength1PreacherCurl}.targetRpe`),'Sets 1–2 7–8; set 3 8–9');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength1PreacherCurl}.adherenceTarget)`)),{kind:'reps',sets:3,minReps:12,maxReps:15});
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1PreacherCurl},{type:'weighted',variation:'EZ-bar preacher curl',load:'30',sets:'3',reps:'11, 12, 12',completed:true})`),'below_target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1PreacherCurl},{type:'weighted',variation:'EZ-bar preacher curl',load:'30',sets:'3',reps:'12, 15, 15',completed:true})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1PreacherCurl},{type:'weighted',variation:'EZ-bar preacher curl',load:'30',sets:'3',reps:'16, 15, 15',completed:true})`),'modified');
assert.match(evaluate(`${activeStrength1PreacherCurl}.coachingNotes`),/next smallest comparable load below 40 lb.*do not prescribe or jump to 40 lb.*cap each set at 15.*stop for elbow pain or form loss/i);
assert.equal(evaluate(`SESSIONS.strengthUpperAft.exercises.find(exercise=>exercise.id==='preacherCurl').group`),undefined,'a lone active curl no longer renders as a superset');
assert.equal(evaluate(`SESSIONS.strengthUpperAft.exercises.some(exercise=>['chestFly','tricepsPressdown'].includes(exercise.id))`),false,'retired active fly and pressdown work remain historical only');

assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(LEGACY_SESSIONS.runStageA.exercises.map(exercise=>exercise.id))`)),['runWalkIntervals']);
assert.equal(evaluate(`LEGACY_SESSIONS.runStageA.targetSessionRpe`),'4–5');
assert.equal(evaluate(`LEGACY_SESSIONS.runStageA.exercises[0].runStage`),4);
assert.equal(evaluate(`LEGACY_SESSIONS.runStageA.exercises[0].targetRpe`),'4–5');
assert.match(evaluate(`LEGACY_SESSIONS.runStageA.exercises[0].coachingNotes`),/full-sentence talk test.*5\.4–5\.5 mph or slower.*Do not chase distance or calculated pace.*Reduce running speed first rather than exceed RPE 5/);
assert.match(evaluate(`LEGACY_SESSIONS.runStageA.exercises[0].coachingNotes`),/more than the programmed 1:00 walk.*safety modification.*does not satisfy a future progression gate/);
assert.match(evaluate(`LEGACY_SESSIONS.runStageA.exercises[0].coachingNotes`),/dedicated running shoes.*pain exceeds 1\/10.*following morning.*24 hours/);

assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(SESSIONS.strengthHeavyCarry.exercises.map(exercise=>exercise.id))`)),[
 'deadlift','handReleasePushups','squatOrLegPress','seatedLegCurl','horizontalPress','seatedRow','loadedCarry','plank'
]);
assert.equal(evaluate(`SESSIONS.strengthHeavyCarry.targetDuration`),'Approximately 60–70 minutes');
const activeStrength2='SESSIONS.strengthHeavyCarry.exercises';
assert.equal(evaluate(`${activeStrength2}.find(exercise=>exercise.id==='deadlift').prescription`),'210 lb total for 3 × 5');
assert.equal(evaluate(`${activeStrength2}.find(exercise=>exercise.id==='deadlift').targetLoad`),210);
assert.equal(evaluate(`${activeStrength2}.find(exercise=>exercise.id==='deadlift').targetLoadVariation`),'Trap / hex bar');
assert.equal(evaluate(`${activeStrength2}.find(exercise=>exercise.id==='deadlift').targetRpe`),'7–8');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength2}.find(exercise=>exercise.id==='deadlift').adherenceTarget)`)),{kind:'reps',sets:3,minReps:5,maxReps:5});
assert.equal(evaluate(`${activeStrength2}.find(exercise=>exercise.id==='deadlift').defaultVariation`),'Trap / hex bar');
assert.match(evaluate(`${activeStrength2}.find(exercise=>exercise.id==='deadlift').coachingNotes`),/210 lb total only on the trap\/hex bar.*actual bar weight and plates per side.*Use 205 lb.*Never round up.*log the actual fallback work rather than treating 205 as 210.*grip, bracing, or technique deteriorates.*do not grind/i);
assert.equal(evaluate(`prescriptionAdherence(${activeStrength2}.find(exercise=>exercise.id==='deadlift'),{type:'weighted',variation:'Trap / hex bar',load:'82.5',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5',completed:true})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength2}.find(exercise=>exercise.id==='deadlift'),{type:'weighted',variation:'Trap / hex bar',load:'80',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5',completed:true})`),'modified','the authorized 205-lb fallback is logged honestly rather than graded as 210');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength2}.find(exercise=>exercise.id==='deadlift'),{type:'weighted',variation:'Trap / hex bar',load:'82.5',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'6, 5, 5',completed:true})`),'modified','the five-repetition cap remains enforced');
const activeStrength2Pushups=`${activeStrength2}.find(exercise=>exercise.id==='handReleasePushups')`;
assert.equal(evaluate(`${activeStrength2Pushups}.prescription`),'3 × 8');
assert.equal(evaluate(`${activeStrength2Pushups}.sets`),3);
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength2Pushups}.prescribedReps)`)),[8,8,8]);
assert.equal(evaluate(`${activeStrength2Pushups}.targetRpe`),'5–6');
assert.equal(evaluate(`${activeStrength2Pushups}.coachingNotes`),'Use three equal, test-standard, technically clean sets of 8 with 90–120 seconds rest. Stop rather than pause in-set, grind, or add repetitions. This is the smaller middle weekly exposure after Strength 1\'s continuous-set priority work.');
const activeStrength2LegPress=`${activeStrength2}.find(exercise=>exercise.id==='squatOrLegPress')`;
assert.equal(evaluate(`${activeStrength2LegPress}.prescription`),'170.5 lb displayed on the same exact seated leg-press machine/setup for 3 × 8–10');
assert.equal(evaluate(`${activeStrength2LegPress}.targetLoad`),170.5);
assert.equal(evaluate(`${activeStrength2LegPress}.targetLoadVariation`),'Seated leg press');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength2LegPress}.adherenceTarget)`)),{kind:'reps',sets:3,minReps:8,maxReps:10},'the active definition opts into a per-set upper bound without changing generic historical range behavior');
assert.equal(evaluate(`${activeStrength2LegPress}.defaultVariation`),'Seated leg press');
assert.equal(evaluate(`${activeStrength2LegPress}.targetRpe`),'7');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength2LegPress}.variations)`)),[
 'Seated leg press','Leg press','Lying leg press','Upright leg press','Plate-loaded leg press','Selectorized leg press','Other leg press'
]);
assert.equal(evaluate(`variationIdFor('Seated leg press')`),'seatedLegPress');
assert.equal(evaluate(`PLATE_ONLY_VARIATIONS.has('Seated leg press')`),false,'the seated displayed-load branch never receives the plate-only calculator');
assert.equal(evaluate(`PLATE_ONLY_VARIATION_IDS.has('seatedLegPress')`),false,'the seated stable identity remains outside plate-only formatting');
assert.match(evaluate(`${activeStrength2LegPress}.coachingNotes`),/Use 170\.5 lb displayed only on the same exact seated leg-press machine and setup.*3 sets of 8–10.*target RPE 7.*Cap every set at 10.*hold 170\.5 lb for confirmation.*Do not increase again or transfer the displayed value.*Future progression remains coach-directed/i);
const exactSeatedLegPressResult=`{type:'weighted',completed:true,variation:'Seated leg press',variationId:'seatedLegPress',load:'170.5',loadMode:'',barWeight:'',sets:'3',reps:'8, 8, 8',rpe:'7'}`;
assert.equal(evaluate(`prescriptionAdherence(${activeStrength2LegPress},${exactSeatedLegPressResult})`),'met','the exact seated-machine result meets the new setup-specific target');
[
 ['Leg press','unspecifiedLegPress'],['Lying leg press','lyingLegPress'],['Upright leg press','uprightLegPress'],
 ['Plate-loaded leg press','plateLoadedLegPress'],['Selectorized leg press','selectorizedLegPress'],['Other leg press','otherLegPress']
].forEach(([variation,variationId])=>{
 assert.equal(evaluate(`prescriptionAdherence(${activeStrength2LegPress},{type:'weighted',completed:true,variation:${JSON.stringify(variation)},variationId:${JSON.stringify(variationId)},load:'170.5',loadMode:'',barWeight:'',sets:'3',reps:'8, 8, 8',rpe:'7'})`),'modified',`${variation} remains non-comparable with the seated target`);
});
const activeStrength2LegCurl=`${activeStrength2}.find(exercise=>exercise.id==='seatedLegCurl')`;
assert.equal(evaluate(`${activeStrength2}.findIndex(exercise=>exercise.id==='seatedLegCurl')`),3,'the optional leg curl sits after leg press and before bench press');
assert.equal(evaluate(`${activeStrength2LegCurl}.targetLoad`),77);
assert.equal(evaluate(`${activeStrength2LegCurl}.targetLoadVariation`),'Seated leg curl');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength2LegCurl}.prescribedReps)`)),[8,8]);
assert.equal(evaluate(`${activeStrength2LegCurl}.optional`),true);
assert.equal(evaluate(`prescriptionAdherence(${activeStrength2LegCurl},{type:'weighted',variation:'Seated leg curl',variationId:'seatedLegCurl',unit:'lb displayed',load:'77',sets:'2',reps:'8, 8',completed:true})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength2LegCurl},{type:'weighted',variation:'Lying leg curl',variationId:'lyingLegCurl',unit:'lb displayed',load:'77',sets:'2',reps:'8, 8',completed:true})`),'modified','another leg-curl setup is not load-comparable');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(weightedVariationTransition('Seated leg curl','Lying leg curl',{load:'77'}, {}, []))`)),{load:'',loadMode:'',barWeight:'',cleared:true,preservedTotal:null});
assert.equal(evaluate(`SESSIONS.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='horizontalPress').targetLoad`),45);
assert.equal(evaluate(`${activeStrength2}.find(exercise=>exercise.id==='seatedRow').prescription`),'Next smallest comparable increment above 154 lb displayed on the same cable setup (approximately 165 lb displayed if it uses 11-lb increments) for 3 × 8–10');
assert.equal(evaluate(`${activeStrength2}.find(exercise=>exercise.id==='seatedRow').targetLoad`),165);
assert.equal(evaluate(`${activeStrength2}.find(exercise=>exercise.id==='seatedRow').targetLoadVariation`),'Seated cable row');
assert.equal(evaluate(`${activeStrength2}.find(exercise=>exercise.id==='seatedRow').targetRpe`),'6–8');
assert.match(evaluate(`${activeStrength2}.find(exercise=>exercise.id==='seatedRow').coachingNotes`),/above 154 lb only on the same confirmed seated cable-row setup.*165 lb.*not a universal target.*Hold the new increment for confirmation/);
const activeStrength2Carry=`SESSIONS.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='loadedCarry')`;
assert.equal(evaluate(`${activeStrength2Carry}.prescription`),'50 lb per hand for exactly 2 trips of approximately 40 yd');
assert.equal(evaluate(`${activeStrength2Carry}.type`),'carry');
assert.equal(evaluate(`${activeStrength2Carry}.unit`),'lb per hand');
assert.equal(evaluate(`${activeStrength2Carry}.sets`),2);
assert.equal(evaluate(`${activeStrength2Carry}.maxTrips`),2);
assert.equal(evaluate(`${activeStrength2Carry}.targetRpe`),'6–7');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength2Carry}.variations)`)),['Farmer carry','Heavy static hold','Suitcase carry']);
assert.equal(evaluate(`${activeStrength2Carry}.defaultVariation`),'Farmer carry');
assert.match(evaluate(`${activeStrength2Carry}.coachingNotes`),/exactly two trips.*90–120 seconds.*Do not add trips, distance, or load automatically/i);
assert.equal(evaluate(`prescriptionAdherence(${activeStrength2Carry},{type:'carry',variation:'Farmer carry',load:'50',sets:'2',distance:'40',rpe:'6',completed:true})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength2Carry},{type:'carry',variation:'Farmer carry',load:'50',sets:'1',distance:'40',rpe:'6',completed:true})`),'partial');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength2Carry},{type:'carry',variation:'Farmer carry',load:'50',sets:'3',distance:'40',rpe:'6',completed:true})`),'modified','an extra third trip is a modification only because this definition has an exact maximum');
const activeStrength2Plank=`SESSIONS.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='plank')`;
assert.equal(evaluate(`${activeStrength2Plank}.prescription`),'3 × 55 sec');
assert.equal(evaluate(`${activeStrength2Plank}.sets`),3);
assert.equal(evaluate(`${activeStrength2Plank}.targetRpe`),'6–8');
assert.equal(evaluate(`JSON.stringify(${activeStrength2Plank}.prescribedTimes)`),'["0:55","0:55","0:55"]');
assert.match(evaluate(`${activeStrength2Plank}.coachingNotes`),/clean position throughout.*stop a set rather than extending through lumbar compensation/);
assert.equal(evaluate(`SESSIONS.strengthHeavyCarry.exercises.some(exercise=>['runWalkIntervals','primaryRun','preacherCurl','tricepsPressdown'].includes(exercise.id))`),false,'Strength 2 has no post-lift run or arm accessories');

assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(LEGACY_SESSIONS.aerobicBase.exercises.map(exercise=>exercise.id))`)),['easyCardio','mobility']);
assert.equal(evaluate(`LEGACY_SESSIONS.aerobicBase.targetDuration`),'Approximately 25–40 minutes including optional mobility');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(LEGACY_SESSIONS.aerobicBase.exercises[0].modalities)`)),['Bike','Elliptical','Rower','Incline walk','Other']);
assert.equal(evaluate(`LEGACY_SESSIONS.aerobicBase.exercises[0].targetRpe`),'4–5');
assert.match(evaluate(`LEGACY_SESSIONS.aerobicBase.exercises[0].coachingNotes`),/steady, conversational low-impact aerobic work.*do not add make-up volume.*does not automatically convert to Run 3/);
assert.equal(evaluate(`LEGACY_SESSIONS.aerobicBase.exercises[1].optional`),true);
assert.equal(evaluate(`LEGACY_SESSIONS.aerobicBase.exercises[1].targetRpe`),'1–2');

assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(SESSIONS.strengthLowerSdc.exercises.map(exercise=>exercise.id))`)),[
 'romanianDeadlift','squatPattern','handReleasePushups','inclinePress','oneArmRow','singleLegStrength','standingCalfRaise','plank','hammerCurl','assistedDip'
]);
assert.equal(evaluate(`SESSIONS.strengthLowerSdc.key`),'strengthLowerSdc');
assert.equal(evaluate(`SESSIONS.strengthLowerSdc.label`),'Strength 3 — Lower / Full Body and Push Support');
assert.equal(evaluate(`SESSIONS.strengthLowerSdc.focus`),'Lower and full-body strength with low-fatigue hand-release-push-up support and front-plank work; no routine SDC conditioning.');
assert.equal(evaluate(`SESSIONS.strengthLowerSdc.targetDuration`),'Approximately 45–60 minutes');
assert.equal(evaluate(`SESSIONS.strengthLowerSdc.targetSessionRpe`),'6–8');
assert.equal(evaluate(`SESSIONS.strengthLowerSdc.sessionType`),'primary');
assert.equal(evaluate(`SESSIONS.strengthLowerSdc.advancesPrimaryRotation`),true);
assert.equal(evaluate(`SESSIONS.strengthLowerSdc.optional`),false);
const activeStrength3='SESSIONS.strengthLowerSdc.exercises';
const activeStrength3Rdl=`${activeStrength3}.find(exercise=>exercise.id==='romanianDeadlift')`;
assert.equal(evaluate(`${activeStrength3Rdl}.prescription`),'155 lb total for 2 × 8');
assert.equal(evaluate(`${activeStrength3Rdl}.type`),'weighted');
assert.equal(evaluate(`${activeStrength3Rdl}.unit`),'lb');
assert.equal(evaluate(`${activeStrength3Rdl}.sets`),2);
assert.equal(evaluate(`${activeStrength3Rdl}.targetLoad`),155);
assert.equal(evaluate(`${activeStrength3Rdl}.targetLoadVariation`),'Barbell');
assert.equal(evaluate(`${activeStrength3Rdl}.targetRpe`),'6–8');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength3Rdl}.variations)`)),['Barbell','Dumbbells','Smith machine']);
assert.equal(evaluate(`${activeStrength3Rdl}.defaultVariation`),'Barbell');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength3Rdl}.barWeights)`)),{'Barbell':45,'Smith machine':20});
assert.match(evaluate(`${activeStrength3Rdl}.coachingNotes`),/Hold 155 lb.*Use chalk first.*grip threatens hinge position or range of motion.*set 1 strapless.*straps may be used for set 2.*record strap use in the exercise notes.*Do not use mixed grip, grind, or progress the load yet/);
const activeStrength3Squat=`${activeStrength3}.find(exercise=>exercise.id==='squatPattern')`;
assert.equal(evaluate(`${activeStrength3Squat}.prescription`),'55 lb for 3 × 10');
assert.equal(evaluate(`${activeStrength3Squat}.sets`),3);
assert.equal(evaluate(`${activeStrength3Squat}.targetLoad`),55);
assert.equal(evaluate(`${activeStrength3Squat}.targetRpe`),'7–8');
assert.equal(evaluate(`${activeStrength3Squat}.coachingNotes`),'Hold the goblet-squat load and repetitions rather than adding lower-body volume so running quality remains protected.');
const activeStrength3Pushups=`${activeStrength3}.find(exercise=>exercise.id==='handReleasePushups')`;
assert.equal(evaluate(`${activeStrength3Pushups}.name`),'Hand-release push-ups');
assert.equal(evaluate(`${activeStrength3Pushups}.prescription`),'2 × 8');
assert.equal(evaluate(`${activeStrength3Pushups}.type`),'body');
assert.equal(evaluate(`${activeStrength3Pushups}.sets`),2);
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength3Pushups}.prescribedReps)`)),[8,8]);
assert.equal(evaluate(`${activeStrength3Pushups}.targetRpe`),'5–6');
assert.equal(evaluate(`${activeStrength3Pushups}.coachingNotes`),'Use two equal sets of 8 crisp, test-standard repetitions with 90–120 seconds rest. Stop rather than pause in-set, grind, or add repetitions. This is a low-fatigue technique and support exposure; only Strength 1\'s first set progresses continuous event-specific capacity.');
const activeStrength3Incline=`${activeStrength3}.find(exercise=>exercise.id==='inclinePress')`;
assert.equal(evaluate(`${activeStrength3Incline}.prescription`),'35 lb per hand for 3 × 10');
assert.equal(evaluate(`${activeStrength3Incline}.sets`),3);
assert.equal(evaluate(`${activeStrength3Incline}.targetLoad`),35);
assert.equal(evaluate(`${activeStrength3Incline}.targetLoadVariation`),'Incline dumbbell press');
assert.equal(evaluate(`${activeStrength3Incline}.targetRpe`),'7–8');
assert.match(evaluate(`${activeStrength3Incline}.coachingNotes`),/all three technically clean sets of 10.*later load increase.*normal rest.*stop before grinding or technical failure.*Do not add make-up repetitions/);
const activeStrength3Row=`${activeStrength3}.find(exercise=>exercise.id==='oneArmRow')`;
assert.equal(evaluate(`${activeStrength3Row}.prescription`),'50 lb for 3 × 10 each side');
assert.equal(evaluate(`${activeStrength3Row}.sets`),3);
assert.equal(evaluate(`${activeStrength3Row}.targetLoad`),50);
assert.equal(evaluate(`${activeStrength3Row}.targetLoadVariation`),'One-arm dumbbell row');
assert.equal(evaluate(`${activeStrength3Row}.targetRpe`),'6–8');
assert.match(evaluate(`${activeStrength3Row}.coachingNotes`),/confirmed 50 lb load.*both sides technically clean.*do not increase load yet/);
assert.equal(evaluate(`${activeStrength3}.find(exercise=>exercise.id==='singleLegStrength').defaultVariation`),'Body-weight split squat');
assert.match(evaluate(`${activeStrength3}.find(exercise=>exercise.id==='singleLegStrength').prescription`),/Body weight for 2 × 12 each leg.*3-second descent.*1-second pause/);
assert.equal(evaluate(`${activeStrength3}.find(exercise=>exercise.id==='singleLegStrength').sets`),2);
assert.equal(evaluate(`${activeStrength3}.find(exercise=>exercise.id==='singleLegStrength').targetRpe`),'5–7');
assert.match(evaluate(`${activeStrength3}.find(exercise=>exercise.id==='singleLegStrength').coachingNotes`),/3-second descent and 1-second pause.*tempo and quality progression only.*do not add external load or extra repetitions.*preserve running quality/);
const activeStrength3CalfRaise=`${activeStrength3}.find(exercise=>exercise.id==='standingCalfRaise')`;
assert.equal(evaluate(`${activeStrength3}.findIndex(exercise=>exercise.id==='standingCalfRaise')`),6,'the direct calf work follows split squats');
assert.equal(evaluate(`${activeStrength3}.findIndex(exercise=>exercise.id==='plank')`),7,'front plank follows the direct calf work');
assert.equal(evaluate(`${activeStrength3CalfRaise}.name`),'Supported standing calf raise');
assert.equal(evaluate(`${activeStrength3CalfRaise}.prescription`),'Body weight for 2 × 10 each side');
assert.equal(evaluate(`${activeStrength3CalfRaise}.type`),'weighted');
assert.equal(evaluate(`${activeStrength3CalfRaise}.unit`),'lb total');
assert.equal(evaluate(`${activeStrength3CalfRaise}.sets`),2);
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength3CalfRaise}.prescribedReps)`)),[10,10]);
assert.equal(evaluate(`${activeStrength3CalfRaise}.targetRpe`),'6');
assert.equal(evaluate(`${activeStrength3CalfRaise}.targetLoad`),undefined,'the first calf prescription is body weight and has no load target');
assert.equal(evaluate(`${activeStrength3CalfRaise}.optional`),undefined,'the calf movement remains in the required Strength 3 flow');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength3CalfRaise}.variations)`)),[
 'Supported single-leg calf raise','Supported bilateral calf raise','Standing calf-raise machine','Leg-press calf raise'
]);
assert.equal(evaluate(`${activeStrength3CalfRaise}.defaultVariation`),'Supported single-leg calf raise');
assert.match(evaluate(`${activeStrength3CalfRaise}.coachingNotes`),/body weight for two sets of 10 each side.*target RPE 6.*never above RPE 7.*light support only for balance.*controlled pain-free range.*lower slowly.*do not bounce/i);
assert.match(evaluate(`${activeStrength3CalfRaise}.coachingNotes`),/Hold this exact dose for two completed Strength 3 exposures.*Skip rather than make it up.*energy or illness symptoms.*week is compressed.*next scheduled run is hard or long.*calves or Achilles.*AFT is within 7–10 days/i);
assert.match(evaluate(`${activeStrength3CalfRaise}.coachingNotes`),/Stop for increasing pain above 1\/10.*focal Achilles or medial-tibial pain.*swelling.*altered gait.*ordinary walking or hopping.*next-morning soreness above 2\/10.*24–48 hours.*degraded next run/i);
assert.match(evaluate(`${activeStrength3CalfRaise}.coachingNotes`),/Do not add load, repetitions, sets, a second weekly exposure, seated calf raises, tibialis work, or plyometrics.*later coach-directed program version/i);
assert.equal(evaluate(`${activeStrength3}.some(exercise=>exercise.id==='gymConditioningCircuit')`),false,'routine SDC is removed only from the active Strength 3 definition');
const activeStrength3Plank=`${activeStrength3}.find(exercise=>exercise.id==='plank')`;
assert.equal(evaluate(`${activeStrength3Plank}.prescription`),'3 × 55 sec');
assert.equal(evaluate(`${activeStrength3Plank}.sets`),3);
assert.equal(evaluate(`${activeStrength3Plank}.targetRpe`),'6–8');
assert.equal(evaluate(`JSON.stringify(${activeStrength3Plank}.prescribedTimes)`),'["0:55","0:55","0:55"]');
assert.match(evaluate(`${activeStrength3Plank}.coachingNotes`),/clean position.*stop a set rather than extending through lumbar compensation/);
assert.equal(evaluate(`${activeStrength3}.some(exercise=>exercise.id==='sidePlank')`),false,'side plank is removed only from the active Strength 3 definition');
assert.equal(evaluate(`${activeStrength1Pushups}.prescribedReps[0]`),20,'the active Strength 1 first set has the exact coach-directed target');
assert.equal(evaluate(`[
 ...${activeStrength1Pushups}.prescribedReps,
 ...${activeStrength2Pushups}.prescribedReps,
 ...${activeStrength3Pushups}.prescribedReps
].filter(reps=>reps!=null).reduce((total,reps)=>total+reps,0)`),100,'the ordinary primary rotation has exactly 100 prescribed HRPU repetitions');
const activeStrength3HammerCurl=`${activeStrength3}.find(exercise=>exercise.id==='hammerCurl')`;
assert.equal(evaluate(`${activeStrength3HammerCurl}.prescription`),'30 lb per hand with dumbbells for 3 × 12–15');
assert.equal(evaluate(`${activeStrength3HammerCurl}.type`),'weighted');
assert.equal(evaluate(`${activeStrength3HammerCurl}.unit`),'lb per hand');
assert.equal(evaluate(`${activeStrength3HammerCurl}.sets`),3);
assert.equal(evaluate(`${activeStrength3HammerCurl}.targetLoad`),30);
assert.equal(evaluate(`${activeStrength3HammerCurl}.targetLoadVariation`),'Dumbbell hammer curl');
assert.equal(evaluate(`${activeStrength3HammerCurl}.targetRpe`),'Sets 1–2 7–8; set 3 8–9');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength3HammerCurl}.adherenceTarget)`)),{kind:'reps',sets:3,minReps:12,maxReps:15});
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength3HammerCurl}.variations)`)),['Dumbbell hammer curl','Rope cable hammer curl']);
assert.equal(evaluate(`${activeStrength3HammerCurl}.defaultVariation`),'Dumbbell hammer curl');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength3HammerCurl}.variationUnits)`)),{'Dumbbell hammer curl':'lb per hand','Rope cable hammer curl':'lb total'});
assert.equal(evaluate(`${activeStrength3HammerCurl}.group`),'armSuperset');
assert.equal(evaluate(`${activeStrength3HammerCurl}.optional`),true);
assert.match(evaluate(`${activeStrength3HammerCurl}.coachingNotes`),/30 lb per hand only for the dumbbell hammer-curl variation.*cap each set at 15.*elbows still.*stop for pain or swinging.*Do not convert or transfer this load to the rope-cable variation/i);
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3HammerCurl},{type:'weighted',variation:'Dumbbell hammer curl',load:'30',sets:'3',reps:'11, 12, 12',completed:true})`),'below_target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3HammerCurl},{type:'weighted',variation:'Dumbbell hammer curl',load:'30',sets:'3',reps:'12, 15, 15',completed:true})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3HammerCurl},{type:'weighted',variation:'Dumbbell hammer curl',load:'30',sets:'3',reps:'16, 15, 15',completed:true})`),'modified');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3HammerCurl},{type:'weighted',variation:'Rope cable hammer curl',load:'30',sets:'3',reps:'12, 15, 15',completed:true})`),'modified','the dumbbell target does not transfer to the rope-cable variation');
const activeStrength3Dip=`${activeStrength3}.find(exercise=>exercise.id==='assistedDip')`;
assert.equal(evaluate(`${activeStrength3Dip}.prescription`),'77 lb assistance on the same exact assisted-dip machine for 2 × 8');
assert.equal(evaluate(`${activeStrength3Dip}.unit`),'lb assistance');
assert.equal(evaluate(`${activeStrength3Dip}.targetLoad`),77);
assert.equal(evaluate(`${activeStrength3Dip}.targetLoadVariation`),'Assisted chest dip');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(${activeStrength3Dip}.prescribedReps)`)),[8,8]);
assert.equal(evaluate(`${activeStrength3Dip}.targetRpe`),'6–7');
assert.equal(evaluate(`${activeStrength3Dip}.optional`),true);
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3Dip},{type:'weighted',variation:'Assisted chest dip',variationId:'assistedChestDip',unit:'lb assistance',load:'77',sets:'2',reps:'8, 8',completed:true})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3Dip},{type:'weighted',variation:'Assisted chest dip',variationId:'assistedChestDip',unit:'lb assistance',load:'66',sets:'2',reps:'8, 8',completed:true})`),'modified');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3Dip},{type:'weighted',variation:'Assisted chest dip',variationId:'assistedChestDip',unit:'lb assistance',load:'88',sets:'2',reps:'8, 8',completed:true})`),'modified');
assert.match(evaluate(`adherenceDetailMarkup(${activeStrength3Dip},{type:'weighted',variation:'Assisted chest dip',variationId:'assistedChestDip',unit:'lb assistance',load:'66',sets:'2',reps:'8, 8',completed:true})`),/Assistance below target: 66 lb assistance completed vs 77 lb assistance prescribed \(less assistance makes the exercise harder\)/);
assert.equal(evaluate(`compactLoadResult(${activeStrength3Dip},{unit:'lb assistance',load:'77'})`),'77 lb assistance');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(weightedVariationTransition('Assisted chest dip','Other assisted-dip machine',{load:'77'}, {}, []))`)),{load:'',loadMode:'',barWeight:'',cleared:true,preservedTotal:null});
assert.match(evaluate(`${activeStrength3Dip}.coachingNotes`),/positive 77 lb assistance.*Less assistance makes the exercise harder.*never negative external weight.*body-weight-minus-assistance tonnage/i);

assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(LEGACY_SESSIONS.runStageB.exercises.map(exercise=>exercise.id))`)),['primaryRun','mobility']);
assert.equal(evaluate(`LEGACY_SESSIONS.runStageB.targetSessionRpe`),'5–6');
assert.equal(evaluate(`LEGACY_SESSIONS.runStageB.exercises[0].runStage`),4);
assert.match(evaluate(`LEGACY_SESSIONS.runStageB.exercises[0].coachingNotes`),/5\.7–5\.8 mph.*5\.9–6\.0 mph only if RPE remains at or below 5.*5\.5 mph or lower if RPE exceeds 6.*Duration and reserve take priority over pace/);
assert.match(evaluate(`LEGACY_SESSIONS.runStageB.exercises[0].coachingNotes`),/dedicated running shoes.*pain exceeds 1\/10.*following morning.*24 hours/);
assert.equal(evaluate(`exerciseIdentity(LEGACY_SESSIONS.runStageB.exercises[0])`),'runWalkIntervals','the raw primaryRun ID retains the established canonical history alias');
assert.equal(evaluate(`LEGACY_SESSIONS.runStageB.exercises.some(exercise=>['handReleasePushups','plank'].includes(exercise.id))`),false);
const retiredSessionHashes=Object.fromEntries(['runStageA','aerobicBase','runStageB'].map(key=>[
 key,crypto.createHash('sha256').update(evaluate(`JSON.stringify(LEGACY_SESSIONS.${key})`)).digest('hex')
]));
assert.deepEqual(retiredSessionHashes,{
 runStageA:'501d212a803351ff5b42dfbdaff38700e5e11905c8c0e84e5691aeb0a4759476',
 aerobicBase:'b9f6e77cdd4be41f8d254634dcc559c56bd050b69dfabb2dad54b9f899436e5e',
 runStageB:'b8688028628ca3e7bbcfb005183ac5dbabf75b4356e58923e9d3d52c76464c94'
},'retired Run 1, Aerobic Base, and Run 2 definitions remain byte-for-byte identical to v1.5.10');
const legacyDaySessionHashes=Object.fromEntries(['day1','day2','day3','day4'].map(key=>[
 key,crypto.createHash('sha256').update(evaluate(`JSON.stringify(LEGACY_SESSIONS.${key})`)).digest('hex')
]));
assert.deepEqual(legacyDaySessionHashes,{
 day1:'3646e124ddad8251b8340e47025a99cb05233b10328ee69ae9722414f5035aa2',
 day2:'d1e6a9fa1814b39a6c48fd02229632be06e6b0f71b0bf072c9009263b184a3fe',
 day3:'feb9a04b66bc44ce42ffd7a12e630461e8dc9031f5de940da603c16511cc8748',
 day4:'4f2dd93ce919638e84639e65dd78ca4beeb296d3ec7317fb7bea23afc1522b5a'
},'legacy Day 1–Day 4 definitions remain byte-for-byte identical to v1.5.11');
assert.equal(
 crypto.createHash('sha256').update(evaluate(`JSON.stringify(SESSIONS.recovery)`)).digest('hex'),
 '35b7aac9d13080156acbc8fd22a1fd37a2ae022622ca60936add89f633503178',
 'recovery remains byte-for-byte identical to v1.5.21'
);
assert.equal(
 crypto.createHash('sha256').update(evaluate(`(()=>{const definition=clone(SESSIONS.skillMicrodose);delete definition.requiredExerciseIds;return JSON.stringify(definition)})()`)).digest('hex'),
 '1b862680f821ebe3769e0c8e9f0aeb4ecc0bfd0fda4fe4ad8583d4a847c75f80',
 'the original skill prescription remains byte-for-byte identical apart from approved completion metadata'
);
const unchangedStrength1ExerciseHashes=Object.fromEntries(['chestSupportedRow','trunkStability'].map(id=>[
 id,crypto.createHash('sha256').update(evaluate(`JSON.stringify(SESSIONS.strengthUpperAft.exercises.find(exercise=>exercise.id==='${id}'))`)).digest('hex')
]));
assert.deepEqual(unchangedStrength1ExerciseHashes,{
 chestSupportedRow:'2cb465922f4f14e9e0587164d354ee1f6768af697e6d38d6dbcc585b51b308b6',
 trunkStability:'f6b976c5d1c5b79618bcf9d43af2935df83103ed57e71cd4466dd4749f989226'
},'unaffected Strength 1 exercises remain byte-for-byte identical');
assert.equal(
 crypto.createHash('sha256').update(evaluate(`JSON.stringify(Object.fromEntries(Object.entries(SESSIONS.strengthUpperAft).filter(([key])=>key!=='exercises')))`)).digest('hex'),
 '55971da99e9c4be75ad497b6078318adfe5e03bf82b6e234e63eee67ca1f4181',
 'Strength 1 session identity, duration, RPE, focus, and warm-up remain byte-for-byte identical to v1.5.15'
);
assert.equal(
 crypto.createHash('sha256').update(evaluate(`JSON.stringify(SESSIONS.strengthUpperAft.exercises.map(exercise=>exercise.id))`)).digest('hex'),
 'bd4717dab3a318f9aa644bc184dee1e354782df6575f55a11ab920c2150a5914',
 'Strength 1 includes reverse pec deck after lateral raises'
);
const unchangedStrength2ExerciseHashes=Object.fromEntries(['seatedRow'].map(id=>[
 id,crypto.createHash('sha256').update(evaluate(`JSON.stringify(SESSIONS.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='${id}'))`)).digest('hex')
]));
assert.deepEqual(unchangedStrength2ExerciseHashes,{
 seatedRow:'92e9928b863bf3eebbf02f6bf05058adc06bf53115f5d156e2bc9137d04f2e3c'
},'the unaffected Strength 2 row remains byte-for-byte identical');
const unchangedStrength3ExerciseHashes=Object.fromEntries(['inclinePress','oneArmRow','plank'].map(id=>[
 id,crypto.createHash('sha256').update(evaluate(`JSON.stringify(SESSIONS.strengthLowerSdc.exercises.find(exercise=>exercise.id==='${id}'))`)).digest('hex')
]));
assert.deepEqual(unchangedStrength3ExerciseHashes,{
 inclinePress:'a4b5fcc2181f4126e1afe4a1401c10d27229198f8e04da11a36463b25b5629bf',
 oneArmRow:'e725f6ea4c5753a2906f9c727e56d999fccdc08e390416cae59c0d46aa2599c3',
 plank:'3055f6626814f112c8cd4208b6a1aa211fe5dd651b08543e4b258a70e2700560'
},'unaffected Strength 3 exercises remain byte-for-byte identical');
assert.equal(evaluate(`SESSIONS.strengthLowerSdc.warmup`),'Approximately 10 progressive minutes: easy cardio, dynamic hip and ankle preparation, then 2–4 Romanian-deadlift warm-up sets.','the Strength 3 warm-up remains unchanged');
assert.equal(
 crypto.createHash('sha256').update(evaluate(`JSON.stringify(CIRCUIT_TEMPLATES['foundation-1.4.5'])`)).digest('hex'),
 'b5d8abadc0ad45f9d74c30484a8bdb9d345879ef568e9cafe4abb26216c22648',
 'the historical two-round TANK M4 component template remains byte-for-byte identical'
);

assert.equal(evaluate(`['preacherCurl','hammerCurl','assistedDip'].every(id=>Object.values(SESSIONS).flatMap(session=>session.exercises||[]).find(exercise=>exercise.id===id)?.optional===true)`),true,'all active arm accessories remain optional');
assert.equal(evaluate(`['hammerCurl','assistedDip'].every(id=>Object.values(SESSIONS).flatMap(session=>session.exercises||[]).find(exercise=>exercise.id===id)?.group==='armSuperset')`),true,'the active Strength 3 pair retains the shared group');
assert.equal(evaluate(`Object.values(SESSIONS).flatMap(session=>session.exercises||[]).some(exercise=>['tricepsPressdown','overheadTricepsExtension'].includes(exercise.id))`),false,'retired triceps movements are absent from active sessions');
assert.match(evaluate(`SESSIONS.recovery.focus`),/active primary rotation/);
assert.doesNotMatch(evaluate(`SESSIONS.recovery.focus`),/four-day rotation/);
assert.equal(evaluate('LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==="gymConditioningCircuit").prescription.includes("Exactly 2 rounds")'),true);
assert.equal(evaluate('LEGACY_SESSIONS.day3.targetSessionRpe'),'7–8');
assert.equal(evaluate('SESSIONS.recovery.sessionType'),'recovery');
assert.equal(evaluate("SESSIONS.recovery.exercises.find(exercise=>exercise.id==='recoveryCardio').prescription"),'15–20 minutes');
assert.equal(evaluate("SESSIONS.recovery.exercises.find(exercise=>exercise.id==='recoveryCardio').targetRpe"),'2–3');
assert.equal(evaluate('SESSIONS.skillMicrodose.sessionType'),'skill_microdose');
assert.equal(evaluate('SESSIONS.skillMicrodose.templateVersion'),'1.0');
assert.equal(evaluate('SESSIONS.skillMicrodose.templateEffectiveDate'),'2026-08-06');
assert.equal(evaluate('SESSIONS.skillMicrodose.weeklySkillDoseGroupId'),'aft_pushup_plank_microdose');
assert.deepEqual(JSON.parse(evaluate('JSON.stringify(SESSIONS.skillMicrodose.requiredExerciseIds)')),['handReleasePushups','frontPlank']);
assert.equal(evaluate('SESSIONS.skillMicrodose.exercises.some(exercise=>/air squat/i.test(exercise.name))'),false);
assert.equal(evaluate('sessionProgramMeta(SESSIONS.skillMicrodose).version'),'1.0');
assert.equal(evaluate('sessionProgramMeta(SESSIONS.skillMicrodose).runStage'),'');
assert.equal(evaluate('SESSIONS.hrpuVolumeMicrodose.key'),'hrpuVolumeMicrodose');
assert.equal(evaluate('SESSIONS.hrpuVolumeMicrodose.sessionType'),'skill_microdose');
assert.equal(evaluate('SESSIONS.hrpuVolumeMicrodose.optional'),true);
assert.equal(evaluate('SESSIONS.hrpuVolumeMicrodose.advancesPrimaryRotation'),false);
assert.equal(evaluate('SESSIONS.hrpuVolumeMicrodose.templateId'),'aft-hrpu-volume-microdose');
assert.equal(evaluate('SESSIONS.hrpuVolumeMicrodose.templateName'),'Optional HRPU Volume Microdose');
assert.equal(evaluate('SESSIONS.hrpuVolumeMicrodose.templateVersion'),'1.0');
assert.equal(evaluate('SESSIONS.hrpuVolumeMicrodose.templateEffectiveDate'),'2026-10-28');
assert.equal(evaluate('SESSIONS.hrpuVolumeMicrodose.weeklySkillDoseGroupId'),'aft_pushup_plank_microdose');
assert.equal(evaluate('SESSIONS.hrpuVolumeMicrodose.weeklyFrequency'),1);
assert.deepEqual(JSON.parse(evaluate('JSON.stringify(SESSIONS.hrpuVolumeMicrodose.requiredExerciseIds)')),['handReleasePushups']);
assert.deepEqual(JSON.parse(evaluate('JSON.stringify(SESSIONS.hrpuVolumeMicrodose.exercises.map(exercise=>exercise.id))')),['handReleasePushups']);
assert.equal(evaluate('SESSIONS.hrpuVolumeMicrodose.hardCapRpe'),5);
assert.equal(evaluate('SESSIONS.hrpuVolumeMicrodose.exercises[0].prescription'),'4 × 5 across the day');
assert.equal(evaluate('SESSIONS.hrpuVolumeMicrodose.exercises[0].sets'),4);
assert.deepEqual(JSON.parse(evaluate('JSON.stringify(SESSIONS.hrpuVolumeMicrodose.exercises[0].prescribedReps)')),[5,5,5,5]);
assert.equal(evaluate('SESSIONS.hrpuVolumeMicrodose.exercises[0].targetRpe'),'3–4');
assert.match(evaluate('SESSIONS.hrpuVolumeMicrodose.coachInstructions'),/required two-minute Strength 1 diagnostic was completed Nov(?:ember)? 2.*do not complete.*Nov(?:ember)? 2–8 diagnostic week.*no earlier than the week (?:beginning|of) Nov(?:ember)? 9.*normal delayed upper-body and systemic response/is);
assert.match(evaluate('SESSIONS.hrpuVolumeMicrodose.coachInstructions'),/remains optional and coach-directed.*app records evidence only and never unlocks progression/is);
assert.match(evaluate('SESSIONS.hrpuVolumeMicrodose.coachInstructions'),/at most once in a Monday–Sunday week.*at least 90 minutes.*preferably 2–3 hours.*never above 5.*Do not add extra sets or repetitions.*Progression is coach-directed only/);
assert.match(evaluate('SESSIONS.hrpuVolumeMicrodose.coachInstructions'),/records evidence only and never unlocks progression.*two separate clean exposures.*5 × 5.*one variable only: 5 × 6 or a second weekly exposure.*failed gate holds or regresses/);
assert.equal(evaluate('currentProgramMeta().version'),'1.5.33','the auxiliary template version remains independent of the primary program');
assert.equal(evaluate('LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==="runWalkIntervals").runStage'),4);
assert.equal(evaluate('LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==="primaryRun").runStage'),4);
assert.equal(evaluate('LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==="handReleasePushups").prescription'),'4 × 9');
assert.equal(evaluate('LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==="handReleasePushups").targetRpe'),'5–7');
assert.equal(evaluate('JSON.stringify(LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==="plank").prescribedTimes)'),'["0:50","0:50","0:50"]');
assert.equal(evaluate('LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==="plank").targetRpe'),'6–8');
assert.equal(evaluate('LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==="romanianDeadlift").prescription'),'145 lb total for 2 × 8');
assert.equal(evaluate('LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==="romanianDeadlift").targetLoad'),145);
assert.equal(evaluate('defaultExerciseState(LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==="romanianDeadlift")).load'),undefined,'the target load is not prefilled as a completed result');
const activePrescriptions=JSON.parse(evaluate(`JSON.stringify({
 day1Deadlift:LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='deadlift').prescription,
 day1LegPress:LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='squatOrLegPress').prescription,
 day1Bench:LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='horizontalPress').prescription,
 day1Row:LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='seatedRow').prescription,
 day1Carry:LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='loadedCarry').prescription,
 day1Plank:LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='plank').prescription,
 day1Preacher:LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='preacherCurl').prescription,
 day1Pressdown:LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='tricepsPressdown').prescription,
 day1Run:LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='runWalkIntervals').prescription,
 day2Pushups:LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='handReleasePushups').prescription,
 day2Pull:LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='verticalPull').prescription,
 day2Press:LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='overheadPress').prescription,
 day2Row:LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='chestSupportedRow').prescription,
 day2Lateral:LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='lateralRaise').prescription,
 day2Fly:LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='chestFly').prescription,
 day3Rdl:LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='romanianDeadlift').prescription,
 day3Goblet:LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='squatPattern').prescription,
 day3Incline:LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='inclinePress').prescription,
 day3Row:LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='oneArmRow').prescription,
 day3Split:LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='singleLegStrength').prescription,
 day3SidePlank:LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='sidePlank').prescription,
 day3Hammer:LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='hammerCurl').prescription,
 day3OverheadTriceps:LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='overheadTricepsExtension').prescription,
 day4Run:LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==='primaryRun').prescription,
 day4Pushups:LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==='handReleasePushups').prescription,
 day4Plank:LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==='plank').prescription,
 day4Mobility:LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==='mobility').prescription
})`));
assert.deepEqual(activePrescriptions,{
 day1Deadlift:'175 lb total for 3 × 5',day1LegPress:'Next smallest comparable increment above 140 lb on the same machine/setup for 3 × 8–10',day1Bench:'40 lb per hand for 3 × 8',
 day1Row:'132 lb displayed on the same cable setup for 3 × 10',day1Carry:'45 lb per hand for 4 trips of approximately 40 yd',day1Plank:'3 × 45 sec',
 day1Preacher:'30 lb total on the same EZ-bar setup, or the next smallest comparable load below 40 lb if 30 lb is unavailable, for 2 × 10–15',day1Pressdown:'Next smallest comparable increment above 77 lb displayed on the same cable setup (approximately 88 lb displayed if it uses 11-lb increments) for 2 × 10–12',day1Run:'Stage 4 — 1:00 walk / 2:30 run × 6',
 day2Pushups:'5 × 11',day2Pull:'Next smallest increment above 176 lb on the same seated machine (approximately 187 lb displayed if it uses 11-lb increments) for 3 × 8–10',day2Press:'30 lb per hand for 3 × 9',
 day2Row:'110 lb displayed on the same confirmed machine/setup for 3 × 9',day2Lateral:'Next smallest comparable increment above 33 lb displayed per side on the same pain-free cable setup (approximately 44 lb if applicable) for 2 × 12–15',day2Fly:'Next smallest comparable increment above 77 lb displayed on the same pec-deck machine/setup (approximately 88 lb if applicable) for 2 × 10–12',
 day3Rdl:'145 lb total for 2 × 8',day3Goblet:'55 lb for 3 × 10',day3Incline:'35 lb per hand for 3 × 9',day3Row:'50 lb for 3 × 8–10 each side',
 day3Split:'Body weight for 2 × 12 each leg',day3SidePlank:'3 × 45 sec each side',day3Hammer:'25 lb per hand for 2 × 12',day3OverheadTriceps:'Next smallest comparable increment above 99 lb on the same rope/cable setup (approximately 110 lb displayed if applicable) for 2 × 10–12',
 day4Run:'Stage 4 — 1:00 walk / 2:30 run × 6',day4Pushups:'4 × 9',day4Plank:'3 × 50 sec',day4Mobility:'5–10 minutes'
});
const standardDay1Hash=crypto.createHash('sha256').update(evaluate('JSON.stringify(LEGACY_SESSIONS.day1)')).digest('hex');
assert.equal(standardDay1Hash,'3646e124ddad8251b8340e47025a99cb05233b10328ee69ae9722414f5035aa2','standard Day 1 remains byte-for-byte identical to the verified v1.5.5 definition');
const legacyDay2Hash=crypto.createHash('sha256').update(evaluate('JSON.stringify(LEGACY_SESSIONS.day2)')).digest('hex');
assert.equal(legacyDay2Hash,'d1e6a9fa1814b39a6c48fd02229632be06e6b0f71b0bf072c9009263b184a3fe','legacy Day 2 remains byte-for-byte identical to the verified v1.5.7 definition');
const unchangedSessionHashes=Object.fromEntries(['day1','day3','day4'].map(key=>[
 key,crypto.createHash('sha256').update(evaluate(`JSON.stringify(LEGACY_SESSIONS.${key})`)).digest('hex')
]));
assert.deepEqual(unchangedSessionHashes,{
 day1:'3646e124ddad8251b8340e47025a99cb05233b10328ee69ae9722414f5035aa2',
 day3:'feb9a04b66bc44ce42ffd7a12e630461e8dc9031f5de940da603c16511cc8748',
 day4:'4f2dd93ce919638e84639e65dd78ca4beeb296d3ec7317fb7bea23afc1522b5a'
},'legacy Day 1, Day 3, and Day 4 remain byte-for-byte identical to the verified v1.5.7 baseline');
assert.equal(evaluate('ROTATION.includes("day1IllnessRecovery")'),false,'the retired alternative is never a fifth rotation day');
assert.equal(evaluate('SESSIONS.day1IllnessRecovery'),undefined,'the illness-recovery alternative has no active session definition');
assert.equal(evaluate('LEGACY_SESSIONS.day3.exercises.some(exercise=>exercise.id==="handReleasePushups"||exercise.id==="plank")'),false,'the optional Day 3 skill bundle remains absent from v1.5.7');
assert.equal(evaluate('LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==="gymConditioningCircuit").circuitVersion'),'foundation-1.4.5');
assert.equal(evaluate('CIRCUIT_TEMPLATES["foundation-1.4"].components.length'),6);
assert.equal(evaluate('CIRCUIT_TEMPLATES["foundation-1.4.5"].components.length'),6);
assert.equal(evaluate(`CIRCUIT_TEMPLATES['foundation-1.4'].components.find(component=>component.id==='backwardSledDrag').planned.equipmentLabel`),undefined,'the historical v1.4 circuit plan remains unchanged');
assert.equal(evaluate(`CIRCUIT_TEMPLATES['foundation-1.4.5'].components.find(component=>component.id==='backwardSledDrag').planned.equipmentLabel`),'Torque Fitness TANK M4 · Level 3');
assert.equal(evaluate(`CIRCUIT_TEMPLATES['foundation-1.4.5'].components.find(component=>component.id==='forwardSledPush').planned.distanceLabel`),'Approximately 20 yd gym lane');
assert.equal(evaluate(`CIRCUIT_TEMPLATES['foundation-1.4.5'].components.find(component=>component.id==='forwardSledPush').planned.load`),undefined,'the M4 resistance level is never represented as pounds');
assert.equal(evaluate('LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==="lateralRaise").variations.includes("Cuffed-cable lateral raise")'),true);
assert.equal(evaluate('LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==="lateralRaise").name'),'Cable lateral raise');
assert.equal(evaluate('LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==="lateralRaise").defaultVariation'),'Cable lateral raise');
assert.equal(evaluate(`compactLoadResult(LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='lateralRaise'),{load:'12.5',unit:'lb per side'})`),'12.5 lb/side');
assert.equal(evaluate('LEGACY_SESSIONS.day2.targetSessionRpe'),'6–7');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(LEGACY_SESSIONS.day2.exercises.map(exercise=>exercise.id))`)),['handReleasePushups','verticalPull','overheadPress','chestSupportedRow','lateralRaise','chestFly','trunkStability','easyCardio'],'Day 2 stable exercise IDs and order remain unchanged');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(Object.fromEntries(LEGACY_SESSIONS.day2.exercises.map(exercise=>[exercise.id,exercise.targetRpe||''])))`)),{
 handReleasePushups:'6–8',verticalPull:'6–8',overheadPress:'7–9',chestSupportedRow:'7–8',lateralRaise:'7–8',chestFly:'7–9',trunkStability:'',easyCardio:'4–5'
},'Day 2 target RPEs remain exactly coach-directed');
assert.equal(evaluate(`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='handReleasePushups').targetRpe`),'6–8');
assert.equal(evaluate(`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='verticalPull').targetLoad`),undefined,'the approximately 187-lb pulldown cue is not a universal machine target');
assert.equal(evaluate(`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='verticalPull').defaultVariation`),'Seated lat pulldown');
assert.equal(evaluate(`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='chestFly').defaultVariation`),'Pec deck / machine fly');
assert.equal(evaluate(`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='chestSupportedRow').targetLoad`),undefined,'the setup-specific machine-row load is not universalized');
assert.equal(evaluate(`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='chestFly').targetLoad`),undefined,'the setup-specific pec-deck load is not universalized');
assert.equal(evaluate(`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='lateralRaise').targetLoad`),undefined,'the setup-specific lateral-raise load is not universalized');
assert.equal(evaluate(`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='overheadPress').targetLoad`),30);
assert.equal(evaluate(`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='overheadPress').targetRpe`),'7–9');
assert.match(evaluate(`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='handReleasePushups').coachingNotes`),/all five sets equal.*stop before failure.*do not turn any set into a maximal test/);
assert.match(evaluate(`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='verticalPull').coachingNotes`),/same seated machine and setup.*187 lb.*different cable or pulley setup.*Cap every set at 10 repetitions/);
assert.match(evaluate(`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='overheadPress').coachingNotes`),/Hold the current 30 lb-per-hand load until all three sets of 9 are completed cleanly.*Do not increase the load, add make-up repetitions, or turn the target into a failure test/);
assert.match(evaluate(`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='chestSupportedRow').coachingNotes`),/110 lb displayed only on the same confirmed machine and setup.*not treat 110 lb as comparable on another machine/);
assert.match(evaluate(`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='lateralRaise').coachingNotes`),/above 33 lb displayed per side only on the same pain-free cable setup.*44 lb is setup-specific.*Maintain pain-free technique/);
assert.match(evaluate(`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='chestFly').coachingNotes`),/above 77 lb displayed only on the same pec-deck machine and setup.*88 lb is setup-specific.*1–3 good repetitions in reserve/);
assert.match(evaluate(`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='easyCardio').coachingNotes`),/Hold the 25–30 minute duration.*illness symptoms remain absent.*Do not increase duration or add make-up work/);
assert.equal(evaluate(`LEGACY_SESSIONS.day3.exercises.some(exercise=>exercise.id==='tricepsPressdown'||exercise.id==='dumbbellCurl')`),false,'Day 3 replaces rather than adds to the legacy arm pair');
assert.equal(evaluate(`LEGACY_SESSIONS.day4.exercises.some(exercise=>['preacherCurl','hammerCurl','chestFly','overheadTricepsExtension'].includes(exercise.id))`),false,'Day 4 receives no hypertrophy accessories');
assert.equal(evaluate('ROTATION.length'),3,'the active program contains exactly three primary strength sessions');
assert.equal(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='runWalkIntervals').targetRpe`),'5–6');
assert.equal(evaluate(`LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==='primaryRun').targetRpe`),'5–6');
assert.match(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='runWalkIntervals').coachingNotes`),/5\.5–5\.6 mph/);
assert.match(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='runWalkIntervals').coachingNotes`),/5\.7–5\.8 mph only if RPE remains at or below 6/);
assert.match(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='runWalkIntervals').coachingNotes`),/first three rounds/);
assert.match(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='runWalkIntervals').coachingNotes`),/[Rr]educe speed rather than forcing pace/);
assert.doesNotMatch(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='runWalkIntervals').coachingNotes`),/6\.0–6\.1 mph/,'Day 1 no longer uses the superseded pace guidance');
assert.match(evaluate(`LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==='primaryRun').coachingNotes`),/5\.7–5\.8 mph/,'Day 4 starts at the recalibrated fresh-session range');
assert.match(evaluate(`LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==='primaryRun').coachingNotes`),/5\.9–6\.0 mph only if RPE is at or below 5 through round 3/,'Day 4 faster running remains conditional on controlled effort');
assert.match(evaluate(`LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==='primaryRun').coachingNotes`),/Reduce toward 5\.5 mph if RPE exceeds 6/);
assert.match(evaluate(`LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==='primaryRun').coachingNotes`),/two pain-free Stage 4 completions.*including one fresh Day 4 without a late forced slowdown/);
assert.match(evaluate(`LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==='primaryRun').coachingNotes`),/duration progression takes priority over speed progression/);
assert.match(evaluate(`LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==='plank').coachingNotes`),/stop a set rather than extending through lumbar compensation/);
assert.equal(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='deadlift').targetLoad`),175);
assert.match(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='deadlift').coachingNotes`),/Hold 175 lb for confirmation.*do not pursue grinders or another load jump next cycle/);
assert.equal(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='squatOrLegPress').targetLoad`),undefined,'the setup-specific next leg-press increment is not universalized');
assert.match(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='squatOrLegPress').coachingNotes`),/same comparable leg-press machine and setup/);
assert.equal(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='horizontalPress').targetLoad`),40);
assert.equal(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='seatedRow').targetLoad`),undefined,'the setup-specific 132-lb seated-row cue is not universalized across cable setups');
assert.equal(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='seatedRow').targetRpe`),'6–8');
assert.match(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='seatedRow').coachingNotes`),/Hold 132 lb displayed for confirmation.*another cable, pulley, or machine setup/);
assert.equal(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='loadedCarry').targetRpe`),'6–8');
assert.equal(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='plank').targetRpe`),'6–8');
assert.equal(evaluate(`JSON.stringify(LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='plank').prescribedTimes)`),'["0:45","0:45","0:45"]');
assert.equal(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='preacherCurl').targetLoadVariation`),'EZ-bar preacher curl');
assert.equal(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='preacherCurl').targetLoad`),30);
assert.match(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='preacherCurl').coachingNotes`),/next smallest comparable load below 40 lb.*return to 40 lb only after a future coach-directed progression/);
assert.equal(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='tricepsPressdown').targetLoad`),undefined,'the setup-specific next pressdown increment is not universalized');
assert.match(evaluate(`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='tricepsPressdown').prescription`),/above 77 lb.*approximately 88 lb.*2 × 10–12/);
assert.equal(evaluate(`LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='oneArmRow').targetLoad`),50);
assert.equal(evaluate(`LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='oneArmRow').targetRpe`),'6–8');
assert.equal(evaluate(`LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='squatPattern').targetLoad`),55);
assert.equal(evaluate(`LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='inclinePress').targetLoad`),35);
assert.equal(evaluate(`LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='singleLegStrength').targetRpe`),'5–7');
assert.equal(evaluate(`LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='hammerCurl').targetLoad`),25);
assert.equal(evaluate(`LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='hammerCurl').targetLoadVariation`),'Dumbbell hammer curl');
assert.equal(evaluate(`LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='overheadTricepsExtension').targetLoad`),undefined,'the setup-specific next cable-stack increment is not universalized');
assert.match(evaluate(`LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='overheadTricepsExtension').prescription`),/above 99 lb.*approximately 110 lb.*2 × 10–12/);
assert.match(evaluate(`LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='romanianDeadlift').coachingNotes`),/grip loss alter hinge technique.*do not progress again without a successful confirmation/);
assert.match(evaluate(`LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='squatPattern').coachingNotes`),/pre-circuit leg fatigue/);
assert.match(evaluate(`LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='singleLegStrength').coachingNotes`),/Do not add load before the conditioning circuit/);
assert.equal(evaluate(`JSON.stringify(LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='sidePlank').prescribedTimes)`),'["0:45","0:45","0:45"]');
assert.match(evaluate(`LEGACY_SESSIONS.day3.warmup`),/Approximately 10 progressive minutes/);
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(Object.fromEntries(LEGACY_SESSIONS.day3.exercises.filter(exercise=>exercise.id!=='gymConditioningCircuit').map(exercise=>[exercise.id,exercise.targetRpe||''])))`)),{
 romanianDeadlift:'6–8',squatPattern:'7–8',inclinePress:'7–8',oneArmRow:'6–8',singleLegStrength:'5–7',sidePlank:'6–8',hammerCurl:'7–9',overheadTricepsExtension:'7–9'
});
assert.equal(evaluate(`variationIdFor('Machine preacher curl')`),'machinePreacherCurl');
assert.equal(evaluate(`variationIdFor('Machine lat pulldown')`),'machineLatPulldown');
assert.equal(evaluate(`variationIdFor('Seated lat pulldown')`),'seatedLatPulldown');
assert.equal(evaluate(`variationIdFor('Modified standing lat pulldown')`),'modifiedStandingLatPulldown');
assert.equal(evaluate(`variationIdFor('Cable chest fly')`),'cableChestFly');
assert.equal(evaluate(`variationIdFor('Dumbbell hammer curl')`),'dumbbellHammerCurl');
assert.equal(evaluate(`variationIdFor('Rope overhead cable extension')`),'ropeOverheadCableExtension');
assert.equal(evaluate('programmedRunSeconds(runDefaults(2))'),1200,'Stage 2 must total 20 programmed minutes');
assert.equal(evaluate('JSON.stringify(getRunStage(3))'),'{"id":3,"label":"1:00 walk / 2:00 run × 7","runMinutes":"2","walkMinutes":"1","rounds":"7"}','the existing Stage 3 definition remains unchanged');
assert.equal(evaluate('programmedRunSeconds(runDefaults(3))'),1260,'Stage 3 must total 21 programmed minutes');
assert.equal(evaluate('JSON.stringify(getRunStage(4))'),'{"id":4,"label":"1:00 walk / 2:30 run × 6","runMinutes":"2.5","walkMinutes":"1","rounds":"6"}','Stage 4 uses the coach-directed 2:30 run segments');
assert.equal(evaluate('getRunStage(null)'),null,'an absent active run stage is never coerced to Stage 1');
assert.equal(evaluate('programmedRunSeconds(runDefaults(4))'),1260,'Stage 4 must total 21 programmed minutes');
assert.equal(evaluate('Number(runDefaults(4).walkMinutes)*Number(runDefaults(4).rounds)*60'),360,'Stage 4 includes six minutes of walking');
assert.equal(evaluate('Number(runDefaults(4).runMinutes)*Number(runDefaults(4).rounds)*60'),900,'Stage 4 includes fifteen minutes of running');
assert.equal(evaluate('currentProgramMeta().runStage'),null,'the current strength-only program does not synthesize a run stage');

const currentDay3Row=`LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='oneArmRow')`;
const currentHammerCurl=`LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='hammerCurl')`;
const currentDay4Pushups=`LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==='handReleasePushups')`;
const currentDay4Plank=`LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==='plank')`;
const currentDay1Deadlift=`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='deadlift')`;
const currentDay1LegPress=`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='squatOrLegPress')`;
const currentDay1Bench=`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='horizontalPress')`;
const currentDay1Row=`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='seatedRow')`;
const currentDay1Carry=`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='loadedCarry')`;
const currentDay1Plank=`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='plank')`;
const currentDay1Preacher=`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='preacherCurl')`;
const currentDay1Pressdown=`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='tricepsPressdown')`;
const currentActiveStrength1Press=`SESSIONS.strengthUpperAft.exercises.find(exercise=>exercise.id==='overheadPress')`;
const currentActiveStrength2Deadlift=`SESSIONS.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='deadlift')`;
const currentActiveStrength2Pushups=`SESSIONS.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='handReleasePushups')`;
const currentActiveStrength2LegPress=`SESSIONS.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='squatOrLegPress')`;
const currentActiveStrength2Row=`SESSIONS.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='seatedRow')`;
const currentDay2Pushups=`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='handReleasePushups')`;
const currentDay2Pull=`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='verticalPull')`;
const currentDay2Press=`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='overheadPress')`;
const currentDay2Row=`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='chestSupportedRow')`;
const currentDay2Lateral=`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='lateralRaise')`;
const currentDay2Fly=`LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='chestFly')`;
const currentDay3SidePlank=`LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='sidePlank')`;
const currentDay3Triceps=`LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='overheadTricepsExtension')`;
assert.equal(evaluate(`prescriptionAdherence(${currentDay1Deadlift},{type:'weighted',completed:true,variation:'Trap / hex bar',load:'65',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay1Deadlift},{type:'weighted',completed:true,variation:'Trap / hex bar',load:'60',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5'})`),'modified');
assert.equal(evaluate(`prescriptionAdherence(${currentDay1LegPress},{type:'weighted',completed:true,variation:'Leg press',load:'150',sets:'3',reps:'8, 8, 8'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay1LegPress},{type:'weighted',completed:true,variation:'Leg press',load:'140',sets:'3',reps:'8, 8, 8'})`),'met','the setup-specific next leg-press increment is not treated as a universal load target');
assert.equal(evaluate(`prescriptionAdherence(${currentDay1Bench},{type:'weighted',completed:true,variation:'Dumbbell bench press',load:'40',sets:'3',reps:'8, 8, 8'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay1Row},{type:'weighted',completed:true,variation:'Seated cable row',load:'132',sets:'3',reps:'10, 10, 10'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay1Row},{type:'weighted',completed:true,variation:'Seated cable row',load:'99',sets:'3',reps:'10, 10, 10'})`),'met','the setup-specific seated-row stack cue is not treated as a universal load target');
assert.equal(evaluate(`prescriptionAdherence(${currentDay1Carry},{type:'carry',completed:true,variation:'Farmer carry',load:'45',sets:'4',distance:'40'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay1Plank},{type:'timed',completed:true,sets:'3',times:'45, 45, 45'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay1Plank},{type:'timed',completed:true,sets:'3',times:'45, 40, 45'})`),'below_target');
assert.equal(evaluate(`prescriptionAdherence(${currentDay1Preacher},{type:'weighted',completed:true,variation:'EZ-bar preacher curl',load:'30',sets:'2',reps:'10, 10'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay1Preacher},{type:'weighted',completed:true,variation:'Machine preacher curl',load:'30',sets:'2',reps:'10, 10'})`),'modified','the EZ-bar load is not treated as comparable on another preacher-curl setup');
assert.equal(evaluate(`prescriptionAdherence(${currentDay1Pressdown},{type:'weighted',completed:true,load:'88',sets:'2',reps:'10, 10'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay1Pressdown},{type:'weighted',completed:true,load:'77',sets:'2',reps:'10, 10'})`),'met','a different cable-stack number is not judged against the setup-specific next-increment cue');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Pushups},{type:'body',completed:true,sets:'5',reps:'20, 10, 10, 10, 10'})`),'met','the active 20-repetition first set plus exact back-offs meets the prescription');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Pushups},{type:'body',completed:true,sets:'5',reps:'19, 10, 10, 10, 10'})`),'below_target','a first set below 20 is below the exact active target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Pushups},{type:'body',completed:true,sets:'5',reps:'21, 10, 10, 10, 10'})`),'modified','a first set above 20 modifies the exact active target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Pushups},{type:'body',completed:true,sets:'5',reps:'20, 11, 10, 10, 10'})`),'modified','a back-off set above 10 is a modification of the exact active target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Pushups},{type:'body',completed:true,sets:'6',reps:'20, 10, 10, 10, 10, 1'})`),'modified','an extra set modifies the exact five-set active prescription');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength1Press},{type:'weighted',completed:true,variation:'Seated dumbbell press',load:'30',sets:'3',reps:'9, 9, 9'})`),'met','three sets of nine at 30 lb meet the active press target');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength1Press},{type:'weighted',completed:true,variation:'Seated dumbbell press',load:'30',sets:'3',reps:'8, 8, 8'})`),'below_target','any press set below nine is below the active target');
const lighterActivePress=JSON.parse(evaluate(`JSON.stringify(prescriptionAdherenceDetail(${currentActiveStrength1Press},{type:'weighted',completed:true,variation:'Seated dumbbell press',load:'25',sets:'3',reps:'9, 9, 9'}))`));
assert.equal(lighterActivePress.value,'modified','the prior 25-lb press result is not silently treated as the new 30-lb target');
assert.ok(lighterActivePress.reasons.some(reason=>reason.code==='load_below_target'));
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Row},{type:'weighted',completed:true,variation:'Machine row',load:'121',sets:'3',reps:'8, 8, 8'})`),'met','three sets of eight at the expected same-machine increment meet the active row repetition target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Row},{type:'weighted',completed:true,variation:'Machine row',load:'121',sets:'3',reps:'7, 7, 7'})`),'below_target','any row set below eight is below the active repetition target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Row},{type:'weighted',completed:true,variation:'Machine row',load:'110',sets:'3',reps:'10, 10, 10'})`),'met','the setup-specific next-increment cue intentionally does not enforce a universal load target');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2Deadlift},{type:'weighted',completed:true,variation:'Trap / hex bar',load:'82.5',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5'})`),'met','the active trap-bar target resolves to 210 lb total from a 45-lb bar plus 82.5 lb per side');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2Deadlift},{type:'weighted',completed:true,variation:'Trap / hex bar',load:'80',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5'})`),'modified','the 205-lb fallback is preserved as a load modification under the active target');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2Pushups},{type:'body',completed:true,sets:'3',reps:'8, 8, 8'})`),'met','the exact Strength 2 per-set HRPU targets are met');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2Pushups},{type:'body',completed:true,sets:'3',reps:'8, 8, 7'})`),'below_target','a Strength 2 set below eight is below target');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2Pushups},{type:'body',completed:true,sets:'3',reps:'8, 8, 9'})`),'modified','a Strength 2 set above eight modifies the exact target');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2LegPress},{type:'weighted',completed:true,variation:'Seated leg press',variationId:'seatedLegPress',load:'170.5',sets:'3',reps:'8, 8, 8'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2LegPress},{type:'weighted',completed:true,variation:'Seated leg press',variationId:'seatedLegPress',load:'165',sets:'3',reps:'8, 8, 8'})`),'modified','the prior conditional example is a load modification under the exact active same-machine target');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2LegPress},{type:'weighted',completed:true,variation:'Seated leg press',variationId:'seatedLegPress',load:'170.5',sets:'3',reps:'8, 8, 7'})`),'below_target','a set below the prescribed range is below target');
const activeLegPressAboveCap=JSON.parse(evaluate(`JSON.stringify(prescriptionAdherenceDetail(${currentActiveStrength2LegPress},{type:'weighted',completed:true,variation:'Seated leg press',variationId:'seatedLegPress',load:'170.5',sets:'3',reps:'8, 10, 11'}))`));
assert.equal(activeLegPressAboveCap.value,'modified','a set above the explicit active 10-repetition cap is Modified');
assert.deepEqual(activeLegPressAboveCap.reasons,[{code:'reps_above_target',componentName:'Set 3',actual:11,expected:10}]);
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2LegPress},{type:'weighted',completed:true,variation:'Seated leg press',variationId:'seatedLegPress',load:'154',sets:'3',reps:'10, 10, 10'})`),'modified','the prior same-machine load is Modified under the active progression');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2LegPress},{type:'weighted',completed:true,variation:'Lying leg press',variationId:'lyingLegPress',load:'170.5',sets:'3',reps:'8, 8, 8'})`),'modified','the active setup-specific seated leg-press target is not transferable to another variation');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2Row},{type:'weighted',completed:true,variation:'Seated cable row',load:'165',sets:'3',reps:'8, 8, 8'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2Row},{type:'weighted',completed:true,variation:'Seated cable row',load:'154',sets:'3',reps:'10, 10, 10'})`),'modified','the prior same-setup row load no longer meets the active target');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2Row},{type:'weighted',completed:true,variation:'Chest-supported machine row',load:'165',sets:'3',reps:'8, 8, 8'})`),'modified','the active same-cable row target is not transferable to another machine');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength2Plank},{type:'timed',completed:true,sets:'3',times:'55, 55, 55'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength2Plank},{type:'timed',completed:true,sets:'3',times:'50, 50, 50'})`),'below_target','the prior 50-second plank sets are below the active target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3Incline},{type:'weighted',completed:true,variation:'Incline dumbbell press',load:'35',sets:'3',reps:'10, 10, 10'})`),'met','all three clean sets of 10 meet the active Strength 3 incline-press target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3Incline},{type:'weighted',completed:true,variation:'Incline dumbbell press',load:'35',sets:'3',reps:'9, 9, 9'})`),'below_target','the prior three sets of 9 are below the active incline-press target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3Row},{type:'weighted',completed:true,variation:'One-arm dumbbell row',load:'50',sets:'3',reps:'10, 10, 10'})`),'met','all three sets of 10 per side meet the active Strength 3 row target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3Row},{type:'weighted',completed:true,variation:'One-arm dumbbell row',load:'50',sets:'3',reps:'9, 9, 9'})`),'below_target','the prior three sets of 9 per side are below the active row target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3Pushups},{type:'body',completed:true,sets:'2',reps:'8, 8'})`),'met','the exact Strength 3 per-set HRPU targets are met');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3Pushups},{type:'body',completed:true,sets:'2',reps:'8, 7'})`),'below_target','a Strength 3 set below eight is below target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3Pushups},{type:'body',completed:true,sets:'2',reps:'8, 9'})`),'modified','a Strength 3 set above eight modifies the exact target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3CalfRaise},{type:'weighted',completed:true,variation:'Supported single-leg calf raise',sets:'2',reps:'10, 10',rpe:'6'})`),'met','the exact body-weight calf-raise dose meets the active target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3CalfRaise},{type:'weighted',completed:true,variation:'Supported single-leg calf raise',sets:'2',reps:'10, 9',rpe:'6'})`),'below_target','a calf-raise set below 10 is below target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3CalfRaise},{type:'weighted',completed:true,variation:'Supported single-leg calf raise',sets:'2',reps:'10, 11',rpe:'6'})`),'modified','extra calf-raise repetitions modify the exact low-dose target');
const activeCalfVariationIds=JSON.parse(evaluate(`JSON.stringify(${activeStrength3CalfRaise}.variations.map(variationIdFor))`));
assert.equal(new Set(activeCalfVariationIds).size,4,'every calf setup receives a distinct deterministic variation ID');
assert.deepEqual(activeCalfVariationIds,['supportedingleegalfaise','supportedilateralalfaise','standingalfaiseachine','legressalfaise']);
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3Plank},{type:'timed',completed:true,sets:'3',times:'55, 55, 55'})`),'met','three 55-second sets meet the active Strength 3 plank target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3Plank},{type:'timed',completed:true,sets:'3',times:'50, 50, 50'})`),'below_target','the prior 50-second sets are below the active Strength 3 plank target');
const completedActiveCircuitComponents=JSON.parse(evaluate(`JSON.stringify(CIRCUIT_TEMPLATES['foundation-1.4.5'].components.map((component,index)=>normalizeCircuitComponent({
 ...component,resultMode:'shared',sharedResult:{...component.planned,performed:true,modality:component.type==='cardio'?'Bike':undefined}
},index)))`));
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3HammerCurl},{type:'weighted',completed:true,variation:'Dumbbell hammer curl',load:'30',sets:'3',reps:'12, 12, 12'})`),'met','the same-variation dumbbell load with three sets of 12 meets the active hammer-curl target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3HammerCurl},{type:'weighted',completed:true,variation:'Dumbbell hammer curl',load:'25',sets:'3',reps:'12, 12, 12'})`),'modified','the prior dumbbell load no longer meets the active hammer-curl target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3HammerCurl},{type:'weighted',completed:true,variation:'Rope cable hammer curl',load:'30',sets:'3',reps:'12, 12, 12'})`),'modified','the dumbbell target does not transfer to the rope-cable variation');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3Dip},{type:'weighted',completed:true,variation:'Assisted chest dip',variationId:'assistedChestDip',unit:'lb assistance',load:'77',sets:'2',reps:'8, 8'})`),'met','the exact positive-assistance dose meets the active dip target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3Dip},{type:'weighted',completed:true,variation:'Assisted chest dip',variationId:'assistedChestDip',unit:'lb assistance',load:'77',sets:'2',reps:'7, 7'})`),'below_target','two sets below eight are below the active dip repetition target');
assert.equal(evaluate(`prescriptionAdherence(${currentDay2Pushups},{type:'body',completed:true,sets:'5',reps:'11, 11, 11, 11, 11'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay2Pushups},{type:'body',completed:true,sets:'5',reps:'11, 11, 11, 11, 10'})`),'below_target');
assert.equal(evaluate(`prescriptionAdherence(${currentDay2Pull},{type:'weighted',completed:true,variation:'Seated lat pulldown',load:'187',sets:'3',reps:'8, 8, 8'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay2Pull},{type:'weighted',completed:true,variation:'Seated lat pulldown',load:'176',sets:'3',reps:'8, 8, 8'})`),'met','pulldown adherence does not universalize the displayed stack target');
assert.equal(evaluate(`prescriptionAdherence(${currentDay2Press},{type:'weighted',completed:true,variation:'Seated dumbbell press',load:'30',sets:'3',reps:'9, 9, 9'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay2Press},{type:'weighted',completed:true,variation:'Seated dumbbell press',load:'30',sets:'3',reps:'8, 8, 8'})`),'below_target');
assert.equal(evaluate(`prescriptionAdherence(${currentDay2Row},{type:'weighted',completed:true,variation:'Machine row',load:'110',sets:'3',reps:'9, 9, 9'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay2Row},{type:'weighted',completed:true,variation:'Machine row',load:'99',sets:'3',reps:'9, 9, 9'})`),'met','machine-row adherence does not universalize the displayed stack target');
assert.equal(evaluate(`prescriptionAdherence(${currentDay2Lateral},{type:'weighted',completed:true,variation:'Cable lateral raise',load:'44',sets:'2',reps:'12, 12'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay2Lateral},{type:'weighted',completed:true,variation:'Cable lateral raise',load:'33',sets:'2',reps:'12, 12'})`),'met','lateral-raise adherence does not universalize the setup-specific next-increment cue');
assert.equal(evaluate(`prescriptionAdherence(${currentDay2Fly},{type:'weighted',completed:true,variation:'Pec deck / machine fly',load:'88',sets:'2',reps:'10, 10'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay2Fly},{type:'weighted',completed:true,variation:'Pec deck / machine fly',load:'77',sets:'2',reps:'10, 10'})`),'met','pec-deck adherence does not universalize the displayed stack target');
assert.equal(evaluate(`prescriptionAdherence(${currentDay3Row},{type:'weighted',completed:true,variation:'One-arm dumbbell row',load:'50',sets:'3',reps:'8, 8, 8'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay3Row},{type:'weighted',completed:true,variation:'One-arm dumbbell row',load:'45',sets:'3',reps:'8, 8, 8'})`),'modified');
assert.equal(evaluate(`prescriptionAdherence(${currentHammerCurl},{type:'weighted',completed:true,variation:'Dumbbell hammer curl',load:'25',sets:'2',reps:'12, 12'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentHammerCurl},{type:'weighted',completed:true,variation:'Rope cable hammer curl',load:'25',sets:'2',reps:'12, 12'})`),'modified','rope cable work remains a substitution rather than a directly comparable dumbbell load');
assert.equal(evaluate(`prescriptionAdherence(${currentDay3SidePlank},{type:'timed',completed:true,sets:'3',times:'45, 45, 45'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay3SidePlank},{type:'timed',completed:true,sets:'3',times:'45, 40, 45'})`),'below_target');
assert.equal(evaluate(`prescriptionAdherence(${currentDay3Triceps},{type:'weighted',completed:true,variation:'Rope overhead cable extension',load:'110',sets:'2',reps:'10, 10'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay3Triceps},{type:'weighted',completed:true,variation:'Rope overhead cable extension',load:'99',sets:'2',reps:'10, 10'})`),'met','a different stack number is not judged against the setup-specific next-increment cue');
assert.equal(evaluate(`prescriptionAdherence(${currentDay4Pushups},{type:'body',completed:true,sets:'4',reps:'9, 9, 9, 9'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay4Pushups},{type:'body',completed:true,sets:'4',reps:'9, 9, 9, 8'})`),'below_target');
assert.equal(evaluate(`prescriptionAdherence(${currentDay4Plank},{type:'timed',completed:true,sets:'3',times:'50, 50, 50'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentDay4Plank},{type:'timed',completed:true,sets:'3',times:'45, 45, 45'})`),'below_target');
const v146RunMarkdown=evaluate(`markdownExercise(LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==='primaryRun'),{
 exerciseId:'primaryRun',name:'Walk / run intervals',type:'run',completed:true,runStage:'4',walkMinutes:'1',runMinutes:'2.5',rounds:'6',completedRounds:'6',runSpeed:'6.2',rpe:'5'
},{date:'2026-08-23',dayKey:'day4',programVersion:'1.4.6'})`);
assert.match(v146RunMarkdown,/target RPE 5–6/);
assert.match(v146RunMarkdown,/5\.7–5\.8 mph/);
assert.match(v146RunMarkdown,/Programmed interval time: 21:00/);
assert.match(v146RunMarkdown,/Running speed: 6\.2 mph/,'the existing run-speed field carries the current guidance into coach exports');

const exactPerSetRepsDefinition=`{id:'exactRepTest',name:'Exact per-set test',type:'body',prescription:'Set 1: 15 continuous reps; Sets 2–5: 10 reps',sets:5,prescribedReps:[15,10,10,10,10]}`;
assert.deepEqual(
 JSON.parse(evaluate(`JSON.stringify(adherenceTarget(${exactPerSetRepsDefinition}))`)),
 {kind:'reps',sets:5,exactRepsBySet:[15,10,10,10,10]},
 'structured per-set repetitions take precedence over free-text parsing'
);
assert.deepEqual(
 JSON.parse(evaluate(`JSON.stringify(repetitionTargetsForFill(adherenceTarget(${exactPerSetRepsDefinition}),5))`)),
 [15,10,10,10,10],
 'Fill prescribed resolves each exact set target instead of repeating one minimum'
);
assert.match(evaluate('fillPrescribedResult.toString()'),/prescribed reps\/time filled in/,'Fill prescribed uses neutral wording for exact and minimum-based targets');
const exactPerSetRepsMarkup=evaluate(`setRepLogger({sets:'5',reps:''},getSetPlan(${exactPerSetRepsDefinition}),'body',${exactPerSetRepsDefinition})`);
assert.match(exactPerSetRepsMarkup,/Set 1 reps <span class="set-target">Target 15<\/span>/,'the first set displays its exact repetition target');
assert.match(exactPerSetRepsMarkup,/Set 5 reps <span class="set-target">Target 10<\/span>/,'the final back-off set displays its exact repetition target');
assert.equal(evaluate(`prescriptionAdherence(${exactPerSetRepsDefinition},{type:'body',completed:true,sets:'5',reps:'15, 10, 10, 10, 10'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${exactPerSetRepsDefinition},{type:'body',completed:true,sets:'5',reps:'15, 10, 9, 10, 10'})`),'below_target');
assert.equal(evaluate(`prescriptionAdherence(${exactPerSetRepsDefinition},{type:'body',completed:true,sets:'6',reps:'15, 10, 10, 10, 10, 1'})`),'modified','an extra set does not satisfy an exact five-set prescription');
const exactPerSetAbove=JSON.parse(evaluate(`JSON.stringify(prescriptionAdherenceDetail(${exactPerSetRepsDefinition},{type:'body',completed:true,sets:'5',reps:'15, 10, 11, 10, 10'}))`));
assert.equal(exactPerSetAbove.value,'modified','exceeding an exact per-set target is a modification');
assert.deepEqual(exactPerSetAbove.reasons.find(reason=>reason.code==='reps_above_target'),{code:'reps_above_target',componentName:'Set 3',actual:11,expected:10});
assert.equal(evaluate(`formatAdherenceReason(${JSON.stringify(exactPerSetAbove.reasons.find(reason=>reason.code==='reps_above_target'))})`),'Set 3: 11 reps completed vs 10 prescribed','the above-target reason is coach-readable');
const diagnosticRepDefinition=`{id:'diagnosticRepTest',name:'Diagnostic repetition test',type:'body',prescription:'Set 1: 2:00 test-standard diagnostic; Sets 2–5: 10 reps',sets:5,prescribedReps:[null,10,10,10,10],diagnosticRepSets:[{setNumber:1,durationSeconds:120}]}`;
assert.deepEqual(
 JSON.parse(evaluate(`JSON.stringify(adherenceTarget(${diagnosticRepDefinition}))`)),
 {kind:'reps',sets:5,exactRepsBySet:[null,10,10,10,10],diagnosticRepSets:[{setNumber:1,durationSeconds:120}]},
 'diagnostic repetition metadata preserves an untargeted scored set alongside exact back-off targets'
);
assert.deepEqual(
 JSON.parse(evaluate(`JSON.stringify(repetitionTargetsForFill(adherenceTarget(${diagnosticRepDefinition}),5))`)),
 [null,10,10,10,10],
 'Fill prescribed retains a blank diagnostic score while resolving the four exact back-off targets'
);
assert.match(evaluate('fillPrescribedResult.toString()'),/prescribedValue==null[\s\S]*selectInput\.value=''[\s\S]*custom\.value=''/,'Fill prescribed explicitly clears rather than invents the diagnostic score');
const diagnosticRepMarkup=evaluate(`setRepLogger({sets:'5',reps:''},getSetPlan(${diagnosticRepDefinition}),'body',${diagnosticRepDefinition})`);
assert.match(diagnosticRepMarkup,/Set 1 reps <span class="set-target">2:00 diagnostic · record total reps<\/span>/,'the first-set helper makes the timed diagnostic visible without adding a timer');
assert.match(diagnosticRepMarkup,/Set 2 reps <span class="set-target">Target 10<\/span>/,'back-off sets retain exact repetition helpers');
assert.equal(evaluate(`prescriptionAdherence(${diagnosticRepDefinition},{type:'body',completed:true,sets:'5',reps:'25, 10, 10, 10, 10'})`),'met','an untargeted diagnostic score above the former 17-repetition cap is not modified');
assert.equal(evaluate(`prescriptionAdherence(${diagnosticRepDefinition},{type:'body',completed:true,sets:'5',reps:'0, 10, 10, 10, 10'})`),'met','zero is a recorded nonnegative whole-number diagnostic score rather than a missing value');
const missingDiagnostic=JSON.parse(evaluate(`JSON.stringify(prescriptionAdherenceDetail(${diagnosticRepDefinition},{type:'body',completed:true,sets:'5',reps:', 10, 10, 10, 10'}))`));
assert.equal(missingDiagnostic.value,'partial','a missing diagnostic result keeps the five-set workout incomplete');
assert.deepEqual(missingDiagnostic.reasons.find(reason=>reason.code==='sets_below_target'),{code:'sets_below_target',actual:4,expected:5});
assert.equal(evaluate(`prescriptionAdherence(${diagnosticRepDefinition},{type:'body',completed:true,sets:'5',reps:'25, 10, 9, 10, 10'})`),'below_target','a below-target back-off set remains below target');
assert.equal(evaluate(`prescriptionAdherence(${diagnosticRepDefinition},{type:'body',completed:true,sets:'5',reps:'25, 10, 11, 10, 10'})`),'modified','an above-target back-off set remains modified');
assert.equal(evaluate(`prescriptionAdherence(${diagnosticRepDefinition},{type:'body',completed:true,sets:'5',reps:'-1, 10, 10, 10, 10'})`),'not_assessable','diagnostic scores must be nonnegative whole numbers');
assert.equal(evaluate(`prescriptionAdherence({type:'body',prescription:'3 × 8',sets:3},{type:'body',completed:true,sets:'3',reps:'9, 8, 8'})`),'met','uniform repetition prescriptions retain minimum-target behavior');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(adherenceTarget({type:'timed',prescription:'3 × 30 sec',sets:3,prescribedTimes:['0:30','0:25','0:20']}))`)),{kind:'timed',sets:3,minSecondsBySet:[30,25,20]},'per-set time targets retain their existing behavior');

assert.equal(evaluate(`prescriptionAdherence({type:'body',prescription:'5 × 6',sets:5},{type:'body',completed:true,sets:'5',reps:'6, 6, 6, 6, 4'})`),'below_target');
assert.equal(evaluate(`prescriptionAdherence({type:'weighted',prescription:'3 × 8–10',sets:3},{type:'weighted',completed:true,sets:'3',reps:'10, 10, 10'})`),'met');
assert.equal(evaluate(`prescriptionAdherence({type:'weighted',prescription:'3 × 8–10',sets:3},{type:'weighted',completed:true,sets:'3',reps:'8, 8, 6'})`),'below_target');
assert.equal(evaluate(`prescriptionAdherence({type:'weighted',prescription:'2 × 12–15',sets:2},{type:'weighted',completed:true,sets:'2',reps:'10, 10'})`),'below_target');
assert.equal(evaluate(`prescriptionAdherence({type:'cardio',prescription:'25–30 minutes'},{type:'cardio',completed:true,minutes:'20'})`),'below_target');
assert.equal(evaluate(`prescriptionAdherence({type:'timed',prescription:'3 × 25–30 sec',sets:3},{type:'timed',completed:true,times:'25, 30, 25'})`),'met');
assert.equal(evaluate(`prescriptionAdherence({type:'timed',prescription:'3 × 25–30 sec',sets:3},{type:'timed',completed:true,times:'25, 20, 25'})`),'below_target');
assert.equal(evaluate(`prescriptionAdherence({type:'weighted',prescription:'3 × 8',sets:3,optional:true},{type:'weighted',completed:false})`),'not_applicable');
assert.equal(evaluate(`prescriptionAdherence({type:'weighted',prescription:'95 lb total for 2 × 8',sets:2,targetLoad:95,targetLoadVariation:'Barbell',variations:['Barbell','Dumbbells']},{type:'weighted',completed:true,variation:'Dumbbells',load:'30',sets:'2',reps:'8, 8'})`),'modified','a substitution is recorded explicitly instead of being treated as the targeted load');
assert.equal(evaluate(`prescriptionAdherence(LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='romanianDeadlift'),{type:'weighted',completed:true,variation:'Barbell',load:'100',loadMode:'plates',barWeight:'45',sets:'2',reps:'8, 8'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='romanianDeadlift'),{type:'weighted',completed:true,variation:'Barbell',load:'90',loadMode:'plates',barWeight:'45',sets:'2',reps:'8, 8'})`),'modified');
assert.equal(evaluate(`prescribedEnteredLoad(185,'platesPerSide',45)`),70,'quick fill preserves per-side plate entry while reaching the active trap-bar target');
assert.equal(evaluate(`prescribedEnteredLoad(145,'plates',45)`),100,'quick fill preserves combined-plate entry while reaching total prescribed load');
assert.equal(evaluate(`prescribedEnteredLoad(30,'','')`),30,'non-bar exercises retain their direct prescribed load');
const aboveTargetLoad=JSON.parse(evaluate(`JSON.stringify(prescriptionAdherenceDetail(LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='romanianDeadlift'),{type:'weighted',completed:true,variation:'Barbell',load:'110',loadMode:'plates',barWeight:'45',sets:'2',reps:'8, 8'}))`));
assert.equal(aboveTargetLoad.value,'modified');
assert.ok(aboveTargetLoad.reasons.some(reason=>reason.code==='load_above_target'));
assert.equal(evaluate(`prescriptionAdherence({type:'carry',prescription:'Carry with good posture'},{type:'carry',completed:true,load:'45'})`),'not_assessable');
const day1Carry=`LEGACY_SESSIONS.day1.exercises.find(exercise=>exercise.id==='loadedCarry')`;
const august9Carry=`{exerciseId:'loadedCarry',name:'Farmer carry',type:'carry',unit:'lb per hand',variation:'Farmer carry',load:'45',sets:'4',distance:'40',carrySeconds:'30',rpe:'6',completed:true}`;
assert.equal(evaluate(`prescriptionAdherence(${day1Carry},${august9Carry})`),'met','4 prescribed trips at approximately 40 yd are met by 4 trips at 40 yd');
assert.equal(evaluate(`prescriptionAdherence(${day1Carry},{...${august9Carry},sets:'3'})`),'partial','fewer completed trips produce partial adherence');
assert.equal(evaluate(`prescriptionAdherence(${day1Carry},{...${august9Carry},distance:'25'})`),'below_target','a completed per-trip distance below the approximate target is below target');
assert.equal(evaluate(`prescriptionAdherence(${day1Carry},{...${august9Carry},carrySeconds:'90'})`),'met','carry duration is ignored when the prescription has no duration target');
assert.equal(evaluate(`prescriptionAdherence({type:'carry',sets:4,prescription:'4 trips of approximately 30–40 yd'},{...${august9Carry},load:'5'})`),'met','carry load is ignored when the prescription has no load target');
assert.equal(evaluate(`prescriptionAdherence(${day1Carry},{...${august9Carry},load:'5'})`),'modified','the explicit current carry load is assessable');
assert.equal(evaluate(`summary(${august9Carry},${day1Carry})`),'4 trips × 40 yd · approximately 30 sec/trip · 45 lb/hand · RPE 6');
assert.equal(evaluate(`compactResultSummary(${day1Carry},${august9Carry})`),'4 trips × 40 yd · approximately 30 sec/trip · 45 lb/hand · RPE 6');
const august9CarryMarkdown=evaluate(`markdownExercise(${day1Carry},${august9Carry},{id:'august-9-day-1',date:'2026-08-09',dayKey:'day1',programVersion:'1.4'})`);
assert.match(august9CarryMarkdown,/Prescription adherence: Met/);
assert.match(august9CarryMarkdown,/Completed result: 4 trips × 40 yd · approximately 30 sec\/trip · 45 lb\/hand · RPE 6/);
assert.doesNotMatch(august9CarryMarkdown,/4 sets · 40 yd/,'chat export does not describe carry trips as sets');
assert.equal(evaluate(`prescriptionAdherence({type:'weighted',prescription:'3 × 8',sets:3},{type:'weighted',completed:true,reps:'',load:'50'})`),'partial');
assert.equal(evaluate(`prescriptionAdherence({type:'weighted',prescription:'3 × 8',sets:3},{type:'weighted',completed:true,reps:'1',adherenceOverride:{value:'met',reason:'Coach-approved modified set'}})`),'met');

assert.equal(evaluate(`activeCoachOverlay('1.3','day2','lateralRaise','2026-08-03').status`),'resolved','the resolved directive remains visible in its historical date context');
assert.equal(evaluate(`activeCoachOverlay('1.4','day2','lateralRaise','2026-08-11').status`),'resolved','the v1.4 directive remains visible before its resolution date');
assert.equal(evaluate(`activeCoachOverlay('1.4','day2','lateralRaise','2026-08-12')`),null,'the resolved directive leaves workouts on and after August 12');
assert.equal(evaluate(`activeCoachOverlay('1.4.1','day2','lateralRaise','2026-08-12')`),null,'v1.4.1 has no active lateral-raise overlay');
assert.equal(evaluate(`activeCoachOverlay('1.4.2','day2','lateralRaise','2026-08-16')`),null,'v1.4.2 has no active lateral-raise overlay');
assert.equal(evaluate(`activeCoachOverlay('1.4.3','day2','lateralRaise','2026-08-18')`),null,'v1.4.3 has no active lateral-raise overlay');
assert.equal(evaluate(`activeCoachOverlay('1.4.4','day2','lateralRaise','2026-08-19')`),null,'v1.4.4 has no active lateral-raise overlay');
evaluate(`activeProgramContext={...currentProgramMeta(),version:'1.4'};activeSessionDefinition=LEGACY_SESSIONS.day2;activeWorkoutDate='2026-08-11'`);
const historicalOverlayCard=evaluate(`exerciseCard(LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='lateralRaise'),0,defaultExerciseState(LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='lateralRaise')))`);
assert.match(historicalOverlayCard,/ACTIVE COACH NOTE/);
evaluate(`activeProgramContext=currentProgramMeta();activeSessionDefinition=LEGACY_SESSIONS.day2;activeWorkoutDate='2026-08-12'`);
const currentLateralCard=evaluate(`exerciseCard(LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='lateralRaise'),0,defaultExerciseState(LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='lateralRaise')))`);
assert.doesNotMatch(currentLateralCard,/ACTIVE COACH NOTE/);
assert.match(currentLateralCard,/above 33 lb displayed per side on the same pain-free cable setup.*44 lb.*2 × 12–15/);
assert.match(currentLateralCard,/value="Cable lateral raise" selected/);
assert.match(currentLateralCard,/<details class="exercise-extras"/,'notes and pain use progressive disclosure');
assert.match(currentLateralCard,/data-completion-label/,'the completion action remains at the end of the logging flow');
const activeStrength1PushupCard=evaluate(`exerciseCard(${activeStrength1Pushups},0,defaultExerciseState(${activeStrength1Pushups}))`);
assert.match(activeStrength1PushupCard,/<p class="exercise-notes-prompt" id="exercise-notes-prompt-0"><strong>Log in Exercise notes<\/strong><span>___ straight, set 1 RPE ___\/10, stopped because ___<\/span><\/p>/,'the Strength 1 opener cue remains visible while the notes drawer is closed');
assert.match(activeStrength1PushupCard,/placeholder="___ straight, set 1 RPE ___\/10, stopped because ___" aria-describedby="exercise-notes-prompt-0"/,'the existing notes textarea is accessibly associated with the visible cue');
assert.doesNotMatch(activeStrength1PushupCard,/data-field="set1Rpe"|data-field="stopReason"/,'the cue adds no new completed-result fields');
const strength2PushupCard=evaluate(`exerciseCard(SESSIONS.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='handReleasePushups'),0,defaultExerciseState(SESSIONS.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='handReleasePushups')))`);
const strength3PushupCard=evaluate(`exerciseCard(SESSIONS.strengthLowerSdc.exercises.find(exercise=>exercise.id==='handReleasePushups'),0,defaultExerciseState(SESSIONS.strengthLowerSdc.exercises.find(exercise=>exercise.id==='handReleasePushups')))`);
const historicalV1531PushupCard=evaluate(`exerciseCard(frozenV1531Strength1Snapshot().exercises.find(exercise=>exercise.id==='handReleasePushups'),0,defaultExerciseState(frozenV1531Strength1Snapshot().exercises.find(exercise=>exercise.id==='handReleasePushups')))`);
[strength2PushupCard,strength3PushupCard,historicalV1531PushupCard].forEach(card=>assert.doesNotMatch(card,/exercise-notes-prompt|___ straight/,'the long-set cue stays scoped to the active v1.5.33 Strength 1 definition'));
const legacyLateralCard=evaluate(`exerciseCard(LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='lateralRaise'),0,{exerciseId:'lateralRaise',name:'Dumbbell lateral raises',type:'weighted',unit:'lb per hand'})`);
assert.match(legacyLateralCard,/value="Dumbbell lateral raise" selected/,'legacy lateral-raise records without a variation remain identified as dumbbell work');
assert.match(legacyLateralCard,/data-unit="lb per hand"/);

const rotation=evaluate(`nextWorkoutDay([
 {id:'legacy-primary',dayKey:'day1',sessionType:'primary'},
 {id:'recovery',dayKey:'recovery',sessionType:'recovery'}
])`);
assert.equal(rotation,'strengthUpperAft','a recent legacy primary session enters the new rotation at its first container');
assert.equal(evaluate('nextWorkoutDay([])'),'strengthUpperAft');
assert.equal(evaluate(`nextWorkoutDay([
 {id:'first',dayKey:'strengthUpperAft',sessionType:'primary',advancesPrimaryRotation:true}
])`),'strengthHeavyCarry','Strength 1 advances directly to Strength 2');
assert.equal(evaluate(`nextWorkoutDay([
 {id:'second',dayKey:'strengthHeavyCarry',sessionType:'primary',advancesPrimaryRotation:true}
])`),'strengthLowerSdc','Strength 2 advances directly to Strength 3');
assert.equal(evaluate(`nextWorkoutDay([
 {id:'third',dayKey:'strengthLowerSdc',sessionType:'primary',advancesPrimaryRotation:true}
])`),'strengthUpperAft','Strength 3 wraps directly to Strength 1');
assert.equal(evaluate(`nextWorkoutDay([
 {id:'retired-run-1',dayKey:'runStageA',sessionType:'primary',advancesPrimaryRotation:true}
])`),'strengthHeavyCarry','retired Run 1 anchors after Strength 1 and advances to Strength 2');
assert.equal(evaluate(`nextWorkoutDay([
 {id:'retired-aerobic',dayKey:'aerobicBase',sessionType:'primary',advancesPrimaryRotation:true}
])`),'strengthLowerSdc','retired Aerobic Base anchors after Strength 2 and advances to Strength 3');
assert.equal(evaluate(`nextWorkoutDay([
 {id:'retired-run-2',dayKey:'runStageB',sessionType:'primary',advancesPrimaryRotation:true}
])`),'strengthUpperAft','retired Run 2 anchors after Strength 3 and wraps to Strength 1');
assert.equal(evaluate(`nextWorkoutDay([
 {id:'primary',dayKey:'runStageB',sessionType:'primary',advancesPrimaryRotation:true,date:'2026-09-16',updatedAt:'2026-09-16T18:00:00Z'},
 {id:'microdose',dayKey:'skillMicrodose',sessionType:'skill_microdose',advancesPrimaryRotation:false}
])`),'strengthUpperAft','a skill microdose must not advance the primary rotation');
assert.equal(evaluate(`nextWorkoutDay([
 {id:'synthetic-sep18-strength-1',date:'2026-09-18',updatedAt:'2026-09-18T18:00:00Z',dayKey:'strengthUpperAft',sessionType:'primary',advancesPrimaryRotation:true,programVersion:'1.5.9'},
 {id:'synthetic-sep20-run-1',date:'2026-09-20',updatedAt:'2026-09-20T18:00:00Z',dayKey:'runStageA',sessionType:'primary',advancesPrimaryRotation:true,programVersion:'1.5.10'}
])`),'strengthHeavyCarry','a newer retired Run 1 preserves the Strength 1 anchor and defaults the next workout to Strength 2');
assert.equal(evaluate(`nextWorkoutDay([
 {id:'alternative',dayKey:'day1IllnessRecovery',rotationDayKey:'day1',sessionType:'primary',advancesPrimaryRotation:true,date:'2026-09-10',updatedAt:'2026-09-10T18:00:00Z'}
])`),'strengthUpperAft','a retired primary alternative remains primary history but cannot map into the new active rotation');
assert.equal(evaluate(`isPrimaryEntry({dayKey:'day1IllnessRecovery',rotationDayKey:'day1',sessionType:'primary',advancesPrimaryRotation:true})`),true,'the alternative counts as a primary workout');
assert.equal(evaluate(`isPrimaryEntry({dayKey:'day3',sessionType:'primary',advancesPrimaryRotation:true})`),true,'legacy Day 1–Day 4 keys remain primary independently of active rotation membership');
assert.equal(evaluate(`['runStageA','aerobicBase','runStageB'].every(dayKey=>isPrimaryEntry({dayKey,sessionType:'primary',advancesPrimaryRotation:true}))`),true,'retired v1.5.10 containers remain primary independently of active rotation membership');
assert.equal(evaluate(`isPrimaryEntry({dayKey:'day1',sessionType:'primary',advancesPrimaryRotation:false})`),false,'an explicit non-advancing auxiliary session cannot affect rotation even with a standard day key');
assert.equal(evaluate(`nextWorkoutDay([{dayKey:'day1',sessionType:'primary',advancesPrimaryRotation:false}])`),'strengthUpperAft','non-advancing sessions are ignored by automatic defaults');
assert.equal(evaluate('PROGRAM.currentRunStage'),null,'a skill microdose template never creates an active AFT run stage');

const completeMicrodose=`{
 id:'microdose-1',date:'2026-08-06',dayKey:'skillMicrodose',sessionType:'skill_microdose',
 exercises:[
  {exerciseId:'handReleasePushups',type:'body',completed:true,sets:'3',reps:'4, 4, 4'},
  {exerciseId:'plank',type:'timed',completed:true,sets:'3',times:'20, 20, 20'}
 ]
}`;
const completeVolumeMicrodose=`{
 id:'volume-microdose-1',date:'2026-10-28',dayKey:'hrpuVolumeMicrodose',sessionType:'skill_microdose',
 templateId:'aft-hrpu-volume-microdose',weeklySkillDoseGroupId:'aft_pushup_plank_microdose',
 requiredExerciseIds:['handReleasePushups'],advancesPrimaryRotation:false,
 exercises:[{exerciseId:'handReleasePushups',type:'body',completed:true,sets:'4',reps:'5, 5, 5, 5'}]
}`;
assert.equal(evaluate(`weeklySkillDoseState('2026-08-06',{source:[${completeMicrodose}]}).status`),'full');
assert.equal(evaluate(`weeklySkillDoseState('2026-10-28',{source:[${completeVolumeMicrodose}]}).status`),'full','the HRPU-only volume template completes its explicit required exercise set');
assert.equal(evaluate(`weeklySkillDoseState('2026-10-28',{source:[${completeVolumeMicrodose},${completeMicrodose}]}).status`),'full','either template consumes the shared weekly group allowance');
assert.equal(evaluate(`weeklySkillDoseState('2026-10-28',{source:[{
 id:'other-group',date:'2026-10-28',dayKey:'skillMicrodose',sessionType:'skill_microdose',weeklySkillDoseGroupId:'different_group',
 requiredExerciseIds:['handReleasePushups'],exercises:[{exerciseId:'handReleasePushups',completed:true,reps:'5'}]
}]}).status`),'available','a different weekly group does not consume the push-up/plank allowance');
assert.equal(evaluate(`weeklySkillDoseEntryStatus({
 id:'snapshot-required',date:'2026-10-28',dayKey:'hrpuVolumeMicrodose',sessionType:'skill_microdose',
 prescriptionSnapshot:{sessionKey:'hrpuVolumeMicrodose',templateId:'aft-hrpu-volume-microdose',requiredExerciseIds:['handReleasePushups']},
 exercises:[{exerciseId:'handReleasePushups',completed:true,reps:'5, 5'}]
})`),'full','snapshot-backed required-exercise metadata governs completion');
assert.equal(evaluate(`weeklySkillDoseEntryStatus({
 id:'legacy-original-partial',date:'2026-08-06',dayKey:'skillMicrodose',sessionType:'skill_microdose',
 exercises:[{exerciseId:'handReleasePushups',completed:true,reps:'4, 4, 4'}]
})`),'partial','snapshotless original AFT Skill Microdose keeps its HRPU-plus-plank fallback');
assert.equal(evaluate(`weeklySkillDoseState('2026-08-06',{source:[{
 id:'blank-complete',date:'2026-08-06',dayKey:'skillMicrodose',sessionType:'skill_microdose',exercises:[
  {exerciseId:'handReleasePushups',type:'body',completed:true,reps:''},{exerciseId:'plank',type:'timed',completed:true,times:''}
 ]
}]}).status`),'partial','completion checks without logged results do not satisfy the full weekly dose');
assert.equal(evaluate(`weeklySkillDoseState('2026-08-10',{source:[${completeMicrodose}]}).status`),'available','the weekly slot resets on Monday without carrying a missed session');
assert.equal(evaluate(`weeklySkillDoseState('2026-08-06',{source:[{
 id:'day3-full',date:'2026-08-05',dayKey:'day3',sessionType:'primary',exercises:[
  {exerciseId:'handReleasePushups',type:'body',completed:true,reps:'4, 4, 4'},
  {exerciseId:'plank',type:'timed',completed:true,times:'20, 20'}
 ]
}]}).full.entry.dayKey`),'day3','the full Day 3 bundle satisfies the shared weekly dose');
assert.equal(evaluate(`weeklySkillDoseState('2026-08-06',{source:[{
 id:'day3-partial',date:'2026-08-05',dayKey:'day3',sessionType:'primary',exercises:[
  {exerciseId:'handReleasePushups',type:'body',completed:true,reps:'4, 4, 4'},
  {exerciseId:'plank',type:'timed',completed:false,times:''}
 ]
}]}).status`),'partial','partial Day 3 practice warns without closing the weekly slot');
assert.equal(evaluate(`weeklySkillDoseState('2026-08-12',{source:[{
 id:'v14-day3',date:'2026-08-12',dayKey:'day3',sessionType:'primary',programVersion:'1.4',exercises:[
  {exerciseId:'handReleasePushups',type:'body',completed:true,reps:'4, 4, 4'},
  {exerciseId:'plank',type:'timed',completed:true,times:'20, 20'}
 ]
}]}).status`),'available','v1.4 Day 3 cannot satisfy the standalone weekly microdose slot');
assert.equal(evaluate(`weeklySkillDoseState('2026-08-12',{source:[{
 id:'v141-day3',date:'2026-08-12',dayKey:'day3',sessionType:'primary',programVersion:'1.4.1',exercises:[
  {exerciseId:'handReleasePushups',type:'body',completed:true,reps:'4, 4, 4'},
  {exerciseId:'plank',type:'timed',completed:true,times:'20, 20'}
 ]
}]}).status`),'available','v1.4.1 remains in the standalone-microdose era');
assert.equal(evaluate(`programVersionAtLeast('1.4.1','1.4')`),true);
assert.equal(evaluate(`programVersionAtLeast('1.4.2','1.4')`),true);
assert.equal(evaluate(`programVersionAtLeast('1.4.3','1.4')`),true);
assert.equal(evaluate(`programVersionAtLeast('1.4.4','1.4')`),true);
assert.equal(evaluate(`nextWorkoutDay([
 {id:'primary-before-volume',dayKey:'strengthUpperAft',sessionType:'primary',advancesPrimaryRotation:true,date:'2026-10-27'},
 ${completeVolumeMicrodose}
])`),'strengthHeavyCarry','the HRPU Volume Microdose never advances or resets the primary rotation');

const microdosePreviousSource=`[
 {id:'old-original',date:'2026-10-30',updatedAt:'2026-10-30T18:00:00.000Z',dayKey:'skillMicrodose',sessionType:'skill_microdose',
  templateName:'AFT Skill Microdose',exercises:[{exerciseId:'handReleasePushups',type:'body',completed:true,reps:'4, 4, 4'}]},
 {id:'new-volume',date:'2026-10-29',updatedAt:'2026-10-29T18:00:00.000Z',dayKey:'hrpuVolumeMicrodose',sessionType:'skill_microdose',
  templateId:'aft-hrpu-volume-microdose',templateName:'Optional HRPU Volume Microdose',exercises:[{exerciseId:'handReleasePushups',type:'body',completed:true,reps:'5, 5, 5, 5'}]}
]`;
assert.equal(evaluate(`previousResultData(SESSIONS.hrpuVolumeMicrodose.exercises[0],'',{source:${microdosePreviousSource},excludeEntryId:null,templateId:'aft-hrpu-volume-microdose'}).selected.entry.id`),'new-volume','volume-microdose comparisons stay within the new template identity');
assert.equal(evaluate(`previousResultData(SESSIONS.skillMicrodose.exercises[0],'',{source:${microdosePreviousSource},excludeEntryId:null,templateId:'aft-skill-microdose'}).selected.entry.id`),'old-original','snapshotless original microdose history stays bound to its legacy template identity');
assert.equal(evaluate(`resultSessionSource(${microdosePreviousSource}[1],${microdosePreviousSource}[1].exercises[0])`),'Optional HRPU Volume Microdose','comparison labels use the saved template name');

const microPushups='SESSIONS.skillMicrodose.exercises.find(exercise=>exercise.id==="handReleasePushups")';
const microPlank='SESSIONS.skillMicrodose.exercises.find(exercise=>exercise.id==="plank")';
assert.equal(evaluate(`prescriptionAdherence(${microPushups},{type:'body',completed:true,sets:'3',reps:'4, 4, 4'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${microPushups},{type:'body',completed:true,sets:'3',reps:'4, 4, 3'})`),'below_target');
assert.equal(evaluate(`prescriptionAdherence(${microPushups},{type:'body',completed:true,sets:'3',reps:'4, 4'})`),'partial');
assert.equal(evaluate(`prescriptionAdherence(${microPushups},{type:'body',completed:false,sets:'3',reps:''})`),'not_applicable');
assert.equal(evaluate(`prescriptionAdherence(${microPlank},{type:'timed',completed:true,sets:'3',times:'20, 20, 20'})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${microPlank},{type:'timed',completed:true,sets:'3',times:'20, 19, 20'})`),'below_target');
assert.equal(evaluate(`prescriptionAdherence(${microPlank},{type:'timed',completed:true,sets:'3',times:'20, 20'})`),'partial');
assert.equal(evaluate(`prescriptionAdherence(${microPlank},{type:'timed',completed:false,sets:'3',times:''})`),'not_applicable');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(validRepValues('5, , 4, invalid, 0, '))`)),[5,4,0],'only explicit nonblank nonnegative whole-number repetitions count');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(repVolumeSummary('5, , 4, invalid, 0, ',4))`)),{
 setsLogged:3,totalReps:9,text:'Sets logged: 3 of 4 · Total reps: 9'
});
assert.match(evaluate(`(()=>{const prior=activeSessionDefinition;activeSessionDefinition=SESSIONS.hrpuVolumeMicrodose;const html=setRepLogger({sets:'4',reps:'5, , 4'},getSetPlan(SESSIONS.hrpuVolumeMicrodose.exercises[0]),'body',SESSIONS.hrpuVolumeMicrodose.exercises[0]);activeSessionDefinition=prior;return html})()`),/data-rep-volume-summary[^>]*>Sets logged: 2 of 4 · Total reps: 9/,'the volume template renders a live derived total');
assert.doesNotMatch(evaluate(`(()=>{const prior=activeSessionDefinition;activeSessionDefinition=SESSIONS.skillMicrodose;const definition=SESSIONS.skillMicrodose.exercises[0];const html=setRepLogger({sets:'3',reps:'4, 4'},getSetPlan(definition),'body',definition);activeSessionDefinition=prior;return html})()`),/data-rep-volume-summary/,'the original AFT Skill Microdose keeps its existing logger');

assert.equal(evaluate(`totalLoadValue({load:'35',loadMode:'platesPerSide',barWeight:'45'})`),115);
assert.equal(evaluate(`totalLoadValue({load:'70',loadMode:'plates',barWeight:'45'})`),115);
assert.equal(evaluate(`totalLoadValue({load:'115'})`),115,'a legacy load without a mode remains a total');
assert.equal(evaluate(`totalLoadValue({load:'160',loadMode:'',barWeight:''})`),160,'leg press remains combined plate weight with no carriage or starting resistance added');

const deadliftPlateOptions=JSON.parse(evaluate(`JSON.stringify(plateCalculatorOptions(205,45))`));
assert.equal(deadliftPlateOptions.exact,true);
assert.equal(deadliftPlateOptions.lower.perSide,80);
assert.deepEqual(deadliftPlateOptions.lower.plates,[{weight:45,count:1},{weight:35,count:1}]);
assert.equal(deadliftPlateOptions.lower.total,205);
const customBarPlateOptions=JSON.parse(evaluate(`JSON.stringify(plateCalculatorOptions(185,55))`));
assert.equal(customBarPlateOptions.lower.perSide,65);
assert.deepEqual(customBarPlateOptions.lower.plates,[{weight:45,count:1},{weight:10,count:2}]);
const legPressPlateOptions=JSON.parse(evaluate(`JSON.stringify(plateCalculatorOptions(160,0))`));
assert.equal(legPressPlateOptions.exact,true);
assert.equal(legPressPlateOptions.lower.perSide,80);
assert.deepEqual(legPressPlateOptions.lower.plates,[{weight:45,count:1},{weight:35,count:1}]);
const baseOnlyPlateOptions=JSON.parse(evaluate(`JSON.stringify(plateCalculatorOptions(45,45))`));
assert.equal(baseOnlyPlateOptions.exact,true);
assert.deepEqual(baseOnlyPlateOptions.lower.plates,[]);
const nearestPlateOptions=JSON.parse(evaluate(`JSON.stringify(plateCalculatorOptions(187.5,45))`));
assert.equal(nearestPlateOptions.exact,false);
assert.equal(nearestPlateOptions.lower.total,185);
assert.deepEqual(nearestPlateOptions.lower.plates,[{weight:45,count:1},{weight:25,count:1}]);
assert.equal(nearestPlateOptions.higher.total,190);
assert.deepEqual(nearestPlateOptions.higher.plates,[{weight:45,count:1},{weight:25,count:1},{weight:2.5,count:1}]);
assert.equal(evaluate(`plateCalculatorOptions(40,45)`),null,'a planned barbell total below the bar is invalid');
assert.equal(evaluate(`plateCalculatorOptions('not-a-load',45)`),null,'a nonnumeric planned load is invalid');
assert.equal(evaluate(`plateCalculatorKind({'Trap / hex bar':45},'Trap / hex bar')`),'bar');
assert.equal(evaluate(`plateCalculatorKind({},'Leg press')`),'platesOnly','the confirmed generic leg press uses combined plate weight');
assert.equal(evaluate(`plateCalculatorKind({},'Plate-loaded leg press')`),'platesOnly');
assert.equal(evaluate(`plateCalculatorKind({},'Selectorized leg press')`),'');
assert.equal(evaluate(`plateCalculatorKind({},'Torque Fitness TANK M4 · Level 3')`),'','TANK equipment never receives a plate calculator');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(plateCalculatorLoadFields('bar',plateCalculatorOptions(185,45).lower,'platesPerSide',45))`)),{load:'70',loadMode:'platesPerSide',barWeight:'45'});
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(plateCalculatorLoadFields('bar',plateCalculatorOptions(185,55).lower,'total',55))`)),{load:'185',loadMode:'total',barWeight:'55'},'total-mode Apply retains an explicitly confirmed custom bar for calculator round trips');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(plateCalculatorLoadFields('platesOnly',plateCalculatorOptions(160,0).lower,'',0))`)),{load:'160',loadMode:'',barWeight:''},'leg-press Apply stores only the existing direct combined-plate value');
assert.equal(evaluate(`plateCalculatorBase({querySelector:selector=>({value:selector.includes('barWeight')?'':'total'})},'Trap / hex bar',{'Trap / hex bar':45})`),null,'a legacy direct total with no saved bar never infers the definition default');
assert.equal(evaluate(`plateCalculatorBase({querySelector:selector=>({value:selector.includes('barWeight')?'':'platesPerSide'})},'Trap / hex bar',{'Trap / hex bar':45})`),45,'a plate-entry mode may use its configured bar default');
const deadliftBarWeights={'Trap / hex bar':45,'Conventional barbell':45,'Sumo barbell':45};
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(weightedVariationTransition('Trap / hex bar','Conventional barbell',{load:'70',loadMode:'platesPerSide',barWeight:'45'},${JSON.stringify(deadliftBarWeights)},['Trap / hex bar']))`)),{
 load:'140',loadMode:'plates',barWeight:'45',cleared:false,preservedTotal:185
},'changing compatible bar variations preserves the 185-lb total while converting the entry mode');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(weightedVariationTransition('Conventional barbell','Trap / hex bar',{load:'140',loadMode:'plates',barWeight:'45'},${JSON.stringify(deadliftBarWeights)},['Trap / hex bar']))`)),{
 load:'70',loadMode:'platesPerSide',barWeight:'45',cleared:false,preservedTotal:185
},'returning to the trap bar restores per-side entry without changing total load');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(weightedVariationTransition('Barbell','Smith machine',{load:'110',loadMode:'plates',barWeight:'45'},{Barbell:45,'Smith machine':20},[]))`)),{
 load:'135',loadMode:'plates',barWeight:'20',cleared:false,preservedTotal:155
},'compatible bar changes account for different known starting weights');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(weightedVariationTransition('Conventional barbell','Trap / hex bar',{load:'30',loadMode:'total',barWeight:''},${JSON.stringify(deadliftBarWeights)},['Trap / hex bar']))`)),{
 load:'30',loadMode:'total',barWeight:'',cleared:false,preservedTotal:30
},'a total below the next bar weight remains an explicit total instead of producing negative plates');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(weightedVariationTransition('Trap / hex bar','Dumbbells',{load:'70',loadMode:'platesPerSide',barWeight:'45'},${JSON.stringify(deadliftBarWeights)},['Trap / hex bar']))`)),{
 load:'',loadMode:'',barWeight:'',cleared:true,preservedTotal:null
},'changing from bar equipment to an incompatible variation clears only the load fields');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(weightedVariationTransition('Dumbbells','Trap / hex bar',{load:'40',loadMode:'',barWeight:''},${JSON.stringify(deadliftBarWeights)},['Trap / hex bar']))`)),{
 load:'',loadMode:'',barWeight:'',cleared:true,preservedTotal:null
},'changing from non-bar equipment to a bar does not reinterpret the old raw number');
assert.equal(evaluate(`weightedVariationTransition('Trap / hex bar','Trap / hex bar',{load:'70',loadMode:'platesPerSide',barWeight:'45'},${JSON.stringify(deadliftBarWeights)},['Trap / hex bar'])`),null,'initial and unchanged variation renders never transform saved fields');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(weightedVariationTransition('Machine lat pulldown','Seated lat pulldown',{load:'110',loadMode:'',barWeight:''},{},[]))`)),{
 load:'',loadMode:'',barWeight:'',cleared:true,preservedTotal:null
},'switching machine-specific pulldown branches clears the non-comparable displayed load');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(weightedVariationTransition('Seated lat pulldown','Machine lat pulldown',{load:'198',loadMode:'',barWeight:''},{},[]))`)),{
 load:'',loadMode:'',barWeight:'',cleared:true,preservedTotal:null
},'switching back to the machine branch also requires an explicitly confirmed load');
assert.equal(evaluate(`weightedVariationTransition('Assisted pull-up','Band-assisted pull-up',{load:'40',loadMode:'',barWeight:''},{},[])`),null,'the shared assisted-pull-up stable identity retains its existing transition behavior');
assert.equal(evaluate(`shouldSyncPlateCalculatorTarget(true,'true')`),false,'a manually edited planner target survives load-mode and bar-setting refreshes');
assert.equal(evaluate(`shouldSyncPlateCalculatorTarget(true,undefined)`),true,'a clean planner target follows the canonical load');
assert.equal(evaluate(`shouldSyncPlateCalculatorTarget(false,undefined)`),false);
assert.equal(evaluate(`plateCalculatorPlanSurvivesVariation('Trap / hex bar','Conventional barbell',${JSON.stringify(deadliftBarWeights)})`),true,'a manually edited plan survives compatible bar-to-bar variation changes');
assert.equal(evaluate(`plateCalculatorPlanSurvivesVariation('Trap / hex bar','Dumbbells',${JSON.stringify(deadliftBarWeights)})`),false,'a plan resets when the next equipment does not use the bar calculator');
assert.equal(evaluate(`plateCalculatorPlanSurvivesVariation('Leg press','Plate-loaded leg press',{})`),false,'machine changes do not imply plate-only load comparability');

const activeLegPress=`${activeStrength2}.find(exercise=>exercise.id==='squatOrLegPress')`;
assert.equal(evaluate(`compactLoadResult(${activeLegPress},${exactSeatedLegPressResult})`),'170.5 lb','the seated selectorized result uses ordinary displayed-load formatting');
assert.match(evaluate(`summary(${exactSeatedLegPressResult},${activeLegPress})`),/Seated leg press · 170\.5 lb · 3 sets · reps 8, 8, 8 · RPE 7/,'history and coaching summaries retain the seated equipment identity and displayed load');
assert.doesNotMatch(evaluate(`summary(${exactSeatedLegPressResult},${activeLegPress})`),/plates total|lb\/side|carriage excluded/,'seated summaries never imply plate-only loading');
const nonComparableSeatedTransitions=['Leg press','Lying leg press','Upright leg press','Plate-loaded leg press','Selectorized leg press','Other leg press'];
nonComparableSeatedTransitions.forEach(variation=>{
 const seatedToOther=JSON.parse(evaluate(`JSON.stringify(weightedVariationTransition('Seated leg press',${JSON.stringify(variation)},{load:'154',loadMode:'',barWeight:''},{},[]))`));
 assert.deepEqual(seatedToOther,{load:'',loadMode:'',barWeight:'',cleared:true,preservedTotal:null},`switching from seated to ${variation} clears the non-comparable load`);
 const otherToSeated=JSON.parse(evaluate(`JSON.stringify(weightedVariationTransition(${JSON.stringify(variation)},'Seated leg press',{load:'154',loadMode:'',barWeight:''},{},[]))`));
 assert.deepEqual(otherToSeated,{load:'',loadMode:'',barWeight:'',cleared:true,preservedTotal:null},`switching from ${variation} to seated clears the non-comparable load`);
});
const legPressPreviousSource=[
 {id:'previous-original-leg-press',date:'2026-10-18',updatedAt:'2026-10-18T18:00:00.000Z',dayKey:'strengthHeavyCarry',sessionType:'primary',exercises:[{exerciseId:'squatOrLegPress',type:'weighted',variation:'Leg press',variationId:'unspecifiedLegPress',load:'160',sets:'3',reps:'10, 10, 10',completed:true}]},
 {id:'previous-upright-leg-press',date:'2026-10-21',updatedAt:'2026-10-21T18:00:00.000Z',dayKey:'strengthHeavyCarry',sessionType:'primary',exercises:[{exerciseId:'squatOrLegPress',type:'weighted',variation:'Upright leg press',variationId:'uprightLegPress',load:'154',sets:'3',reps:'10, 10, 10',completed:true}]},
 {id:'previous-other-leg-press',date:'2026-10-28',updatedAt:'2026-10-28T18:00:00.000Z',dayKey:'strengthHeavyCarry',sessionType:'primary',exercises:[{exerciseId:'squatOrLegPress',type:'weighted',variation:'Other leg press',variationId:'otherLegPress',load:'154',sets:'3',reps:'10, 10, 10',completed:true}]},
 {id:'previous-seated-leg-press',date:'2026-10-29',updatedAt:'2026-10-29T18:00:00.000Z',dayKey:'strengthHeavyCarry',sessionType:'primary',exercises:[{exerciseId:'squatOrLegPress',type:'weighted',variation:'Seated leg press',variationId:'seatedLegPress',load:'154',sets:'3',reps:'10, 10, 10',completed:true}]}
];
[
 ['Seated leg press','previous-seated-leg-press'],['Upright leg press','previous-upright-leg-press'],
 ['Other leg press','previous-other-leg-press'],['Leg press','previous-original-leg-press']
].forEach(([variation,entryId])=>{
 assert.equal(evaluate(`previousResultData(${activeLegPress},${JSON.stringify(variation)},{source:${JSON.stringify(legPressPreviousSource)},excludeEntryId:null}).selected.entry.id`),entryId,`${variation} previous-result lookup stays within its stable branch`);
});
assert.equal(evaluate(`previousResultData(${activeLegPress},'Seated leg press',{source:${JSON.stringify(legPressPreviousSource.slice(0,3))},excludeEntryId:null}).selected.comparable`),false,'equal displayed loads on older leg-press branches never become seated-comparable history');
const plateOnlyResult=`{type:'weighted',variation:'Leg press',variationId:'unspecifiedLegPress',load:'165',loadMode:'',barWeight:'',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true}`;
assert.equal(evaluate(`compactLoadResult(${activeLegPress},${plateOnlyResult})`),'165 lb plates total (82.5 lb/side; carriage excluded)','current and previous-result summaries retain plate-only leg-press meaning');
assert.match(evaluate(`summary(${plateOnlyResult},${activeLegPress})`),/165 lb plates total \(82\.5 lb\/side; carriage excluded\)/,'history and coaching summaries retain plate-only leg-press meaning');
assert.equal(evaluate(`compactLoadResult(${activeLegPress},{type:'weighted',variation:'Leg press',load:'160',loadMode:'',barWeight:''})`),'160 lb plates total (80 lb/side; carriage excluded)','legacy text-only generic leg press retains plate-only meaning');
assert.equal(evaluate(`compactLoadResult(${activeLegPress},{type:'weighted',name:'Leg press',load:'160',loadMode:'',barWeight:''})`),'160 lb','a variation-less active result follows the seated displayed-load definition');
assert.equal(evaluate(`compactLoadResult({name:'Leg press',defaultVariation:'Leg press',unit:'lb'},{type:'weighted',name:'Leg press',load:'160',loadMode:'',barWeight:''})`),'160 lb plates total (80 lb/side; carriage excluded)','a variation-less historical generic result retains its saved plate-only definition meaning');
assert.equal(evaluate(`compactLoadResult(${activeLegPress},{type:'weighted',variation:'Plate-loaded leg press',variationId:'plateLoadedLegPress',load:'160',loadMode:'',barWeight:''})`),'160 lb plates total (80 lb/side; carriage excluded)');
assert.equal(evaluate(`compactLoadResult(${activeLegPress},{type:'weighted',variation:'Selectorized leg press',variationId:'selectorizedLegPress',load:'160',loadMode:'',barWeight:''})`),'160 lb','selectorized leg-press values retain setup-specific generic load formatting');
['Lying leg press','Upright leg press','Other leg press'].forEach(variation=>{
 assert.equal(evaluate(`compactLoadResult(${activeLegPress},{type:'weighted',variation:${JSON.stringify(variation)},load:'160',loadMode:'',barWeight:''})`),'160 lb',`${variation} retains setup-specific generic load formatting`);
});
const historicalPlateOnlyLegPressDefinition=`{id:'squatOrLegPress',name:'Leg press',prescription:'160 lb for 3 × 10',type:'weighted',unit:'lb',sets:3,targetLoad:160,targetLoadVariation:'Leg press',variations:['Leg press','Plate-loaded leg press'],defaultVariation:'Leg press'}`;
const aboveTargetPlateOnly=JSON.parse(evaluate(`JSON.stringify(prescriptionAdherenceDetail(${historicalPlateOnlyLegPressDefinition},${plateOnlyResult}))`));
assert.ok(aboveTargetPlateOnly.reasons.some(reason=>reason.code==='load_above_target'&&reason.plateOnly===true));
assert.match(evaluate(`formatAdherenceReason(${JSON.stringify(aboveTargetPlateOnly.reasons.find(reason=>reason.code==='load_above_target'))})`),/165 lb plates total completed vs 160 lb plates total prescribed \(carriage excluded\)/);

const august11PulldownRaw={
 id:'august-11-day-2',date:'2026-08-11',updatedAt:'2026-08-11T19:00:00.000Z',dayKey:'day2',
 dayLabel:'Day 2 — Upper Body and Easy Cardio',sessionType:'primary',programVersion:'1.4',
 prescriptionSnapshot:{sessionKey:'day2',sessionType:'primary',label:'Day 2 — Upper Body and Easy Cardio',exercises:[
  {id:'verticalPull',name:'Lat pulldown',prescription:'3 × 8–10',type:'weighted',unit:'lb',sets:3,variations:['Lat pulldown'],defaultVariation:'Lat pulldown'}
 ]},
 exercises:[{exerciseId:'verticalPull',name:'Lat pulldown',type:'weighted',unit:'lb',variation:'Lat pulldown',variationId:'latPulldown',load:'137',sets:'3',reps:'8, 9, 8',rpe:'7',completed:true,notes:'Synthetic standing setup fixture.'}]
};
const august18PulldownRaw={
 id:'august-18-day-2',date:'2026-08-18',updatedAt:'2026-08-18T19:00:00.000Z',dayKey:'day2',
 dayLabel:'Day 2 — Upper Body and Easy Cardio',sessionType:'primary',programVersion:'1.4.3',
 prescriptionSnapshot:{sessionKey:'day2',sessionType:'primary',label:'Day 2 — Upper Body and Easy Cardio',exercises:[
  {id:'verticalPull',name:'Lat pulldown',prescription:'3 × 8–10',type:'weighted',unit:'lb',sets:3,variations:['Lat pulldown'],defaultVariation:'Lat pulldown'}
 ]},
 exercises:[{exerciseId:'verticalPull',name:'Lat pulldown',type:'weighted',unit:'lb',variation:'Lat pulldown',variationId:'latPulldown',load:'149',sets:'3',reps:'9, 8, 9',rpe:'6',completed:true,notes:'Synthetic seated setup fixture.'}]
};
const correctedAugust11Pulldown=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(august11PulldownRaw)}))`));
const correctedAugust18Pulldown=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(august18PulldownRaw)}))`));
const standingPulldown=correctedAugust11Pulldown.exercises[0];
const seatedPulldown=correctedAugust18Pulldown.exercises[0];
assert.equal(standingPulldown.variation,'Modified standing lat pulldown');
assert.equal(standingPulldown.variationId,'modifiedStandingLatPulldown');
assert.equal(seatedPulldown.variation,'Seated lat pulldown');
assert.equal(seatedPulldown.variationId,'seatedLatPulldown');
assert.deepEqual(
 {load:standingPulldown.load,reps:standingPulldown.reps,rpe:standingPulldown.rpe,notes:standingPulldown.notes},
 {load:'137',reps:'8, 9, 8',rpe:'7',notes:'Synthetic standing setup fixture.'},
 'the Aug 11 correction changes only variation metadata'
);
assert.deepEqual(
 {load:seatedPulldown.load,reps:seatedPulldown.reps,rpe:seatedPulldown.rpe,notes:seatedPulldown.notes},
 {load:'149',reps:'9, 8, 9',rpe:'6',notes:'Synthetic seated setup fixture.'},
 'the Aug 18 correction changes only variation metadata'
);
assert.deepEqual(correctedAugust11Pulldown.prescriptionSnapshot,august11PulldownRaw.prescriptionSnapshot,'the Aug 11 prescription snapshot remains untouched');
assert.deepEqual(correctedAugust18Pulldown.prescriptionSnapshot,august18PulldownRaw.prescriptionSnapshot,'the Aug 18 prescription snapshot remains untouched');
const correctedAugust18Twice=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(correctedAugust18Pulldown)}))`));
assert.equal(correctedAugust18Twice.exercises[0].historicalCorrections.filter(value=>value==='august18-day2-seated-pulldown-variation-v1').length,1,'the seated correction is idempotent');
const pulldownComparison=JSON.parse(evaluate(`JSON.stringify((()=>{
 entries=[normalizeEntry(${JSON.stringify(august11PulldownRaw)}),normalizeEntry(${JSON.stringify(august18PulldownRaw)})];
 const data=previousResultData(LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='verticalPull'),'Seated lat pulldown');
 return {selectedDate:data.selected?.entry.date,standingComparable:data.candidates.find(item=>item.entry.date==='2026-08-11')?.comparable,seatedComparable:data.candidates.find(item=>item.entry.date==='2026-08-18')?.comparable};
})())`));
assert.deepEqual(pulldownComparison,{selectedDate:'2026-08-18',standingComparable:false,seatedComparable:true},'seated progression uses Aug 18 and excludes the Aug 11 standing result');
const standingPulldownReference=evaluate(`previousResultReference(LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='verticalPull'),'Modified standing lat pulldown')`);
assert.match(standingPulldownReference,/Last on modified standing lat pulldown/,'the standing result remains independently visible in history');
const currentPulldownComparability=JSON.parse(evaluate(`JSON.stringify((()=>{
 entries=[
  normalizeEntry({id:'synthetic-machine-pulldown',date:'2099-02-01',updatedAt:'2099-02-01T18:00:00.000Z',dayKey:'strengthUpperAft',exercises:[{exerciseId:'verticalPull',name:'Lat pulldown',type:'weighted',variation:'Machine lat pulldown',variationId:'machineLatPulldown',load:'110',sets:'3',reps:'8, 9, 10',completed:true}]}),
  normalizeEntry({id:'synthetic-seated-pulldown',date:'2099-02-02',updatedAt:'2099-02-02T18:00:00.000Z',dayKey:'strengthUpperAft',exercises:[{exerciseId:'verticalPull',name:'Lat pulldown',type:'weighted',variation:'Seated lat pulldown',variationId:'seatedLatPulldown',load:'198',sets:'3',reps:'8, 8, 9',completed:true}]})
 ];
 const definition=SESSIONS.strengthUpperAft.exercises.find(exercise=>exercise.id==='verticalPull');
 const machine=previousResultData(definition,'Machine lat pulldown');
 const seated=previousResultData(definition,'Seated lat pulldown');
 return {
  machineSelected:machine.selected?.exercise.variationId,
  machineRejectsSeated:machine.candidates.find(item=>item.exercise.variationId==='seatedLatPulldown')?.comparable===false,
  seatedSelected:seated.selected?.exercise.variationId,
  seatedRejectsMachine:seated.candidates.find(item=>item.exercise.variationId==='machineLatPulldown')?.comparable===false
 };
})())`));
assert.deepEqual(currentPulldownComparability,{
 machineSelected:'machineLatPulldown',machineRejectsSeated:true,
 seatedSelected:'seatedLatPulldown',seatedRejectsMachine:true
},'machine and seated pulldown branches retain separate previous-result histories');
const correctedSeatedMarkdown=evaluate(`markdownExercise(definitionForSavedEntry(${JSON.stringify(correctedAugust18Pulldown)}).exercises[0],${JSON.stringify(seatedPulldown)},${JSON.stringify(correctedAugust18Pulldown)})`);
assert.match(correctedSeatedMarkdown,/Completed result: Seated lat pulldown/,'coach exports include the corrected seated variation');
const unrelatedGenericPulldown=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({id:'generic-pulldown',date:'2026-08-10',dayKey:'day2',exercises:[{exerciseId:'verticalPull',variation:'Lat pulldown',variationId:'latPulldown'}]}))`));
assert.equal(unrelatedGenericPulldown.exercises[0].variation,'Lat pulldown','the correction does not relabel other historical dates');
storage.set('aftWorkoutEntries.v1',JSON.stringify([august11PulldownRaw,august18PulldownRaw]));
evaluate(`entries=[normalizeEntry(${JSON.stringify(august11PulldownRaw)}),normalizeEntry(${JSON.stringify(august18PulldownRaw)})]`);
assert.equal(evaluate('persistKnownHistoricalCorrections()'),true);
const storedPulldownCorrections=JSON.parse(storage.get('aftWorkoutEntries.v1'));
assert.equal(storedPulldownCorrections[0].exercises[0].variationId,'modifiedStandingLatPulldown');
assert.equal(storedPulldownCorrections[1].exercises[0].variationId,'seatedLatPulldown');
assert.equal(evaluate('persistKnownHistoricalCorrections()'),false,'persisted pulldown corrections are not rewritten');
storage.delete('aftWorkoutEntries.v1');

evaluate(`entries=[];august5Fixture=normalizeEntry({
 id:'august-5-day-3',date:'2026-08-05',updatedAt:'2026-08-05T19:00:00.000Z',dayKey:'day3',
 dayLabel:LEGACY_SESSIONS.day3.label,sessionType:'primary',programId:PROGRAM.id,programName:PROGRAM.name,
 programVersion:'1.3',programEffectiveDate:'2026-08-01',duration:'57',sessionRpe:'8',preSoreness:'2',readiness:'3',sleepQuality:'good',painDuring:'0',
 prescriptionSnapshot:{sessionKey:'day3',sessionType:'primary',label:'Day 3 — Lower Strength and Gym Conditioning',targetSessionRpe:'7–8',exercises:[
  {id:'romanianDeadlift',name:'Romanian deadlift',prescription:'95 lb total for 2 × 8',type:'weighted',unit:'lb',sets:2,targetLoad:95,targetLoadVariation:'Barbell',variations:['Barbell','Dumbbells','Smith machine'],defaultVariation:'Barbell',barWeights:{Barbell:45,'Smith machine':20}},
  {id:'gymConditioningCircuit',name:'Gym conditioning circuit',prescription:'Exactly 2 rounds: 30-sec farmer carry, 6 lateral step-ups each side, 45-sec hard cardio, then 2:30 rest',type:'circuit',circuitVersion:'foundation-1.2'}
 ]},
 exercises:[
  {exerciseId:'romanianDeadlift',name:'Romanian deadlift',prescription:'95 lb total for 2 × 8',type:'weighted',variation:'Barbell',load:'60',loadMode:'plates',barWeight:'45',sets:'2',reps:'8, 8',rpe:'7',completed:true},
  {exerciseId:'gymConditioningCircuit',name:'Gym conditioning circuit',type:'circuit',circuitVersion:'foundation-1.2',rounds:'2',carryLoad:'45',carrySeconds:'30',stepReps:'6',modality:'Bike',intervalSeconds:'45',restSeconds:'150',rpe:'7',completed:true}
 ]
})`);
const august5Fixture=JSON.parse(evaluate('JSON.stringify(august5Fixture)'));
const august5Circuit=august5Fixture.exercises.find(exercise=>exercise.exerciseId==='gymConditioningCircuit');
assert.deepEqual(august5Circuit.components.map(component=>component.id),['farmerCarry','lateralStepUps','hardCardio','backwardSledDrag','forwardSledPush','rest']);
assert.equal(august5Circuit.components.find(component=>component.id==='hardCardio').sharedResult.durationSeconds,'30');
assert.equal(august5Circuit.components.find(component=>component.id==='hardCardio').sharedResult.modality,'Bike','the selected historical modality is preserved');
assert.equal(august5Circuit.components.find(component=>component.id==='backwardSledDrag').sharedResult.distanceMode,'unknown');
assert.equal(august5Circuit.components.find(component=>component.id==='backwardSledDrag').sharedResult.loadMode,'unknown');
assert.equal(august5Circuit.components.find(component=>component.id==='forwardSledPush').sharedResult.direction,'forward_push');
assert.equal(august5Circuit.historicalCorrections.filter(value=>value==='august5-day3-sled-components-v1').length,1);
const august5Twice=JSON.parse(evaluate('JSON.stringify(normalizeEntry(august5Fixture))'));
assert.equal(august5Twice.exercises.find(exercise=>exercise.exerciseId==='gymConditioningCircuit').components.length,6,'historical correction is idempotent');
assert.equal(august5Twice.exercises.find(exercise=>exercise.exerciseId==='gymConditioningCircuit').historicalCorrections.length,1);
const preMigrationStored=structuredClone(august5Fixture);
const preMigrationCircuit=preMigrationStored.exercises.find(exercise=>exercise.exerciseId==='gymConditioningCircuit');
delete preMigrationCircuit.components;
delete preMigrationCircuit.historicalCorrections;
storage.set('aftWorkoutEntries.v1',JSON.stringify([preMigrationStored]));
evaluate('entries=[august5Fixture]');
assert.equal(evaluate('persistKnownHistoricalCorrections()'),true);
assert.ok(JSON.parse(storage.get('aftWorkoutEntries.v1'))[0].exercises.find(exercise=>exercise.exerciseId==='gymConditioningCircuit').historicalCorrections.includes('august5-day3-sled-components-v1'));
storage.delete('aftWorkoutEntries.v1');
const august5CircuitAdherence=JSON.parse(evaluate(`JSON.stringify((()=>{const definition=definitionForSavedEntry(august5Fixture).exercises.find(exercise=>exercise.id==='gymConditioningCircuit');return prescriptionAdherenceDetail(definition,august5Fixture.exercises.find(exercise=>exercise.exerciseId==='gymConditioningCircuit'))})())`));
assert.equal(august5CircuitAdherence.value,'modified');
assert.ok(august5CircuitAdherence.reasons.some(reason=>reason.code==='duration_below_minimum'));
assert.equal(august5CircuitAdherence.reasons.filter(reason=>reason.code==='unplanned_component_added').length,2);
assert.equal(evaluate(`circuitComponentAdherence(CIRCUIT_TEMPLATES['foundation-1.2'].components.find(component=>component.id==='rest'),august5Fixture.exercises.find(exercise=>exercise.exerciseId==='gymConditioningCircuit').components.find(component=>component.id==='rest')).value`),'met','150 seconds matches 2:30');
assert.equal(evaluate(`prescriptionAdherence(definitionForSavedEntry(august5Fixture).exercises.find(exercise=>exercise.id==='gymConditioningCircuit'),{type:'circuit',circuitVersion:'foundation-1.2',completed:true,rounds:'2',carryLoad:'45',carrySeconds:'30',stepReps:'6',modality:'Bike',intervalSeconds:'45',restSeconds:'150'})`),'met','the fully matched legacy circuit compatibility path remains assessable');
assert.equal(evaluate(`prescriptionAdherence(definitionForSavedEntry(august5Fixture).exercises.find(exercise=>exercise.id==='gymConditioningCircuit'),{type:'circuit',circuitVersion:'foundation-1.2',completed:true,rounds:'3',carryLoad:'45',carrySeconds:'30',stepReps:'6',modality:'Bike',intervalSeconds:'45',restSeconds:'150'})`),'modified','exceeding the exact circuit round cap is a modification');
assert.equal(evaluate(`sledTotalDistance({distanceMode:'known',trips:'2',distancePerTrip:'20',distanceUnit:'yd'})`),40);
assert.equal(evaluate(`sledTotalSystemWeight({loadMode:'added_plus_sled',addedPlateWeight:'90',emptySledWeight:'70'})`),160);
const tankM4Markdown=evaluate(`markdownSledPerformance({direction:'backward_drag',trips:'1',distanceMode:'lane_unknown',distanceLabel:'Approximately 20 yd gym lane',loadMode:'unknown',equipmentLabel:'Torque Fitness TANK M4 · Level 3'})`);
assert.match(tankM4Markdown,/Distance: Approximately 20 yd gym lane \(length unknown\)/);
assert.match(tankM4Markdown,/Equipment: Torque Fitness TANK M4 · Level 3/);
assert.match(tankM4Markdown,/Load: Not applicable · TANK M4 Level 3 resistance; no plate load/,'Level 3 is exported as equipment resistance rather than pounds');
assert.doesNotMatch(tankM4Markdown,/Level 3 lb/);
const perRoundCircuit=JSON.parse(evaluate(`JSON.stringify(normalizeCircuitComponent({id:'backwardSledDrag',name:'Backward sled drag',type:'sled',resultMode:'per_round',roundResults:[
 {round:1,performed:true,direction:'backward_drag',distanceMode:'known',trips:'1',distancePerTrip:'20',distanceUnit:'yd',surface:'turf'},
 {round:2,performed:true,direction:'backward_drag',distanceMode:'lane_unknown',distanceLabel:'one gym lane',surface:'turf'}
]}))`));
assert.equal(perRoundCircuit.roundResults.length,2);
assert.equal(perRoundCircuit.roundResults[0].totalDistance,'20');

evaluate(`entries=[];activeProgramContext=currentProgramMeta();activeSessionDefinition=LEGACY_SESSIONS.day3;activeWorkoutDate='2026-08-08'`);
assert.equal(evaluate(`activeCoachOverlay('1.3','day3','gymConditioningCircuit','2026-08-06').scope`),'next_occurrence');
const circuitCard=evaluate(`exerciseCard(LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='gymConditioningCircuit'),8,defaultExerciseState(LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='gymConditioningCircuit')))`);
assert.ok(circuitCard.indexOf('Farmer carry')<circuitCard.indexOf('Backward sled drag'));
assert.ok(circuitCard.indexOf('Backward sled drag')<circuitCard.indexOf('Forward sled push'));
assert.doesNotMatch(circuitCard,/data-plate-calculator/,'the TANK circuit has no plate-calculator affordance');
assert.match(circuitCard,/Performed as planned/,'the sled sequence is the v1.4 baseline rather than a one-time directive');
assert.match(circuitCard,/Torque Fitness TANK M4/);
assert.match(circuitCard,/Level 3/);
assert.match(circuitCard,/data-tank-no-plates/);
assert.doesNotMatch(circuitCard,/Weight recorded as/,'the known TANK has no sled-weight selector');
assert.doesNotMatch(circuitCard,/data-circuit-field="addedPlateWeight"/,'the known TANK has no added-plate input');
assert.doesNotMatch(circuitCard,/data-circuit-field="emptySledWeight"/,'the known TANK has no empty-sled-weight input');
assert.match(circuitCard,/data-circuit-field="distancePerTrip"/);
const genericSledFields=evaluate(`circuitPerformanceFields({type:'sled',planned:{direction:'forward_push'}},{})`);
assert.match(genericSledFields,/data-circuit-field="addedPlateWeight"/,'generic and legacy sleds retain added-plate compatibility');
assert.match(genericSledFields,/data-circuit-field="emptySledWeight"/,'generic and legacy sleds retain empty-sled compatibility');
const historicalTankFields=evaluate(`circuitPerformanceFields({type:'sled',planned:{equipmentLabel:'Torque Fitness TANK M4 · Level 3',direction:'forward_push'}},{loadMode:'added_only',addedPlateWeight:'20'})`);
assert.match(historicalTankFields,/data-circuit-field="loadMode" type="hidden" value="added_only"/,'already-saved TANK weight metadata remains round-trippable');
assert.match(historicalTankFields,/data-circuit-field="addedPlateWeight" type="hidden" value="20"/,'already-saved TANK plate data is preserved without presenting an active input');
assert.doesNotMatch(historicalTankFields,/Weight recorded as/);
evaluate(`{
 legacyDay3Definition=definitionForSavedEntry(august5Fixture);
 legacyCircuitDefinition=legacyDay3Definition.exercises.find(exercise=>exercise.id==='gymConditioningCircuit');
 activeProgramContext={...currentProgramMeta(),version:'1.3'};
 activeSessionDefinition=legacyDay3Definition;
 activeWorkoutDate='2026-08-06';
 legacyCircuitCard=exerciseCard(legacyCircuitDefinition,1,defaultExerciseState(legacyCircuitDefinition));
 const directive=activeCoachOverlay('1.3','day3','gymConditioningCircuit','2026-08-06');
 const components=directive.circuitDirective.components.map((component,index)=>normalizeCircuitComponent({
  ...component,planned:null,directivePlanned:component.planned,resultMode:'shared',
  sharedResult:{...component.planned,performed:true,modality:component.type==='cardio'?'Bike':undefined,rpe:component.type==='sled'?'6':undefined,loadMode:component.type==='sled'?'unknown':undefined}
 },index));
 directiveFixture=normalizeEntry({id:'next-day-3',date:'2026-08-12',dayKey:'day3',dayLabel:legacyDay3Definition.label,sessionType:'primary',programVersion:'1.3',
  prescriptionSnapshot:august5Fixture.prescriptionSnapshot,exercises:[{exerciseId:'gymConditioningCircuit',name:'Gym conditioning circuit',type:'circuit',circuitVersion:'foundation-1.2',completed:true,rounds:'2',rpe:'7',components,appliedCoachDirective:directive}]
 });
}`);
assert.match(evaluate('legacyCircuitCard'),/Performed as directed/,'historical v1.3 directive behavior remains available');
assert.equal(evaluate(`circuitDirectiveAdherenceDetail(legacyCircuitDefinition,directiveFixture.exercises[0]).value`),'met');
assert.equal(evaluate(`circuitAdherenceDetail(legacyCircuitDefinition,directiveFixture.exercises[0]).value`),'modified','baseline prescription and directive adherence remain separate');
evaluate(`entries=[directiveFixture]`);
assert.equal(evaluate(`activeCoachOverlay('1.3','day3','gymConditioningCircuit','2026-08-12')`),null,'a saved completed occurrence consumes the directive');
assert.equal(evaluate('PROGRAM.version'),'1.5.33','consuming a historical directive does not change the current program version');
evaluate(`entries=[];activeProgramContext=currentProgramMeta();activeSessionDefinition=LEGACY_SESSIONS.day3;activeWorkoutDate='2026-08-08'`);

const fakeCard={
 querySelector(selector){
  const values={
   '[data-field="runMinutes"]':'1',
   '[data-field="walkMinutes"]':'1',
   '[data-field="rounds"]':'2',
   '[data-field="continuousMinutes"]':''
  };
  return {value:values[selector]??''};
 }
};
context.fakeCard=fakeCard;
const plan=evaluate('buildRunTimerPlan(fakeCard)');
assert.equal(plan.length,4);
assert.equal(plan[0].kind,'walk','each interval round must begin with walking');
assert.equal(plan[1].kind,'run');
assert.equal(plan[2].round,2);

const stage4Defaults=JSON.parse(evaluate('JSON.stringify(runDefaults(4))'));
const stage4Card={
 querySelector(selector){
  const field=selector.match(/data-field="([^"]+)"/)?.[1];
  return {value:stage4Defaults[field]??''};
 }
};
context.stage4Card=stage4Card;
const stage4Plan=evaluate('buildRunTimerPlan(stage4Card)');
assert.equal(stage4Plan.length,12,'Stage 4 has six walk/run pairs');
assert.equal(stage4Plan[0].kind,'walk','Stage 4 begins with walking');
assert.equal(stage4Plan[0].seconds,60);
assert.equal(stage4Plan[1].kind,'run');
assert.equal(stage4Plan[1].seconds,150);
assert.equal(stage4Plan.reduce((sum,segment)=>sum+segment.seconds,0),1260);

const timerMarkup=evaluate('runTimerMarkup()');
assert.match(timerMarkup,/data-timer-alert[^>]+role="alert"[^>]+aria-live="assertive"/,'interval changes have an assertive visual announcement');
assert.doesNotMatch(timerMarkup,/data-timer-current[^>]+aria-live/,'the phase heading does not duplicate the dedicated live alert');
assert.match(timerMarkup,/Voice \+ tones/,'the default interval cue combines speech with stronger tones');
assert.match(timerMarkup,/data-timer-action="test-cue"/,'runners can test alert volume before starting');
const cueProfiles=JSON.parse(evaluate(`JSON.stringify({
 walk:runTimerCueProfile('walk'),
 run:runTimerCueProfile('run'),
 complete:runTimerCueProfile('complete')
})`));
assert.equal(cueProfiles.walk.visual,'WALK · RECOVER');
assert.equal(cueProfiles.run.visual,'RUN NOW');
assert.equal(cueProfiles.complete.visual,'INTERVALS COMPLETE');
assert.deepEqual(cueProfiles.walk.vibration,[280,100,280]);
assert.deepEqual(cueProfiles.run.vibration,[160,70,160,70,280]);
assert.notDeepEqual(cueProfiles.walk.tones.map(tone=>tone.frequency),cueProfiles.run.tones.map(tone=>tone.frequency),'walk and run use audibly distinct tone patterns');
assert.ok(cueProfiles.run.tones.length>1,'the run cue is no longer a single soft chirp');
assert.equal(evaluate('runTimerCueMode()'),'voice','voice plus tones is the device-local default');
evaluate(`saveRunTimerCueMode('tones')`);
assert.equal(storage.get('aftRunTimerCue.v1'),'tones');
assert.equal(evaluate('runTimerCueMode()'),'tones');
storage.delete('aftRunTimerCue.v1');

const cueCalls={contexts:0,resumed:0,started:0,vibrated:[],spoken:[]};
let cueModeValue='visual';
const cueAlertAttributes={};
context.fakeCueTimer={
 querySelector(selector){
  if(selector==='[data-timer-cue-mode]')return {value:cueModeValue};
  if(selector==='[data-timer-alert]')return {
   textContent:'',dataset:{},offsetWidth:0,
   classList:{add(){},remove(){}},
   setAttribute(name,value){cueAlertAttributes[name]=value},
   removeAttribute(name){delete cueAlertAttributes[name]}
  };
  return null;
 }
};
context.navigator.vibrate=pattern=>cueCalls.vibrated.push([...pattern]);
context.window.SpeechSynthesisUtterance=function(text){this.text=text};
context.window.speechSynthesis={cancel(){},speak:utterance=>cueCalls.spoken.push(utterance.text)};
context.window.AudioContext=class{
 constructor(){this.state='interrupted';this.currentTime=1;this.destination={};cueCalls.contexts++}
 resume(){this.state='running';cueCalls.resumed++;return {then:callback=>{callback();return {catch(){}}}}}
 createOscillator(){return {frequency:{setValueAtTime(){}},connect:node=>node,start:()=>cueCalls.started++,stop(){}}}
 createGain(){return {gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect:node=>node}}
};
const originalSetTimeout=context.setTimeout;
const originalClearTimeout=context.clearTimeout;
context.setTimeout=callback=>{callback();return 1};
context.clearTimeout=()=>{};
evaluate(`runTimerAudioContext=null;signalRunTimer('run',fakeCueTimer)`);
assert.deepEqual(cueCalls,{contexts:0,resumed:0,started:0,vibrated:[],spoken:[]},'visual-only mode does not invoke audio, vibration, or speech');
cueModeValue='tones';
evaluate(`signalRunTimer('run',fakeCueTimer)`);
assert.equal(cueCalls.contexts,1);
assert.equal(cueCalls.resumed,1,'an interrupted audio context resumes before tones are scheduled');
assert.equal(cueCalls.started,3);
assert.deepEqual(cueCalls.vibrated,[cueProfiles.run.vibration]);
assert.deepEqual(cueCalls.spoken,[],'tones mode does not invoke speech synthesis');
cueModeValue='voice';
evaluate(`signalRunTimer('run',fakeCueTimer)`);
assert.equal(cueCalls.started,6);
assert.deepEqual(cueCalls.spoken,['Run']);
assert.equal(cueAlertAttributes['aria-hidden'],'true','the visual live region is muted while the spoken cue is active');
context.setTimeout=originalSetTimeout;
context.clearTimeout=originalClearTimeout;
delete context.navigator.vibrate;
delete context.window.AudioContext;
delete context.window.SpeechSynthesisUtterance;
delete context.window.speechSynthesis;
delete context.fakeCueTimer;
evaluate('runTimerAudioContext=null');

const pace=evaluate(`calculatedPaceDetails({
 totalTime:'24:00',distance:'1.86',programmedIntervalTime:'20:00'
})`);
assert.equal(pace.value,'12:54');
assert.equal(pace.basis,'totalElapsedTime','elapsed time must take priority over programmed time');
const fallbackPace=evaluate(`calculatedPaceDetails({
 totalTime:'',distance:'1.86',programmedIntervalTime:'20:00'
})`);
assert.equal(fallbackPace.value,'10:45');
assert.equal(fallbackPace.basis,'programmedIntervalTime');
assert.equal(evaluate(`compactResultSummary(LEGACY_SESSIONS.day4.exercises[0],{
 type:'run',distance:'1.86',totalTime:'',programmedIntervalTime:'20:00'
})`),'1.86 mi · 20:00 · 10:45/mi (interval-time basis)','Last Result labels programmed-time pace explicitly');
assert.equal(evaluate(`calculatedPaceDetails({totalTime:'20',distance:'1.55'}).value`),'12:54','plain run time means minutes');
assert.equal(evaluate(`calculatedPaceDetails({totalTime:'30',distance:'2'}).value`),'15:00');
assert.equal(evaluate(`parseRunDuration('20')`),1200);
assert.equal(evaluate(`parseTime('30')`),30,'plain timed-set values remain seconds');
assert.equal(evaluate(`formatCompletedTime('8',{type:'timed',prescription:'5–10 minutes'})`),'8:00','legacy whole-session mobility values use the minute-based prescription');
assert.equal(evaluate(`formatCompletedTime('8:00',{type:'timed',prescription:'5–10 minutes'})`),'8:00','properly formatted minute durations remain unchanged');
assert.equal(evaluate(`formatCompletedTime('8 min',{type:'timed',prescription:'5–10 minutes'})`),'8:00','explicit minute units remain minutes');
assert.equal(evaluate(`formatCompletedTime('30',{type:'timed',prescription:'3 × 35 sec'})`),'30 sec','front-plank values remain seconds');
assert.equal(evaluate(`formatCompletedTime('30',{type:'timed',prescription:'3 × 35 sec each side'})`),'30 sec','side-plank values remain seconds');
assert.equal(evaluate(`prescriptionAdherence({type:'timed',prescription:'5–10 minutes'},{type:'timed',completed:true,times:'8'})`),'met','legacy mobility duration is also assessed in the correct unit');
const exactStage2Run=`{
 type:'run',completed:true,runStage:'2',walkMinutes:'1',runMinutes:'1.5',rounds:'8',completedRounds:'8',
 programmedIntervalTime:'20:00',totalTime:'23:00',distance:'1.81',warmupMinutes:'5',rpe:'6'
}`;
assert.equal(evaluate(`prescriptionAdherence({type:'run',runStage:2,prescription:'Stage 2 — 1:00 walk / 1:30 run × 8'},${exactStage2Run})`),'met','exact structured Stage 2 work is assessable');
assert.equal(evaluate(`prescriptionAdherence({type:'run',runStage:2,prescription:'Stage 2 — 1:00 walk / 1:30 run × 8'},{...${exactStage2Run},totalTime:'29:00'})`),'met','extra elapsed time never changes structured interval adherence');
assert.equal(evaluate(`prescriptionAdherence({type:'run',runStage:2,prescription:'Stage 2 — 1:00 walk / 1:30 run × 8'},{...${exactStage2Run},completedRounds:'7'})`),'below_target');
assert.equal(evaluate(`paceDifferenceIsMaterial(parsePace('12:54'),parsePace('14:16'))`),true);
assert.equal(evaluate(`paceDifferenceIsMaterial(parsePace('12:54'),parsePace('13:00'))`),false);
const runLoggingMarkup=evaluate(`runFields('run',runDefaults(2))`);
assert.ok(runLoggingMarkup.indexOf('Set the interval plan')<runLoggingMarkup.indexOf('Run the workout'));
assert.ok(runLoggingMarkup.indexOf('Run the workout')<runLoggingMarkup.indexOf('Record the result'));
assert.match(runLoggingMarkup,/<details class="exercise-inline-details" >/,'unused advanced run fields stay collapsed');
const runProgress=evaluate(`runRecords([{
 id:'run-entry',date:'2026-07-31',updatedAt:'2026-07-31T12:00:00Z',dayKey:'day4',sessionType:'primary',
 exercises:[{exerciseId:'primaryRun',type:'run',completed:true,runStage:'1',distance:'1.86',totalTime:'24:00',runPain:'0'}]
}])`);
context.runProgress=runProgress;
const runWeek=evaluate(`weeklyRunMetrics(runProgress,'2026-07-27')`);
assert.equal(runWeek.distance,1.86);
assert.equal(runWeek.seconds,1440);
assert.equal(evaluate('painFreeRunCount(runProgress)'),1);
assert.equal(evaluate('bestPaceByStage(runProgress)[0].pace'),'12:54');

const weeks=evaluate(`weeklyMetrics([{
 date:'2026-07-29',
 exercises:[
  {exerciseId:'handReleasePushups',completed:true,reps:'6, 6, 6, 6, 6'},
  {exerciseId:'plank',completed:true,times:'0:25, 0:30'},
  {exerciseId:'sidePlank',completed:true,times:'0:40, 0:40'}
 ]
}])`);
assert.equal(weeks[0].week,'2026-07-27','weeks start on Monday');
assert.equal(weeks[0].pushups,30);
assert.equal(weeks[0].primaryPushups,30);
assert.equal(weeks[0].plankSeconds,55,'side-plank time must stay separate');
const hrpuBreakdown=JSON.parse(evaluate(`JSON.stringify(weeklyMetrics([
 {id:'primary-volume',date:'2026-10-28',dayKey:'strengthHeavyCarry',sessionType:'primary',exercises:[
  {exerciseId:'handReleasePushups',completed:true,reps:'6, 6'}
 ]},
 {id:'volume-partial',date:'2026-10-29',dayKey:'hrpuVolumeMicrodose',sessionType:'skill_microdose',templateId:'aft-hrpu-volume-microdose',exercises:[
  {exerciseId:'handReleasePushups',completed:false,reps:'5, , 4, '}
 ]},
 {id:'other-microdose',date:'2026-10-30',dayKey:'skillMicrodose',sessionType:'skill_microdose',templateId:'aft-skill-microdose',exercises:[
  {exerciseId:'handReleasePushups',completed:true,reps:'4, 4'},
  {exerciseId:'plank',completed:true,times:'20'}
 ]},
 {id:'prescribed-only',date:'2026-10-30',dayKey:'hrpuVolumeMicrodose',sessionType:'skill_microdose',templateId:'aft-hrpu-volume-microdose',exercises:[
  {exerciseId:'handReleasePushups',completed:false,prescription:'4 × 5 across the day',reps:''}
 ]}
]))`))[0];
assert.equal(hrpuBreakdown.primaryPushups,12);
assert.equal(hrpuBreakdown.volumeMicrodoseSets,2,'only actual nonblank saved volume-microdose sets count');
assert.equal(hrpuBreakdown.volumeMicrodosePushups,9);
assert.equal(hrpuBreakdown.otherSkillMicrodosePushups,8);
assert.equal(hrpuBreakdown.pushups,29,'combined HRPU volume sums primary, volume microdose, and other microdose work');
assert.equal(hrpuBreakdown.plankSeconds,20);

const oldEntry={
 id:'legacy',
 date:'2026-07-20',
 dayKey:'day2',
 dayLabel:'Old Day 2',
 painScore:'3',
 exercises:[
  {name:'Hand-release push-ups',prescription:'5 submaximal sets',type:'body',reps:'5, 5'},
  {name:'Lunge pattern',prescription:'3 × 8 each leg',type:'weighted',load:'20'}
 ]
};
context.oldEntry=oldEntry;
const oldDefinition=evaluate('definitionForSavedEntry(oldEntry)');
assert.equal(oldDefinition.exercises.length,2);
assert.equal(oldDefinition.exercises[1].id,'lungePattern');
assert.equal(oldDefinition.exercises[1].prescription,'3 × 8 each leg');

const historicalVariationDefinition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry({
 date:'2026-08-01',dayKey:'day1',dayLabel:'Day 1 — Deadlift and Intervals',
 prescriptionSnapshot:{sessionKey:'day1',label:'Day 1 — Deadlift and Intervals',exercises:[
  {id:'squatOrLegPress',name:'Leg press',prescription:'Coach-old prescription',type:'weighted',unit:'lb',sets:3,variations:['Leg press'],defaultVariation:'Leg press',coachingNotes:'Coach-old note'}
 ]}
}))`));
assert.equal(historicalVariationDefinition.exercises[0].prescription,'Coach-old prescription','historical prescription remains frozen');
assert.equal(historicalVariationDefinition.exercises[0].coachingNotes,'Coach-old note','historical coaching notes remain frozen');
assert.ok(historicalVariationDefinition.exercises[0].variations.includes('Lying leg press'),'current logging-only variations are available in historical edits');

const historicalV142Day1=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry({
 date:'2026-08-17',dayKey:'day1',dayLabel:'Day 1 — Deadlift and Intervals',programVersion:'1.4.2',
 prescriptionSnapshot:{sessionKey:'day1',sessionType:'primary',label:'Day 1 — Deadlift and Intervals',exercises:[
  {id:'deadlift',name:'Trap-bar deadlift',prescription:'145 lb total for 3 × 5',type:'weighted',unit:'lb',sets:3,targetLoad:145,targetLoadVariation:'Trap / hex bar',coachingNotes:'Historical v1.4.2 deadlift guidance'},
  {id:'plank',name:'Front plank',prescription:'3 × 35 sec',type:'timed',sets:3}
 ]}
}))`));
assert.equal(historicalV142Day1.exercises[0].prescription,'145 lb total for 3 × 5','v1.4.2 deadlift prescription remains frozen');
assert.equal(historicalV142Day1.exercises[0].targetLoad,145,'v1.4.2 deadlift target remains frozen');
assert.equal(historicalV142Day1.exercises[0].coachingNotes,'Historical v1.4.2 deadlift guidance','v1.4.2 coaching remains frozen');
assert.equal(historicalV142Day1.exercises[1].prescription,'3 × 35 sec','v1.4.2 plank prescription remains frozen');

const historicalV143Day2=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry({
 date:'2026-08-18',dayKey:'day2',dayLabel:'Day 2 — Upper Body and Easy Cardio',programVersion:'1.4.3',
 prescriptionSnapshot:{sessionKey:'day2',sessionType:'primary',label:'Day 2 — Upper Body and Easy Cardio',exercises:[
  {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'5 × 7',type:'body',sets:5},
  {id:'verticalPull',name:'Lat pulldown',prescription:'3 × 8–10',type:'weighted',unit:'lb',sets:3,variations:['Lat pulldown'],defaultVariation:'Lat pulldown',coachingNotes:'Historical 143-lb same-setup cue'},
  {id:'overheadPress',name:'Seated dumbbell overhead press',prescription:'25 lb per hand for 3 × 9',type:'weighted',unit:'lb per hand',sets:3,targetLoad:25,targetLoadVariation:'Seated dumbbell press'},
  {id:'chestSupportedRow',name:'Machine row',prescription:'88 lb for 3 × 11',type:'weighted',unit:'lb',sets:3,targetLoad:88,targetLoadVariation:'Machine row'}
 ]}
}))`));
assert.equal(historicalV143Day2.exercises.find(exercise=>exercise.id==='handReleasePushups').prescription,'5 × 7');
assert.equal(historicalV143Day2.exercises.find(exercise=>exercise.id==='verticalPull').prescription,'3 × 8–10');
assert.equal(historicalV143Day2.exercises.find(exercise=>exercise.id==='verticalPull').coachingNotes,'Historical 143-lb same-setup cue');
assert.equal(historicalV143Day2.exercises.find(exercise=>exercise.id==='overheadPress').prescription,'25 lb per hand for 3 × 9');
assert.equal(historicalV143Day2.exercises.find(exercise=>exercise.id==='chestSupportedRow').targetLoad,88,'v1.4.3 machine-row adherence metadata remains frozen');

const august9V14Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry({
 date:'2026-08-09',dayKey:'day1',dayLabel:'Day 1 — Deadlift and Intervals',programVersion:'1.4',
 prescriptionSnapshot:{sessionKey:'day1',sessionType:'primary',label:'Day 1 — Deadlift and Intervals',exercises:[
  {id:'deadlift',name:'Trap-bar deadlift',prescription:'145 lb total for 3 × 5',type:'weighted',unit:'lb',sets:3,targetLoad:145,targetLoadVariation:'Trap / hex bar'},
  {id:'squatOrLegPress',name:'Leg press',prescription:'3 × 8',type:'weighted',unit:'lb',sets:3},
  {id:'horizontalPress',name:'Horizontal press',prescription:'3 × 8–10',type:'weighted',unit:'lb per hand',sets:3},
  {id:'seatedRow',name:'Seated cable row',prescription:'3 × 10',type:'weighted',unit:'lb',sets:3},
  {id:'loadedCarry',name:'Farmer carry',prescription:'4 trips of approximately 30–40 yd',type:'carry',unit:'lb per hand',sets:4},
  {id:'plank',name:'Front plank',prescription:'3 × 35 sec',type:'timed',sets:3},
  {id:'runWalkIntervals',name:'Walk / run intervals',prescription:'Stage 3 — 1:00 walk / 2:00 run × 7',type:'interval',runStage:3},
  {id:'dumbbellCurl',name:'Dumbbell curls',prescription:'2 × 10–12',type:'weighted',unit:'lb per hand',sets:2,optional:true},
  {id:'tricepsPressdown',name:'Cable triceps pressdowns',prescription:'2 × 10–15',type:'weighted',unit:'lb total',sets:2,optional:true}
 ]}
}))`));
assert.deepEqual(
 Object.fromEntries(august9V14Definition.exercises.map(exercise=>[exercise.id,exercise.prescription])),
 {
  deadlift:'145 lb total for 3 × 5',squatOrLegPress:'3 × 8',horizontalPress:'3 × 8–10',seatedRow:'3 × 10',
  loadedCarry:'4 trips of approximately 30–40 yd',plank:'3 × 35 sec',runWalkIntervals:'Stage 3 — 1:00 walk / 2:00 run × 7',
  dumbbellCurl:'2 × 10–12',tricepsPressdown:'2 × 10–15'
 },
 'the August 9 v1.4 Day 1 prescription snapshot remains unchanged'
);
assert.equal(august9V14Definition.exercises.some(exercise=>exercise.id==='preacherCurl'),false,'the new preacher curl is not inserted into August 9 history');

const august11V14Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry({
 date:'2026-08-11',dayKey:'day2',dayLabel:'Day 2 — Upper Body and Easy Cardio',programVersion:'1.4',
 prescriptionSnapshot:{sessionKey:'day2',sessionType:'primary',label:'Day 2 — Upper Body and Easy Cardio',exercises:[
  {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'5 × 6',type:'body',sets:5},
  {id:'verticalPull',name:'Lat pulldown',prescription:'3 × 8–10',type:'weighted',unit:'lb',sets:3},
  {id:'overheadPress',name:'Seated dumbbell overhead press',prescription:'25 lb per hand for 3 × 8–10',type:'weighted',unit:'lb per hand',sets:3,targetLoad:25,targetLoadVariation:'Seated dumbbell press'},
  {id:'chestSupportedRow',name:'Machine row',prescription:'77 lb for 3 × 11',type:'weighted',unit:'lb',sets:3,targetLoad:77,targetLoadVariation:'Machine row'},
  {id:'lateralRaise',name:'Dumbbell lateral raises',prescription:'2 × 12–15',type:'weighted',unit:'lb per hand',sets:2,defaultVariation:'Machine lateral raise'},
  {id:'trunkStability',name:'Dead bug or Pallof press',prescription:'3 × 10 each side',type:'body',sets:3},
  {id:'easyCardio',name:'Easy cardio',prescription:'25–30 minutes',type:'cardio'}
 ]}
}))`));
assert.equal(august11V14Definition.exercises.find(exercise=>exercise.id==='handReleasePushups').prescription,'5 × 6');
assert.equal(august11V14Definition.exercises.find(exercise=>exercise.id==='overheadPress').prescription,'25 lb per hand for 3 × 8–10');
assert.equal(august11V14Definition.exercises.find(exercise=>exercise.id==='chestSupportedRow').prescription,'77 lb for 3 × 11');
assert.equal(august11V14Definition.exercises.find(exercise=>exercise.id==='lateralRaise').name,'Dumbbell lateral raises');
assert.equal(august11V14Definition.exercises.some(exercise=>exercise.id==='chestFly'),false,'the new chest fly is not inserted into August 11 history');

const august15V141Day3Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry({
 date:'2026-08-15',dayKey:'day3',dayLabel:'Day 3 — Lower Strength and Gym Conditioning',programVersion:'1.4.1',
 prescriptionSnapshot:{sessionKey:'day3',sessionType:'primary',label:'Day 3 — Lower Strength and Gym Conditioning',exercises:[
  {id:'romanianDeadlift',name:'Romanian deadlift',prescription:'115 lb total for 2 × 8',type:'weighted',unit:'lb',sets:2,targetLoad:115,targetLoadVariation:'Barbell'},
  {id:'squatPattern',name:'Goblet squat',prescription:'55 lb for 3 × 8',type:'weighted',unit:'lb',sets:3,targetLoad:55,targetLoadVariation:'Goblet squat'},
  {id:'inclinePress',name:'Incline dumbbell press',prescription:'30 lb per hand for 3 × 9',type:'weighted',unit:'lb per hand',sets:3,targetLoad:30,targetLoadVariation:'Incline dumbbell press'},
  {id:'oneArmRow',name:'One-arm dumbbell row',prescription:'40 lb for 3 × 11 each side',type:'weighted',unit:'lb',sets:3,targetLoad:40,targetLoadVariation:'One-arm dumbbell row'},
  {id:'singleLegStrength',name:'Split squat',prescription:'Body weight for 2 × 8 each leg',type:'weighted',unit:'lb total',sets:2},
  {id:'sidePlank',name:'Side plank',prescription:'3 × 35 sec each side',type:'timed',sets:3},
  {id:'gymConditioningCircuit',name:'Gym conditioning circuit',prescription:'Exactly 2 rounds: 30-sec farmer carry, 6 lateral step-ups each side, approximately 30-sec hard cardio, one backward sled drag, one forward sled push, then 2:30 rest',type:'circuit',circuitVersion:'foundation-1.4'},
  {id:'hammerCurl',name:'Hammer curl',prescription:'2 × 10–15',type:'weighted',unit:'lb per hand',sets:2,targetRpe:'7–9',optional:true},
  {id:'overheadTricepsExtension',name:'Overhead cable triceps extension',prescription:'2 × 10–15',type:'weighted',unit:'lb total',sets:2,targetRpe:'7–9',optional:true}
 ]}
}))`));
assert.equal(august15V141Day3Definition.exercises.find(exercise=>exercise.id==='oneArmRow').prescription,'40 lb for 3 × 11 each side');
assert.equal(august15V141Day3Definition.exercises.find(exercise=>exercise.id==='oneArmRow').targetLoad,40);
assert.equal(august15V141Day3Definition.exercises.find(exercise=>exercise.id==='hammerCurl').prescription,'2 × 10–15');
assert.equal(august15V141Day3Definition.exercises.find(exercise=>exercise.id==='hammerCurl').targetLoad,undefined,'the new 25-lb target is not inserted into v1.4.1 history');

const august20V144Fixture=`{
 id:'august20-day3',date:'2026-08-20',dayKey:'day3',dayLabel:'Day 3 — Lower Strength and Gym Conditioning',programVersion:'1.4.4',
 prescriptionSnapshot:{sessionKey:'day3',sessionType:'primary',label:'Day 3 — Lower Strength and Gym Conditioning',warmup:'5–8 minutes of easy cardio, dynamic hip and ankle prep, then 2–4 progressive Romanian-deadlift warm-up sets.',exercises:[
  {id:'romanianDeadlift',name:'Romanian deadlift',prescription:'115 lb total for 2 × 8',type:'weighted',unit:'lb',sets:2,targetLoad:115,targetLoadVariation:'Barbell'},
  {id:'squatPattern',name:'Goblet squat',prescription:'55 lb for 3 × 8',type:'weighted',unit:'lb',sets:3,targetLoad:55,targetLoadVariation:'Goblet squat'},
  {id:'inclinePress',name:'Incline dumbbell press',prescription:'30 lb per hand for 3 × 9',type:'weighted',unit:'lb per hand',sets:3,targetLoad:30,targetLoadVariation:'Incline dumbbell press'},
  {id:'oneArmRow',name:'One-arm dumbbell row',prescription:'45 lb for 3 × 10 each side',type:'weighted',unit:'lb',sets:3,targetLoad:45,targetLoadVariation:'One-arm dumbbell row'},
  {id:'singleLegStrength',name:'Split squat',prescription:'Body weight for 2 × 8 each leg',type:'weighted',unit:'lb total',sets:2},
  {id:'sidePlank',name:'Side plank',prescription:'3 × 35 sec each side',type:'timed',sets:3},
  {id:'gymConditioningCircuit',name:'Gym conditioning circuit',prescription:'Exactly 2 rounds: 30-sec farmer carry, 6 lateral step-ups each side, approximately 30-sec hard cardio, one backward sled drag, one forward sled push, then 2:30 rest',type:'circuit',circuitVersion:'foundation-1.4'},
  {id:'hammerCurl',name:'Hammer curl',prescription:'25 lb per hand for 2 × 10–15',type:'weighted',unit:'lb per hand',sets:2,targetLoad:25,targetLoadVariation:'Dumbbell hammer curl',optional:true},
  {id:'overheadTricepsExtension',name:'Overhead cable triceps extension',prescription:'2 × 10–15',type:'weighted',unit:'lb total',sets:2,optional:true}
 ]},
 exercises:[{exerciseId:'hammerCurl',name:'Hammer curl',type:'weighted',variation:'Dumbbell hammer curl',load:'17',sets:'2',reps:'9, 11',rpe:'8',completed:true,notes:'Synthetic compatibility result.'}]
}`;
const august20V144Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${august20V144Fixture}))`));
const august20V144Entry=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${august20V144Fixture}))`));
assert.equal(august20V144Definition.warmup,'5–8 minutes of easy cardio, dynamic hip and ankle prep, then 2–4 progressive Romanian-deadlift warm-up sets.');
assert.equal(august20V144Definition.exercises.find(exercise=>exercise.id==='romanianDeadlift').prescription,'115 lb total for 2 × 8');
assert.equal(august20V144Definition.exercises.find(exercise=>exercise.id==='hammerCurl').prescription,'25 lb per hand for 2 × 10–15');
assert.equal(august20V144Definition.exercises.find(exercise=>exercise.id==='gymConditioningCircuit').circuitVersion,'foundation-1.4');
assert.equal(august20V144Entry.exercises[0].load,'17','the synthetic historical load remains unchanged');
assert.equal(august20V144Entry.exercises[0].reps,'9, 11','the synthetic historical repetitions remain unchanged');

const august15V141Day4Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry({
 date:'2026-08-15',dayKey:'day4',dayLabel:'Day 4 — Run and Calisthenics',programVersion:'1.4.1',
 prescriptionSnapshot:{sessionKey:'day4',sessionType:'primary',label:'Day 4 — Run and Calisthenics',exercises:[
  {id:'primaryRun',name:'Walk / run intervals',prescription:'Stage 3 — 1:00 walk / 2:00 run × 7',type:'run',runStage:3,coachingNotes:'Progress running duration, not speed. Keep the running pace relaxed and controlled.'},
  {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'4 × 7',type:'body',sets:4},
  {id:'plank',name:'Front plank',prescription:'Set 1: 35 sec · Set 2: 35 sec · Set 3: 30 sec',type:'timed',sets:3,prescribedTimes:['0:35','0:35','0:30']},
  {id:'mobility',name:'Mobility',prescription:'5–10 minutes',type:'timed'}
 ]}
}))`));
const august15V141Run=august15V141Day4Definition.exercises.find(exercise=>exercise.id==='primaryRun');
const august15V141Plank=august15V141Day4Definition.exercises.find(exercise=>exercise.id==='plank');
assert.equal(august15V141Run.targetRpe,undefined,'the new run RPE target is not inserted into v1.4.1 history');
assert.doesNotMatch(august15V141Run.coachingNotes,/6\.2/,'the new treadmill guidance is not inserted into v1.4.1 history');
assert.equal(august15V141Plank.prescription,'Set 1: 35 sec · Set 2: 35 sec · Set 3: 30 sec');
assert.deepEqual(august15V141Plank.prescribedTimes,['0:35','0:35','0:30']);

const august22V145Fixture=`{
 id:'august22-day4',date:'2026-08-22',dayKey:'day4',dayLabel:'Day 4 — Run and Calisthenics',programVersion:'1.4.5',programEffectiveDate:'2026-08-21',
 prescriptionSnapshot:{sessionKey:'day4',sessionType:'primary',label:'Day 4 — Run and Calisthenics',targetSessionRpe:'6–7',exercises:[
  {id:'primaryRun',name:'Walk / run intervals',prescription:'Stage 3 — 1:00 walk / 2:00 run × 7',type:'run',runStage:3,targetRpe:'5–6',coachingNotes:'On a treadmill, start the running segments around 6.2 mph and use 6.2–6.4 mph as the acceptable working range.'},
  {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'4 × 7',type:'body',sets:4,coachingNotes:'Use four equal, technically clean sets. Stop before failure.'},
  {id:'plank',name:'Front plank',prescription:'3 × 35 sec',type:'timed',sets:3,prescribedTimes:['0:35','0:35','0:35']},
  {id:'mobility',name:'Mobility',prescription:'5–10 minutes',type:'timed'}
 ]},
 exercises:[
  {exerciseId:'primaryRun',name:'Walk / run intervals',type:'run',completed:true,runStage:'3',walkMinutes:'1',runMinutes:'2',rounds:'7',completedRounds:'7',programmedIntervalTime:'21:00',totalTime:'22:34',distance:'1.77',runSpeed:'6.0',runPain:'0',rpe:'5',notes:'Synthetic compatibility result.'},
  {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',completed:true,sets:'4',reps:'7, 7, 7, 7',rpe:'5'},
  {exerciseId:'plank',name:'Front plank',type:'timed',completed:true,sets:'3',times:'40, 40, 40',rpe:'6'}
 ]
}`;
const august22V145Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${august22V145Fixture}))`));
const august22V145Entry=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${august22V145Fixture}))`));
assert.equal(august22V145Definition.exercises.find(exercise=>exercise.id==='primaryRun').prescription,'Stage 3 — 1:00 walk / 2:00 run × 7');
assert.equal(august22V145Definition.exercises.find(exercise=>exercise.id==='primaryRun').runStage,3);
assert.equal(august22V145Definition.exercises.find(exercise=>exercise.id==='handReleasePushups').prescription,'4 × 7');
assert.deepEqual(august22V145Definition.exercises.find(exercise=>exercise.id==='plank').prescribedTimes,['0:35','0:35','0:35']);
assert.equal(august22V145Entry.exercises.find(exercise=>exercise.exerciseId==='primaryRun').runMinutes,'2','the raw Stage 3 interval duration remains unchanged');
assert.equal(august22V145Entry.exercises.find(exercise=>exercise.exerciseId==='primaryRun').distance,'1.77');
assert.equal(evaluate(`prescriptionAdherence(definitionForSavedEntry(${august22V145Fixture}).exercises.find(exercise=>exercise.id==='primaryRun'),normalizeEntry(${august22V145Fixture}).exercises.find(exercise=>exercise.exerciseId==='primaryRun'))`),'met');
assert.equal(evaluate(`(()=>{const prior=entries;entries=[normalizeEntry(${august22V145Fixture})];const selected=previousResultData(LEGACY_SESSIONS.day4.exercises.find(exercise=>exercise.id==='primaryRun'),'').selected;entries=prior;return selected?.comparable})()`),false,'the prior Stage 3 run is not directly comparable with active Stage 4');

const august23V146Fixture=`{
 "id":"august-23-v146-day1","date":"2026-08-23","dayKey":"day1","dayLabel":"Day 1 — Deadlift and Intervals","sessionType":"primary","programVersion":"1.4.6","activeRunStage":4,
 "prescriptionSnapshot":{"sessionKey":"day1","sessionType":"primary","label":"Day 1 — Deadlift and Intervals","targetSessionRpe":"6–8","exercises":[
  {"id":"deadlift","name":"Trap-bar deadlift","prescription":"155 lb total for 3 × 5","type":"weighted","unit":"lb","sets":3,"targetLoad":155,"targetLoadVariation":"Trap / hex bar","targetRpe":"6–8"},
  {"id":"squatOrLegPress","name":"Leg press","prescription":"140 lb for 3 × 9","type":"weighted","unit":"lb","sets":3,"targetLoad":140,"targetLoadVariation":"Leg press","targetRpe":"7"},
  {"id":"horizontalPress","name":"Dumbbell bench press","prescription":"35 lb per hand for 3 × 10","type":"weighted","unit":"lb per hand","sets":3,"targetLoad":35,"targetLoadVariation":"Dumbbell bench press","targetRpe":"7–8"},
  {"id":"seatedRow","name":"Seated cable row","prescription":"88 lb for 3 × 11","type":"weighted","unit":"lb","sets":3,"targetLoad":88,"targetLoadVariation":"Seated cable row","targetRpe":"6–8"},
  {"id":"loadedCarry","name":"Farmer carry","prescription":"45 lb per hand for 4 trips of approximately 30–40 yd","type":"carry","unit":"lb per hand","sets":4},
  {"id":"plank","name":"Front plank","prescription":"3 × 45 sec","type":"timed","sets":3,"targetRpe":"6–7","prescribedTimes":["0:45","0:45","0:45"]},
  {"id":"runWalkIntervals","name":"Walk / run intervals","prescription":"Stage 4 — 1:00 walk / 2:30 run × 6","type":"interval","runStage":4,"targetRpe":"5–6"},
  {"id":"preacherCurl","name":"Preacher curl","prescription":"2 × 10–15; use 40 lb total on the same EZ-bar setup","type":"weighted","unit":"lb total","sets":2,"targetLoad":40,"targetLoadVariation":"EZ-bar preacher curl","targetRpe":"7–9","optional":true},
  {"id":"tricepsPressdown","name":"Cable triceps pressdown","prescription":"77 lb for 2 × 15 on the same machine/cable setup","type":"weighted","unit":"lb total","sets":2,"targetRpe":"7–9","optional":true}
 ]},
 "exercises":[
  {"exerciseId":"deadlift","name":"Trap-bar deadlift","type":"weighted","variation":"Trap / hex bar","load":"50","loadMode":"platesPerSide","barWeight":"45","sets":"3","reps":"5, 5, 5","rpe":"7","completed":true},
  {"exerciseId":"squatOrLegPress","name":"Leg press","type":"weighted","variation":"Leg press","load":"135","sets":"3","reps":"9, 9, 9","rpe":"7","completed":true},
  {"exerciseId":"horizontalPress","name":"Dumbbell bench press","type":"weighted","variation":"Dumbbell bench press","load":"32","sets":"3","reps":"10, 10, 10","rpe":"8","completed":true},
  {"exerciseId":"seatedRow","name":"Seated cable row","type":"weighted","variation":"Seated cable row","load":"83","sets":"3","reps":"11, 11, 11","rpe":"6","completed":true},
  {"exerciseId":"loadedCarry","name":"Farmer carry","type":"carry","variation":"Farmer carry","load":"42","sets":"4","distance":"35","rpe":"7","completed":true},
  {"exerciseId":"plank","name":"Front plank","type":"timed","sets":"3","times":"45, 45, 45","rpe":"6","completed":true},
  {"exerciseId":"runWalkIntervals","name":"Walk / run intervals","type":"interval","runStage":"4","walkMinutes":"1","runMinutes":"2.5","rounds":"6","completedRounds":"6","programmedIntervalTime":"21:00","totalTime":"22:05","distance":"1.75","runSpeed":"5.9","avgHr":"136","rpe":"5","completed":true}
 ]
}`;
const august23V146Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${august23V146Fixture}))`));
const august23V146Entry=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${august23V146Fixture}))`));
assert.equal(august23V146Definition.exercises.find(exercise=>exercise.id==='deadlift').prescription,'155 lb total for 3 × 5');
assert.equal(august23V146Definition.exercises.find(exercise=>exercise.id==='deadlift').targetLoad,155);
assert.equal(august23V146Definition.exercises.find(exercise=>exercise.id==='squatOrLegPress').prescription,'140 lb for 3 × 9');
assert.equal(august23V146Definition.exercises.find(exercise=>exercise.id==='horizontalPress').targetLoad,35);
assert.equal(august23V146Definition.exercises.find(exercise=>exercise.id==='seatedRow').targetLoad,88,'the historical row target remains frozen even though the current program treats the new stack cue as setup-specific');
assert.equal(august23V146Definition.exercises.find(exercise=>exercise.id==='plank').targetRpe,'6–7');
assert.equal(august23V146Definition.exercises.find(exercise=>exercise.id==='runWalkIntervals').runStage,4);
assert.equal(august23V146Entry.exercises.find(exercise=>exercise.exerciseId==='runWalkIntervals').totalTime,'22:05');
assert.equal(august23V146Entry.exercises.find(exercise=>exercise.exerciseId==='runWalkIntervals').avgHr,'136');
assert.equal(evaluate(`prescriptionAdherence(definitionForSavedEntry(${august23V146Fixture}).exercises.find(exercise=>exercise.id==='runWalkIntervals'),normalizeEntry(${august23V146Fixture}).exercises.find(exercise=>exercise.exerciseId==='runWalkIntervals'))`),'met');

const august25V147Fixture=`{
 "id":"august-25-v147-day2","date":"2026-08-25","dayKey":"day2","dayLabel":"Day 2 — Upper Body and Easy Cardio","sessionType":"primary","programVersion":"1.4.7","activeRunStage":4,
 "prescriptionSnapshot":{"sessionKey":"day2","sessionType":"primary","label":"Day 2 — Upper Body and Easy Cardio","targetSessionRpe":"6–7","exercises":[
  {"id":"handReleasePushups","name":"Hand-release push-ups","prescription":"5 × 8","type":"body","sets":5,"targetRpe":"6–7"},
  {"id":"verticalPull","name":"Lat pulldown","prescription":"Approximately 154 lb displayed on the same seated machine for 3 × 8–10","type":"weighted","unit":"lb","sets":3,"targetRpe":"6–8","defaultVariation":"Seated lat pulldown"},
  {"id":"overheadPress","name":"Seated dumbbell overhead press","prescription":"25 lb per hand for 3 × 10","type":"weighted","unit":"lb per hand","sets":3,"targetLoad":25,"targetLoadVariation":"Seated dumbbell press","targetRpe":"7–8"},
  {"id":"chestSupportedRow","name":"Machine row","prescription":"88 lb for 3 × 12 on the same machine/setup","type":"weighted","unit":"lb","sets":3,"targetRpe":"7–8","defaultVariation":"Machine row"},
  {"id":"lateralRaise","name":"Cable lateral raise","prescription":"2 × 15 on the same comparable cable setup/load","type":"weighted","unit":"lb per side","sets":2,"targetRpe":"7–8","defaultVariation":"Cable lateral raise"},
  {"id":"chestFly","name":"Cable fly / pec deck","prescription":"66 lb total for 2 × 15 on the same pec-deck setup","type":"weighted","unit":"lb per side","sets":2,"targetRpe":"7–9","defaultVariation":"Pec deck / machine fly"},
  {"id":"trunkStability","name":"Dead bug or Pallof press","prescription":"3 × 10 each side","type":"body","sets":3,"defaultVariation":"Dead bug"},
  {"id":"easyCardio","name":"Easy cardio","prescription":"25–30 minutes","type":"cardio","targetRpe":"4–5"}
 ]},
 "exercises":[
  {"exerciseId":"handReleasePushups","name":"Hand-release push-ups","type":"body","sets":"5","reps":"7, 7, 7, 7, 7","rpe":"6","completed":true},
  {"exerciseId":"verticalPull","name":"Lat pulldown","type":"weighted","variation":"Seated lat pulldown","load":"150","sets":"3","reps":"9, 9, 9","rpe":"7","completed":true},
  {"exerciseId":"overheadPress","name":"Seated dumbbell overhead press","type":"weighted","variation":"Seated dumbbell press","load":"22","sets":"3","reps":"9, 9, 9","rpe":"8","completed":true},
  {"exerciseId":"chestSupportedRow","name":"Machine row","type":"weighted","variation":"Machine row","load":"84","sets":"3","reps":"11, 11, 11","rpe":"8","completed":true},
  {"exerciseId":"lateralRaise","name":"Cable lateral raise","type":"weighted","variation":"Cable lateral raise","unit":"lb per side","load":"30","sets":"2","reps":"14, 14","rpe":"6","completed":true},
  {"exerciseId":"chestFly","name":"Cable fly / pec deck","type":"weighted","variation":"Pec deck / machine fly","unit":"lb total","load":"60","sets":"2","reps":"14, 14","rpe":"7","completed":true},
  {"exerciseId":"easyCardio","name":"Easy cardio","type":"cardio","modality":"Bike","minutes":"19","distance":"1.10","avgHr":"120","rpe":"5","completed":true}
 ]
}`;
const august25V147Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${august25V147Fixture}))`));
const august25V147Entry=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${august25V147Fixture}))`));
assert.equal(august25V147Definition.exercises.find(exercise=>exercise.id==='handReleasePushups').prescription,'5 × 8');
assert.equal(august25V147Definition.exercises.find(exercise=>exercise.id==='verticalPull').prescription,'Approximately 154 lb displayed on the same seated machine for 3 × 8–10');
assert.equal(august25V147Definition.exercises.find(exercise=>exercise.id==='overheadPress').targetLoad,25);
assert.equal(august25V147Definition.exercises.find(exercise=>exercise.id==='chestSupportedRow').prescription,'88 lb for 3 × 12 on the same machine/setup');
assert.equal(august25V147Definition.exercises.find(exercise=>exercise.id==='lateralRaise').prescription,'2 × 15 on the same comparable cable setup/load');
assert.equal(august25V147Definition.exercises.find(exercise=>exercise.id==='chestFly').prescription,'66 lb total for 2 × 15 on the same pec-deck setup');
assert.equal(august25V147Entry.duration,'','the omitted historical session duration remains blank');
assert.equal(august25V147Entry.sessionRpe,'','the omitted historical session RPE remains blank');
assert.equal(august25V147Entry.exercises.find(exercise=>exercise.exerciseId==='easyCardio').minutes,'19');
assert.equal(august25V147Entry.exercises.find(exercise=>exercise.exerciseId==='easyCardio').avgHr,'120');
assert.equal(evaluate(`prescriptionAdherence(definitionForSavedEntry(${august25V147Fixture}).exercises.find(exercise=>exercise.id==='easyCardio'),normalizeEntry(${august25V147Fixture}).exercises.find(exercise=>exercise.exerciseId==='easyCardio'))`),'below_target','the shortened cardio is preserved without changing the standard prescription');

const syntheticV148Day3Fixture=`{
 id:'synthetic-v148-day3',date:'2026-08-26',dayKey:'day3',dayLabel:'Day 3 — Lower Strength and Gym Conditioning',sessionType:'primary',programVersion:'1.4.8',programEffectiveDate:'2026-08-26',
 prescriptionSnapshot:{sessionKey:'day3',sessionType:'primary',label:'Day 3 — Lower Strength and Gym Conditioning',targetSessionRpe:'7–8',exercises:[
  {id:'romanianDeadlift',name:'Romanian deadlift',prescription:'125 lb total for 2 × 8',type:'weighted',unit:'lb',sets:2,targetLoad:125,targetLoadVariation:'Barbell'},
  {id:'squatPattern',name:'Goblet squat',prescription:'55 lb for 3 × 9',type:'weighted',unit:'lb',sets:3,targetLoad:55,targetLoadVariation:'Goblet squat'},
  {id:'inclinePress',name:'Incline dumbbell press',prescription:'30 lb per hand for 3 × 10',type:'weighted',unit:'lb per hand',sets:3,targetLoad:30,targetLoadVariation:'Incline dumbbell press'},
  {id:'oneArmRow',name:'One-arm dumbbell row',prescription:'45 lb for 3 × 11 each side',type:'weighted',unit:'lb',sets:3,targetLoad:45,targetLoadVariation:'One-arm dumbbell row'},
  {id:'singleLegStrength',name:'Split squat',prescription:'Body weight for 2 × 10 each leg',type:'weighted',unit:'lb total',sets:2},
  {id:'sidePlank',name:'Side plank',prescription:'3 × 40 sec each side',type:'timed',sets:3,prescribedTimes:['0:40','0:40','0:40']},
  {id:'gymConditioningCircuit',name:'Gym conditioning circuit',prescription:'Exactly 2 rounds: 30-sec farmer carry, 6 lateral step-ups each side, approximately 30-sec hard cardio, one backward sled drag, one forward sled push, then 2:30 rest',type:'circuit',circuitVersion:'foundation-1.4.5'},
  {id:'hammerCurl',name:'Hammer curl',prescription:'20 lb per hand for 2 × 15',type:'weighted',unit:'lb per hand',sets:2,targetLoad:20,targetLoadVariation:'Dumbbell hammer curl',optional:true},
  {id:'overheadTricepsExtension',name:'Overhead cable triceps extension',prescription:'88 lb for 2 × 15 on the same rope/cable setup',type:'weighted',unit:'lb total',sets:2,optional:true}
 ]},exercises:[]
}`;
const syntheticV148Day3Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${syntheticV148Day3Fixture}))`));
assert.equal(syntheticV148Day3Definition.exercises.find(exercise=>exercise.id==='romanianDeadlift').targetLoad,125,'the v1.4.8 RDL snapshot remains frozen');
assert.equal(syntheticV148Day3Definition.exercises.find(exercise=>exercise.id==='inclinePress').prescription,'30 lb per hand for 3 × 10');
assert.equal(syntheticV148Day3Definition.exercises.find(exercise=>exercise.id==='sidePlank').prescription,'3 × 40 sec each side');
assert.equal(syntheticV148Day3Definition.exercises.find(exercise=>exercise.id==='hammerCurl').targetLoad,20);
assert.equal(syntheticV148Day3Definition.exercises.find(exercise=>exercise.id==='overheadTricepsExtension').prescription,'88 lb for 2 × 15 on the same rope/cable setup');
assert.equal(syntheticV148Day3Definition.exercises.find(exercise=>exercise.id==='gymConditioningCircuit').circuitVersion,'foundation-1.4.5','the unchanged circuit version remains attached to the historical snapshot');

const syntheticV150Day1Fixture=`{
 id:'synthetic-v150-day1',date:'2026-08-30',dayKey:'day1',dayLabel:'Day 1 — Deadlift and Intervals',sessionType:'primary',programVersion:'1.5.0',programEffectiveDate:'2026-08-29',activeRunStage:4,
 prescriptionSnapshot:{sessionKey:'day1',sessionType:'primary',label:'Day 1 — Deadlift and Intervals',targetSessionRpe:'6–8',exercises:[
  {id:'deadlift',name:'Trap-bar deadlift',prescription:'165 lb total for 3 × 5',type:'weighted',unit:'lb',sets:3,targetLoad:165,targetLoadVariation:'Trap / hex bar'},
  {id:'squatOrLegPress',name:'Leg press',prescription:'140 lb for 3 × 10',type:'weighted',unit:'lb',sets:3,targetLoad:140,targetLoadVariation:'Leg press'},
  {id:'horizontalPress',name:'Dumbbell bench press',prescription:'40 lb per hand for 3 × 8',type:'weighted',unit:'lb per hand',sets:3,targetLoad:40,targetLoadVariation:'Dumbbell bench press'},
  {id:'seatedRow',name:'Seated cable row',prescription:'Next smallest increment above 88 lb on the same cable setup (approximately 99 lb displayed if it uses 11-lb increments) for 3 × 8–10',type:'weighted',unit:'lb',sets:3},
  {id:'loadedCarry',name:'Farmer carry',prescription:'45 lb per hand for 4 trips of approximately 40 yd',type:'carry',unit:'lb per hand',sets:4},
  {id:'plank',name:'Front plank',prescription:'3 × 45 sec',type:'timed',sets:3,prescribedTimes:['0:45','0:45','0:45']},
  {id:'runWalkIntervals',name:'Walk / run intervals',prescription:'Stage 4 — 1:00 walk / 2:30 run × 6',type:'interval',runStage:4},
  {id:'preacherCurl',name:'Preacher curl',prescription:'2 × 10–15; use 40 lb total on the same EZ-bar setup',type:'weighted',unit:'lb total',sets:2,targetLoad:40,targetLoadVariation:'EZ-bar preacher curl',optional:true},
  {id:'tricepsPressdown',name:'Cable triceps pressdown',prescription:'77 lb for 2 × 15 on the same machine/cable setup',type:'weighted',unit:'lb total',sets:2,optional:true}
 ]},exercises:[]
}`;
const syntheticV150Day1Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${syntheticV150Day1Fixture}))`));
assert.equal(syntheticV150Day1Definition.exercises.find(exercise=>exercise.id==='deadlift').targetLoad,165,'the v1.5.0 trap-bar target remains frozen');
assert.equal(syntheticV150Day1Definition.exercises.find(exercise=>exercise.id==='squatOrLegPress').prescription,'140 lb for 3 × 10');
assert.match(syntheticV150Day1Definition.exercises.find(exercise=>exercise.id==='seatedRow').prescription,/above 88 lb.*approximately 99 lb.*3 × 8–10/);
assert.equal(syntheticV150Day1Definition.exercises.find(exercise=>exercise.id==='preacherCurl').targetLoad,40);
assert.equal(syntheticV150Day1Definition.exercises.find(exercise=>exercise.id==='tricepsPressdown').prescription,'77 lb for 2 × 15 on the same machine/cable setup');
assert.equal(syntheticV150Day1Definition.exercises.find(exercise=>exercise.id==='runWalkIntervals').runStage,4,'the historical v1.5.0 workout retains Stage 4');

const syntheticSep3V151Day3Fixture=`{
 id:'synthetic-sep3-v151-day3',date:'2026-09-03',dayKey:'day3',dayLabel:'Day 3 — Lower Strength and Gym Conditioning',sessionType:'primary',
 programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.1',programEffectiveDate:'2026-08-31',activeRunStage:4,
 prescriptionSnapshot:{sessionKey:'day3',sessionType:'primary',label:'Day 3 — Lower Strength and Gym Conditioning',targetSessionRpe:'7–8',exercises:[
  {id:'romanianDeadlift',name:'Romanian deadlift',prescription:'135 lb total for 2 × 8',type:'weighted',unit:'lb',sets:2,targetLoad:135,targetLoadVariation:'Barbell',targetRpe:'6–8'},
  {id:'squatPattern',name:'Goblet squat',prescription:'55 lb for 3 × 10',type:'weighted',unit:'lb',sets:3,targetLoad:55,targetLoadVariation:'Goblet squat',targetRpe:'7–8'},
  {id:'inclinePress',name:'Incline dumbbell press',prescription:'35 lb per hand for 3 × 8',type:'weighted',unit:'lb per hand',sets:3,targetLoad:35,targetLoadVariation:'Incline dumbbell press',targetRpe:'7–8'},
  {id:'oneArmRow',name:'One-arm dumbbell row',prescription:'45 lb for 3 × 12 each side',type:'weighted',unit:'lb',sets:3,targetLoad:45,targetLoadVariation:'One-arm dumbbell row',targetRpe:'6–8'},
  {id:'singleLegStrength',name:'Split squat',prescription:'Body weight for 2 × 12 each leg',type:'weighted',unit:'lb total',sets:2,targetRpe:'5–7'},
  {id:'sidePlank',name:'Side plank',prescription:'3 × 45 sec each side',type:'timed',sets:3,targetRpe:'6–8',prescribedTimes:['0:45','0:45','0:45']},
  {id:'gymConditioningCircuit',name:'Gym conditioning circuit',prescription:'Exactly 2 rounds: 30-sec farmer carry, 6 lateral step-ups each side, approximately 30-sec hard cardio, one backward sled drag, one forward sled push, then 2:30 rest',type:'circuit',circuitVersion:'foundation-1.4.5'},
  {id:'hammerCurl',name:'Hammer curl',prescription:'25 lb per hand for 2 × 10',type:'weighted',unit:'lb per hand',sets:2,targetLoad:25,targetLoadVariation:'Dumbbell hammer curl',targetRpe:'7–9',optional:true},
  {id:'overheadTricepsExtension',name:'Overhead cable triceps extension',prescription:'Next smallest comparable increment above 88 lb on the same rope/cable setup (approximately 99 lb displayed if applicable) for 2 × 10–12',type:'weighted',unit:'lb total',sets:2,targetRpe:'7–9',optional:true}
 ]},exercises:[]
}`;
const syntheticSep3V151Entry=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${syntheticSep3V151Day3Fixture}))`));
const syntheticSep3V151Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${syntheticSep3V151Day3Fixture}))`));
assert.equal(syntheticSep3V151Entry.programVersion,'1.5.1','the September 3 workout keeps its saved public-app version');
assert.equal(syntheticSep3V151Entry.programEffectiveDate,'2026-08-31');
assert.equal(syntheticSep3V151Definition.exercises.find(exercise=>exercise.id==='romanianDeadlift').targetLoad,135,'the September 3 RDL target remains frozen at v1.5.1');
assert.equal(syntheticSep3V151Definition.exercises.find(exercise=>exercise.id==='inclinePress').prescription,'35 lb per hand for 3 × 8');
assert.equal(syntheticSep3V151Definition.exercises.find(exercise=>exercise.id==='oneArmRow').targetLoad,45);
assert.equal(syntheticSep3V151Definition.exercises.find(exercise=>exercise.id==='hammerCurl').prescription,'25 lb per hand for 2 × 10');
assert.match(syntheticSep3V151Definition.exercises.find(exercise=>exercise.id==='overheadTricepsExtension').prescription,/above 88 lb.*approximately 99 lb/);
assert.equal(syntheticSep3V151Definition.exercises.find(exercise=>exercise.id==='gymConditioningCircuit').circuitVersion,'foundation-1.4.5');

const syntheticSep5V153Day4Fixture=`{
 id:'synthetic-sep5-v153-day4',date:'2026-09-05',dayKey:'day4',dayLabel:'Day 4 — Run and Calisthenics',sessionType:'primary',
 programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.3',programEffectiveDate:'2026-09-04',activeRunStage:4,
 prescriptionSnapshot:{sessionKey:'day4',sessionType:'primary',label:'Day 4 — Run and Calisthenics',targetSessionRpe:'6–7',exercises:[
  {id:'primaryRun',name:'Walk / run intervals',prescription:'Stage 4 — 1:00 walk / 2:30 run × 6',type:'run',runStage:4,targetRpe:'5–6',coachingNotes:'On a treadmill, start the running segments around 6.1–6.2 mph. Move toward 6.3–6.4 mph only if RPE remains at or below 6 and the stride remains relaxed and normal. Prioritize completion with reserve; duration progression takes priority over speed progression or calculated pace. Record actual walk and run speeds in the existing run details.'},
  {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'4 × 9',type:'body',sets:4,targetRpe:'5–7'},
  {id:'plank',name:'Front plank',prescription:'3 × 45 sec',type:'timed',sets:3,targetRpe:'6–8',prescribedTimes:['0:45','0:45','0:45']},
  {id:'mobility',name:'Mobility',prescription:'5–10 minutes',type:'timed'}
 ]},exercises:[]
}`;
const syntheticSep5V153Entry=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${syntheticSep5V153Day4Fixture}))`));
const syntheticSep5V153Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${syntheticSep5V153Day4Fixture}))`));
assert.equal(syntheticSep5V153Entry.programVersion,'1.5.3','the September 5 workout keeps its saved public-app version');
assert.equal(syntheticSep5V153Entry.programEffectiveDate,'2026-09-04');
assert.equal(syntheticSep5V153Definition.exercises.find(exercise=>exercise.id==='plank').prescription,'3 × 45 sec','the September 5 plank target remains frozen at v1.5.3');
assert.deepEqual(syntheticSep5V153Definition.exercises.find(exercise=>exercise.id==='plank').prescribedTimes,['0:45','0:45','0:45']);
assert.match(syntheticSep5V153Definition.exercises.find(exercise=>exercise.id==='primaryRun').coachingNotes,/6\.1–6\.2 mph/,'the September 5 run retains its saved pace guidance');
assert.doesNotMatch(syntheticSep5V153Definition.exercises.find(exercise=>exercise.id==='primaryRun').coachingNotes,/5\.7–5\.8 mph/);

const syntheticV154Day4Fixture=`{
 id:'synthetic-v154-day4',date:'2026-09-06',dayKey:'day4',dayLabel:'Day 4 — Run and Calisthenics',sessionType:'primary',
 programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.4',programEffectiveDate:'2026-09-06',activeRunStage:4,
 prescriptionSnapshot:{sessionKey:'day4',sessionType:'primary',label:'Day 4 — Run and Calisthenics',targetSessionRpe:'6–7',exercises:[
  {id:'primaryRun',name:'Walk / run intervals',prescription:'Stage 4 — 1:00 walk / 2:30 run × 6',type:'run',runStage:4,targetRpe:'5–6'},
  {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'4 × 9',type:'body',sets:4,targetRpe:'5–7'},
  {id:'plank',name:'Front plank',prescription:'3 × 50 sec',type:'timed',sets:3,targetRpe:'6–8',prescribedTimes:['0:50','0:50','0:50']},
  {id:'mobility',name:'Mobility',prescription:'5–10 minutes',type:'timed'}
 ]},exercises:[]
}`;
const syntheticV154Day4Entry=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${syntheticV154Day4Fixture}))`));
const syntheticV154Day4Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${syntheticV154Day4Fixture}))`));
assert.equal(syntheticV154Day4Entry.programVersion,'1.5.4','an existing v1.5.4 workout keeps its saved public-app version');
assert.equal(syntheticV154Day4Entry.programEffectiveDate,'2026-09-06');
assert.equal(syntheticV154Day4Entry.rotationDayKey,undefined,'normalization does not rewrite historical standard entries with a new mapping field');
assert.equal(syntheticV154Day4Definition.exercises.find(exercise=>exercise.id==='plank').prescription,'3 × 50 sec','the v1.5.4 snapshot remains frozen');
assert.deepEqual(syntheticV154Day4Definition.exercises.find(exercise=>exercise.id==='plank').prescribedTimes,['0:50','0:50','0:50']);

const syntheticSep10V155AlternativeFixture={
 id:'synthetic-sep10-v155-alternative',date:'2026-09-10',updatedAt:'2026-09-10T18:00:00.000Z',
 dayKey:'day1IllnessRecovery',dayLabel:'Day 1 — Illness Recovery',rotationDayKey:'day1',sessionType:'primary',
 advancesPrimaryRotation:true,coachDirectedAlternative:true,programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',
 programVersion:'1.5.5',programEffectiveDate:'2026-09-10',activeRunStage:4,targetSessionRpe:'5–6',duration:'42',sessionRpe:'5',
 painDuring:'0',painLocation:'',notes:'Synthetic historical compatibility fixture.',
 prescriptionSnapshot:{
  sessionKey:'day1IllnessRecovery',sessionType:'primary',rotationDayKey:'day1',coachDirectedAlternative:true,
  label:'Day 1 — Illness Recovery',focus:'Coach-directed reduced-volume Day 1 alternative for a controlled return to training.',
  targetDuration:'No more than approximately 45 minutes',targetSessionRpe:'5–6',advancesPrimaryRotation:true,
  coachInstructions:'Stop for symptom recurrence, disproportionate effort, unusual fatigue, breathlessness, chest discomfort, dizziness, palpitations, or exertional headache. Do not add the omitted run or accessory work.',
  optional:false,exercises:[
   {id:'illnessReturnCheck',name:'Return-to-exercise check',prescription:'10 minutes easy stationary bike or walk',type:'cardio',modalities:['Stationary bike','Walk'],targetRpe:'2–3',coachingNotes:'Continue only if breathing, heart-rate response, energy, and symptoms feel normal. Stop rather than push through an abnormal response.'},
   {id:'deadlift',name:'Trap-bar deadlift',prescription:'175 lb total for 2 × 5',type:'weighted',unit:'lb',sets:2,targetLoad:175,targetLoadVariation:'Trap / hex bar',targetRpe:'≤6',variations:['Trap / hex bar','Conventional barbell','Sumo barbell','Dumbbells'],defaultVariation:'Trap / hex bar',barWeights:{'Trap / hex bar':45,'Conventional barbell':45,'Sumo barbell':45},perSideVariations:['Trap / hex bar'],barWeightOptions:[45,55,60]},
   {id:'squatOrLegPress',name:'Leg press',prescription:'140 lb on the same comparable machine/setup for 2 × 8',type:'weighted',unit:'lb',sets:2,variations:['Leg press','Lying leg press','Upright leg press','Plate-loaded leg press','Selectorized leg press','Other leg press'],defaultVariation:'Leg press',targetRpe:'≤6'},
   {id:'horizontalPress',name:'Dumbbell bench press',prescription:'40 lb per hand for 2 × 8',type:'weighted',unit:'lb per hand',sets:2,targetLoad:40,targetLoadVariation:'Dumbbell bench press',targetRpe:'≤6',variations:['Dumbbell bench press','Chest-press machine','Barbell bench press'],defaultVariation:'Dumbbell bench press',barWeights:{'Barbell bench press':45}},
   {id:'seatedRow',name:'Seated cable row',prescription:'132 lb displayed on the same cable setup for 2 × 10',type:'weighted',unit:'lb',sets:2,targetRpe:'≤6',variations:['Seated cable row','Chest-supported machine row'],defaultVariation:'Seated cable row'},
   {id:'loadedCarry',name:'Farmer carry',prescription:'45 lb per hand for 2 trips of approximately 40 yd',type:'carry',unit:'lb per hand',sets:2,targetRpe:'≤6',variations:['Farmer carry','Heavy static hold','Suitcase carry'],defaultVariation:'Farmer carry'},
   {id:'plank',name:'Front plank',prescription:'2 × 45 sec',type:'timed',sets:2,targetRpe:'≤6',prescribedTimes:['0:45','0:45']}
  ]
 },
 exercises:[
  {exerciseId:'illnessReturnCheck',name:'Return-to-exercise check',type:'cardio',modality:'Walk',minutes:'10',rpe:'2',completed:true},
  {exerciseId:'deadlift',name:'Trap-bar deadlift',type:'weighted',unit:'lb',variation:'Trap / hex bar',variationId:'trapBar',load:'65',loadMode:'platesPerSide',barWeight:'45',sets:'2',reps:'5, 5',rpe:'6',completed:true},
  {exerciseId:'squatOrLegPress',name:'Leg press',type:'weighted',unit:'lb',variation:'Leg press',variationId:'unspecifiedLegPress',load:'140',sets:'2',reps:'8, 8',rpe:'6',completed:true},
  {exerciseId:'horizontalPress',name:'Dumbbell bench press',type:'weighted',unit:'lb per hand',variation:'Dumbbell bench press',variationId:'dumbbellBenchPress',load:'40',sets:'2',reps:'8, 8',rpe:'6',completed:true},
  {exerciseId:'seatedRow',name:'Seated cable row',type:'weighted',unit:'lb',variation:'Seated cable row',variationId:'seatedCableRow',load:'132',sets:'2',reps:'10, 10',rpe:'6',completed:true},
  {exerciseId:'loadedCarry',name:'Farmer carry',type:'carry',unit:'lb per hand',variation:'Farmer carry',variationId:'farmerCarry',load:'45',sets:'2',distance:'40',rpe:'6',completed:true},
  {exerciseId:'plank',name:'Front plank',type:'timed',sets:'2',times:'45, 45',rpe:'6',completed:true}
 ]
};
const syntheticSep10V155Entry=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticSep10V155AlternativeFixture)}))`));
const syntheticSep10V155Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(syntheticSep10V155AlternativeFixture)}))`));
assert.equal(syntheticSep10V155Entry.dayKey,'day1IllnessRecovery');
assert.equal(syntheticSep10V155Entry.rotationDayKey,'day1');
assert.equal(syntheticSep10V155Entry.sessionType,'primary');
assert.equal(syntheticSep10V155Entry.advancesPrimaryRotation,true);
assert.equal(syntheticSep10V155Entry.programVersion,'1.5.5');
assert.deepEqual(syntheticSep10V155Entry.prescriptionSnapshot,syntheticSep10V155AlternativeFixture.prescriptionSnapshot,'normalization never mutates the retired session snapshot');
assert.deepEqual(syntheticSep10V155Entry.exercises,syntheticSep10V155AlternativeFixture.exercises,'normalization preserves every historical result');
assert.equal(syntheticSep10V155Definition.label,'Day 1 — Illness Recovery');
assert.deepEqual(syntheticSep10V155Definition.exercises.map(exercise=>exercise.id),['illnessReturnCheck','deadlift','squatOrLegPress','horizontalPress','seatedRow','loadedCarry','plank'],'the retired workout loads entirely from its immutable snapshot');
assert.equal(syntheticSep10V155Definition.exercises.find(exercise=>exercise.id==='deadlift').prescription,'175 lb total for 2 × 5');
const editedSyntheticSep10=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(syntheticSep10V155AlternativeFixture)},notes:'Synthetic edited note.'}))`));
assert.equal(editedSyntheticSep10.notes,'Synthetic edited note.','a snapshot-backed retired entry remains editable');
assert.deepEqual(editedSyntheticSep10.prescriptionSnapshot,syntheticSep10V155AlternativeFixture.prescriptionSnapshot,'editing cannot replace the retired prescription with standard Day 1');
assert.deepEqual(editedSyntheticSep10.exercises,syntheticSep10V155AlternativeFixture.exercises,'editing unrelated fields preserves historical results');

const syntheticSep13V156Day2Fixture={
 id:'synthetic-sep13-v156-day2',date:'2026-09-13',updatedAt:'2026-09-13T18:00:00.000Z',dayKey:'day2',
 dayLabel:'Day 2 — Upper Body and Easy Cardio',sessionType:'primary',advancesPrimaryRotation:true,
 programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.6',programEffectiveDate:'2026-09-11',
 activeRunStage:4,targetSessionRpe:'6–7',duration:'74',sessionRpe:'6',painDuring:'0',painLocation:'',
 notes:'Synthetic September 13 history fixture.',
 prescriptionSnapshot:{
  sessionKey:'day2',sessionType:'primary',label:'Day 2 — Upper Body and Easy Cardio',
  focus:'Repeatable upper-body work followed by low-intensity aerobic training.',
  warmup:'5–8 minutes of easy cardio, shoulder and upper-back movement prep, then 1–2 easy push-up and pull ramp-up sets.',
  targetSessionRpe:'6–7',advancesPrimaryRotation:true,optional:false,exercises:[
   {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'5 × 10',type:'body',sets:5,targetRpe:'6–8',coachingNotes:'Keep all five sets equal, technically clean, and submaximal. Maintain strong whole-body bracing, stop before failure, and do not turn this into a maximal-set test.'},
   {id:'verticalPull',name:'Lat pulldown',prescription:'Next smallest increment above 165 lb on the same seated machine (approximately 176 lb displayed if it uses 11-lb increments) for 3 × 8–10',type:'weighted',unit:'lb',sets:3,targetRpe:'6–8',variations:['Seated lat pulldown','Modified standing lat pulldown','Assisted pull-up','Band-assisted pull-up'],defaultVariation:'Seated lat pulldown',coachingNotes:'Use the next smallest machine increment above 165 lb only on the same seated machine and setup. Approximately 176 lb is guidance for an 11-lb stack increment, not a universal target for a different cable or pulley setup.'},
   {id:'overheadPress',name:'Seated dumbbell overhead press',prescription:'30 lb per hand for 3 × 9',type:'weighted',unit:'lb per hand',sets:3,targetLoad:30,targetLoadVariation:'Seated dumbbell press',targetRpe:'7–9',variations:['Seated dumbbell press','Standing dumbbell press','Machine shoulder press'],defaultVariation:'Seated dumbbell press',coachingNotes:'Progress repetitions at the current 30 lb-per-hand load. Use controlled repetitions and keep the working sets within the target effort range.'},
   {id:'chestSupportedRow',name:'Machine row',prescription:'Next smallest increment above 99 lb on the same machine (approximately 110 lb displayed if it uses 11-lb increments) for 3 × 8–10',type:'weighted',unit:'lb',sets:3,targetRpe:'7–8',variations:['Dumbbell row','Machine row','T-bar row'],defaultVariation:'Machine row',coachingNotes:'Use the next smallest increment above 99 lb only on the same machine and setup. Approximately 110 lb is setup-specific guidance rather than a universal machine-row load.'},
   {id:'lateralRaise',name:'Cable lateral raise',prescription:'33 lb displayed per side on the same comparable cable setup for 2 × 20',type:'weighted',unit:'lb per side',sets:2,targetRpe:'7–8',variations:['Cable lateral raise','Cuffed-cable lateral raise','Machine lateral raise','Dumbbell lateral raise'],defaultVariation:'Cable lateral raise',variationUnits:{'Cable lateral raise':'lb per side','Cuffed-cable lateral raise':'lb per side','Machine lateral raise':'lb total','Dumbbell lateral raise':'lb per hand'},coachingNotes:'Use rep progression on the same comparable pain-free cable setup and load. The displayed 33 lb per side is not a universal load target. Maintain pain-free technique.'},
   {id:'chestFly',name:'Cable fly / pec deck',prescription:'77 lb displayed on the same pec-deck machine/setup for 2 × 15',type:'weighted',unit:'lb per side',sets:2,targetRpe:'7–9',variations:['Pec deck / machine fly','Cable chest fly'],defaultVariation:'Pec deck / machine fly',variationUnits:{'Cable chest fly':'lb per side','Pec deck / machine fly':'lb total'},coachingNotes:'Use 77 lb displayed only on the same pec-deck machine and setup. Keep the stretch and contraction controlled, stop with approximately 1–3 good repetitions in reserve, and progress repetitions before any future load increase.'},
   {id:'trunkStability',name:'Dead bug or Pallof press',prescription:'3 × 10 each side',type:'body',sets:3,variations:['Dead bug','Pallof press'],defaultVariation:'Dead bug',coachingNotes:'Keep the movement slow and controlled. Use a full exhale and deliberate brace rather than increasing repetitions because the current variation feels easy.'},
   {id:'easyCardio',name:'Easy cardio',prescription:'25–30 minutes',type:'cardio',modalities:['Bike','Elliptical','Rower','Incline walk','Other'],targetRpe:'4–5',coachingNotes:'Use conversational effort throughout. Complete at least 25 minutes on the next Day 2 before any future duration change; do not add make-up work for the prior shortened session.'}
  ]
 },
 exercises:[
  {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'5',reps:'10, 10, 10, 10, 10',rpe:'6',completed:true,notes:'Synthetic clean-set result.'},
  {exerciseId:'verticalPull',name:'Lat pulldown',type:'weighted',unit:'lb',variation:'Seated lat pulldown',variationId:'seatedLatPulldown',load:'176',sets:'3',reps:'10, 10, 12',rpe:'8',completed:true},
  {exerciseId:'overheadPress',name:'Seated dumbbell overhead press',type:'weighted',unit:'lb per hand',variation:'Seated dumbbell press',load:'30',sets:'3',reps:'9, 9, 7',rpe:'9',completed:true,exercisePain:{severity:0,location:'',laterality:'',note:'Synthetic no-pain result.',causedExerciseToStop:false}},
  {exerciseId:'chestSupportedRow',name:'Machine row',type:'weighted',unit:'lb',variation:'Machine row',variationId:'machineRow',load:'110',sets:'3',reps:'8, 8, 8',rpe:'7',completed:true},
  {exerciseId:'lateralRaise',name:'Cable lateral raise',type:'weighted',unit:'lb per side',variation:'Cable lateral raise',variationId:'cableLateralRaise',load:'33',sets:'2',reps:'20, 20',rpe:'8',completed:true},
  {exerciseId:'chestFly',name:'Cable fly / pec deck',type:'weighted',unit:'lb total',variation:'Pec deck / machine fly',variationId:'pecDeckMachineFly',load:'77',sets:'2',reps:'15, 15',rpe:'8',completed:true},
  {exerciseId:'trunkStability',name:'Dead bug or Pallof press',type:'body',variation:'Dead bug',sets:'3',reps:'10, 10, 10',rpe:'5',completed:true},
  {exerciseId:'easyCardio',name:'Easy cardio',type:'cardio',modality:'Bike',minutes:'30',rpe:'4',completed:true}
 ]
};
const syntheticSep13V156Entry=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticSep13V156Day2Fixture)}))`));
const syntheticSep13V156Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(syntheticSep13V156Day2Fixture)}))`));
assert.equal(syntheticSep13V156Entry.programVersion,'1.5.6');
assert.equal(syntheticSep13V156Entry.programEffectiveDate,'2026-09-11');
assert.deepEqual(syntheticSep13V156Entry.prescriptionSnapshot,syntheticSep13V156Day2Fixture.prescriptionSnapshot,'normalization never replaces the September 13 v1.5.6 snapshot');
assert.deepEqual(syntheticSep13V156Entry.exercises,syntheticSep13V156Day2Fixture.exercises,'normalization preserves all September 13 results, RPE, pain, and notes');
assert.equal(syntheticSep13V156Definition.exercises.find(exercise=>exercise.id==='handReleasePushups').prescription,'5 × 10');
assert.match(syntheticSep13V156Definition.exercises.find(exercise=>exercise.id==='verticalPull').prescription,/above 165 lb.*176 lb/);
assert.match(syntheticSep13V156Definition.exercises.find(exercise=>exercise.id==='chestSupportedRow').prescription,/above 99 lb.*110 lb/);
assert.equal(syntheticSep13V156Definition.exercises.find(exercise=>exercise.id==='lateralRaise').prescription,'33 lb displayed per side on the same comparable cable setup for 2 × 20');
assert.equal(syntheticSep13V156Definition.exercises.find(exercise=>exercise.id==='chestFly').prescription,'77 lb displayed on the same pec-deck machine/setup for 2 × 15');
const importedSep13V156Entry=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticSep13V156Day2Fixture))})))`));
assert.deepEqual(importedSep13V156Entry.prescriptionSnapshot,syntheticSep13V156Day2Fixture.prescriptionSnapshot,'JSON import normalization preserves the complete September 13 snapshot');
assert.deepEqual(importedSep13V156Entry.exercises,syntheticSep13V156Day2Fixture.exercises,'JSON import normalization preserves the complete September 13 results');
const editedSyntheticSep13=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(syntheticSep13V156Day2Fixture)},notes:'Synthetic edited September 13 note.'}))`));
assert.equal(editedSyntheticSep13.notes,'Synthetic edited September 13 note.','the September 13 entry remains editable');
assert.deepEqual(editedSyntheticSep13.prescriptionSnapshot,syntheticSep13V156Day2Fixture.prescriptionSnapshot,'editing cannot replace the September 13 snapshot with v1.5.7');
const sep13PulldownComparability=JSON.parse(evaluate(`JSON.stringify((()=>{
 const prior=entries;
 entries=[normalizeEntry(${JSON.stringify(syntheticSep13V156Day2Fixture)})];
 const definition=LEGACY_SESSIONS.day2.exercises.find(exercise=>exercise.id==='verticalPull');
 const seated=previousResultData(definition,'Seated lat pulldown');
 const standing=previousResultData(definition,'Modified standing lat pulldown');
 entries=prior;
 return {seatedDate:seated.selected?.entry.date,seatedComparable:seated.selected?.comparable,standingComparable:standing.candidates[0]?.comparable};
})())`));
assert.deepEqual(sep13PulldownComparability,{seatedDate:'2026-09-13',seatedComparable:true,standingComparable:false},'stable exercise and variation IDs preserve same-setup pulldown comparability across the version change');

assert.equal(evaluate(`(()=>{
 const prior=entries;
 entries=[
  {exercises:[{exerciseId:'dumbbellCurl',completed:true},{exerciseId:'tricepsPressdown',completed:true}]},
  {exercises:[{exerciseId:'preacherCurl',completed:true},{exerciseId:'tricepsPressdown',completed:true}]},
  {exercises:[{exerciseId:'hammerCurl',completed:true},{exerciseId:'overheadTricepsExtension',completed:true}]},
  {exercises:[{exerciseId:'hammerCurl',completed:true},{exerciseId:'overheadTricepsExtension',completed:false}]}
 ];
 const count=armSupersetSessionCount();
 entries=prior;
 return count;
})()`),3,'arm-superset progress recognizes legacy and both v1.4.1 accessory pairings');

const snapshot=evaluate('snapshotSession(LEGACY_SESSIONS.day1)');
assert.equal(snapshot.exercises[0].id,'deadlift');
assert.equal(snapshot.exercises[0].prescription,'175 lb total for 3 × 5');

evaluate(`entries=[{
 id:'august-1-day-1',date:'2026-08-01',updatedAt:'2026-08-01T19:00:00.000Z',dayKey:'day1',
 dayLabel:'Day 1 — Deadlift and Intervals',sessionType:'primary',programVersion:'1.3',
 exercises:[
  {exerciseId:'deadlift',name:'Trap-bar deadlift',type:'weighted',unit:'lb',variation:'Trap / hex bar',load:'45',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5',rpe:'7',completed:true},
  {exerciseId:'squatOrLegPress',name:'Leg press',type:'weighted',unit:'lb',variation:'Lying leg press',load:'100',sets:'3',reps:'8, 8, 8',rpe:'7',completed:true},
  {exerciseId:'horizontalPress',name:'Horizontal press',type:'weighted',unit:'lb per hand',variation:'Dumbbell bench press',load:'30',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true},
  {exerciseId:'seatedRow',name:'Seated cable row',type:'weighted',unit:'lb',variation:'Seated cable row',load:'77',sets:'3',reps:'10, 10, 10',rpe:'6',completed:true},
  {exerciseId:'loadedCarry',name:'Farmer carry',type:'carry',unit:'lb per hand',variation:'Farmer carry',load:'45',sets:'4',distance:'40',rpe:'6',completed:true},
  {exerciseId:'plank',name:'Front plank',type:'timed',sets:'3',times:'30, 30, 30',rpe:'7',completed:true},
  {exerciseId:'runWalkIntervals',name:'Walk / run intervals',type:'interval',runStage:'2',rounds:'8',completedRounds:'8',totalTime:'20',distance:'1.55',rpe:'7',completed:true},
  {exerciseId:'dumbbellCurl',name:'Dumbbell curls',type:'weighted',unit:'lb per hand',load:'25',sets:'2',reps:'12, 12',rpe:'7',completed:false},
  {exerciseId:'tricepsPressdown',name:'Cable triceps pressdowns',type:'weighted',unit:'lb total',load:'77',sets:'2',reps:'12, 12',rpe:'7',completed:true}
 ]
}]`);
const fixtureSummaries=JSON.parse(evaluate(`JSON.stringify(LEGACY_SESSIONS.day1.exercises.map(definition=>{
 const variations={deadlift:'Trap / hex bar',squatOrLegPress:'Lying leg press',horizontalPress:'Dumbbell bench press',seatedRow:'Seated cable row',loadedCarry:'Farmer carry'};
 const selected=previousResultData(definition,variations[definition.id]||'').selected;
 return [definition.id,selected?compactResultSummary(definition,selected.exercise):''];
}))`));
const summaryMap=Object.fromEntries(fixtureSummaries);
assert.equal(summaryMap.deadlift,'135 lb total · 3 × 5 · RPE 7');
assert.equal(summaryMap.squatOrLegPress,'100 lb · 3 × 8 · RPE 7');
assert.equal(summaryMap.horizontalPress,'30 lb/hand · 3 × 10 · RPE 7');
assert.equal(summaryMap.seatedRow,'77 lb · 3 × 10 · RPE 6');
assert.equal(summaryMap.loadedCarry,'4 trips × 40 yd · 45 lb/hand · RPE 6');
assert.equal(summaryMap.plank,'30 sec, 30 sec, 30 sec · RPE 7');
assert.match(summaryMap.runWalkIntervals,/1\.55 mi · 20:00 · 12:54\/mi/);
assert.equal(evaluate(`compactResultSummary({id:'dumbbellCurl',name:'Dumbbell curls',type:'weighted',unit:'lb per hand'},entries[0].exercises.find(exercise=>exercise.exerciseId==='dumbbellCurl'))`),'25 lb/hand · 2 × 12 · RPE 7','unchecked legacy curl results remain readable after the exercise is replaced');
assert.equal(summaryMap.tricepsPressdown,'77 lb total · 2 × 12 · RPE 7');
assert.equal(evaluate(`previousResultData(LEGACY_SESSIONS.day1.exercises[0],'Trap / hex bar',{excludeEntryId:'august-1-day-1'}).selected`),null,'editing excludes the workout itself');
const carryRoundTrip=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({
 id:'august-9-day-1',date:'2026-08-09',dayKey:'day1',dayLabel:LEGACY_SESSIONS.day1.label,sessionType:'primary',
 exercises:[${august9Carry}]
}))`));
assert.deepEqual(carryRoundTrip.exercises[0],{
 exerciseId:'loadedCarry',name:'Farmer carry',type:'carry',unit:'lb per hand',variation:'Farmer carry',load:'45',sets:'4',distance:'40',carrySeconds:'30',rpe:'6',completed:true
},'normalization preserves existing carry-history fields without rewriting raw values');
const carryBackup=JSON.parse(evaluate(`(()=>{
 const prior=entries;
 entries=[normalizeEntry({id:'august-9-day-1',date:'2026-08-09',dayKey:'day1',dayLabel:LEGACY_SESSIONS.day1.label,sessionType:'primary',exercises:[${august9Carry}]})];
 const backup=JSON.stringify(buildJsonBackup());
 entries=prior;
 return backup;
})()`));
assert.equal(carryBackup.version,11,'the carry patch does not require a storage-schema migration');
assert.deepEqual(carryBackup.entries[0].exercises[0],carryRoundTrip.exercises[0],'JSON backups preserve raw carry history');
assert.equal(evaluate(`previousResultData(LEGACY_SESSIONS.day1.exercises[0],'Trap / hex bar',{excludeEntryId:null,source:[
 {id:'older',date:'2026-08-01',updatedAt:'2026-08-01T10:00:00Z',exercises:[{exerciseId:'deadlift',type:'weighted',variation:'Trap / hex bar',load:'35'}]},
 {id:'newer',date:'2026-08-01',updatedAt:'2026-08-01T11:00:00Z',exercises:[{exerciseId:'deadlift',type:'weighted',variation:'Trap / hex bar',load:'45'}]}
]}).selected.exercise.load`),'45','updatedAt breaks same-date ties');
assert.equal(evaluate(`exerciseIdentity({exerciseId:'trapBarDeadlift'})`),'deadlift');
assert.equal(evaluate(`exerciseIdentity({exerciseId:'primaryRun'})`),'runWalkIntervals');
assert.equal(evaluate(`exerciseIdentity({name:'Loaded carry or hold'})`),'loadedCarry');
assert.equal(evaluate(`exerciseVariationId({variation:'Lying leg press'})`),'lyingLegPress');
assert.match(evaluate(`previousResultReference(LEGACY_SESSIONS.day1.exercises[1],'Upright leg press')`),/not directly comparable/);
const alternativeSharedResults=JSON.parse(evaluate(`JSON.stringify((()=>{
 const source=[{id:'standard-day1',date:'2026-09-06',dayKey:'day1',sessionType:'primary',exercises:[
  {exerciseId:'deadlift',type:'weighted',variation:'Trap / hex bar',load:'65',loadMode:'platesPerSide',barWeight:'45'},
  {exerciseId:'squatOrLegPress',type:'weighted',variation:'Leg press',load:'140'},
  {exerciseId:'horizontalPress',type:'weighted',variation:'Dumbbell bench press',load:'40'},
  {exerciseId:'seatedRow',type:'weighted',variation:'Seated cable row',load:'132'},
  {exerciseId:'loadedCarry',type:'carry',variation:'Farmer carry',load:'45',distance:'40'},
  {exerciseId:'plank',type:'timed',times:'45, 45'}
 ]}];
 return ${JSON.stringify(syntheticSep10V155Definition.exercises)}.filter(definition=>definition.id!=='illnessReturnCheck').map(definition=>{
  const selected=previousResultData(definition,definition.defaultVariation||'',{source,excludeEntryId:null}).selected;
  return {id:definition.id,found:selected?.exercise.exerciseId||'',comparable:Boolean(selected?.comparable)};
 });
})())`));
assert.deepEqual(alternativeSharedResults,[
 {id:'deadlift',found:'deadlift',comparable:true},
 {id:'squatOrLegPress',found:'squatOrLegPress',comparable:true},
 {id:'horizontalPress',found:'horizontalPress',comparable:true},
 {id:'seatedRow',found:'seatedRow',comparable:true},
 {id:'loadedCarry',found:'loadedCarry',comparable:true},
 {id:'plank',found:'plank',comparable:true}
],'all six shared movements reuse standard Day 1 result identities and comparability');
assert.equal(evaluate(`exerciseIdentity({name:'Return-to-exercise check'})`),'illnessReturnCheck','the return check has a distinct identity');
assert.notEqual(evaluate(`exerciseIdentity({name:'Return-to-exercise check'})`),evaluate(`exerciseIdentity({name:'Easy stationary bike or walk'})`),'the return check is not conflated with recovery cardio');
const copiedLoad=JSON.parse(evaluate(`JSON.stringify(reusableLoadFields(entries[0].exercises[0]))`));
assert.deepEqual(copiedLoad,{load:'45',loadMode:'platesPerSide',barWeight:'45'});
const reviewIssues=JSON.parse(evaluate(`JSON.stringify(workoutReviewIssues({exercises:[
 {name:'Leg press',type:'weighted',sets:'3',reps:'8, 8',load:'100',completed:false},
 {name:'Dumbbell curls',type:'weighted',sets:'2',reps:'12, 12',load:'25',completed:false},
 {name:'Bench press',type:'weighted',sets:'3',reps:'',load:'95',completed:true},
 {name:'Front plank',type:'timed',sets:'3',times:'',rpe:'7',completed:true},
 {name:'Notes only',type:'weighted',sets:'3',notes:'Machine unavailable',completed:false}
]}))`));
assert.equal(reviewIssues.filter(issue=>issue.type==='completion').length,2);
assert.equal(reviewIssues.filter(issue=>issue.type==='reps').length,2,'partial and entirely missing reps are reviewed');
assert.equal(reviewIssues.filter(issue=>issue.type==='times').length,1,'entirely missing timed sets are reviewed');
assert.equal(evaluate(`hasData({type:'weighted',sets:'3',variation:'Dumbbell bench press',variationId:'dumbbellBenchPress'})`),false,'variation metadata alone is not a result');
assert.equal(evaluate(`hasMeaningfulResultData({exerciseId:'gymConditioningCircuit',type:'circuit',circuitVersion:'foundation-1.2'})`),false,'a blank circuit plan is not mistaken for performed work');
assert.equal(evaluate(`draftHasMeaningfulProgress({date:'2026-08-05',dayKey:'day4',exercises:[{type:'weighted',sets:'3',variation:'Dumbbells'}]})`),false,'an untouched workout shell is not recovered as an active draft');
assert.equal(evaluate(`draftHasMeaningfulProgress({date:'2026-08-05',dayKey:'day4',readiness:'4',exercises:[]})`),true,'pre-workout readiness preserves an in-progress draft');
assert.equal(evaluate(`draftHasMeaningfulProgress({date:'2026-08-05',dayKey:'day4',exercises:[{type:'weighted',load:'45'}]})`),true,'logged exercise data preserves an in-progress draft');
assert.equal(evaluate(`draftHasMeaningfulProgress({date:'2026-08-05',dayKey:'day4',exercises:[]},1000)`),true,'an active session timer preserves an in-progress draft');
storage.delete('aftSessionTimer.v1');
storage.set('aftWorkoutDraft.v1',JSON.stringify({savedAt:'2026-08-05T20:00:00.000Z',editingId:null,item:{date:'2026-08-05',dayKey:'day4',exercises:[{type:'weighted',sets:'3',variation:'Dumbbells'}]}}));
assert.equal(evaluate('loadDraft()'),null,'startup discards a stale untouched draft so newWorkout can assign today');
assert.equal(storage.has('aftWorkoutDraft.v1'),false,'the stale blank draft is removed from local storage');
storage.set('aftWorkoutDraft.v1',JSON.stringify({savedAt:'2026-08-05T20:00:00.000Z',editingId:null,item:{date:'2026-08-05',dayKey:'day4',readiness:'4',exercises:[]}}));
assert.equal(evaluate('loadDraft().item.date'),'2026-08-05','startup retains the original date for a genuinely in-progress draft');
storage.delete('aftWorkoutDraft.v1');

const partialVolumeDraft={
 date:'2026-10-28',dayKey:'hrpuVolumeMicrodose',dayLabel:'Optional HRPU Volume Microdose',sessionType:'skill_microdose',
 templateId:'aft-hrpu-volume-microdose',templateName:'Optional HRPU Volume Microdose',templateVersion:'1.0',templateEffectiveDate:'2026-10-28',
 advancesPrimaryRotation:false,weeklySkillDoseGroupId:'aft_pushup_plank_microdose',requiredExerciseIds:['handReleasePushups'],
 exercises:[{exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'4',reps:'5, , 4',completed:false}]
};
storage.set('aftWorkoutDraft.v1',JSON.stringify({savedAt:'2026-10-28T15:00:00.000Z',editingId:null,item:partialVolumeDraft}));
const loadedPartialVolumeDraft=JSON.parse(evaluate('JSON.stringify(loadDraft().item)'));
assert.equal(loadedPartialVolumeDraft.exercises[0].reps,'5, , 4','all-day draft recovery preserves partial sets and interior blanks exactly');
assert.equal(loadedPartialVolumeDraft.totalReps,undefined,'the live volume total is derived rather than persisted');
storage.delete('aftWorkoutDraft.v1');

const retiredRunDraftItem=JSON.parse(evaluate(`JSON.stringify({
 id:'',date:'2000-03-02',dayKey:'runStageA',dayLabel:LEGACY_SESSIONS.runStageA.label,
 sessionType:'primary',advancesPrimaryRotation:true,programId:PROGRAM.id,programName:PROGRAM.name,
 programVersion:'1.5.10',programEffectiveDate:'2026-09-19',activeRunStage:4,duration:'12',
 prescriptionSnapshot:snapshotSession(LEGACY_SESSIONS.runStageA),
 exercises:[{exerciseId:'runWalkIntervals',name:'Walk / run intervals',type:'interval',runStage:'4',walkMinutes:'1',runMinutes:'2.5',rounds:'6',completedRounds:'2',programmedIntervalTime:'7:00',totalTime:'8:00',rpe:'4'}]
})`));
storage.set('aftWorkoutDraft.v1',JSON.stringify({savedAt:'2000-03-02T12:30:00.000Z',editingId:null,item:retiredRunDraftItem}));
const loadedRetiredRunDraft=JSON.parse(evaluate('JSON.stringify(loadDraft().item)'));
assert.equal(loadedRetiredRunDraft.dayKey,'runStageA','startup accepts an in-progress retired Run 1 draft through historical lookup');
assert.equal(loadedRetiredRunDraft.activeRunStage,4,'the retired draft retains its historical active run stage');
assert.equal(loadedRetiredRunDraft.exercises[0].programmedIntervalTime,'7:00','the retired draft retains programmed interval time separately');
const loadedRetiredRunDefinition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(loadedRetiredRunDraft)}))`));
assert.equal(loadedRetiredRunDefinition.key,'runStageA');
assert.equal(loadedRetiredRunDefinition.exercises[0].runStage,4,'the retired draft renders with its saved Stage 4 definition');
storage.delete('aftWorkoutDraft.v1');

const classList=(...initial)=>{
 const values=new Set(initial);
 return {
  add:name=>values.add(name),
  remove:name=>values.delete(name),
  toggle(name,force){
   if(force===undefined){if(values.has(name))values.delete(name);else values.add(name)}
   else if(force)values.add(name);else values.delete(name);
   return values.has(name);
  },
  contains:name=>values.has(name)
 };
};
const elements={
 exportFrom:{value:'2026-07-01'},
 exportTo:{value:'2026-07-31'},
 markdownPreview:{value:''},
 daySelect:{value:'',innerHTML:''},
 runProgressCard:{classList:classList('hidden')},
 runStageBadge:{textContent:''},
 runStageTitle:{textContent:''},
 runStageTarget:{textContent:''},
 runStageStatus:{textContent:''},
 progressCards:{innerHTML:''},
 progressGroups:{innerHTML:''},
 weeklyTestProgress:{innerHTML:''},
 recentProgress:{innerHTML:''},
 historyList:{innerHTML:'',querySelectorAll:()=>[]},
 historyFilter:{value:'all'}
};
context.document={
 getElementById:id=>elements[id]||{value:'',classList:{add(){},remove(){},toggle(){}}},
 querySelectorAll:()=>[]
};

evaluate('populateSessionSelect()');
const sessionSelectorHtml=elements.daySelect.innerHTML;
const primarySelectorGroup=sessionSelectorHtml.match(/<optgroup label="Primary rotation">([\s\S]*?)<\/optgroup>/)?.[1]||'';
activeRotation.forEach(key=>assert.match(primarySelectorGroup,new RegExp(`<option value="${key}">`),`${key} is selectable in the primary rotation`));
assert.equal((primarySelectorGroup.match(/<option /g)||[]).length,3,'the primary selector contains exactly three active strength sessions');
assert.match(primarySelectorGroup,/Strength 3 — Lower \/ Full Body and Push Support/,'the selector uses the current Strength 3 label while retaining its stable key');
assert.doesNotMatch(primarySelectorGroup,/runStageA|aerobicBase|runStageB/,'retired run and aerobic sessions are absent from active selection');
assert.doesNotMatch(primarySelectorGroup,/value="day[1-4]"/,'legacy Day 1–Day 4 keys are retired from active selection');
assert.match(sessionSelectorHtml,/<optgroup label="Optional sessions">[\s\S]*value="recovery"[\s\S]*value="skillMicrodose"[\s\S]*value="hrpuVolumeMicrodose"/,'Recovery and both distinct skill microdoses remain selectable outside the primary rotation');
assert.equal(evaluate(`isPrimaryEntry({dayKey:'recovery',sessionType:'recovery'})`),false,'Recovery never advances the primary rotation');
assert.equal(evaluate(`isPrimaryEntry({dayKey:'skillMicrodose',sessionType:'skill_microdose',advancesPrimaryRotation:false})`),false,'AFT Skill Microdose never advances the primary rotation');
assert.equal(evaluate(`isPrimaryEntry({dayKey:'hrpuVolumeMicrodose',sessionType:'skill_microdose',advancesPrimaryRotation:false})`),false,'HRPU Volume Microdose never advances the primary rotation');
assert.doesNotMatch(sessionSelectorHtml,/day1IllnessRecovery|Day 1 — Illness Recovery/,'the retired alternative has no selector option');
assert.doesNotMatch(sessionSelectorHtml,/Coach-directed alternatives/,'an empty coach-directed alternatives group is omitted');

evaluate(`renderRunProgress('runStageA')`);
assert.equal(elements.runProgressCard.classList.contains('hidden'),true,'retired run editing never displays a current AFT run-stage card');
assert.equal(elements.runStageBadge.textContent,'','an absent active run stage is never coerced into a badge');
evaluate(`entries=[{
 id:'synthetic-retired-run-progress',date:'2000-03-03',updatedAt:'2000-03-03T12:00:00.000Z',dayKey:'runStageA',
 dayLabel:'Run 1 — Easy Aerobic Stage 4',sessionType:'primary',advancesPrimaryRotation:true,programVersion:'1.5.10',activeRunStage:4,
 exercises:[{exerciseId:'runWalkIntervals',type:'interval',runStage:'4',completedRounds:'6',programmedIntervalTime:'21:00',totalTime:'23:00',distance:'1.75',runPain:'0',completed:true}]
}]`);
evaluate('renderProgress()');
assert.doesNotMatch(elements.progressCards.innerHTML,/Current run stage|Stage completions/,'progress headlines omit active-stage cards when AFT no longer owns running progression');
assert.doesNotMatch(elements.progressGroups.innerHTML,/Current-stage completions/,'progress groups omit current-stage completion counts');
assert.match(elements.progressGroups.innerHTML,/AFT(?: |-)?Tracker run history/i,'retained run metrics are clearly labeled as AFT Tracker history');

elements.sessionDate={value:'2026-12-30'};
evaluate(`activeProgramContext=currentProgramMeta();activeSessionDefinition=SESSIONS.strengthUpperAft;activeSavedExercises=[];editing=null`);
const newV1523Strength1Workout=JSON.parse(evaluate('JSON.stringify(collectWorkoutItem())'));
assert.equal(newV1523Strength1Workout.dayKey,'strengthUpperAft');
assert.equal(newV1523Strength1Workout.programVersion,'1.5.33');
assert.equal(newV1523Strength1Workout.programEffectiveDate,'2026-12-30');
assert.equal(newV1523Strength1Workout.activeRunStage,'');
const newV1523Strength1Exercises=Object.fromEntries(newV1523Strength1Workout.prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
assert.deepEqual(newV1523Strength1Exercises.handReleasePushups.prescribedReps,[20,10,10,10,10]);
assert.equal(newV1523Strength1Exercises.handReleasePushups.diagnosticRepSets,undefined);
assert.equal(newV1523Strength1Exercises.handReleasePushups.notesPrompt,'___ straight, set 1 RPE ___/10, stopped because ___');
assert.equal(newV1523Strength1Exercises.verticalPull.defaultVariation,'Machine lat pulldown');
assert.equal(newV1523Strength1Exercises.verticalPull.targetLoad,undefined,'dual equipment-specific pulldown loads do not become a universal target');
assert.deepEqual(newV1523Strength1Exercises.verticalPull.variations,['Machine lat pulldown','Seated lat pulldown','Modified standing lat pulldown','Assisted pull-up','Band-assisted pull-up']);
assert.deepEqual(newV1523Strength1Exercises.overheadPress.adherenceTarget,{kind:'reps',sets:3,minReps:9,maxReps:9});
assert.deepEqual(newV1523Strength1Exercises.lateralRaise.adherenceTarget,{kind:'reps',sets:3,minReps:15,maxReps:18});
assert.deepEqual(newV1523Strength1Exercises.preacherCurl.adherenceTarget,{kind:'reps',sets:3,minReps:12,maxReps:15});
assert.equal(newV1523Strength1Exercises.machineChestPress.targetLoad,132);
assert.equal(newV1523Strength1Exercises.machineChestPress.targetLoadVariation,'Chest-press machine');
assert.deepEqual(newV1523Strength1Exercises.machineChestPress.adherenceTarget,{kind:'reps',sets:2,minReps:10,maxReps:12});
assert.equal(newV1523Strength1Exercises.chestFly,undefined);
assert.equal(newV1523Strength1Exercises.tricepsPressdown,undefined);
const newV1523Strength1RoundTripFixture={
 ...newV1523Strength1Workout,id:'synthetic-v1533-strength1-round-trip',updatedAt:'2026-12-30T18:00:00.000Z',notes:'Invented v1.5.33 Strength 1 snapshot fixture.',
 exercises:[
  {exerciseId:'handReleasePushups',name:'Hand-release push-ups',prescription:newV1523Strength1Exercises.handReleasePushups.prescription,type:'body',sets:'5',reps:'20, 10, 10, 10, 10',rpe:'6',completed:true,notes:'20 straight, set 1 RPE 7/10, stopped because prescribed cap.'},
  {exerciseId:'verticalPull',name:'Lat pulldown',prescription:newV1523Strength1Exercises.verticalPull.prescription,type:'weighted',unit:'lb',variation:'Machine lat pulldown',variationId:'machineLatPulldown',load:'110',sets:'3',reps:'8, 9, 10',rpe:'7',completed:true,notes:'Invented machine-specific result.'},
  {exerciseId:'overheadPress',name:'Seated dumbbell overhead press',prescription:newV1523Strength1Exercises.overheadPress.prescription,type:'weighted',unit:'lb per hand',variation:'Seated dumbbell press',variationId:'seatedumbbellress',load:'30',sets:'3',reps:'9, 9, 9',rpe:'7',completed:true,notes:'Invented capped press result.'},
  {exerciseId:'reversePecDeckRearDeltFly',name:'Reverse pec deck rear delt fly',type:'weighted',variation:'Reverse pec deck',load:'10',sets:'2',reps:'12, 15',rpe:'6',completed:true},
  {exerciseId:'lateralRaise',name:'Cable lateral raise',prescription:newV1523Strength1Exercises.lateralRaise.prescription,type:'weighted',unit:'lb per side',variation:'Cable lateral raise',variationId:'cableLateralRaise',load:'44',sets:'3',reps:'15, 18, 18',rpe:'8',completed:true,notes:'Invented capped lateral-raise result.'},
  {exerciseId:'machineChestPress',name:'Machine chest press',prescription:newV1523Strength1Exercises.machineChestPress.prescription,type:'weighted',unit:'lb displayed',variation:'Chest-press machine',variationId:'machineChestPress',load:'132',sets:'2',reps:'10, 12',rpe:'6',completed:true,notes:'Invented exact-target machine result.'},
  {exerciseId:'preacherCurl',name:'Preacher curl',prescription:newV1523Strength1Exercises.preacherCurl.prescription,type:'weighted',unit:'lb total',variation:'EZ-bar preacher curl',variationId:'ezBarPreacherCurl',load:'30',sets:'3',reps:'12, 15, 15',rpe:'8',completed:true,notes:'Invented capped optional-curl result.'}
 ]
};
const normalizedNewV1523Strength1=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(newV1523Strength1RoundTripFixture)}))`));
assert.deepEqual(normalizedNewV1523Strength1.prescriptionSnapshot,newV1523Strength1Workout.prescriptionSnapshot,'normalization preserves the complete active exact-target and equipment-specific snapshot');
assert.deepEqual(normalizedNewV1523Strength1.exercises,newV1523Strength1RoundTripFixture.exercises,'normalization preserves the existing result shape and selected machine identity');
assert.equal(normalizedNewV1523Strength1.exercises[0].diagnosticRepSets,undefined,'the new active completed result has no diagnostic metadata');
assert.equal(normalizedNewV1523Strength1.exercises[0].rpe,'6','exercise RPE remains its own saved result field');
assert.equal(normalizedNewV1523Strength1.exercises[0].notes,'20 straight, set 1 RPE 7/10, stopped because prescribed cap.','the set-1 tracking cue is saved only in the existing notes field');
assert.equal(normalizedNewV1523Strength1.exercises[0].set1Rpe,undefined,'the release does not add a set-1 RPE result field');
assert.equal(normalizedNewV1523Strength1.exercises[0].stopReason,undefined,'the release does not add a stop-reason result field');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(newV1523Strength1Exercises.handReleasePushups)},${JSON.stringify(normalizedNewV1523Strength1.exercises[0])})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(newV1523Strength1Exercises.handReleasePushups)},{...${JSON.stringify(normalizedNewV1523Strength1.exercises[0])},reps:'18, 10, 10, 10, 10'})`),'below_target','an early stop remains below the exact opener target regardless of its explanatory note');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(newV1523Strength1Exercises.handReleasePushups)},{...${JSON.stringify(normalizedNewV1523Strength1.exercises[0])},reps:'21, 10, 10, 10, 10'})`),'modified','an extra opener repetition remains Modified rather than advancing the target');
assert.deepEqual(newV1523Strength1Exercises.handReleasePushups.prescribedReps,[20,10,10,10,10],'review guidance never mutates the active target');
const editedNewV1523Strength1=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedNewV1523Strength1)},notes:'Invented edited v1.5.33 Strength 1 note.'}))`));
assert.deepEqual(editedNewV1523Strength1.prescriptionSnapshot,newV1523Strength1Workout.prescriptionSnapshot,'editing preserves the active exact HRPU targets and dual pulldown branches');
assert.deepEqual(editedNewV1523Strength1.exercises[0],normalizedNewV1523Strength1.exercises[0],'editing preserves the independent exercise RPE and notes cue response');
const importedNewV1523Strength1=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(newV1523Strength1RoundTripFixture))})))`));
assert.deepEqual(importedNewV1523Strength1,normalizedNewV1523Strength1,'JSON import preserves the complete normalized v1.5.33 Strength 1 document');

elements.sessionDate={value:'2026-12-30'};
evaluate(`activeProgramContext=currentProgramMeta();activeSessionDefinition=SESSIONS.strengthLowerSdc;activeSavedExercises=[];editing=null`);
const newV1523Strength3Workout=JSON.parse(evaluate('JSON.stringify(collectWorkoutItem())'));
assert.equal(newV1523Strength3Workout.dayKey,'strengthLowerSdc');
assert.equal(newV1523Strength3Workout.programVersion,'1.5.33','new primary workouts capture the synchronized program version');
assert.equal(newV1523Strength3Workout.programEffectiveDate,'2026-12-30','new primary workouts capture the synchronized effective date');
assert.equal(newV1523Strength3Workout.activeRunStage,'','new v1.5.33 strength workouts do not capture an AFT-managed run stage');
assert.equal(newV1523Strength3Workout.prescriptionSnapshot.sessionKey,'strengthLowerSdc');
assert.equal(newV1523Strength3Workout.prescriptionSnapshot.label,'Strength 3 — Lower / Full Body and Push Support');
assert.equal(newV1523Strength3Workout.prescriptionSnapshot.targetDuration,'Approximately 45–60 minutes');
assert.equal(newV1523Strength3Workout.prescriptionSnapshot.targetSessionRpe,'6–8');
const newV1523Strength3Exercises=Object.fromEntries(newV1523Strength3Workout.prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
assert.equal(newV1523Strength3Exercises.sidePlank,undefined,'new v1.5.33 snapshots keep side plank retired');
assert.equal(newV1523Strength3Exercises.gymConditioningCircuit,undefined,'new v1.5.33 snapshots omit routine SDC');
assert.deepEqual(newV1523Strength3Exercises.handReleasePushups.prescribedReps,[8,8]);
assert.equal(newV1523Strength3Exercises.handReleasePushups.targetRpe,'5–6');
assert.equal(newV1523Strength3Exercises.standingCalfRaise.prescription,'Body weight for 2 × 10 each side');
assert.deepEqual(newV1523Strength3Exercises.standingCalfRaise.prescribedReps,[10,10]);
assert.equal(newV1523Strength3Exercises.standingCalfRaise.defaultVariation,'Supported single-leg calf raise');
assert.equal(newV1523Strength3Exercises.standingCalfRaise.targetLoad,undefined);
assert.equal(newV1523Strength3Exercises.hammerCurl.prescription,'30 lb per hand with dumbbells for 3 × 12–15');
assert.deepEqual(newV1523Strength3Exercises.hammerCurl.adherenceTarget,{kind:'reps',sets:3,minReps:12,maxReps:15});
assert.equal(newV1523Strength3Exercises.hammerCurl.targetLoad,30);
assert.equal(newV1523Strength3Exercises.hammerCurl.targetLoadVariation,'Dumbbell hammer curl');
assert.deepEqual(newV1523Strength3Exercises.hammerCurl.variationUnits,{'Dumbbell hammer curl':'lb per hand','Rope cable hammer curl':'lb total'});
assert.equal(newV1523Strength3Exercises.assistedDip.unit,'lb assistance');
assert.equal(newV1523Strength3Exercises.assistedDip.targetLoad,77);
assert.equal(newV1523Strength3Exercises.overheadTricepsExtension,undefined);
const newV1523Strength3RoundTripFixture={
 ...newV1523Strength3Workout,id:'synthetic-v1533-strength3-round-trip',updatedAt:'2026-12-30T18:00:00.000Z',notes:'Invented v1.5.33 Strength 3 snapshot fixture.',
 exercises:[
  {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'2',reps:'8, 8',rpe:'5',completed:true,notes:'Invented current push-up result.'},
  {exerciseId:'standingCalfRaise',name:'Supported standing calf raise',type:'weighted',unit:'lb total',variation:'Supported single-leg calf raise',variationId:'supportedingleegalfaise',sets:'2',reps:'10, 10',rpe:'6',completed:true,notes:'Invented body-weight calf-raise result.'},
  {exerciseId:'hammerCurl',name:'Hammer curl',type:'weighted',unit:'lb per hand',variation:'Dumbbell hammer curl',variationId:'dumbbellHammerCurl',load:'30',sets:'3',reps:'12, 15, 15',rpe:'8',completed:true,notes:'Invented current hammer-curl result.'},
  {exerciseId:'assistedDip',name:'Assisted chest dip',type:'weighted',unit:'lb assistance',variation:'Assisted chest dip',variationId:'assistedChestDip',load:'77',totalLoad:'77',sets:'2',reps:'8, 8',rpe:'6',completed:true,notes:'Invented positive-assistance result.'}
 ]
};
const normalizedNewV1523Strength3=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(newV1523Strength3RoundTripFixture)}))`));
assert.deepEqual(normalizedNewV1523Strength3.prescriptionSnapshot,newV1523Strength3Workout.prescriptionSnapshot,'normalization preserves the exact v1.5.33 Strength 3 prescription snapshot');
assert.deepEqual(normalizedNewV1523Strength3.exercises,newV1523Strength3RoundTripFixture.exercises,'normalization preserves every invented v1.5.33 Strength 3 result');
const normalizedNewV1523Strength3Results=Object.fromEntries(normalizedNewV1523Strength3.exercises.map(exercise=>[exercise.exerciseId,exercise]));
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(newV1523Strength3Exercises.handReleasePushups)},${JSON.stringify(normalizedNewV1523Strength3Results.handReleasePushups)})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(newV1523Strength3Exercises.standingCalfRaise)},${JSON.stringify(normalizedNewV1523Strength3Results.standingCalfRaise)})`),'met');
const editedNewV1523Strength3=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedNewV1523Strength3)},notes:'Invented edited v1.5.33 Strength 3 note.'}))`));
assert.deepEqual(editedNewV1523Strength3.prescriptionSnapshot,newV1523Strength3Workout.prescriptionSnapshot,'editing preserves the exact v1.5.33 Strength 3 targets');
assert.deepEqual(editedNewV1523Strength3.exercises.find(exercise=>exercise.exerciseId==='standingCalfRaise'),newV1523Strength3RoundTripFixture.exercises[1],'editing preserves the complete calf result');
const importedNewV1523Strength3=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(newV1523Strength3RoundTripFixture))})))`));
assert.deepEqual(importedNewV1523Strength3.prescriptionSnapshot,newV1523Strength3Workout.prescriptionSnapshot,'JSON import preserves the active v1.5.33 Strength 3 arrays');
assert.deepEqual(importedNewV1523Strength3.exercises,newV1523Strength3RoundTripFixture.exercises,'JSON import preserves the invented active v1.5.33 Strength 3 results');

elements.sessionDate={value:'2026-12-30'};
evaluate(`activeProgramContext=currentProgramMeta();activeSessionDefinition=SESSIONS.strengthHeavyCarry;activeSavedExercises=[];editing=null`);
const newV1523Strength2Workout=JSON.parse(evaluate('JSON.stringify(collectWorkoutItem())'));
assert.equal(newV1523Strength2Workout.dayKey,'strengthHeavyCarry');
assert.equal(newV1523Strength2Workout.programVersion,'1.5.33');
assert.equal(newV1523Strength2Workout.programEffectiveDate,'2026-12-30');
const newV1523Strength2Exercises=Object.fromEntries(newV1523Strength2Workout.prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
assert.deepEqual(newV1523Strength2Exercises.deadlift.adherenceTarget,{kind:'reps',sets:3,minReps:5,maxReps:5});
assert.equal(newV1523Strength2Exercises.deadlift.targetLoad,210);
assert.deepEqual(newV1523Strength2Exercises.handReleasePushups.prescribedReps,[8,8,8]);
assert.equal(newV1523Strength2Exercises.handReleasePushups.targetRpe,'5–6');
assert.equal(newV1523Strength2Exercises.horizontalPress.targetLoad,45);
assert.equal(newV1523Strength2Exercises.seatedLegCurl.targetLoad,77);
assert.equal(newV1523Strength2Exercises.seatedLegCurl.optional,true);
assert.equal(newV1523Strength2Exercises.loadedCarry.maxTrips,2);
assert.match(newV1523Strength2Exercises.loadedCarry.coachingNotes,/exactly two trips.*Do not add trips, distance, or load automatically/i);
assert.equal(newV1523Strength2Exercises.squatOrLegPress.defaultVariation,'Seated leg press');
assert.equal(newV1523Strength2Exercises.squatOrLegPress.targetLoad,170.5);
assert.deepEqual(newV1523Strength2Exercises.squatOrLegPress.adherenceTarget,{kind:'reps',sets:3,minReps:8,maxReps:10});
const newV1523Strength2RoundTripFixture={
 ...newV1523Strength2Workout,id:'synthetic-v1533-strength2-round-trip',updatedAt:'2026-12-30T17:00:00.000Z',notes:'Invented v1.5.33 Strength 2 snapshot fixture.',
 exercises:[
  {exerciseId:'deadlift',name:'Trap-bar deadlift',type:'weighted',unit:'lb',variation:'Trap / hex bar',variationId:'trapBar',load:'82.5',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5',rpe:'7',completed:true,notes:'Invented active 210-lb deadlift result.'},
  {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'3',reps:'8, 8, 8',rpe:'5',completed:true,notes:'Invented current middle-exposure result.'},
  {exerciseId:'squatOrLegPress',name:'Leg press',type:'weighted',unit:'lb',variation:'Seated leg press',variationId:'seatedLegPress',load:'170.5',sets:'3',reps:'8, 10, 10',rpe:'7',completed:true,notes:'Invented exact same-machine confirmation result.'},
  {exerciseId:'seatedLegCurl',name:'Seated leg curl',type:'weighted',unit:'lb displayed',variation:'Seated leg curl',variationId:'seatedLegCurl',load:'77',sets:'2',reps:'8, 8',rpe:'6',completed:true,notes:'Invented same-machine leg-curl result.'},
  {exerciseId:'horizontalPress',name:'Dumbbell bench press',type:'weighted',unit:'lb per hand',variation:'Dumbbell bench press',variationId:'dumbbellBenchPress',load:'45',sets:'3',reps:'8, 8, 8',rpe:'7',completed:true,notes:'Invented dumbbell-bench result.'},
  {exerciseId:'loadedCarry',name:'Farmer carry',type:'carry',unit:'lb per hand',variation:'Farmer carry',variationId:'farmerCarry',load:'50',sets:'2',distance:'40',rpe:'6',completed:true,notes:'Invented exact carry result.'},
  {exerciseId:'plank',name:'Front plank',type:'timed',sets:'3',times:'55, 55, 55',rpe:'6',completed:true,notes:'Invented active front-plank result.'}
 ]
};
assert.equal(newV1523Strength2RoundTripFixture.exercises[1].prescribedReps,undefined,'completed results keep the existing comma-separated reps shape');
const normalizedNewV1523Strength2=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(newV1523Strength2RoundTripFixture)}))`));
assert.deepEqual(normalizedNewV1523Strength2.prescriptionSnapshot,newV1523Strength2Workout.prescriptionSnapshot,'normalization preserves the exact v1.5.33 Strength 2 prescription snapshot');
assert.deepEqual(normalizedNewV1523Strength2.exercises,newV1523Strength2RoundTripFixture.exercises,'normalization preserves every invented v1.5.33 Strength 2 result');
const importedNewV1523Strength2=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(newV1523Strength2RoundTripFixture))})))`));
assert.deepEqual(importedNewV1523Strength2.prescriptionSnapshot,newV1523Strength2Workout.prescriptionSnapshot,'JSON import preserves the active v1.5.33 Strength 2 targets');
assert.equal(importedNewV1523Strength2.exercises.find(exercise=>exercise.exerciseId==='squatOrLegPress').variationId,'seatedLegPress');
evaluate(`entries=[normalizeEntry(${JSON.stringify(newV1523Strength1RoundTripFixture)}),normalizeEntry(${JSON.stringify(newV1523Strength2RoundTripFixture)}),normalizeEntry(${JSON.stringify(newV1523Strength3RoundTripFixture)})]`);
const activeV1533Week=JSON.parse(evaluate('JSON.stringify(weeklyMetrics(entries)[0])'));
assert.equal(activeV1533Week.primaryPushups,100,'the existing exercise note does not change the 100-repetition primary HRPU total');
assert.equal(activeV1533Week.pushups,100,'the existing exercise note does not change the combined HRPU total');
const newV1523Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(newV1523Backup.currentProgram.version,'1.5.33');
assert.equal(newV1523Backup.version,11);
assert.deepEqual(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthUpperAft').prescriptionSnapshot.exercises.find(exercise=>exercise.id==='handReleasePushups').prescribedReps,[20,10,10,10,10]);
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthUpperAft').prescriptionSnapshot.exercises.find(exercise=>exercise.id==='handReleasePushups').diagnosticRepSets,undefined);
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthUpperAft').exercises.find(exercise=>exercise.exerciseId==='verticalPull').variationId,'machineLatPulldown');
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthUpperAft').prescriptionSnapshot.exercises.find(exercise=>exercise.id==='machineChestPress').targetLoad,132);
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthUpperAft').prescriptionSnapshot.exercises.find(exercise=>exercise.id==='machineChestPress').targetLoadVariation,'Chest-press machine');
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthUpperAft').exercises.find(exercise=>exercise.exerciseId==='machineChestPress').load,'132');
assert.deepEqual(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthHeavyCarry').prescriptionSnapshot.exercises.find(exercise=>exercise.id==='handReleasePushups').prescribedReps,[8,8,8]);
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthHeavyCarry').prescriptionSnapshot.exercises.find(exercise=>exercise.id==='deadlift').targetLoad,210);
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthHeavyCarry').exercises.find(exercise=>exercise.exerciseId==='deadlift').load,'82.5');
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthHeavyCarry').exercises.find(exercise=>exercise.exerciseId==='deadlift').loadMode,'platesPerSide');
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthHeavyCarry').exercises.find(exercise=>exercise.exerciseId==='deadlift').barWeight,'45');
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthHeavyCarry').prescriptionSnapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress').targetLoadVariation,'Seated leg press');
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthHeavyCarry').prescriptionSnapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress').targetLoad,170.5);
assert.deepEqual(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthHeavyCarry').prescriptionSnapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress').adherenceTarget,{kind:'reps',sets:3,minReps:8,maxReps:10});
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthHeavyCarry').exercises.find(exercise=>exercise.exerciseId==='squatOrLegPress').variationId,'seatedLegPress');
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthHeavyCarry').exercises.find(exercise=>exercise.exerciseId==='seatedLegCurl').load,'77');
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthHeavyCarry').exercises.find(exercise=>exercise.exerciseId==='horizontalPress').load,'45');
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthHeavyCarry').exercises.find(exercise=>exercise.exerciseId==='loadedCarry').sets,'2');
assert.deepEqual(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthHeavyCarry').prescriptionSnapshot.exercises.find(exercise=>exercise.id==='plank').prescribedTimes,['0:55','0:55','0:55']);
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthHeavyCarry').exercises.find(exercise=>exercise.exerciseId==='plank').times,'55, 55, 55');
assert.deepEqual(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthLowerSdc').prescriptionSnapshot.exercises.find(exercise=>exercise.id==='handReleasePushups').prescribedReps,[8,8]);
assert.deepEqual(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthLowerSdc').prescriptionSnapshot.exercises.find(exercise=>exercise.id==='standingCalfRaise').prescribedReps,[10,10]);
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthLowerSdc').exercises.find(exercise=>exercise.exerciseId==='standingCalfRaise').variationId,'supportedingleegalfaise');
assert.equal(newV1523Backup.entries.find(entry=>entry.dayKey==='strengthLowerSdc').exercises.find(exercise=>exercise.exerciseId==='assistedDip').load,'77');
elements.exportFrom.value='2026-12-30';
elements.exportTo.value='2026-12-30';
const newV1523Markdown=evaluate('buildMd()');
assert.match(newV1523Markdown,/Strength 1 — Upper Body and AFT Calisthenics[\s\S]*Hand-release push-ups[\s\S]*Planned: Set 1: 20 continuous reps; Sets 2–5: 10 reps[\s\S]*Completed result: 5 sets · reps 20, 10, 10, 10, 10/,'current export preserves the active exact HRPU prescription and result');
assert.match(newV1523Markdown,/Hand-release push-ups[\s\S]*RPE 6[\s\S]*20 straight, set 1 RPE 7\/10, stopped because prescribed cap\./,'Full report preserves exercise RPE and the existing exercise note independently');
assert.match(newV1523Markdown,/Completed result: Machine lat pulldown · 110 lb/,'current export preserves the selected machine branch and load');
assert.match(newV1523Markdown,/Machine chest press[\s\S]*Planned: 132 lb displayed on the same chest-press machine and setup for 2 × 10–12[\s\S]*Completed result: Chest-press machine · 132 lb displayed/,'current export preserves the exact same-machine chest-press target and result');
assert.match(newV1523Markdown,/Strength 2 — Heavy Strength and Carries[\s\S]*Trap-bar deadlift[\s\S]*Planned: 210 lb total for 3 × 5[\s\S]*Completed result: Trap \/ hex bar · 210 lb total/,'current export preserves the active 210-lb target and 45-lb-bar-plus-82.5-lb-per-side result');
assert.match(newV1523Markdown,/Strength 2 — Heavy Strength and Carries[\s\S]*Leg press[\s\S]*Planned: 170\.5 lb displayed on the same exact seated leg-press machine\/setup for 3 × 8–10[\s\S]*Completed result: Seated leg press · 170\.5 lb/,'current export preserves the exact seated branch and displayed load');
assert.match(newV1523Markdown,/Seated leg curl[\s\S]*Completed result: Seated leg curl · 77 lb displayed/,'current export preserves the optional same-machine leg-curl result');
assert.match(newV1523Markdown,/Dumbbell bench press[\s\S]*Completed result: Dumbbell bench press · 45 lb per hand/,'current export preserves the 45-lb-per-hand bench result');
assert.match(newV1523Markdown,/Farmer carry[\s\S]*Completed result: 2 trips × 40 yd · 50 lb\/hand/,'current export preserves the exact two-trip farmer-carry result');
assert.match(newV1523Markdown,/Strength 2 — Heavy Strength and Carries[\s\S]*Front plank[\s\S]*Planned: 3 × 55 sec[\s\S]*Completed result: 3 sets · times 55 sec, 55 sec, 55 sec/,'current export preserves the active Strength 2 plank target and result');
assert.doesNotMatch(newV1523Markdown,/Seated leg press · 170\.5 lb plates total|Seated leg press · 170\.5 lb\/side/);
assert.match(newV1523Markdown,/Strength 3 — Lower \/ Full Body and Push Support[\s\S]*Hand-release push-ups[\s\S]*Planned: 2 × 8/,'current export preserves the Strength 3 exact HRPU prescription');
assert.match(newV1523Markdown,/Strength 3 — Lower \/ Full Body and Push Support[\s\S]*Supported standing calf raise[\s\S]*Planned: Body weight for 2 × 10 each side[\s\S]*Completed result: Supported single-leg calf raise · 2 sets · reps 10, 10 · RPE 6/,'current export preserves the body-weight calf prescription, variation, result, and RPE');
assert.match(newV1523Markdown,/Assisted chest dip[\s\S]*Completed result: Assisted chest dip · 77 lb assistance · 2 sets · reps 8, 8/,'current export preserves positive assistance without negative or tonnage math');
assert.match(newV1523Markdown,/Cable lateral raise[\s\S]*Planned: 44 lb displayed per side on the same pain-free cable setup for 3 × 15–18[\s\S]*Completed result: Cable lateral raise · 44 lb per side/,'current export preserves the setup-specific lateral-raise target and capped result');
assert.match(newV1523Markdown,/Preacher curl[\s\S]*Planned: 30 lb total on the same EZ-bar setup[\s\S]*Completed result: EZ-bar preacher curl · 30 lb total/,'current export preserves the optional preacher-curl target and result');
assert.match(newV1523Markdown,/Hammer curl[\s\S]*Planned: 30 lb per hand with dumbbells for 3 × 12–15[\s\S]*Completed result: Dumbbell hammer curl · 30 lb per hand/,'current export preserves the dumbbell-only hammer-curl target and result');
assert.doesNotMatch(newV1523Markdown,/Gym conditioning circuit/,'current v1.5.33 Strength 3 exports contain no routine SDC circuit');
assert.doesNotMatch(newV1523Markdown,/Completed result: [^\n]*(?:-77 lb|77 lb total)[^\n]*Assisted chest dip/i);
const newV1523Csv=evaluate('buildCsv()');
assert.match(newV1523Csv,/"machineChestPress","Machine chest press","132 lb displayed on the same chest-press machine and setup for 2 × 10–12"[^\n]*"Chest-press machine","machineChestPress","132"/,'CSV preserves the active chest-press target, stable variation identity, and exact load');
assert.match(newV1523Csv,/"Seated leg press","seatedLegPress","170\.5"/,'CSV preserves the seated stable identity and displayed load');
assert.match(newV1523Csv,/"plank","Front plank","3 × 55 sec"/,'CSV preserves the active Strength 2 plank prescription');
assert.match(newV1523Csv,/"standingCalfRaise","Supported standing calf raise","Body weight for 2 × 10 each side"[\s\S]*"Supported single-leg calf raise","supportedingleegalfaise"/,'CSV preserves the calf definition and stable variation identity');
assert.match(newV1523Csv,/"assistedDip","Assisted chest dip","77 lb assistance on the same exact assisted-dip machine for 2 × 8"[^\n]*"Assisted chest dip","assistedChestDip","77","","","","77"[^\n]*"Assisted chest dip · 77 lb assistance/,'CSV preserves positive assistance as entered');
assert.doesNotMatch(newV1523Csv,/"-77"|"77 lb total/);
assert.doesNotMatch(newV1523Csv,/170\.5 lb plates total|carriage excluded/);
const activeV1533Strength1Entry=JSON.parse(evaluate(`JSON.stringify(entries.find(entry=>entry.dayKey==='strengthUpperAft'))`));
const activeV1533Summary=evaluate(`buildCoachSummary([${JSON.stringify(activeV1533Strength1Entry)}])`);
assert.match(activeV1533Summary,/Hand-release push-ups — 5 sets \(20, 10, 10, 10, 10 reps\) · RPE 6[\s\S]*20 straight, set 1 RPE 7\/10, stopped because prescribed cap\./,'Summary preserves exercise RPE and the existing exercise note');
const activeV1533Whoop=evaluate(`buildWhoopText(${JSON.stringify(activeV1533Strength1Entry)})`);
assert.match(activeV1533Whoop,/Hand-release push-ups — 5 sets \(20, 10, 10, 10, 10 reps\) · RPE 6/,'WHOOP retains the completed HRPU work and separate exercise RPE');
assert.doesNotMatch(activeV1533Whoop,/20 straight|stopped because|Only the coach|normal recovery|review steps/i,'WHOOP excludes exercise notes and coaching guidance');
evaluate('renderHistory()');
assert.match(elements.historyList.innerHTML,/RPE 6[\s\S]*20 straight, set 1 RPE 7\/10, stopped because prescribed cap\./,'History shows the separate exercise RPE and saved cue response');
assert.equal(evaluate(`persistEntries('Before synthetic v1.5.33 persistence test')`),true);
const reloadedNewV1523=JSON.parse(evaluate('JSON.stringify(loadEntries())'));
assert.deepEqual(reloadedNewV1523.find(entry=>entry.dayKey==='strengthUpperAft').prescriptionSnapshot,newV1523Strength1Workout.prescriptionSnapshot,'local persistence preserves the active exact HRPU target and dual pulldown metadata');
assert.equal(reloadedNewV1523.find(entry=>entry.dayKey==='strengthUpperAft').exercises.find(exercise=>exercise.exerciseId==='verticalPull').variationId,'machineLatPulldown');
assert.equal(reloadedNewV1523.find(entry=>entry.dayKey==='strengthUpperAft').prescriptionSnapshot.exercises.find(exercise=>exercise.id==='machineChestPress').targetLoad,132);
assert.equal(reloadedNewV1523.find(entry=>entry.dayKey==='strengthUpperAft').exercises.find(exercise=>exercise.exerciseId==='machineChestPress').load,'132');
assert.equal(reloadedNewV1523.find(entry=>entry.dayKey==='strengthUpperAft').exercises.find(exercise=>exercise.exerciseId==='handReleasePushups').rpe,'6','local persistence keeps exercise RPE separate');
assert.equal(reloadedNewV1523.find(entry=>entry.dayKey==='strengthUpperAft').exercises.find(exercise=>exercise.exerciseId==='handReleasePushups').notes,'20 straight, set 1 RPE 7/10, stopped because prescribed cap.','local persistence keeps the existing exercise note');
assert.deepEqual(reloadedNewV1523.find(entry=>entry.dayKey==='strengthHeavyCarry').prescriptionSnapshot,newV1523Strength2Workout.prescriptionSnapshot,'local persistence preserves the active Strength 2 seated leg-press branch');
assert.equal(reloadedNewV1523.find(entry=>entry.dayKey==='strengthHeavyCarry').prescriptionSnapshot.exercises.find(exercise=>exercise.id==='deadlift').targetLoad,210,'local persistence preserves the active deadlift target');
assert.equal(reloadedNewV1523.find(entry=>entry.dayKey==='strengthHeavyCarry').exercises.find(exercise=>exercise.exerciseId==='deadlift').load,'82.5','local persistence preserves the 82.5-lb-per-side result');
assert.equal(reloadedNewV1523.find(entry=>entry.dayKey==='strengthHeavyCarry').exercises.find(exercise=>exercise.exerciseId==='deadlift').loadMode,'platesPerSide');
assert.equal(reloadedNewV1523.find(entry=>entry.dayKey==='strengthHeavyCarry').exercises.find(exercise=>exercise.exerciseId==='deadlift').barWeight,'45');
assert.equal(reloadedNewV1523.find(entry=>entry.dayKey==='strengthHeavyCarry').exercises.find(exercise=>exercise.exerciseId==='squatOrLegPress').variationId,'seatedLegPress');
assert.equal(reloadedNewV1523.find(entry=>entry.dayKey==='strengthHeavyCarry').exercises.find(exercise=>exercise.exerciseId==='squatOrLegPress').load,'170.5');
assert.equal(reloadedNewV1523.find(entry=>entry.dayKey==='strengthHeavyCarry').exercises.find(exercise=>exercise.exerciseId==='plank').times,'55, 55, 55');
assert.deepEqual(reloadedNewV1523.find(entry=>entry.dayKey==='strengthLowerSdc').prescriptionSnapshot,newV1523Strength3Workout.prescriptionSnapshot,'local persistence preserves the active Strength 3 calf, exact HRPU array, and circuit removal');
assert.deepEqual(reloadedNewV1523.find(entry=>entry.dayKey==='strengthLowerSdc').exercises.find(exercise=>exercise.exerciseId==='standingCalfRaise'),newV1523Strength3RoundTripFixture.exercises[1],'local persistence preserves the complete calf result');

// Saved definitions must survive the move from two to three isolation sets.
for(const [id,prior] of Object.entries(require('./v1532-isolation.json'))){
 const workout=id==='hammerCurl'?newV1523Strength3Workout:newV1523Strength1Workout;
 const active=workout.prescriptionSnapshot.exercises.find(e=>e.id===id);
 assert.equal(active.sets,3);
 assert.equal(active.targetRpe,'Sets 1–2 7–8; set 3 8–9');
 assert.match(active.coachingNotes,/Skip set 3 if set 2 exceeds RPE 8 or technique deteriorates/);
 const result={exerciseId:id,name:prior.name,type:prior.type,variation:prior.defaultVariation,
  prescription:prior.prescription,adherenceTarget:prior.adherenceTarget,targetRpe:prior.targetRpe,
  load:String(prior.targetLoad),sets:'2',reps:'15, 15',completed:true};
 for(const withSnapshot of [true,false]){
  const saved={...workout,id:'synthetic-v1532-'+id,date:'2026-12-28',programVersion:'1.5.32',
   programEffectiveDate:'2026-12-27',exercises:[result]};
  if(withSnapshot)saved.prescriptionSnapshot={...workout.prescriptionSnapshot,exercises:[prior]};
  else delete saved.prescriptionSnapshot;
  const restored=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(normalizeEntry(${JSON.stringify(saved)})))`));
  assert.deepEqual(restored.exercises.map(e=>e.id),[id]);
  const old=restored.exercises[0];
  assert.equal(old.prescription,prior.prescription);
  assert.equal(old.targetRpe,prior.targetRpe);
  assert.deepEqual(old.adherenceTarget,prior.adherenceTarget);
  assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(old)},${JSON.stringify(result)})`),'met');
 }
}
const rearFly=newV1523Strength1Exercises.reversePecDeckRearDeltFly;
assert.equal(rearFly.sets,2);
assert.equal(rearFly.targetRpe,'6–7');
assert.equal(rearFly.targetLoad,undefined);
assert.equal(rearFly.defaultVariation,'Reverse pec deck');
assert.match(rearFly.prescription,/light load selected by effort/);
assert.deepEqual(rearFly.adherenceTarget,{kind:'reps',sets:2,minReps:12,maxReps:15});
assert.match(newV1523Markdown,/Reverse pec deck rear delt fly/);
assert.equal(evaluate("PROGRAM.rotation.flatMap(key=>SESSIONS[key].exercises).filter(e=>e.id==='lateralRaise').length"),1);

const historicalV1531Strength1Snapshot=JSON.parse(evaluate('JSON.stringify(frozenV1531Strength1Snapshot())'));
const historicalV1531Pushups=historicalV1531Strength1Snapshot.exercises.find(exercise=>exercise.id==='handReleasePushups');
assert.equal(historicalV1531Pushups.notesPrompt,undefined,'the immutable v1.5.31 snapshot has no v1.5.32 notes cue');
assert.match(historicalV1531Pushups.coachingNotes,/Use controlled, test-standard repetitions.*Future first-set progression remains coach-directed.*no more than RPE 8/i,'the immutable v1.5.31 snapshot retains its exact prior coach guidance');
assert.doesNotMatch(historicalV1531Pushups.coachingNotes,/Only the coach may change the opener|review steps 22, 24, 26, 28, and 30/i);
const historicalV1531PushupResult={
 exerciseId:'handReleasePushups',name:'Hand-release push-ups',prescription:historicalV1531Pushups.prescription,
 type:'body',sets:'5',reps:'20, 10, 10, 10, 10',rpe:'6',completed:true,
 notes:'Invented immutable v1.5.31 opener note.'
};
const historicalV1531SnapshotEntry={
 ...newV1523Strength1Workout,id:'synthetic-v1531-strength1-snapshot',date:'2099-02-27',updatedAt:'2099-02-27T18:00:00.000Z',
 programVersion:'1.5.31',programEffectiveDate:'2026-12-27',notes:'Invented immutable v1.5.31 snapshot-backed fixture.',
 prescriptionSnapshot:historicalV1531Strength1Snapshot,exercises:[historicalV1531PushupResult]
};
const historicalV1531SnapshotlessEntry=JSON.parse(JSON.stringify(historicalV1531SnapshotEntry));
historicalV1531SnapshotlessEntry.id='synthetic-v1531-strength1-snapshotless';
historicalV1531SnapshotlessEntry.updatedAt='2099-02-27T18:05:00.000Z';
historicalV1531SnapshotlessEntry.notes='Invented immutable v1.5.31 snapshotless fixture.';
delete historicalV1531SnapshotlessEntry.prescriptionSnapshot;
Object.assign(historicalV1531SnapshotlessEntry.exercises[0],{
 prescribedReps:[20,10,10,10,10],targetRpe:historicalV1531Pushups.targetRpe,coachingNotes:historicalV1531Pushups.coachingNotes
});
const normalizedHistoricalV1531Entries=[historicalV1531SnapshotEntry,historicalV1531SnapshotlessEntry]
 .map(entry=>JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(entry)}))`)));
normalizedHistoricalV1531Entries.forEach((entry,index)=>{
 const original=[historicalV1531SnapshotEntry,historicalV1531SnapshotlessEntry][index];
 assert.deepEqual(entry.prescriptionSnapshot,original.prescriptionSnapshot,'normalization preserves the exact v1.5.31 snapshot boundary');
 assert.deepEqual(entry.exercises,original.exercises,'normalization preserves the invented v1.5.31 result');
 const definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(entry)}))`));
 const pushups=definition.exercises.find(exercise=>exercise.id==='handReleasePushups');
 assert.equal(pushups.notesPrompt,undefined,'v1.5.31 snapshot-backed and snapshotless history never inherits the v1.5.32 cue');
 assert.equal(pushups.coachingNotes,historicalV1531Pushups.coachingNotes,'v1.5.31 history retains its prior guidance');
 assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(pushups)},${JSON.stringify(entry.exercises[0])})`),'met','v1.5.31 history retains its exact saved adherence');
 assert.equal(entry.exercises[0].rpe,'6');
 assert.equal(entry.exercises[0].notes,'Invented immutable v1.5.31 opener note.');
});
const importedHistoricalV1531Entries=normalizedHistoricalV1531Entries.map(entry=>JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(entry))})))`)));
assert.deepEqual(importedHistoricalV1531Entries,normalizedHistoricalV1531Entries,'JSON reimport preserves v1.5.31 snapshot-backed and snapshotless documents');
evaluate(`entries=${JSON.stringify(normalizedHistoricalV1531Entries)}`);
const historicalV1531Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(historicalV1531Backup.currentProgram.version,'1.5.33');
assert.deepEqual(historicalV1531Backup.entries,normalizedHistoricalV1531Entries,'JSON backup preserves both immutable v1.5.31 history paths');
assert.equal(evaluate(`persistEntries('Before synthetic v1.5.31 compatibility persistence test')`),true);
assert.deepEqual(JSON.parse(evaluate('JSON.stringify(loadEntries())')),[...normalizedHistoricalV1531Entries].sort((a,b)=>String(b.updatedAt).localeCompare(String(a.updatedAt))),'local persistence preserves both immutable v1.5.31 documents');

const historicalV1530Snapshots={
 strengthUpperAft:JSON.parse(evaluate('JSON.stringify(frozenV1530Strength1Snapshot())')),
 strengthHeavyCarry:JSON.parse(evaluate('JSON.stringify(frozenV1530Strength2Snapshot())')),
 strengthLowerSdc:JSON.parse(evaluate('JSON.stringify(frozenV1530Strength3Snapshot())'))
};
const historicalV1530Definitions={
 overheadPress:historicalV1530Snapshots.strengthUpperAft.exercises.find(exercise=>exercise.id==='overheadPress'),
 lateralRaise:historicalV1530Snapshots.strengthUpperAft.exercises.find(exercise=>exercise.id==='lateralRaise'),
 preacherCurl:historicalV1530Snapshots.strengthUpperAft.exercises.find(exercise=>exercise.id==='preacherCurl'),
 deadlift:historicalV1530Snapshots.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='deadlift'),
 hammerCurl:historicalV1530Snapshots.strengthLowerSdc.exercises.find(exercise=>exercise.id==='hammerCurl')
};
assert.equal(historicalV1530Definitions.overheadPress.prescription,'30 lb per hand for 3 × 8');
assert.equal(historicalV1530Definitions.lateralRaise.prescription,'Next smallest comparable increment above 33 lb displayed per side on the same pain-free cable setup (approximately 44 lb if applicable) for 2 × 12–15');
assert.equal(historicalV1530Definitions.lateralRaise.targetLoad,undefined,'v1.5.30 lateral raise remains conditional rather than a numeric target');
assert.equal(historicalV1530Definitions.preacherCurl.prescription,'30 lb total on the same EZ-bar setup, or the next smallest comparable load below 40 lb if 30 lb is unavailable, for 2 × 10–15');
assert.equal(historicalV1530Definitions.deadlift.prescription,'205 lb total for 3 × 5');
assert.equal(historicalV1530Definitions.deadlift.targetLoad,205);
assert.equal(historicalV1530Definitions.deadlift.targetRpe,'6–8');
assert.equal(historicalV1530Definitions.hammerCurl.prescription,'Next smallest comparable dumbbell increment above 25 lb per hand (expected 30 lb per hand if available) for 2 × 10–12');
Object.values(historicalV1530Definitions).forEach(definition=>assert.equal(definition.adherenceTarget,undefined,`${definition.id} v1.5.30 history has no v1.5.31 repetition-cap metadata`));
assert.equal(historicalV1530Snapshots.strengthUpperAft.exercises.find(exercise=>exercise.id==='handReleasePushups').notesPrompt,undefined,'v1.5.30 history never inherits the v1.5.32 notes cue');

const historicalV1530Results={
 strengthUpperAft:[
  {exerciseId:'overheadPress',name:'Seated dumbbell overhead press',prescription:historicalV1530Definitions.overheadPress.prescription,type:'weighted',unit:'lb per hand',targetRpe:'7–8',variation:'Seated dumbbell press',variationId:'seatedumbbellress',load:'30',sets:'3',reps:'8, 8, 8',rpe:'7',completed:true,notes:'Invented immutable v1.5.30 press result.'},
  {exerciseId:'lateralRaise',name:'Cable lateral raise',prescription:historicalV1530Definitions.lateralRaise.prescription,type:'weighted',unit:'lb per side',targetRpe:'7–8',variation:'Cable lateral raise',variationId:'cableLateralRaise',load:'44',sets:'2',reps:'12, 15',rpe:'7',completed:true,notes:'Invented immutable v1.5.30 lateral-raise result.'},
  {exerciseId:'preacherCurl',name:'Preacher curl',prescription:historicalV1530Definitions.preacherCurl.prescription,type:'weighted',unit:'lb total',targetRpe:'7–9',variation:'EZ-bar preacher curl',variationId:'ezBarPreacherCurl',load:'30',sets:'2',reps:'10, 15',rpe:'8',completed:true,notes:'Invented immutable v1.5.30 preacher-curl result.'}
 ],
 strengthHeavyCarry:[
  {exerciseId:'deadlift',name:'Trap-bar deadlift',prescription:historicalV1530Definitions.deadlift.prescription,type:'weighted',unit:'lb',targetRpe:'6–8',variation:'Trap / hex bar',variationId:'trapBar',load:'80',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5',rpe:'7',completed:true,notes:'Invented immutable v1.5.30 deadlift result.'}
 ],
 strengthLowerSdc:[
  {exerciseId:'hammerCurl',name:'Hammer curl',prescription:historicalV1530Definitions.hammerCurl.prescription,type:'weighted',unit:'lb per hand',targetRpe:'7–9',variation:'Dumbbell hammer curl',variationId:'dumbbellHammerCurl',load:'30',sets:'2',reps:'10, 12',rpe:'8',completed:true,notes:'Invented immutable v1.5.30 hammer-curl result.'}
 ]
};
const historicalV1530Entries=Object.entries(historicalV1530Snapshots).flatMap(([dayKey,prescriptionSnapshot],index)=>{
 const base={
  id:`synthetic-v1530-${dayKey}-snapshot`,date:'2099-03-01',updatedAt:`2099-03-01T1${index}:00:00.000Z`,
  dayKey,dayLabel:prescriptionSnapshot.label,sessionType:'primary',advancesPrimaryRotation:true,
  programId:newV1523Strength1Workout.programId,programName:'AFT Foundation Block 1',programVersion:'1.5.30',programEffectiveDate:'2026-12-27',activeRunStage:'',
  targetSessionRpe:prescriptionSnapshot.targetSessionRpe,duration:'50',sessionRpe:'7',painDuring:'0',
  notes:'Invented immutable v1.5.30 snapshot-backed fixture.',prescriptionSnapshot,exercises:historicalV1530Results[dayKey]
 };
 const snapshotless=JSON.parse(JSON.stringify(base));
 snapshotless.id=`synthetic-v1530-${dayKey}-snapshotless`;
 snapshotless.updatedAt=`2099-03-01T2${index}:00:00.000Z`;
 snapshotless.notes='Invented immutable v1.5.30 snapshotless fixture.';
 delete snapshotless.prescriptionSnapshot;
 return [base,snapshotless];
});
const normalizedHistoricalV1530Entries=historicalV1530Entries.map(entry=>JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(entry)}))`)));
normalizedHistoricalV1530Entries.forEach((entry,index)=>{
 const original=historicalV1530Entries[index];
 assert.deepEqual(entry.prescriptionSnapshot,original.prescriptionSnapshot,'normalization preserves v1.5.30 snapshot presence and exact contents');
 assert.deepEqual(entry.exercises,original.exercises,'normalization preserves every invented v1.5.30 result');
 const definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(entry)}))`));
 entry.exercises.forEach(result=>{
  const savedDefinition=definition.exercises.find(exercise=>exercise.id===result.exerciseId);
  assert.equal(savedDefinition.prescription,result.prescription,'v1.5.30 history renders its own saved prescription');
  assert.equal(savedDefinition.adherenceTarget,undefined,'v1.5.30 history never inherits v1.5.31 repetition caps');
  assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(savedDefinition)},${JSON.stringify(result)})`),'met',`${entry.id} ${result.exerciseId} remains Met under its saved v1.5.30 prescription`);
 });
});
const snapshotlessHistoricalV1530=normalizedHistoricalV1530Entries.filter(entry=>!entry.prescriptionSnapshot);
snapshotlessHistoricalV1530.forEach(entry=>{
 const definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(entry)}))`));
 assert.equal(definition.exercises.every(exercise=>exercise.adherenceTarget===undefined),true,'snapshotless v1.5.30 history stays free of active cap metadata');
});
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Press},${JSON.stringify(historicalV1530Results.strengthUpperAft[0])})`),'below_target','the same 3 × 8 press result is below only the active 3 × 9 target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1LateralRaise},${JSON.stringify(historicalV1530Results.strengthUpperAft[1])})`),'below_target','the old lateral-raise result is below only the active minimum');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1PreacherCurl},${JSON.stringify(historicalV1530Results.strengthUpperAft[2])})`),'below_target','the old preacher-curl result is below only the active minimum');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2Deadlift},${JSON.stringify(historicalV1530Results.strengthHeavyCarry[0])})`),'modified','the old 205-lb deadlift is Modified only against the active 210-lb target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3HammerCurl},${JSON.stringify(historicalV1530Results.strengthLowerSdc[0])})`),'below_target','the old hammer-curl result is below only the active minimum');
const importedHistoricalV1530Entries=normalizedHistoricalV1530Entries.map(entry=>JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(entry))})))`)));
assert.deepEqual(importedHistoricalV1530Entries,normalizedHistoricalV1530Entries,'JSON import preserves snapshot-backed and snapshotless v1.5.30 documents');
const editedHistoricalV1530Entries=normalizedHistoricalV1530Entries.map(entry=>JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(entry)},notes:'Invented edited v1.5.30 note.'}))`)));
editedHistoricalV1530Entries.forEach((entry,index)=>{
 assert.deepEqual(entry.prescriptionSnapshot,normalizedHistoricalV1530Entries[index].prescriptionSnapshot,'editing preserves v1.5.30 snapshot state');
 assert.deepEqual(entry.exercises,normalizedHistoricalV1530Entries[index].exercises,'editing preserves v1.5.30 results and saved prescription-facing fields');
});
evaluate(`entries=${JSON.stringify(normalizedHistoricalV1530Entries)}`);
const historicalV1530Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(historicalV1530Backup.currentProgram.version,'1.5.33');
assert.deepEqual(historicalV1530Backup.entries,normalizedHistoricalV1530Entries,'JSON backup preserves every immutable v1.5.30 document');
assert.equal(evaluate(`persistEntries('Before synthetic v1.5.30 compatibility persistence test')`),true);
assert.deepEqual(JSON.parse(evaluate('JSON.stringify(loadEntries())')),[...normalizedHistoricalV1530Entries].sort((a,b)=>String(b.updatedAt).localeCompare(String(a.updatedAt))),'local persistence preserves all v1.5.30 documents');
elements.exportFrom.value='2099-03-01';
elements.exportTo.value='2099-03-01';
const historicalV1530Markdown=evaluate('buildMd()');
const historicalV1530Csv=evaluate('buildCsv()');
assert.equal((historicalV1530Markdown.match(/Planned: 30 lb per hand for 3 × 8/g)||[]).length,2);
assert.equal((historicalV1530Markdown.match(/Planned: 205 lb total for 3 × 5/g)||[]).length,2);
assert.equal((historicalV1530Markdown.match(/Planned: Next smallest comparable dumbbell increment above 25 lb per hand \(expected 30 lb per hand if available\) for 2 × 10–12/g)||[]).length,2);
assert.doesNotMatch(historicalV1530Markdown,/Planned: 30 lb per hand for 3 × 9|Planned: 210 lb total for 3 × 5|Planned: 30 lb per hand with dumbbells for 2 × 12–15/,'v1.5.30 exports never inherit v1.5.31 prescriptions');
assert.equal((historicalV1530Csv.match(/"overheadPress","Seated dumbbell overhead press","30 lb per hand for 3 × 8"/g)||[]).length,2);
assert.equal((historicalV1530Csv.match(/"deadlift","Trap-bar deadlift","205 lb total for 3 × 5"/g)||[]).length,2);

const historicalV1529Strength1Snapshot=JSON.parse(evaluate('JSON.stringify(frozenV1529Strength1Snapshot())'));
const historicalV1529MachinePress=historicalV1529Strength1Snapshot.exercises.find(exercise=>exercise.id==='machineChestPress');
assert.equal(historicalV1529MachinePress.prescription,'2 × 10–12 at RPE 6–7 on a conservative setup-specific starting load');
assert.equal(historicalV1529MachinePress.targetLoad,undefined,'the frozen v1.5.29 machine press has no numeric load target');
assert.equal(historicalV1529MachinePress.targetLoadVariation,undefined,'the frozen v1.5.29 machine press has no load-target variation');
const syntheticSnapshotBackedV1529MachinePress={
 ...newV1523Strength1Workout,id:'synthetic-snapshot-backed-v1529-machine-press',date:'2099-02-01',updatedAt:'2099-02-01T18:00:00.000Z',
 programVersion:'1.5.29',programEffectiveDate:'2026-12-05',notes:'Invented immutable v1.5.29 open-load machine-press fixture.',
 prescriptionSnapshot:historicalV1529Strength1Snapshot,
 exercises:[{
  exerciseId:'machineChestPress',name:'Machine chest press',prescription:historicalV1529MachinePress.prescription,type:'weighted',unit:'lb displayed',
  variation:'Chest-press machine',variationId:'machineChestPress',load:'55',sets:'2',reps:'10, 12',rpe:'6',completed:true,
  notes:'Invented open-load historical result.'
 }]
};
const syntheticSnapshotlessV1529MachinePress=JSON.parse(JSON.stringify(syntheticSnapshotBackedV1529MachinePress));
syntheticSnapshotlessV1529MachinePress.id='synthetic-snapshotless-v1529-machine-press';
syntheticSnapshotlessV1529MachinePress.updatedAt='2099-02-01T18:05:00.000Z';
syntheticSnapshotlessV1529MachinePress.notes='Invented immutable snapshotless v1.5.29 open-load machine-press fixture.';
delete syntheticSnapshotlessV1529MachinePress.prescriptionSnapshot;
Object.assign(syntheticSnapshotlessV1529MachinePress.exercises[0],{
 adherenceTarget:JSON.parse(JSON.stringify(historicalV1529MachinePress.adherenceTarget)),
 targetRpe:historicalV1529MachinePress.targetRpe,
 variations:JSON.parse(JSON.stringify(historicalV1529MachinePress.variations)),
 defaultVariation:historicalV1529MachinePress.defaultVariation,
 coachingNotes:historicalV1529MachinePress.coachingNotes
});
const normalizedV1529MachinePressEntries=[syntheticSnapshotBackedV1529MachinePress,syntheticSnapshotlessV1529MachinePress]
 .map(entry=>JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(entry)}))`)));
normalizedV1529MachinePressEntries.forEach((entry,index)=>{
 const original=[syntheticSnapshotBackedV1529MachinePress,syntheticSnapshotlessV1529MachinePress][index];
 assert.deepEqual(entry.prescriptionSnapshot,original.prescriptionSnapshot,'normalization preserves v1.5.29 snapshot presence and contents');
 assert.deepEqual(entry.exercises,original.exercises,'normalization preserves the invented v1.5.29 result');
 const definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(entry)}))`));
 const machinePress=definition.exercises.find(exercise=>exercise.id==='machineChestPress');
 assert.equal(machinePress.targetLoad,undefined,'v1.5.29 history never inherits the active 132-lb target');
 assert.equal(machinePress.targetLoadVariation,undefined,'v1.5.29 history never inherits active load-variation targeting');
 assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(machinePress)},${JSON.stringify(entry.exercises[0])})`),'met','the invented non-132 v1.5.29 result remains Met under its saved open-load prescription');
});
assert.equal(normalizedV1529MachinePressEntries[1].prescriptionSnapshot,undefined,'snapshotless v1.5.29 history stays snapshotless');
const importedV1529MachinePressEntries=normalizedV1529MachinePressEntries.map(entry=>JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(entry))})))`)));
assert.deepEqual(importedV1529MachinePressEntries,normalizedV1529MachinePressEntries,'JSON import preserves both v1.5.29 machine-press history paths');
evaluate(`entries=${JSON.stringify(normalizedV1529MachinePressEntries)}`);
const historicalV1529Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(historicalV1529Backup.currentProgram.version,'1.5.33');
assert.deepEqual(historicalV1529Backup.entries,normalizedV1529MachinePressEntries,'JSON backup preserves both complete v1.5.29 machine-press documents');
assert.equal(evaluate(`persistEntries('Before synthetic v1.5.29 machine-press compatibility test')`),true);
const reloadedHistoricalV1529=JSON.parse(evaluate('JSON.stringify(loadEntries())'));
assert.deepEqual(reloadedHistoricalV1529,[...normalizedV1529MachinePressEntries].sort((a,b)=>String(b.updatedAt).localeCompare(String(a.updatedAt))),'local persistence preserves both v1.5.29 machine-press documents');
elements.exportFrom.value='2099-02-01';
elements.exportTo.value='2099-02-01';
const historicalV1529Markdown=evaluate('buildMd()');
const historicalV1529Csv=evaluate('buildCsv()');
assert.equal((historicalV1529Markdown.match(/Planned: 2 × 10–12 at RPE 6–7 on a conservative setup-specific starting load/g)||[]).length,2);
assert.equal((historicalV1529Markdown.match(/Completed result: Chest-press machine · 55 lb displayed/g)||[]).length,2);
assert.doesNotMatch(historicalV1529Markdown,/Planned: 132 lb displayed/,'v1.5.29 exports never inherit the active target');
assert.equal((historicalV1529Csv.match(/"machineChestPress","Machine chest press","2 × 10–12 at RPE 6–7 on a conservative setup-specific starting load"/g)||[]).length,2);

const historicalV1528Snapshots={
 strengthUpperAft:JSON.parse(evaluate('JSON.stringify(frozenV1528Strength1Snapshot())')),
 strengthHeavyCarry:JSON.parse(evaluate('JSON.stringify(frozenV1528Strength2Snapshot())')),
 strengthLowerSdc:JSON.parse(evaluate('JSON.stringify(frozenV1528Strength3Snapshot())'))
};
assert.deepEqual(historicalV1528Snapshots.strengthUpperAft.exercises.map(exercise=>exercise.id),[
 'handReleasePushups','verticalPull','overheadPress','chestSupportedRow','lateralRaise','chestFly','trunkStability','preacherCurl','tricepsPressdown'
]);
assert.deepEqual(historicalV1528Snapshots.strengthHeavyCarry.exercises.map(exercise=>exercise.id),[
 'deadlift','handReleasePushups','squatOrLegPress','horizontalPress','seatedRow','loadedCarry','plank'
]);
assert.equal(historicalV1528Snapshots.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='loadedCarry').maxTrips,undefined,'the immutable v1.5.28 carry has no maximum-trip field');
assert.deepEqual(historicalV1528Snapshots.strengthLowerSdc.exercises.map(exercise=>exercise.id),[
 'romanianDeadlift','squatPattern','handReleasePushups','inclinePress','oneArmRow','singleLegStrength','standingCalfRaise','plank','hammerCurl','overheadTricepsExtension'
]);

const historicalV1528Results={
 strengthUpperAft:[
  {exerciseId:'chestFly',name:'Cable fly / pec deck',prescription:historicalV1528Snapshots.strengthUpperAft.exercises.find(exercise=>exercise.id==='chestFly').prescription,type:'weighted',unit:'lb total',variation:'Pec deck / machine fly',variationId:'pecDeckMachineFly',load:'88',sets:'2',reps:'10, 10',rpe:'8',completed:true,notes:'Invented historical fly result.'},
  {exerciseId:'tricepsPressdown',name:'Cable triceps pressdown',prescription:historicalV1528Snapshots.strengthUpperAft.exercises.find(exercise=>exercise.id==='tricepsPressdown').prescription,type:'weighted',unit:'lb total',load:'88',sets:'2',reps:'10, 10',rpe:'8',completed:true,notes:'Invented historical pressdown result.'}
 ],
 strengthHeavyCarry:[
  {exerciseId:'horizontalPress',name:'Dumbbell bench press',prescription:historicalV1528Snapshots.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='horizontalPress').prescription,type:'weighted',unit:'lb per hand',variation:'Dumbbell bench press',variationId:'dumbbellBenchPress',load:'40',sets:'3',reps:'8, 8, 8',rpe:'7',completed:true,notes:'Invented historical bench result.'},
  {exerciseId:'loadedCarry',name:'Farmer carry',prescription:historicalV1528Snapshots.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='loadedCarry').prescription,type:'carry',unit:'lb per hand',variation:'Farmer carry',variationId:'farmerCarry',load:'45',sets:'4',distance:'40',rpe:'7',completed:true,notes:'Invented historical carry result.'}
 ],
 strengthLowerSdc:[
  {exerciseId:'overheadTricepsExtension',name:'Overhead cable triceps extension',prescription:historicalV1528Snapshots.strengthLowerSdc.exercises.find(exercise=>exercise.id==='overheadTricepsExtension').prescription,type:'weighted',unit:'lb total',variation:'Rope overhead cable extension',variationId:'ropeOverheadCableExtension',load:'121',sets:'2',reps:'10, 10',rpe:'8',completed:true,notes:'Invented historical overhead-extension result.'}
 ]
};

const historicalV1528Entries=Object.entries(historicalV1528Snapshots).flatMap(([dayKey,prescriptionSnapshot],dayIndex)=>{
 const base={
  id:`synthetic-v1528-${dayKey}`,date:'2026-11-19',updatedAt:`2026-11-19T1${dayIndex}:00:00.000Z`,
  dayKey,dayLabel:prescriptionSnapshot.label,sessionType:'primary',advancesPrimaryRotation:true,
  programId:newV1523Strength1Workout.programId,programName:newV1523Strength1Workout.programName,programVersion:'1.5.28',programEffectiveDate:'2026-11-19',activeRunStage:'',
  prescriptionSnapshot,exercises:historicalV1528Results[dayKey],notes:'Invented immutable v1.5.28 compatibility fixture.'
 };
 const snapshotless=JSON.parse(JSON.stringify(base));
 snapshotless.id+=`-snapshotless`;
 snapshotless.updatedAt=`2026-11-19T2${dayIndex}:00:00.000Z`;
 snapshotless.notes='Invented immutable snapshotless v1.5.28 compatibility fixture.';
 delete snapshotless.prescriptionSnapshot;
 return [base,snapshotless];
});

const normalizedHistoricalV1528Entries=historicalV1528Entries.map(entry=>JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(entry)}))`)));
normalizedHistoricalV1528Entries.forEach((entry,index)=>{
 const original=historicalV1528Entries[index];
 assert.deepEqual(entry.exercises,original.exercises,'v1.5.28 result data normalizes without mutation');
 assert.deepEqual(entry.prescriptionSnapshot,original.prescriptionSnapshot,'v1.5.28 snapshot presence and contents remain immutable');
 const definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(entry)}))`));
 const ids=definition.exercises.map(exercise=>exercise.id);
 assert.equal(ids.some(id=>['machineChestPress','seatedLegCurl','assistedDip'].includes(id)),false,'post-v1.5.28 active exercises are never synthesized into v1.5.28 history');
});

const historicalV1528SnapshotlessDefinitions=Object.fromEntries(normalizedHistoricalV1528Entries
 .filter(entry=>!entry.prescriptionSnapshot)
 .map(entry=>[entry.dayKey,JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(entry)}))`))]));
assert.deepEqual(historicalV1528SnapshotlessDefinitions.strengthUpperAft.exercises.map(exercise=>exercise.id),['chestFly','tricepsPressdown']);
assert.deepEqual(historicalV1528SnapshotlessDefinitions.strengthHeavyCarry.exercises.map(exercise=>exercise.id),['horizontalPress','loadedCarry']);
assert.deepEqual(historicalV1528SnapshotlessDefinitions.strengthLowerSdc.exercises.map(exercise=>exercise.id),['overheadTricepsExtension']);
assert.equal(historicalV1528SnapshotlessDefinitions.strengthUpperAft.exercises.find(exercise=>exercise.id==='chestFly').variations.includes('Pec deck / machine fly'),true,'retired fly logging options remain available for editing');
assert.equal(historicalV1528SnapshotlessDefinitions.strengthLowerSdc.exercises.find(exercise=>exercise.id==='overheadTricepsExtension').variations.includes('Rope overhead cable extension'),true,'retired extension logging options remain available for editing');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(historicalV1528Snapshots.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='loadedCarry'))},{type:'carry',load:'45',sets:'5',distance:'40',completed:true})`),'met','historical carry grading remains unchanged without the new definition-local maximum');

evaluate(`entries=${JSON.stringify(normalizedHistoricalV1528Entries)}`);
const historicalV1528Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(historicalV1528Backup.currentProgram.version,'1.5.33');
assert.equal(historicalV1528Backup.entries.length,6);
assert.deepEqual(historicalV1528Backup.entries.map(entry=>entry.programVersion),Array(6).fill('1.5.28'));
assert.equal(evaluate(`persistEntries('Before synthetic v1.5.28 compatibility persistence test')`),true);
const reloadedHistoricalV1528=JSON.parse(evaluate('JSON.stringify(loadEntries())'));
const expectedReloadedHistoricalV1528=[...normalizedHistoricalV1528Entries].sort((a,b)=>String(b.updatedAt).localeCompare(String(a.updatedAt)));
assert.deepEqual(reloadedHistoricalV1528,expectedReloadedHistoricalV1528,'local persistence round-trips snapshot-backed and snapshotless v1.5.28 entries');
elements.exportFrom.value='2026-11-19';
elements.exportTo.value='2026-11-19';
const historicalV1528Markdown=evaluate('buildMd()');
const historicalV1528Csv=evaluate('buildCsv()');
assert.match(historicalV1528Markdown,/Cable fly \/ pec deck[\s\S]*Pec deck \/ machine fly · 88 lb total/);
assert.match(historicalV1528Markdown,/Dumbbell bench press[\s\S]*40 lb\/hand/);
assert.match(historicalV1528Markdown,/Farmer carry[\s\S]*4 trips × 40 yd · 45 lb\/hand/);
assert.match(historicalV1528Markdown,/Overhead cable triceps extension[\s\S]*Rope overhead cable extension · 121 lb total/);
assert.doesNotMatch(historicalV1528Markdown,/Machine chest press|Seated leg curl|Assisted chest dip/);
assert.match(historicalV1528Csv,/"chestFly","Cable fly \/ pec deck"/);
assert.match(historicalV1528Csv,/"loadedCarry","Farmer carry","45 lb per hand for 4 trips of approximately 40 yd"/);
assert.match(historicalV1528Csv,/"overheadTricepsExtension","Overhead cable triceps extension"/);
assert.doesNotMatch(historicalV1528Csv,/machineChestPress|seatedLegCurl|assistedDip/);

const historicalV1527Strength2Snapshot=JSON.parse(evaluate('JSON.stringify(frozenV1527Strength2Snapshot())'));
const historicalV1527LegPress=historicalV1527Strength2Snapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress');
const syntheticSnapshotBackedNov18V1527Strength2={
 ...newV1523Strength2Workout,id:'synthetic-snapshot-backed-nov18-v1527-strength2',date:'2026-11-18',updatedAt:'2026-11-18T18:00:00.000Z',
 programVersion:'1.5.27',programEffectiveDate:'2026-11-19',notes:'Invented immutable snapshot-backed v1.5.27 Strength 2 fixture.',
 prescriptionSnapshot:historicalV1527Strength2Snapshot,
 exercises:[{
  exerciseId:'squatOrLegPress',name:'Leg press',prescription:historicalV1527LegPress.prescription,type:'weighted',unit:'lb',
  variation:'Seated leg press',variationId:'seatedLegPress',load:'170.5',sets:'3',reps:'8, 10, 10',rpe:'7',completed:true,
  notes:'Invented immutable same-machine v1.5.27 result.'
 }]
};
const syntheticSnapshotlessNov18V1527Strength2=JSON.parse(JSON.stringify(syntheticSnapshotBackedNov18V1527Strength2));
syntheticSnapshotlessNov18V1527Strength2.id='synthetic-snapshotless-nov18-v1527-strength2';
syntheticSnapshotlessNov18V1527Strength2.notes='Invented immutable snapshotless v1.5.27 Strength 2 fixture.';
delete syntheticSnapshotlessNov18V1527Strength2.prescriptionSnapshot;
Object.assign(syntheticSnapshotlessNov18V1527Strength2.exercises[0],{
 targetLoad:historicalV1527LegPress.targetLoad,
 targetLoadVariation:historicalV1527LegPress.targetLoadVariation,
 targetRpe:historicalV1527LegPress.targetRpe,
 variations:JSON.parse(JSON.stringify(historicalV1527LegPress.variations)),
 defaultVariation:historicalV1527LegPress.defaultVariation,
 coachingNotes:historicalV1527LegPress.coachingNotes
});
const normalizedSnapshotBackedNov18V1527Strength2=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticSnapshotBackedNov18V1527Strength2)}))`));
const normalizedSnapshotlessNov18V1527Strength2=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticSnapshotlessNov18V1527Strength2)}))`));
assert.deepEqual(normalizedSnapshotBackedNov18V1527Strength2.prescriptionSnapshot,historicalV1527Strength2Snapshot,'normalization preserves the exact frozen v1.5.27 Strength 2 snapshot');
assert.equal(normalizedSnapshotlessNov18V1527Strength2.prescriptionSnapshot,undefined,'the v1.5.27 compatibility record remains snapshotless');
const snapshotBackedNov18V1527Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedSnapshotBackedNov18V1527Strength2)}))`));
const snapshotlessNov18V1527Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedSnapshotlessNov18V1527Strength2)}))`));
const snapshotBackedNov18V1527LegPress=snapshotBackedNov18V1527Definition.exercises.find(exercise=>exercise.id==='squatOrLegPress');
const snapshotlessNov18V1527LegPress=snapshotlessNov18V1527Definition.exercises.find(exercise=>exercise.id==='squatOrLegPress');
[snapshotBackedNov18V1527LegPress,snapshotlessNov18V1527LegPress].forEach(definition=>{
 assert.equal(definition.prescription,historicalV1527LegPress.prescription,'v1.5.27 history retains the conditional same-machine prescription');
 assert.equal(definition.targetLoad,165,'v1.5.27 history retains the saved conditional 165-lb comparison target');
 assert.equal(definition.adherenceTarget,undefined,'v1.5.27 history does not inherit the active per-set maximum');
 assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(definition)},${JSON.stringify(normalizedSnapshotBackedNov18V1527Strength2.exercises[0])})`),'modified','the saved 170.5-lb result retains its historical numeric adherence outcome');
 assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(definition)},{type:'weighted',completed:true,variation:'Seated leg press',variationId:'seatedLegPress',load:'165',sets:'3',reps:'8, 10, 11'})`),'met','historical generic range adherence remains unchanged without opt-in maximum metadata');
});
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2LegPress},${JSON.stringify(normalizedSnapshotBackedNov18V1527Strength2.exercises[0])})`),'met','the same synthetic result meets only the exact active 170.5-lb target');
const editedSnapshotBackedNov18V1527Strength2=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedSnapshotBackedNov18V1527Strength2)},notes:'Invented edited snapshot-backed v1.5.27 note.'}))`));
const editedSnapshotlessNov18V1527Strength2=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedSnapshotlessNov18V1527Strength2)},notes:'Invented edited snapshotless v1.5.27 note.'}))`));
assert.deepEqual(editedSnapshotBackedNov18V1527Strength2.prescriptionSnapshot,historicalV1527Strength2Snapshot,'editing preserves the frozen v1.5.27 snapshot');
assert.equal(editedSnapshotlessNov18V1527Strength2.prescriptionSnapshot,undefined,'editing does not synthesize a current snapshot into snapshotless v1.5.27 history');
assert.equal(editedSnapshotlessNov18V1527Strength2.exercises[0].targetLoad,165);
const importedSnapshotBackedNov18V1527Strength2=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticSnapshotBackedNov18V1527Strength2))})))`));
const importedSnapshotlessNov18V1527Strength2=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticSnapshotlessNov18V1527Strength2))})))`));
assert.deepEqual(importedSnapshotBackedNov18V1527Strength2,normalizedSnapshotBackedNov18V1527Strength2,'JSON import preserves the complete snapshot-backed v1.5.27 document');
assert.deepEqual(importedSnapshotlessNov18V1527Strength2,normalizedSnapshotlessNov18V1527Strength2,'JSON import preserves the complete snapshotless v1.5.27 document');

const historicalV1527Strength3Snapshot=JSON.parse(evaluate('JSON.stringify(frozenV1528Strength3Snapshot())'));
const historicalV1527CalfRaise=historicalV1527Strength3Snapshot.exercises.find(exercise=>exercise.id==='standingCalfRaise');
const syntheticSnapshotBackedNov18V1527Strength3={
 ...newV1523Strength3Workout,id:'synthetic-snapshot-backed-nov18-v1527-strength3',date:'2026-11-18',updatedAt:'2026-11-18T18:05:00.000Z',
 programVersion:'1.5.27',programEffectiveDate:'2026-11-19',notes:'Invented immutable snapshot-backed v1.5.27 Strength 3 fixture.',
 prescriptionSnapshot:historicalV1527Strength3Snapshot,
 exercises:[{
  exerciseId:'standingCalfRaise',name:'Supported standing calf raise',prescription:historicalV1527CalfRaise.prescription,type:'weighted',unit:'lb total',
  variation:'Supported single-leg calf raise',variationId:'supportedingleegalfaise',sets:'2',reps:'10, 10',rpe:'6',completed:true,
  notes:'Invented immutable v1.5.27 calf result.'
 }]
};
const normalizedSnapshotBackedNov18V1527Strength3=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticSnapshotBackedNov18V1527Strength3)}))`));
assert.deepEqual(normalizedSnapshotBackedNov18V1527Strength3.prescriptionSnapshot.exercises.map(exercise=>exercise.id),historicalV1527Strength3Snapshot.exercises.map(exercise=>exercise.id),'v1.5.27 Strength 3 history retains the calf exercise and exact order');
assert.equal(normalizedSnapshotBackedNov18V1527Strength3.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='standingCalfRaise').prescription,'Body weight for 2 × 10 each side');

evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticSnapshotBackedNov18V1527Strength2)}),normalizeEntry(${JSON.stringify(syntheticSnapshotlessNov18V1527Strength2)}),normalizeEntry(${JSON.stringify(syntheticSnapshotBackedNov18V1527Strength3)})]`);
elements.exportFrom.value='2026-11-18';
elements.exportTo.value='2026-11-18';
const nov18V1527Markdown=evaluate('buildMd()');
assert.equal((nov18V1527Markdown.match(/Program: AFT Foundation Block 1 · version 1\.5\.27/g)||[]).length,3,'all frozen v1.5.27 sessions retain their saved program version');
assert.equal((nov18V1527Markdown.match(/Planned: Next smallest displayed increment above 154 lb on the same exact seated leg-press machine\/setup \(approximately 165 lb only if that stack uses 11-lb increments\) for 3 × 8–10/g)||[]).length,2,'both v1.5.27 Strength 2 history paths retain the old conditional prescription');
assert.equal((nov18V1527Markdown.match(/Completed result: Seated leg press · 170\.5 lb/g)||[]).length,2,'both v1.5.27 history paths retain the saved displayed-load result');
assert.match(nov18V1527Markdown,/Supported standing calf raise[\s\S]*Planned: Body weight for 2 × 10 each side[\s\S]*Completed result: Supported single-leg calf raise · 2 sets · reps 10, 10/,'v1.5.27 history retains its calf prescription and result');
assert.doesNotMatch(nov18V1527Markdown,/Planned: 170\.5 lb displayed on the same exact seated leg-press machine\/setup/,'frozen v1.5.27 history never inherits the active exact prescription');
const nov18V1527Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(nov18V1527Backup.currentProgram.version,'1.5.33');
assert.equal(nov18V1527Backup.version,11);
assert.equal(nov18V1527Backup.entries.find(entry=>entry.id===syntheticSnapshotBackedNov18V1527Strength2.id).prescriptionSnapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress').targetLoad,165);
assert.equal(nov18V1527Backup.entries.find(entry=>entry.id===syntheticSnapshotBackedNov18V1527Strength2.id).prescriptionSnapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress').adherenceTarget,undefined);
assert.equal(nov18V1527Backup.entries.find(entry=>entry.id===syntheticSnapshotlessNov18V1527Strength2.id).prescriptionSnapshot,undefined);
assert.equal(nov18V1527Backup.entries.find(entry=>entry.id===syntheticSnapshotlessNov18V1527Strength2.id).exercises[0].targetLoad,165);
assert.ok(nov18V1527Backup.entries.find(entry=>entry.id===syntheticSnapshotBackedNov18V1527Strength3.id).prescriptionSnapshot.exercises.some(exercise=>exercise.id==='standingCalfRaise'));
assert.equal(evaluate(`persistEntries('Before synthetic v1.5.27 immutable-history test')`),true);
const reloadedNov18V1527=JSON.parse(evaluate('JSON.stringify(loadEntries())'));
assert.equal(reloadedNov18V1527.find(entry=>entry.id===syntheticSnapshotBackedNov18V1527Strength2.id).prescriptionSnapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress').targetLoad,165,'local persistence preserves the old v1.5.27 target');
assert.equal(reloadedNov18V1527.find(entry=>entry.id===syntheticSnapshotlessNov18V1527Strength2.id).exercises[0].targetLoad,165,'local persistence preserves snapshotless v1.5.27 target metadata');
assert.ok(reloadedNov18V1527.find(entry=>entry.id===syntheticSnapshotBackedNov18V1527Strength3.id).prescriptionSnapshot.exercises.some(exercise=>exercise.id==='standingCalfRaise'),'local persistence preserves v1.5.27 calf history');

const historicalV1526Strength3Snapshot=JSON.parse(evaluate('JSON.stringify(frozenV1528Strength3Snapshot())'));
historicalV1526Strength3Snapshot.exercises=historicalV1526Strength3Snapshot.exercises.filter(exercise=>exercise.id!=='standingCalfRaise');
const historicalV1526Strength3Results=historicalV1526Strength3Snapshot.exercises.map(exercise=>({
 exerciseId:exercise.id,name:exercise.name,prescription:exercise.prescription,type:exercise.type,unit:exercise.unit,
 sets:String(exercise.sets||''),
 ...(['weighted','body'].includes(exercise.type)?{reps:(exercise.prescribedReps||Array(exercise.sets||1).fill(10)).join(', ')}:{}),
 ...(exercise.type==='timed'?{times:(exercise.prescribedTimes||Array(exercise.sets||1).fill('0:55')).map(value=>String(value).replace(/^0:/,'')).join(', ')}:{}),
 ...(exercise.defaultVariation?{variation:exercise.defaultVariation,variationId:evaluate(`variationIdFor(${JSON.stringify(exercise.defaultVariation)})`)}:{}),
 ...(exercise.targetLoad!=null?{load:String(exercise.targetLoad)}:{}),
 prescribedReps:exercise.prescribedReps,prescribedTimes:exercise.prescribedTimes,targetLoad:exercise.targetLoad,
 targetLoadVariation:exercise.targetLoadVariation,targetRpe:exercise.targetRpe,variations:exercise.variations,
 defaultVariation:exercise.defaultVariation,coachingNotes:exercise.coachingNotes,
 rpe:'6',completed:true,notes:`Invented immutable v1.5.26 ${exercise.name} result.`
}));
const syntheticSnapshotBackedNov16V1526Strength3={
 ...newV1523Strength3Workout,id:'synthetic-snapshot-backed-nov16-v1526-strength3',date:'2026-11-16',updatedAt:'2026-11-16T18:00:00.000Z',
 programVersion:'1.5.26',programEffectiveDate:'2026-11-11',notes:'Invented immutable snapshot-backed v1.5.26 Strength 3 fixture.',
 prescriptionSnapshot:historicalV1526Strength3Snapshot,exercises:historicalV1526Strength3Results
};
const syntheticSnapshotlessNov16V1526Strength3=JSON.parse(JSON.stringify(syntheticSnapshotBackedNov16V1526Strength3));
syntheticSnapshotlessNov16V1526Strength3.id='synthetic-snapshotless-nov16-v1526-strength3';
syntheticSnapshotlessNov16V1526Strength3.notes='Invented immutable snapshotless v1.5.26 Strength 3 fixture.';
delete syntheticSnapshotlessNov16V1526Strength3.prescriptionSnapshot;
const normalizedSnapshotBackedNov16V1526Strength3=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticSnapshotBackedNov16V1526Strength3)}))`));
const normalizedSnapshotlessNov16V1526Strength3=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticSnapshotlessNov16V1526Strength3)}))`));
const expectedV1526Strength3Order=['romanianDeadlift','squatPattern','handReleasePushups','inclinePress','oneArmRow','singleLegStrength','plank','hammerCurl','overheadTricepsExtension'];
assert.deepEqual(normalizedSnapshotBackedNov16V1526Strength3.prescriptionSnapshot.exercises.map(exercise=>exercise.id),expectedV1526Strength3Order,'snapshot-backed v1.5.26 Strength 3 history remains calf-free');
assert.equal(normalizedSnapshotlessNov16V1526Strength3.prescriptionSnapshot,undefined,'snapshotless v1.5.26 Strength 3 history remains snapshotless');
const snapshotBackedNov16V1526Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedSnapshotBackedNov16V1526Strength3)}))`));
const snapshotlessNov16V1526Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedSnapshotlessNov16V1526Strength3)}))`));
assert.deepEqual(snapshotBackedNov16V1526Definition.exercises.map(exercise=>exercise.id),expectedV1526Strength3Order,'saved v1.5.26 snapshot governs its historical exercise list');
assert.deepEqual(snapshotlessNov16V1526Definition.exercises.map(exercise=>exercise.id),expectedV1526Strength3Order,'saved v1.5.26 exercise results govern snapshotless history');
assert.equal(snapshotBackedNov16V1526Definition.exercises.some(exercise=>exercise.id==='standingCalfRaise'),false);
assert.equal(snapshotlessNov16V1526Definition.exercises.some(exercise=>exercise.id==='standingCalfRaise'),false,'active calf work is never retrofitted into snapshotless v1.5.26 history');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(workoutReviewIssues(${JSON.stringify(normalizedSnapshotBackedNov16V1526Strength3)}))`)),[],'the complete snapshot-backed historical result has no save-review gaps');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(workoutReviewIssues(${JSON.stringify(normalizedSnapshotlessNov16V1526Strength3)}))`)),[],'the complete snapshotless historical result has no save-review gaps');
const editedSnapshotlessNov16V1526Strength3=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedSnapshotlessNov16V1526Strength3)},notes:'Invented edited snapshotless v1.5.26 note.'}))`));
assert.equal(editedSnapshotlessNov16V1526Strength3.prescriptionSnapshot,undefined,'editing does not synthesize a v1.5.27 snapshot or calf exercise into snapshotless v1.5.26 history');
assert.deepEqual(editedSnapshotlessNov16V1526Strength3.exercises.map(exercise=>exercise.exerciseId),expectedV1526Strength3Order);
evaluate(`entries=[normalizeEntry(${JSON.stringify(normalizedSnapshotBackedNov16V1526Strength3)}),normalizeEntry(${JSON.stringify(normalizedSnapshotlessNov16V1526Strength3)})]`);
const nov16V1526Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(nov16V1526Backup.currentProgram.version,'1.5.33');
assert.equal(nov16V1526Backup.version,11);
assert.deepEqual(nov16V1526Backup.entries.map(entry=>entry.exercises.map(exercise=>exercise.exerciseId)),[expectedV1526Strength3Order,expectedV1526Strength3Order]);
elements.exportFrom.value='2026-11-16';
elements.exportTo.value='2026-11-16';
const nov16V1526Markdown=evaluate('buildMd()');
assert.equal((nov16V1526Markdown.match(/Program: AFT Foundation Block 1 · version 1\.5\.26/g)||[]).length,2,'both frozen v1.5.26 sessions retain their saved program version');
assert.doesNotMatch(nov16V1526Markdown,/Supported standing calf raise|standingCalfRaise/,'historical Markdown never invents the v1.5.27 calf movement');
assert.doesNotMatch(nov16V1526Markdown,/Not marked complete/,'complete calf-free v1.5.26 history is not made incomplete by the active exercise addition');
assert.equal(evaluate(`persistEntries('Before synthetic v1.5.26 calf-free history test')`),true);
const reloadedNov16V1526=JSON.parse(evaluate('JSON.stringify(loadEntries())'));
assert.deepEqual(reloadedNov16V1526.map(entry=>entry.exercises.map(exercise=>exercise.exerciseId)),[expectedV1526Strength3Order,expectedV1526Strength3Order]);
assert.equal(reloadedNov16V1526.some(entry=>entry.exercises.some(exercise=>exercise.exerciseId==='standingCalfRaise')),false,'local persistence leaves v1.5.26 history calf-free');

const historicalV1524Strength2Snapshot=JSON.parse(evaluate('JSON.stringify(frozenV1524Strength2Snapshot())'));
const historicalV1524Deadlift=historicalV1524Strength2Snapshot.exercises.find(exercise=>exercise.id==='deadlift');
const syntheticNov4V1524Strength2={
 ...newV1523Strength2Workout,
 id:'synthetic-nov4-v1524-strength2',date:'2026-11-04',updatedAt:'2026-11-04T18:00:00.000Z',
 programVersion:'1.5.24',programEffectiveDate:'2026-11-03',notes:'Invented immutable v1.5.24 Strength 2 fixture.',
 prescriptionSnapshot:historicalV1524Strength2Snapshot,
 exercises:[{
  exerciseId:'deadlift',name:'Trap-bar deadlift',prescription:historicalV1524Deadlift.prescription,type:'weighted',unit:'lb',
  variation:'Trap / hex bar',variationId:'trapBar',load:'75',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5',rpe:'6',completed:true,
  notes:'Invented immutable 195-lb deadlift result.'
 }]
};
const syntheticSnapshotlessNov4V1524=JSON.parse(JSON.stringify(syntheticNov4V1524Strength2));
syntheticSnapshotlessNov4V1524.id='synthetic-snapshotless-nov4-v1524-strength2';
syntheticSnapshotlessNov4V1524.notes='Invented snapshotless v1.5.24 Strength 2 fixture.';
delete syntheticSnapshotlessNov4V1524.prescriptionSnapshot;
Object.assign(syntheticSnapshotlessNov4V1524.exercises[0],{
 targetLoad:historicalV1524Deadlift.targetLoad,
 targetLoadVariation:historicalV1524Deadlift.targetLoadVariation,
 targetRpe:historicalV1524Deadlift.targetRpe,
 variations:JSON.parse(JSON.stringify(historicalV1524Deadlift.variations)),
 defaultVariation:historicalV1524Deadlift.defaultVariation,
 barWeights:JSON.parse(JSON.stringify(historicalV1524Deadlift.barWeights)),
 perSideVariations:JSON.parse(JSON.stringify(historicalV1524Deadlift.perSideVariations)),
 barWeightOptions:JSON.parse(JSON.stringify(historicalV1524Deadlift.barWeightOptions)),
 coachingNotes:historicalV1524Deadlift.coachingNotes
});
const normalizedNov4V1524=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticNov4V1524Strength2)}))`));
const normalizedSnapshotlessNov4V1524=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticSnapshotlessNov4V1524)}))`));
assert.deepEqual(normalizedNov4V1524.prescriptionSnapshot,historicalV1524Strength2Snapshot,'normalization preserves the immutable v1.5.24 Strength 2 snapshot');
assert.deepEqual(normalizedNov4V1524.exercises,syntheticNov4V1524Strength2.exercises,'normalization preserves the 45-lb bar plus 75-lb-per-side result');
assert.equal(normalizedSnapshotlessNov4V1524.prescriptionSnapshot,undefined,'the v1.5.24 snapshotless compatibility record remains snapshotless');
const nov4V1524Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedNov4V1524)}))`));
const nov4V1524Deadlift=nov4V1524Definition.exercises.find(exercise=>exercise.id==='deadlift');
assert.equal(nov4V1524Deadlift.prescription,'195 lb total for 3 × 5');
assert.equal(nov4V1524Deadlift.targetLoad,195);
assert.equal(nov4V1524Deadlift.targetLoadVariation,'Trap / hex bar');
assert.equal(nov4V1524Deadlift.targetRpe,'6–8');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(nov4V1524Deadlift)},${JSON.stringify(normalizedNov4V1524.exercises[0])})`),'met','the immutable 195-lb result meets its saved v1.5.24 target');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2Deadlift},${JSON.stringify(normalizedNov4V1524.exercises[0])})`),'modified','the same immutable result does not meet the active 205-lb target');
const snapshotlessNov4V1524Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedSnapshotlessNov4V1524)}))`));
const snapshotlessNov4V1524Deadlift=snapshotlessNov4V1524Definition.exercises.find(exercise=>exercise.id==='deadlift');
assert.equal(snapshotlessNov4V1524Deadlift.prescription,'195 lb total for 3 × 5');
assert.equal(snapshotlessNov4V1524Deadlift.targetLoad,195,'snapshotless v1.5.24 history does not inherit the active 205-lb target');
assert.equal(snapshotlessNov4V1524Deadlift.targetLoadVariation,'Trap / hex bar');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(snapshotlessNov4V1524Deadlift)},${JSON.stringify(normalizedSnapshotlessNov4V1524.exercises[0])})`),'met');
const editedNov4V1524=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedNov4V1524)},notes:'Invented edited v1.5.24 Strength 2 note.'}))`));
assert.deepEqual(editedNov4V1524.prescriptionSnapshot,historicalV1524Strength2Snapshot,'editing preserves the immutable v1.5.24 snapshot');
assert.deepEqual(editedNov4V1524.exercises,syntheticNov4V1524Strength2.exercises,'editing without an exercise change preserves the historical result');
const editedSnapshotlessNov4V1524=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedSnapshotlessNov4V1524)},notes:'Invented edited snapshotless v1.5.24 Strength 2 note.'}))`));
assert.equal(editedSnapshotlessNov4V1524.prescriptionSnapshot,undefined,'editing does not synthesize a snapshot for snapshotless v1.5.24 history');
assert.equal(editedSnapshotlessNov4V1524.exercises[0].targetLoad,195,'editing preserves the snapshotless saved target');
assert.equal(editedSnapshotlessNov4V1524.exercises[0].load,'75','editing preserves the snapshotless per-side plate result');
const importedNov4V1524=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticNov4V1524Strength2))})))`));
const importedSnapshotlessNov4V1524=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticSnapshotlessNov4V1524))})))`));
assert.deepEqual(importedNov4V1524,normalizedNov4V1524,'JSON import preserves the complete snapshot-backed v1.5.24 document');
assert.deepEqual(importedSnapshotlessNov4V1524,normalizedSnapshotlessNov4V1524,'JSON import preserves the complete snapshotless v1.5.24 document');
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticNov4V1524Strength2)}),normalizeEntry(${JSON.stringify(syntheticSnapshotlessNov4V1524)})]`);
elements.exportFrom.value='2026-11-04';
elements.exportTo.value='2026-11-04';
const nov4V1524Markdown=evaluate('buildMd()');
assert.match(nov4V1524Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.24[\s\S]*Planned: 195 lb total for 3 × 5[\s\S]*Completed result: Trap \/ hex bar · 195 lb total[\s\S]*Prescription adherence: Met/,'history export renders the immutable v1.5.24 prescription, plate result, and adherence');
assert.equal((nov4V1524Markdown.match(/Planned: 195 lb total for 3 × 5/g)||[]).length,2,'Markdown renders the saved 195-lb target for both snapshot-backed and snapshotless history');
assert.equal((nov4V1524Markdown.match(/Completed result: Trap \/ hex bar · 195 lb total/g)||[]).length,2,'Markdown renders both 45-lb-bar plus 75-lb-per-side historical results');
assert.doesNotMatch(nov4V1524Markdown,/Planned: 210 lb total for 3 × 5/,'v1.5.24 history never inherits the active deadlift target');
const nov4V1524Csv=evaluate('buildCsv()');
assert.match(nov4V1524Csv,/"1\.5\.24"/);
assert.match(nov4V1524Csv,/"195 lb total for 3 × 5"/);
assert.match(nov4V1524Csv,/"Trap \/ hex bar","trapBar","75","platesPerSide","75","45","195"/,'CSV preserves the immutable per-side plate representation and total');
assert.equal((nov4V1524Csv.match(/"Trap \/ hex bar","trapBar","75","platesPerSide","75","45","195"/g)||[]).length,2,'CSV preserves the plate representation for both historical compatibility paths');
const nov4V1524Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(nov4V1524Backup.version,11);
assert.equal(nov4V1524Backup.currentProgram.version,'1.5.33');
assert.deepEqual(nov4V1524Backup.entries.find(entry=>entry.id===syntheticNov4V1524Strength2.id).prescriptionSnapshot,historicalV1524Strength2Snapshot);
assert.equal(nov4V1524Backup.entries.find(entry=>entry.id===syntheticSnapshotlessNov4V1524.id).prescriptionSnapshot,undefined);
assert.equal(nov4V1524Backup.entries.find(entry=>entry.id===syntheticSnapshotlessNov4V1524.id).exercises[0].targetLoad,195);
assert.equal(evaluate(`persistEntries('Before synthetic v1.5.24 deadlift compatibility persistence test')`),true);
const reloadedNov4V1524=JSON.parse(evaluate('JSON.stringify(loadEntries())'));
assert.deepEqual(reloadedNov4V1524.find(entry=>entry.id===syntheticNov4V1524Strength2.id).prescriptionSnapshot,historicalV1524Strength2Snapshot,'local persistence preserves the complete v1.5.24 deadlift snapshot');
assert.equal(reloadedNov4V1524.find(entry=>entry.id===syntheticNov4V1524Strength2.id).exercises[0].load,'75','local persistence preserves the 75-lb-per-side result');
assert.equal(reloadedNov4V1524.find(entry=>entry.id===syntheticNov4V1524Strength2.id).exercises[0].barWeight,'45','local persistence preserves the 45-lb bar');
assert.equal(reloadedNov4V1524.find(entry=>entry.id===syntheticSnapshotlessNov4V1524.id).prescriptionSnapshot,undefined,'local persistence does not synthesize a historical snapshot');
assert.equal(reloadedNov4V1524.find(entry=>entry.id===syntheticSnapshotlessNov4V1524.id).exercises[0].targetLoad,195,'local persistence preserves the snapshotless saved target');
assert.equal(reloadedNov4V1524.find(entry=>entry.id===syntheticSnapshotlessNov4V1524.id).exercises[0].load,'75');
assert.equal(reloadedNov4V1524.find(entry=>entry.id===syntheticSnapshotlessNov4V1524.id).exercises[0].barWeight,'45');

const historicalV1525Strength2Snapshot=JSON.parse(evaluate('JSON.stringify(frozenV1525Strength2Snapshot())'));
const historicalV1525LegPress=historicalV1525Strength2Snapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress');
const historicalV1525Plank=historicalV1525Strength2Snapshot.exercises.find(exercise=>exercise.id==='plank');
const syntheticNov10V1525Strength2={
 ...newV1523Strength2Workout,
 id:'synthetic-nov10-v1525-strength2',date:'2026-11-10',updatedAt:'2026-11-10T18:00:00.000Z',
 programVersion:'1.5.25',programEffectiveDate:'2026-11-05',notes:'Invented immutable v1.5.25 Strength 2 fixture.',
 prescriptionSnapshot:historicalV1525Strength2Snapshot,
 exercises:[
  {exerciseId:'squatOrLegPress',name:'Leg press',prescription:historicalV1525LegPress.prescription,type:'weighted',unit:'lb',variation:'Seated leg press',variationId:'seatedLegPress',load:'154',sets:'3',reps:'10, 10, 10',rpe:'6',completed:true,notes:'Invented immutable seated-machine result.'},
  {exerciseId:'plank',name:'Front plank',prescription:historicalV1525Plank.prescription,type:'timed',sets:'3',times:'50, 50, 50',rpe:'6',completed:true,notes:'Invented immutable front-plank result.'}
 ]
};
const syntheticSnapshotlessNov10V1525=JSON.parse(JSON.stringify(syntheticNov10V1525Strength2));
syntheticSnapshotlessNov10V1525.id='synthetic-snapshotless-nov10-v1525-strength2';
syntheticSnapshotlessNov10V1525.notes='Invented snapshotless v1.5.25 Strength 2 fixture.';
delete syntheticSnapshotlessNov10V1525.prescriptionSnapshot;
Object.assign(syntheticSnapshotlessNov10V1525.exercises[0],{
 targetLoad:historicalV1525LegPress.targetLoad,
 targetLoadVariation:historicalV1525LegPress.targetLoadVariation,
 targetRpe:historicalV1525LegPress.targetRpe,
 variations:JSON.parse(JSON.stringify(historicalV1525LegPress.variations)),
 defaultVariation:historicalV1525LegPress.defaultVariation,
 coachingNotes:historicalV1525LegPress.coachingNotes
});
Object.assign(syntheticSnapshotlessNov10V1525.exercises[1],{
 prescribedTimes:JSON.parse(JSON.stringify(historicalV1525Plank.prescribedTimes)),
 targetRpe:historicalV1525Plank.targetRpe,
 coachingNotes:historicalV1525Plank.coachingNotes
});
const normalizedNov10V1525=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticNov10V1525Strength2)}))`));
const normalizedSnapshotlessNov10V1525=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticSnapshotlessNov10V1525)}))`));
assert.deepEqual(normalizedNov10V1525.prescriptionSnapshot,historicalV1525Strength2Snapshot,'normalization preserves the immutable v1.5.25 Strength 2 snapshot');
assert.deepEqual(normalizedNov10V1525.exercises,syntheticNov10V1525Strength2.exercises,'normalization preserves the immutable seated-leg-press and plank results');
assert.equal(normalizedSnapshotlessNov10V1525.prescriptionSnapshot,undefined,'the v1.5.25 compatibility record remains snapshotless');
const nov10V1525Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedNov10V1525)}))`));
const nov10V1525ById=Object.fromEntries(nov10V1525Definition.exercises.map(exercise=>[exercise.id,exercise]));
assert.equal(nov10V1525ById.squatOrLegPress.prescription,'154 lb displayed on the same exact seated leg-press machine/setup for 3 × 10');
assert.equal(nov10V1525ById.squatOrLegPress.targetLoad,154);
assert.equal(nov10V1525ById.squatOrLegPress.targetLoadVariation,'Seated leg press');
assert.deepEqual(nov10V1525ById.squatOrLegPress.variations,historicalV1525LegPress.variations);
assert.equal(nov10V1525ById.plank.prescription,'3 × 50 sec');
assert.deepEqual(nov10V1525ById.plank.prescribedTimes,['0:50','0:50','0:50']);
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(nov10V1525ById.squatOrLegPress)},${JSON.stringify(normalizedNov10V1525.exercises[0])})`),'met','the immutable 154-lb result meets its saved v1.5.25 target');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(nov10V1525ById.plank)},${JSON.stringify(normalizedNov10V1525.exercises[1])})`),'met','the immutable 50-second plank result meets its saved v1.5.25 target');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2LegPress},${JSON.stringify(normalizedNov10V1525.exercises[0])})`),'modified','the immutable 154-lb result is Modified only against the active program');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength2Plank},${JSON.stringify(normalizedNov10V1525.exercises[1])})`),'below_target','the immutable 50-second plank result is below only the active target');
const snapshotlessNov10V1525Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedSnapshotlessNov10V1525)}))`));
const snapshotlessNov10V1525ById=Object.fromEntries(snapshotlessNov10V1525Definition.exercises.map(exercise=>[exercise.id,exercise]));
assert.equal(snapshotlessNov10V1525ById.squatOrLegPress.targetLoad,154,'snapshotless v1.5.25 history does not inherit the active 165-lb target');
assert.equal(snapshotlessNov10V1525ById.squatOrLegPress.prescription,'154 lb displayed on the same exact seated leg-press machine/setup for 3 × 10');
assert.deepEqual(snapshotlessNov10V1525ById.plank.prescribedTimes,['0:50','0:50','0:50'],'snapshotless v1.5.25 history does not inherit active 55-second sets');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(snapshotlessNov10V1525ById.squatOrLegPress)},${JSON.stringify(normalizedSnapshotlessNov10V1525.exercises[0])})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(snapshotlessNov10V1525ById.plank)},${JSON.stringify(normalizedSnapshotlessNov10V1525.exercises[1])})`),'met');
const editedNov10V1525=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedNov10V1525)},notes:'Invented edited v1.5.25 Strength 2 note.'}))`));
const editedSnapshotlessNov10V1525=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedSnapshotlessNov10V1525)},notes:'Invented edited snapshotless v1.5.25 Strength 2 note.'}))`));
assert.deepEqual(editedNov10V1525.prescriptionSnapshot,historicalV1525Strength2Snapshot,'editing preserves the immutable v1.5.25 snapshot');
assert.deepEqual(editedNov10V1525.exercises,syntheticNov10V1525Strength2.exercises,'editing preserves both immutable historical results');
assert.equal(editedSnapshotlessNov10V1525.prescriptionSnapshot,undefined,'editing does not synthesize a snapshot for v1.5.25 history');
assert.equal(editedSnapshotlessNov10V1525.exercises[0].targetLoad,154);
assert.deepEqual(editedSnapshotlessNov10V1525.exercises[1].prescribedTimes,['0:50','0:50','0:50']);
const importedNov10V1525=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticNov10V1525Strength2))})))`));
const importedSnapshotlessNov10V1525=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticSnapshotlessNov10V1525))})))`));
assert.deepEqual(importedNov10V1525,normalizedNov10V1525,'JSON import preserves the complete snapshot-backed v1.5.25 document');
assert.deepEqual(importedSnapshotlessNov10V1525,normalizedSnapshotlessNov10V1525,'JSON import preserves the complete snapshotless v1.5.25 document');
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticNov10V1525Strength2)}),normalizeEntry(${JSON.stringify(syntheticSnapshotlessNov10V1525)})]`);
elements.exportFrom.value='2026-11-10';
elements.exportTo.value='2026-11-10';
const nov10V1525Markdown=evaluate('buildMd()');
assert.equal((nov10V1525Markdown.match(/Planned: 154 lb displayed on the same exact seated leg-press machine\/setup for 3 × 10/g)||[]).length,2,'Markdown renders the saved v1.5.25 seated-leg-press target for both history paths');
assert.equal((nov10V1525Markdown.match(/Planned: 3 × 50 sec/g)||[]).length,2,'Markdown renders the saved v1.5.25 plank target for both history paths');
assert.equal((nov10V1525Markdown.match(/Completed result: Seated leg press · 154 lb/g)||[]).length,2,'Markdown preserves both historical displayed-load results');
assert.doesNotMatch(nov10V1525Markdown,/Planned: Next smallest displayed increment above 154 lb|Planned: 3 × 55 sec/,'v1.5.25 history never inherits the active targets');
const nov10V1525Csv=evaluate('buildCsv()');
assert.match(nov10V1525Csv,/"1\.5\.25"/);
assert.equal((nov10V1525Csv.match(/"Seated leg press","seatedLegPress","154"/g)||[]).length,2,'CSV preserves both v1.5.25 seated-machine identities and loads');
assert.equal((nov10V1525Csv.match(/"plank","Front plank","3 × 50 sec"/g)||[]).length,2,'CSV preserves both v1.5.25 plank prescriptions');
const nov10V1525Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(nov10V1525Backup.currentProgram.version,'1.5.33');
assert.deepEqual(nov10V1525Backup.entries.find(entry=>entry.id===syntheticNov10V1525Strength2.id).prescriptionSnapshot,historicalV1525Strength2Snapshot);
assert.equal(nov10V1525Backup.entries.find(entry=>entry.id===syntheticSnapshotlessNov10V1525.id).prescriptionSnapshot,undefined);
assert.equal(nov10V1525Backup.entries.find(entry=>entry.id===syntheticSnapshotlessNov10V1525.id).exercises[0].targetLoad,154);
assert.deepEqual(nov10V1525Backup.entries.find(entry=>entry.id===syntheticSnapshotlessNov10V1525.id).exercises[1].prescribedTimes,['0:50','0:50','0:50']);
assert.equal(evaluate(`persistEntries('Before synthetic v1.5.25 Strength 2 compatibility persistence test')`),true);
const reloadedNov10V1525=JSON.parse(evaluate('JSON.stringify(loadEntries())'));
assert.deepEqual(reloadedNov10V1525.find(entry=>entry.id===syntheticNov10V1525Strength2.id).prescriptionSnapshot,historicalV1525Strength2Snapshot,'local persistence preserves the complete v1.5.25 snapshot');
assert.equal(reloadedNov10V1525.find(entry=>entry.id===syntheticNov10V1525Strength2.id).exercises.find(exercise=>exercise.exerciseId==='squatOrLegPress').load,'154');
assert.equal(reloadedNov10V1525.find(entry=>entry.id===syntheticNov10V1525Strength2.id).exercises.find(exercise=>exercise.exerciseId==='plank').times,'50, 50, 50');
assert.equal(reloadedNov10V1525.find(entry=>entry.id===syntheticSnapshotlessNov10V1525.id).prescriptionSnapshot,undefined);
assert.equal(reloadedNov10V1525.find(entry=>entry.id===syntheticSnapshotlessNov10V1525.id).exercises[0].targetLoad,154);
assert.deepEqual(reloadedNov10V1525.find(entry=>entry.id===syntheticSnapshotlessNov10V1525.id).exercises[1].prescribedTimes,['0:50','0:50','0:50']);

const historicalV1523Strength1Snapshot=JSON.parse(evaluate('JSON.stringify(frozenV1528Strength1Snapshot())'));
const historicalV1523Pushups=historicalV1523Strength1Snapshot.exercises.find(exercise=>exercise.id==='handReleasePushups');
Object.assign(historicalV1523Pushups,{
 prescription:'Set 1: 2:00 test-standard diagnostic; Sets 2–5: 10 reps',
 sets:5,
 prescribedReps:[null,10,10,10,10],
 diagnosticRepSets:[{setNumber:1,durationSeconds:120}],
 targetRpe:'Set 1: diagnostic; sets 2–5 6–7',
 coachingNotes:'Next Strength 1 only: use an external two-minute clock for set 1 and record the total valid test-standard repetitions completed before time expires, plus RPE and useful pacing or pause notes. There is no fixed repetition target for set 1. This diagnostic replaces the prior 17-repetition first set; it is not an added set or a recurring maximal test. Recover adequately, then complete sets 2–5 at 10 repetitions with 90–120 seconds rest. Do not add repetitions, another diagnostic, or a skill microdose. Await a later coach-directed first-set prescription after this result.'
});
const syntheticNov2V1523Diagnostic={
 ...newV1523Strength1Workout,
 id:'synthetic-nov2-v1523-diagnostic',date:'2026-11-02',updatedAt:'2026-11-02T18:00:00.000Z',
 programVersion:'1.5.23',programEffectiveDate:'2026-10-29',notes:'Invented immutable v1.5.23 diagnostic-compatibility fixture.',
 prescriptionSnapshot:historicalV1523Strength1Snapshot,
 exercises:[{
  exerciseId:'handReleasePushups',name:'Hand-release push-ups',prescription:historicalV1523Pushups.prescription,type:'body',sets:'5',
  reps:'30, 10, 10, 10, 10',rpe:'7',completed:true,notes:'Invented diagnostic-compatibility result.'
 }]
};
const syntheticSnapshotlessNov2V1523=JSON.parse(JSON.stringify(syntheticNov2V1523Diagnostic));
syntheticSnapshotlessNov2V1523.id='synthetic-snapshotless-nov2-v1523-diagnostic';
delete syntheticSnapshotlessNov2V1523.prescriptionSnapshot;
Object.assign(syntheticSnapshotlessNov2V1523.exercises[0],{
 prescribedReps:JSON.parse(JSON.stringify(historicalV1523Pushups.prescribedReps)),
 diagnosticRepSets:JSON.parse(JSON.stringify(historicalV1523Pushups.diagnosticRepSets)),
 targetRpe:historicalV1523Pushups.targetRpe,
 coachingNotes:historicalV1523Pushups.coachingNotes
});
const normalizedNov2V1523=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticNov2V1523Diagnostic)}))`));
const normalizedSnapshotlessNov2V1523=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticSnapshotlessNov2V1523)}))`));
assert.deepEqual(normalizedNov2V1523.prescriptionSnapshot,historicalV1523Strength1Snapshot,'normalization preserves the complete immutable v1.5.23 diagnostic snapshot');
assert.deepEqual(normalizedNov2V1523.exercises,syntheticNov2V1523Diagnostic.exercises,'normalization preserves the authorized 30-repetition diagnostic result and exact back-offs');
assert.equal(normalizedSnapshotlessNov2V1523.prescriptionSnapshot,undefined,'the v1.5.23 snapshotless diagnostic record remains snapshotless');
const nov2V1523Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedNov2V1523)}))`));
const nov2V1523Pushups=nov2V1523Definition.exercises.find(exercise=>exercise.id==='handReleasePushups');
assert.deepEqual(nov2V1523Pushups.prescribedReps,[null,10,10,10,10]);
assert.deepEqual(nov2V1523Pushups.diagnosticRepSets,[{setNumber:1,durationSeconds:120}]);
assert.equal(nov2V1523Pushups.prescription,historicalV1523Pushups.prescription);
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(nov2V1523Pushups)},${JSON.stringify(normalizedNov2V1523.exercises[0])})`),'met','the immutable 30-repetition diagnostic plus four exact back-offs remains Met');
const snapshotlessNov2V1523Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedSnapshotlessNov2V1523)}))`));
const snapshotlessNov2V1523Pushups=snapshotlessNov2V1523Definition.exercises.find(exercise=>exercise.id==='handReleasePushups');
assert.equal(snapshotlessNov2V1523Pushups.prescription,historicalV1523Pushups.prescription);
assert.deepEqual(snapshotlessNov2V1523Pushups.prescribedReps,[null,10,10,10,10],'snapshotless v1.5.23 history does not inherit the active 20-repetition target');
assert.deepEqual(snapshotlessNov2V1523Pushups.diagnosticRepSets,[{setNumber:1,durationSeconds:120}],'snapshotless v1.5.23 history retains the diagnostic marker');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(snapshotlessNov2V1523Pushups)},${JSON.stringify(normalizedSnapshotlessNov2V1523.exercises[0])})`),'met');
const editedNov2V1523=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedNov2V1523)},notes:'Invented edited v1.5.23 diagnostic note.'}))`));
assert.deepEqual(editedNov2V1523.prescriptionSnapshot,historicalV1523Strength1Snapshot,'editing preserves the immutable v1.5.23 diagnostic snapshot');
const importedNov2V1523=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticNov2V1523Diagnostic))})))`));
const importedSnapshotlessNov2V1523=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticSnapshotlessNov2V1523))})))`));
assert.deepEqual(importedNov2V1523,normalizedNov2V1523,'JSON import preserves the complete snapshot-backed diagnostic document');
assert.deepEqual(importedSnapshotlessNov2V1523,normalizedSnapshotlessNov2V1523,'JSON import preserves the complete snapshotless diagnostic document');
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticNov2V1523Diagnostic)}),normalizeEntry(${JSON.stringify(syntheticSnapshotlessNov2V1523)})]`);
elements.exportFrom.value='2026-11-02';
elements.exportTo.value='2026-11-02';
const nov2V1523Markdown=evaluate('buildMd()');
assert.match(nov2V1523Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.23[\s\S]*Planned: Set 1: 2:00 test-standard diagnostic; Sets 2–5: 10 reps[\s\S]*Completed result: 5 sets · reps 30, 10, 10, 10, 10[\s\S]*Prescription adherence: Met/,'history export renders the immutable diagnostic prescription, result, and adherence');
assert.doesNotMatch(nov2V1523Markdown,/Planned: Set 1: 20 continuous reps/,'v1.5.23 history never inherits the active first-set target');
const nov2V1523Csv=evaluate('buildCsv()');
assert.match(nov2V1523Csv,/"1\.5\.23"/);
assert.match(nov2V1523Csv,/"Set 1: 2:00 test-standard diagnostic; Sets 2–5: 10 reps"/);
assert.match(nov2V1523Csv,/"30, 10, 10, 10, 10"/);
const nov2V1523Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(nov2V1523Backup.version,11);
assert.equal(nov2V1523Backup.currentProgram.version,'1.5.33');
assert.deepEqual(nov2V1523Backup.entries.find(entry=>entry.id===syntheticNov2V1523Diagnostic.id).prescriptionSnapshot,historicalV1523Strength1Snapshot);
assert.equal(nov2V1523Backup.entries.find(entry=>entry.id===syntheticSnapshotlessNov2V1523.id).prescriptionSnapshot,undefined);
assert.deepEqual(nov2V1523Backup.entries.find(entry=>entry.id===syntheticSnapshotlessNov2V1523.id).exercises[0].diagnosticRepSets,[{setNumber:1,durationSeconds:120}]);
assert.equal(evaluate(`persistEntries('Before synthetic v1.5.23 diagnostic compatibility persistence test')`),true);
const reloadedNov2V1523=JSON.parse(evaluate('JSON.stringify(loadEntries())'));
assert.deepEqual(reloadedNov2V1523.find(entry=>entry.id===syntheticNov2V1523Diagnostic.id).prescriptionSnapshot,historicalV1523Strength1Snapshot,'local persistence preserves the complete v1.5.23 diagnostic snapshot');
assert.equal(reloadedNov2V1523.find(entry=>entry.id===syntheticSnapshotlessNov2V1523.id).prescriptionSnapshot,undefined,'local persistence does not synthesize a historical snapshot');
assert.deepEqual(reloadedNov2V1523.find(entry=>entry.id===syntheticSnapshotlessNov2V1523.id).exercises[0].prescribedReps,[null,10,10,10,10]);

const historicalV1522Strength2Snapshot=JSON.parse(evaluate('JSON.stringify(frozenV1528Strength2Snapshot())'));
const historicalV1522LegPressDefinition=historicalV1522Strength2Snapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress');
Object.assign(historicalV1522LegPressDefinition,{
 prescription:'160 lb on the same confirmed leg-press machine/setup for 3 × 10',
 targetLoad:160,
 targetLoadVariation:'Leg press',
 variations:['Leg press','Lying leg press','Upright leg press','Plate-loaded leg press','Selectorized leg press','Other leg press'],
 defaultVariation:'Leg press',
 targetRpe:'7',
 coachingNotes:'Complete all three sets cleanly at approximately RPE 7 on the same confirmed leg-press machine and setup, and do not increase the load again yet. Do not treat the displayed value as comparable on another leg-press variation or setup.'
});
const syntheticOct28V1522Strength2Fixture={
 id:'synthetic-oct28-v1522-strength2',date:'2026-10-28',updatedAt:'2026-10-28T18:00:00.000Z',
 dayKey:'strengthHeavyCarry',dayLabel:'Strength 2 — Heavy Strength and Carries',sessionType:'primary',advancesPrimaryRotation:true,
 programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.22',programEffectiveDate:'2026-10-27',activeRunStage:'',
 targetSessionRpe:'6–8',duration:'60',sessionRpe:'6',painDuring:'0',notes:'Invented October 28 immutable-history fixture.',
 prescriptionSnapshot:historicalV1522Strength2Snapshot,
 exercises:[
  {exerciseId:'deadlift',name:'Trap-bar deadlift',type:'weighted',unit:'lb',variation:'Trap / hex bar',variationId:'trapBar',load:'',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5',rpe:'6',completed:true,notes:'Invented result with intentionally unrecorded load.'},
  {exerciseId:'squatOrLegPress',name:'Leg press',type:'weighted',unit:'lb',variation:'Other leg press',variationId:'otherLegPress',load:'154',sets:'3',reps:'10, 10, 10',rpe:'6',completed:true,notes:'Invented historical other-machine result.'}
 ]
};
const syntheticOct21V1521Strength2Fixture={
 ...JSON.parse(JSON.stringify(syntheticOct28V1522Strength2Fixture)),
 id:'synthetic-oct21-v1521-strength2',date:'2026-10-21',updatedAt:'2026-10-21T18:00:00.000Z',programVersion:'1.5.21',programEffectiveDate:'2026-10-18',
 notes:'Invented October 21 immutable-history fixture.'
};
Object.assign(syntheticOct21V1521Strength2Fixture.exercises[1],{
 variation:'Upright leg press',variationId:'uprightLegPress',notes:'Invented historical upright-machine result.'
});
const normalizedOct28V1522=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticOct28V1522Strength2Fixture)}))`));
const normalizedOct21V1521=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticOct21V1521Strength2Fixture)}))`));
assert.deepEqual(normalizedOct28V1522.prescriptionSnapshot,syntheticOct28V1522Strength2Fixture.prescriptionSnapshot,'normalization preserves the complete October 28 v1.5.22 snapshot');
assert.deepEqual(normalizedOct28V1522.exercises,syntheticOct28V1522Strength2Fixture.exercises,'normalization preserves the October 28 blank deadlift load and Other leg press result');
assert.deepEqual(normalizedOct21V1521.prescriptionSnapshot,syntheticOct21V1521Strength2Fixture.prescriptionSnapshot,'normalization preserves the complete October 21 v1.5.21 snapshot');
assert.equal(normalizedOct21V1521.exercises.find(exercise=>exercise.exerciseId==='squatOrLegPress').variationId,'uprightLegPress');
const oct28V1522Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedOct28V1522)}))`));
const oct28V1522LegPress=oct28V1522Definition.exercises.find(exercise=>exercise.id==='squatOrLegPress');
assert.equal(oct28V1522LegPress.prescription,'160 lb on the same confirmed leg-press machine/setup for 3 × 10');
assert.equal(oct28V1522LegPress.targetLoad,160);
assert.equal(oct28V1522LegPress.targetLoadVariation,'Leg press');
assert.equal(oct28V1522LegPress.defaultVariation,'Leg press');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(oct28V1522LegPress)},${JSON.stringify(normalizedOct28V1522.exercises.find(exercise=>exercise.exerciseId==='squatOrLegPress'))})`),'modified','the saved Other branch is graded against the frozen v1.5.22 target, not the new seated target');
const editedOct28V1522=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedOct28V1522)},notes:'Invented edited October 28 note.'}))`));
assert.deepEqual(editedOct28V1522.prescriptionSnapshot,syntheticOct28V1522Strength2Fixture.prescriptionSnapshot,'editing cannot replace the October 28 v1.5.22 snapshot');
assert.deepEqual(editedOct28V1522.exercises,syntheticOct28V1522Strength2Fixture.exercises,'editing without an exercise change preserves the historical results');

const syntheticSnapshotlessOct28V1522=JSON.parse(JSON.stringify(syntheticOct28V1522Strength2Fixture));
syntheticSnapshotlessOct28V1522.id='synthetic-snapshotless-oct28-v1522-strength2';
delete syntheticSnapshotlessOct28V1522.prescriptionSnapshot;
Object.assign(syntheticSnapshotlessOct28V1522.exercises[1],{
 prescription:historicalV1522LegPressDefinition.prescription,
 targetLoad:historicalV1522LegPressDefinition.targetLoad,
 targetLoadVariation:historicalV1522LegPressDefinition.targetLoadVariation,
 targetRpe:historicalV1522LegPressDefinition.targetRpe,
 variations:historicalV1522LegPressDefinition.variations,
 defaultVariation:historicalV1522LegPressDefinition.defaultVariation,
 coachingNotes:historicalV1522LegPressDefinition.coachingNotes
});
const normalizedSnapshotlessOct28V1522=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticSnapshotlessOct28V1522)}))`));
assert.equal(normalizedSnapshotlessOct28V1522.prescriptionSnapshot,undefined,'the October 28 snapshotless compatibility record stays snapshotless');
const snapshotlessOct28V1522Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedSnapshotlessOct28V1522)}))`));
const snapshotlessOct28V1522LegPress=snapshotlessOct28V1522Definition.exercises.find(exercise=>exercise.id==='squatOrLegPress');
assert.equal(snapshotlessOct28V1522LegPress.prescription,historicalV1522LegPressDefinition.prescription,'snapshotless v1.5.22 history keeps the saved old-machine prescription');
assert.equal(snapshotlessOct28V1522LegPress.targetLoad,160,'snapshotless v1.5.22 history does not inherit the active 154-lb target');
assert.equal(snapshotlessOct28V1522LegPress.targetLoadVariation,'Leg press');
assert.equal(snapshotlessOct28V1522LegPress.defaultVariation,'Leg press');
assert.equal(normalizedSnapshotlessOct28V1522.exercises[1].variation,'Other leg press','snapshotless history is not relabeled as the prospective seated branch');
assert.equal(normalizedSnapshotlessOct28V1522.exercises[1].variationId,'otherLegPress');
const importedOct28V1522=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticOct28V1522Strength2Fixture))})))`));
assert.deepEqual(importedOct28V1522,normalizedOct28V1522,'JSON import preserves the complete snapshot-backed October 28 v1.5.22 document');
const importedSnapshotlessOct28V1522=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticSnapshotlessOct28V1522))})))`));
assert.deepEqual(importedSnapshotlessOct28V1522,normalizedSnapshotlessOct28V1522,'JSON import preserves the snapshotless October 28 v1.5.22 record');
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticOct21V1521Strength2Fixture)}),normalizeEntry(${JSON.stringify(syntheticOct28V1522Strength2Fixture)}),normalizeEntry(${JSON.stringify(syntheticSnapshotlessOct28V1522)})]`);
elements.exportFrom.value='2026-10-21';
elements.exportTo.value='2026-10-28';
const historicalLegPressMarkdown=evaluate('buildMd()');
assert.match(historicalLegPressMarkdown,/Program: AFT Foundation Block 1 · version 1\.5\.21[\s\S]*Completed result: Upright leg press · 154 lb/,'October 21 keeps its upright identity and ordinary displayed load');
assert.match(historicalLegPressMarkdown,/Program: AFT Foundation Block 1 · version 1\.5\.22[\s\S]*Planned: 160 lb on the same confirmed leg-press machine\/setup for 3 × 10[\s\S]*Completed result: Other leg press · 154 lb/,'October 28 keeps its v1.5.22 prescription and Other identity');
assert.doesNotMatch(historicalLegPressMarkdown,/Completed result: Seated leg press|Other leg press · 154 lb plates total|Upright leg press · 154 lb plates total/);
const historicalLegPressBackup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(historicalLegPressBackup.version,11);
assert.deepEqual(historicalLegPressBackup.entries.find(entry=>entry.id==='synthetic-oct28-v1522-strength2').prescriptionSnapshot,syntheticOct28V1522Strength2Fixture.prescriptionSnapshot);
assert.equal(historicalLegPressBackup.entries.find(entry=>entry.id==='synthetic-snapshotless-oct28-v1522-strength2').prescriptionSnapshot,undefined);
const historicalLegPressCsv=evaluate('buildCsv()');
assert.match(historicalLegPressCsv,/"Upright leg press","uprightLegPress","154"/);
assert.match(historicalLegPressCsv,/"Other leg press","otherLegPress","154"/);
assert.doesNotMatch(historicalLegPressCsv,/"Seated leg press","seatedLegPress","154"/,'historical exports never synthesize the new seated identity');
assert.equal(evaluate(`persistEntries('Before synthetic v1.5.22 compatibility persistence test')`),true);
const reloadedHistoricalLegPressEntries=JSON.parse(evaluate('JSON.stringify(loadEntries())'));
assert.deepEqual(reloadedHistoricalLegPressEntries.find(entry=>entry.id==='synthetic-oct28-v1522-strength2').prescriptionSnapshot,syntheticOct28V1522Strength2Fixture.prescriptionSnapshot,'local persistence preserves the complete v1.5.22 snapshot');
assert.equal(reloadedHistoricalLegPressEntries.find(entry=>entry.id==='synthetic-oct28-v1522-strength2').exercises[0].load,'','local persistence preserves the blank historical deadlift load');
assert.equal(reloadedHistoricalLegPressEntries.find(entry=>entry.id==='synthetic-snapshotless-oct28-v1522-strength2').prescriptionSnapshot,undefined,'local persistence does not synthesize a snapshot');
assert.equal(reloadedHistoricalLegPressEntries.find(entry=>entry.id==='synthetic-snapshotless-oct28-v1522-strength2').exercises[1].variationId,'otherLegPress');

const syntheticOct26V1521Snapshot=JSON.parse(evaluate(`JSON.stringify((()=>{
 const snapshot=frozenV1528Strength1Snapshot();
 Object.assign(snapshot.exercises.find(exercise=>exercise.id==='handReleasePushups'),{
  prescription:'Set 1: 17 continuous reps; Sets 2–5: 10 reps',prescribedReps:[17,10,10,10,10],targetRpe:'Set 1 ≤8; sets 2–5 6–7',
  coachingNotes:'Invented saved v1.5.21 fixed-first-set guidance.'
 });
 delete snapshot.exercises.find(exercise=>exercise.id==='handReleasePushups').diagnosticRepSets;
 Object.assign(snapshot.exercises.find(exercise=>exercise.id==='verticalPull'),{
  prescription:'Next smallest increment above 187 lb on the same seated machine (approximately 198 lb displayed if it uses 11-lb increments) for 3 × 8–10',
  variations:['Seated lat pulldown','Modified standing lat pulldown','Assisted pull-up','Band-assisted pull-up'],defaultVariation:'Seated lat pulldown',
  coachingNotes:'Invented saved v1.5.21 seated-machine guidance.'
 });
 return snapshot;
})())`));
const syntheticOct26V1521Entry={
 id:'synthetic-oct26-v1521-strength1',date:'2026-10-26',updatedAt:'2026-10-26T18:00:00.000Z',
 dayKey:'strengthUpperAft',dayLabel:'Strength 1 — Upper Body and AFT Calisthenics',sessionType:'primary',advancesPrimaryRotation:true,
 programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.21',programEffectiveDate:'2026-10-18',activeRunStage:'',
 prescriptionSnapshot:syntheticOct26V1521Snapshot,notes:'Invented immutable v1.5.21 compatibility fixture.',
 exercises:[
  {exerciseId:'handReleasePushups',name:'Hand-release push-ups',prescription:'Set 1: 17 continuous reps; Sets 2–5: 10 reps',type:'body',sets:'5',reps:'17, 10, 10, 10, 10',rpe:'7',completed:true,notes:'Invented fixed-target result.'},
  {exerciseId:'verticalPull',name:'Lat pulldown',prescription:'Next smallest increment above 187 lb on the same seated machine (approximately 198 lb displayed if it uses 11-lb increments) for 3 × 8–10',type:'weighted',unit:'lb',variation:'Seated lat pulldown',variationId:'seatedLatPulldown',load:'110',sets:'3',reps:'8, 9, 10',rpe:'7',completed:true,notes:'Invented saved seated-facing result.'}
 ]
};
const normalizedOct26V1521=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticOct26V1521Entry)}))`));
assert.deepEqual(normalizedOct26V1521.prescriptionSnapshot,syntheticOct26V1521Entry.prescriptionSnapshot,'normalization does not rewrite the invented October 26 v1.5.21 snapshot');
assert.deepEqual(normalizedOct26V1521.exercises,syntheticOct26V1521Entry.exercises,'normalization does not rewrite the invented October 26 v1.5.21 results');
assert.equal(normalizedOct26V1521.programVersion,'1.5.21');
const oct26V1521Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedOct26V1521)}))`));
const oct26V1521ById=Object.fromEntries(oct26V1521Definition.exercises.map(exercise=>[exercise.id,exercise]));
assert.deepEqual(oct26V1521ById.handReleasePushups.prescribedReps,[17,10,10,10,10]);
assert.equal(oct26V1521ById.handReleasePushups.diagnosticRepSets,undefined,'snapshot-backed v1.5.21 history does not acquire the later one-time diagnostic');
assert.equal(oct26V1521ById.verticalPull.prescription,syntheticOct26V1521Snapshot.exercises.find(exercise=>exercise.id==='verticalPull').prescription);
assert.equal(oct26V1521Definition.exercises.find(exercise=>exercise.id==='verticalPull').defaultVariation,'Seated lat pulldown');
assert.ok(oct26V1521ById.verticalPull.variations.includes('Machine lat pulldown'),'history editing may merge the new logging option without changing the saved prescription');
assert.deepEqual(normalizedOct26V1521.exercises,syntheticOct26V1521Entry.exercises,'the saved results and variation remain untouched when current logging options are available');
const editedOct26V1521=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedOct26V1521)},notes:'Invented edited historical note.'}))`));
assert.deepEqual(editedOct26V1521.prescriptionSnapshot,syntheticOct26V1521Snapshot,'editing preserves the immutable v1.5.21 snapshot');
assert.deepEqual(editedOct26V1521.exercises,syntheticOct26V1521Entry.exercises,'editing without an explicit exercise change preserves the raw v1.5.21 results');

const syntheticSnapshotlessOct26V1521={...syntheticOct26V1521Entry,id:'synthetic-snapshotless-oct26-v1521'};
delete syntheticSnapshotlessOct26V1521.prescriptionSnapshot;
const normalizedSnapshotlessOct26V1521=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticSnapshotlessOct26V1521)}))`));
const snapshotlessOct26V1521Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedSnapshotlessOct26V1521)}))`));
const snapshotlessOct26V1521ById=Object.fromEntries(snapshotlessOct26V1521Definition.exercises.map(exercise=>[exercise.id,exercise]));
assert.equal(snapshotlessOct26V1521ById.handReleasePushups.prescription,'Set 1: 17 continuous reps; Sets 2–5: 10 reps');
assert.equal(snapshotlessOct26V1521ById.handReleasePushups.diagnosticRepSets,undefined,'snapshotless v1.5.21 history does not inherit diagnostic metadata');
assert.equal(snapshotlessOct26V1521ById.verticalPull.prescription,syntheticOct26V1521Entry.exercises[1].prescription);
assert.equal(snapshotlessOct26V1521ById.verticalPull.defaultVariation,'Seated lat pulldown','snapshotless history defaults to its saved variation rather than the new active machine default');
assert.equal(normalizedSnapshotlessOct26V1521.exercises[1].variationId,'seatedLatPulldown','snapshotless history keeps the saved variation identity');
assert.equal(normalizedSnapshotlessOct26V1521.exercises[1].load,'110','snapshotless history keeps the saved displayed load');
elements.exportFrom.value='2026-10-26';
elements.exportTo.value='2026-10-26';
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticOct26V1521Entry)})]`);
const oct26V1521Markdown=evaluate('buildMd()');
assert.match(oct26V1521Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.21/);
assert.match(oct26V1521Markdown,/Planned: Set 1: 17 continuous reps; Sets 2–5: 10 reps/);
assert.match(oct26V1521Markdown,/Completed result: Seated lat pulldown · 110 lb/);
assert.doesNotMatch(oct26V1521Markdown,/2:00 test-standard diagnostic|Machine lat pulldown: 110 lb/,'snapshot-backed history export does not inherit v1.5.22 prescription text');
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticSnapshotlessOct26V1521)})]`);
const snapshotlessOct26V1521Markdown=evaluate('buildMd()');
assert.match(snapshotlessOct26V1521Markdown,/Planned: Set 1: 17 continuous reps; Sets 2–5: 10 reps/);
assert.match(snapshotlessOct26V1521Markdown,/Completed result: Seated lat pulldown · 110 lb/);
assert.doesNotMatch(snapshotlessOct26V1521Markdown,/2:00 test-standard diagnostic|Machine lat pulldown: 110 lb/,'snapshotless history export remains bound to saved prescription-facing fields');

const syntheticV1520Strength3Fixture=JSON.parse(evaluate(`JSON.stringify((()=>{
 const prescriptionSnapshot=frozenV1528Strength3Snapshot();
 Object.assign(prescriptionSnapshot,{
  label:'Strength 3 — Lower / Full Body and SDC',
  focus:'Lower and full-body strength followed by one controlled SDC-maintenance round and front-plank work.',
  targetDuration:'Approximately 50–65 minutes'
 });
 const pushupIndex=prescriptionSnapshot.exercises.findIndex(exercise=>exercise.id==='handReleasePushups');
 prescriptionSnapshot.exercises.splice(pushupIndex,1);
 const byId=Object.fromEntries(prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 byId.squatPattern.coachingNotes='Hold the goblet-squat load and repetitions rather than adding lower-body volume so running quality and the one-round SDC-maintenance exposure remain protected.';
 const plankIndex=prescriptionSnapshot.exercises.findIndex(exercise=>exercise.id==='plank');
 prescriptionSnapshot.exercises.splice(plankIndex,0,{
  id:'gymConditioningCircuit',name:'Gym conditioning circuit',
  prescription:'Exactly 1 controlled round: 30-sec farmer carry, 6 lateral step-ups each side, approximately 30-sec hard cardio, one backward sled drag, one forward sled push, then 2:30 recovery',
  type:'circuit',circuitVersion:'foundation-1.4.5',plannedRounds:1,targetRpe:'6–7',
  defaults:{carryLoad:'45',carrySeconds:'30',stepReps:'6',intervalSeconds:'30',restSeconds:'150'},
  modalities:['Bike','Rower','Elliptical','Short safe sprint'],
  coachingNotes:'Keep exactly one controlled round. Use the Torque Fitness TANK M4 at Level 3 on the same approximately 20-yard gym lane when available, and record that equipment label in the existing sled fields. Level 3 is a resistance setting, not a weight. This is a low-dose maintenance exposure, not a score-comparable AFT SDC rehearsal. Do not use total circuit time to auto-progress, add a second round, extend hard cardio, increase TANK resistance, or convert resistance to pounds.'
 });
 return {
  id:'synthetic-v1520-strength3-history',date:'2026-10-18',updatedAt:'2026-10-18T12:00:00.000Z',
  dayKey:'strengthLowerSdc',dayLabel:'Strength 3 — Lower / Full Body and SDC',sessionType:'primary',advancesPrimaryRotation:true,
  programId:PROGRAM.id,programName:PROGRAM.name,programVersion:'1.5.20',programEffectiveDate:'2026-10-18',activeRunStage:'',
  targetSessionRpe:'6–8',duration:'55',sessionRpe:'6',notes:'Invented v1.5.20 immutable-history fixture.',
  prescriptionSnapshot,
  exercises:[{exerciseId:'gymConditioningCircuit',name:'Gym conditioning circuit',type:'circuit',circuitVersion:'foundation-1.4.5',rounds:'1',rpe:'6',completed:true,components:${JSON.stringify(completedActiveCircuitComponents)},notes:'Invented historical one-round circuit result.'}]
 };
})())`));
const normalizedV1520Strength3=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticV1520Strength3Fixture)}))`));
const snapshotBackedV1520Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedV1520Strength3)}))`));
const snapshotBackedV1520ById=Object.fromEntries(snapshotBackedV1520Definition.exercises.map(exercise=>[exercise.id,exercise]));
assert.equal(snapshotBackedV1520Definition.label,'Strength 3 — Lower / Full Body and SDC');
assert.equal(snapshotBackedV1520Definition.targetDuration,'Approximately 50–65 minutes');
assert.equal(snapshotBackedV1520ById.handReleasePushups,undefined,'v1.5.20 history never inherits the new Strength 3 HRPU');
assert.equal(snapshotBackedV1520ById.sidePlank,undefined,'v1.5.20 history retains the prior active side-plank removal');
assert.equal(snapshotBackedV1520ById.gymConditioningCircuit.plannedRounds,1);
assert.equal(snapshotBackedV1520ById.gymConditioningCircuit.targetRpe,'6–7');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(snapshotBackedV1520ById.gymConditioningCircuit)},${JSON.stringify(normalizedV1520Strength3.exercises[0])})`),'met','one completed round meets the immutable v1.5.20 circuit prescription');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(snapshotBackedV1520ById.gymConditioningCircuit)},{type:'circuit',circuitVersion:'foundation-1.4.5',completed:true,rounds:'2',components:${JSON.stringify(completedActiveCircuitComponents)}})`),'modified','two rounds remain modified against the immutable v1.5.20 one-round prescription');
const editedV1520Strength3=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedV1520Strength3)},notes:'Invented edited v1.5.20 note.'}))`));
assert.deepEqual(editedV1520Strength3.prescriptionSnapshot,syntheticV1520Strength3Fixture.prescriptionSnapshot,'editing preserves the complete v1.5.20 snapshot');
const importedV1520Strength3=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticV1520Strength3Fixture))})))`));
assert.deepEqual(importedV1520Strength3.prescriptionSnapshot,syntheticV1520Strength3Fixture.prescriptionSnapshot,'JSON import preserves the complete v1.5.20 snapshot');
elements.exportFrom.value='2026-10-18';
elements.exportTo.value='2026-10-18';
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticV1520Strength3Fixture)})]`);
const v1520Strength3Markdown=evaluate('buildMd()');
assert.match(v1520Strength3Markdown,/\*\*Program:\*\* AFT Foundation Block 1 · version 1\.5\.33/,'the export header uses the current public-app version');
assert.match(v1520Strength3Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.20/,'the historical session retains its saved v1.5.20 version');
assert.match(v1520Strength3Markdown,/Gym conditioning circuit[\s\S]*Planned: Exactly 1 controlled round[\s\S]*Prescription adherence: Met/);
assert.doesNotMatch(v1520Strength3Markdown,/Hand-release push-ups/,'the v1.5.20 Strength 3 export does not inherit the new support exposure');
const v1520Strength3Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(v1520Strength3Backup.currentProgram.version,'1.5.33');
assert.deepEqual(v1520Strength3Backup.entries[0].prescriptionSnapshot,syntheticV1520Strength3Fixture.prescriptionSnapshot,'JSON backup preserves the complete v1.5.20 snapshot');
assert.equal(evaluate(`persistEntries('Before synthetic v1.5.20 history persistence test')`),true);
const reloadedV1520Strength3=JSON.parse(evaluate('JSON.stringify(loadEntries()[0])'));
assert.deepEqual(reloadedV1520Strength3.prescriptionSnapshot,syntheticV1520Strength3Fixture.prescriptionSnapshot,'local persistence preserves the v1.5.20 one-round circuit snapshot');
assert.deepEqual(reloadedV1520Strength3.exercises,syntheticV1520Strength3Fixture.exercises,'local persistence preserves every invented v1.5.20 result');
storage.set('aftWorkoutDraft.v1',JSON.stringify({savedAt:'2026-10-18T12:30:00.000Z',editingId:null,item:syntheticV1520Strength3Fixture}));
const loadedSnapshotBackedV1520Draft=JSON.parse(evaluate('JSON.stringify(loadDraft().item)'));
assert.deepEqual(loadedSnapshotBackedV1520Draft.prescriptionSnapshot,syntheticV1520Strength3Fixture.prescriptionSnapshot,'draft recovery preserves the v1.5.20 one-round circuit snapshot');
storage.delete('aftWorkoutDraft.v1');

const syntheticV1520Strength2Fixture=JSON.parse(evaluate(`JSON.stringify((()=>{
 const prescriptionSnapshot=frozenV1522Strength2Snapshot();
 const byId=Object.fromEntries(prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 Object.assign(byId.handReleasePushups,{
  prescription:'4 × 10',sets:4,targetRpe:'5–7',
  coachingNotes:'Use four equal, technically clean, submaximal sets of 10 and stop before failure. This remains the lower-volume second weekly hand-release push-up exposure.'
 });
 delete byId.handReleasePushups.prescribedReps;
 byId.loadedCarry.coachingNotes='Aim for approximately 40 yd per trip. Keep 45 lb per hand as the primary loaded-carry and grip exposure while Strength 3 retains one controlled SDC-maintenance round. Do not progress load, distance, or trips.';
 return {
  id:'synthetic-v1520-strength2-history',date:'2026-10-18',updatedAt:'2026-10-18T11:00:00.000Z',
  dayKey:'strengthHeavyCarry',dayLabel:SESSIONS.strengthHeavyCarry.label,sessionType:'primary',advancesPrimaryRotation:true,
  programId:PROGRAM.id,programName:PROGRAM.name,programVersion:'1.5.20',programEffectiveDate:'2026-10-18',activeRunStage:'',
  targetSessionRpe:'6–8',duration:'58',sessionRpe:'6',notes:'Invented v1.5.20 Strength 2 compatibility fixture.',prescriptionSnapshot,
  exercises:[{exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'4',reps:'10, 10, 10, 10',rpe:'6',completed:true}]
 };
})())`));
const normalizedV1520Strength2=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticV1520Strength2Fixture)}))`));
const snapshotBackedV1520Strength2Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedV1520Strength2)}))`));
const snapshotBackedV1520Strength2Pushups=snapshotBackedV1520Strength2Definition.exercises.find(exercise=>exercise.id==='handReleasePushups');
assert.equal(snapshotBackedV1520Strength2Pushups.prescription,'4 × 10');
assert.equal(snapshotBackedV1520Strength2Pushups.sets,4);
assert.equal(snapshotBackedV1520Strength2Pushups.prescribedReps,undefined,'v1.5.20 Strength 2 history does not inherit the new exact per-set array');
assert.equal(snapshotBackedV1520Strength2Pushups.targetRpe,'5–7');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(snapshotBackedV1520Strength2Pushups)},${JSON.stringify(normalizedV1520Strength2.exercises[0])})`),'met','the saved four-by-ten result meets its immutable v1.5.20 target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength2Pushups},${JSON.stringify(normalizedV1520Strength2.exercises[0])})`),'modified','the old four-set result differs only when deliberately compared with v1.5.21');
const importedV1520Strength2=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticV1520Strength2Fixture))})))`));
assert.deepEqual(importedV1520Strength2.prescriptionSnapshot,syntheticV1520Strength2Fixture.prescriptionSnapshot,'JSON import preserves the v1.5.20 Strength 2 HRPU target');

const snapshotlessV1520Strength3Fixture={
 id:'synthetic-snapshotless-v1520-strength3',date:'2026-10-18',updatedAt:'2026-10-18T13:00:00.000Z',
 dayKey:'strengthLowerSdc',dayLabel:'Strength 3 — Lower / Full Body and SDC',sessionType:'primary',advancesPrimaryRotation:true,
 programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.20',programEffectiveDate:'2026-10-18',
 targetSessionRpe:'6–8',duration:'54',sessionRpe:'6',notes:'Invented snapshotless v1.5.20 compatibility fixture.',
 exercises:[
  {exerciseId:'romanianDeadlift',name:'Romanian deadlift',prescription:'155 lb total for 2 × 8',type:'weighted',unit:'lb',sets:'2',targetLoad:155,targetLoadVariation:'Barbell',targetRpe:'6–8',coachingNotes:'Invented saved v1.5.20 strap guidance.',variation:'Barbell',load:'55',loadMode:'platesPerSide',barWeight:'45',reps:'8, 8',rpe:'6',completed:true},
  {exerciseId:'gymConditioningCircuit',name:'Gym conditioning circuit',prescription:'Exactly 1 controlled round: 30-sec farmer carry, 6 lateral step-ups each side, approximately 30-sec hard cardio, one backward sled drag, one forward sled push, then 2:30 recovery',type:'circuit',circuitVersion:'foundation-1.4.5',plannedRounds:1,targetRpe:'6–7',defaults:{carryLoad:'45',carrySeconds:'30',stepReps:'6',intervalSeconds:'30',restSeconds:'150'},modalities:['Bike','Rower','Elliptical','Short safe sprint'],coachingNotes:'Invented saved v1.5.20 one-round circuit guidance.',rounds:'1',rpe:'6',completed:true,components:completedActiveCircuitComponents}
 ]
};
const normalizedSnapshotlessV1520=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(snapshotlessV1520Strength3Fixture)}))`));
assert.equal(normalizedSnapshotlessV1520.prescriptionSnapshot,undefined,'the v1.5.20 snapshotless compatibility path stays snapshotless');
const snapshotlessV1520Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedSnapshotlessV1520)}))`));
const snapshotlessV1520ById=Object.fromEntries(snapshotlessV1520Definition.exercises.map(exercise=>[exercise.id,exercise]));
assert.equal(snapshotlessV1520Definition.focus,'Historical workout using its saved exercise list.');
assert.equal(snapshotlessV1520Definition.targetDuration,undefined,'snapshotless v1.5.20 history does not inherit current session metadata');
assert.equal(snapshotlessV1520ById.handReleasePushups,undefined,'snapshotless v1.5.20 history does not inherit the new Strength 3 HRPU');
assert.equal(snapshotlessV1520ById.gymConditioningCircuit.plannedRounds,undefined,'snapshotless reconstruction retains the original saved-field shape');
assert.equal(evaluate(`circuitTemplate(${JSON.stringify(snapshotlessV1520ById.gymConditioningCircuit)}).plannedRounds`),1,'the saved exact-one-round prescription restores its v1.5.20 round target');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(snapshotlessV1520ById.gymConditioningCircuit)},${JSON.stringify(normalizedSnapshotlessV1520.exercises[1])})`),'met');
const importedSnapshotlessV1520=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(snapshotlessV1520Strength3Fixture))})))`));
assert.deepEqual(importedSnapshotlessV1520.exercises,normalizedSnapshotlessV1520.exercises,'JSON import preserves snapshotless v1.5.20 prescription-facing fields and results');
const editedSnapshotlessV1520=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedSnapshotlessV1520)},notes:'Invented edited snapshotless v1.5.20 note.'}))`));
assert.deepEqual(editedSnapshotlessV1520.exercises,normalizedSnapshotlessV1520.exercises,'editing preserves snapshotless v1.5.20 fields and results');
storage.set('aftWorkoutDraft.v1',JSON.stringify({savedAt:'2026-10-18T13:30:00.000Z',editingId:null,item:snapshotlessV1520Strength3Fixture}));
const loadedSnapshotlessV1520Draft=JSON.parse(evaluate('JSON.stringify(loadDraft().item)'));
assert.equal(loadedSnapshotlessV1520Draft.prescriptionSnapshot,undefined);
assert.deepEqual(loadedSnapshotlessV1520Draft.exercises,snapshotlessV1520Strength3Fixture.exercises,'draft recovery preserves snapshotless v1.5.20 circuit fields');
storage.delete('aftWorkoutDraft.v1');
evaluate(`entries=[normalizeEntry(${JSON.stringify(snapshotlessV1520Strength3Fixture)})]`);
const snapshotlessV1520Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(snapshotlessV1520Backup.entries[0].prescriptionSnapshot,undefined);
assert.deepEqual(snapshotlessV1520Backup.entries[0].exercises,normalizedSnapshotlessV1520.exercises,'JSON export preserves snapshotless v1.5.20 prescription-facing fields and results');
const snapshotlessV1520Markdown=evaluate('buildMd()');
assert.match(snapshotlessV1520Markdown,/Gym conditioning circuit[\s\S]*Planned: Exactly 1 controlled round[\s\S]*Prescription adherence: Met/);
assert.doesNotMatch(snapshotlessV1520Markdown,/Hand-release push-ups|Push Support/,'snapshotless v1.5.20 export does not inherit v1.5.21 session content');
assert.equal(evaluate(`persistEntries('Before synthetic snapshotless v1.5.20 persistence test')`),true);
const reloadedSnapshotlessV1520=JSON.parse(evaluate('JSON.stringify(loadEntries()[0])'));
assert.equal(reloadedSnapshotlessV1520.prescriptionSnapshot,undefined);
assert.deepEqual(reloadedSnapshotlessV1520.exercises,normalizedSnapshotlessV1520.exercises,'local persistence preserves snapshotless v1.5.20 circuit fields and results');

const syntheticOct17V1519Strength3Fixture=JSON.parse(evaluate(`JSON.stringify((()=>{
 const prescriptionSnapshot=frozenV1528Strength3Snapshot();
 Object.assign(prescriptionSnapshot,{
  label:'Strength 3 — Lower / Full Body and SDC',
  focus:'Lower and full-body strength followed by the capped two-round SDC circuit and trunk work.',
  targetDuration:'Approximately 60–75 minutes',targetSessionRpe:'7–8'
 });
 const pushupIndex=prescriptionSnapshot.exercises.findIndex(exercise=>exercise.id==='handReleasePushups');
 prescriptionSnapshot.exercises.splice(pushupIndex,1);
 const frontPlankIndex=prescriptionSnapshot.exercises.findIndex(exercise=>exercise.id==='plank');
 prescriptionSnapshot.exercises.splice(frontPlankIndex,0,{
  id:'gymConditioningCircuit',name:'Gym conditioning circuit',
  prescription:'Exactly 2 rounds: 30-sec farmer carry, 6 lateral step-ups each side, approximately 30-sec hard cardio, one backward sled drag, one forward sled push, then 2:30 rest',
  type:'circuit',circuitVersion:'foundation-1.4.5',targetRpe:'7–8',
  defaults:{carryLoad:'45',carrySeconds:'30',stepReps:'6',intervalSeconds:'30',restSeconds:'150'},
  modalities:['Bike','Rower','Elliptical','Short safe sprint'],
  coachingNotes:'Keep exactly two rounds. Use the Torque Fitness TANK M4 at Level 3 on the same approximately 20-yard gym lane when available, and record that equipment label in the existing sled fields. Level 3 is a resistance setting, not a weight. Do not use total circuit time to auto-progress, add a third round, extend hard-cardio duration, or increase TANK resistance.'
 });
 const byId=Object.fromEntries(prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 Object.assign(byId.romanianDeadlift,{
  coachingNotes:'Hold 155 lb for confirmation. Use chalk if available, maintain clean hinge technique, and do not progress again until 155 lb has been completed cleanly within the target effort range. No grinders.'
 });
 Object.assign(byId.squatPattern,{
  coachingNotes:'Hold the goblet-squat load and repetitions while the Romanian deadlift progresses, and preserve leg quality for the conditioning circuit.'
 });
 Object.assign(byId.singleLegStrength,{
  coachingNotes:'Use body weight for two sets of 12 each leg with a deliberate 3-second descent and 1-second pause at the bottom of every repetition. This is a tempo and quality progression only; do not add external load or extra repetitions.'
 });
 Object.assign(byId.gymConditioningCircuit,{
  prescription:'Exactly 2 rounds: 30-sec farmer carry, 6 lateral step-ups each side, approximately 30-sec hard cardio, one backward sled drag, one forward sled push, then 2:30 rest',
  targetRpe:'7–8',
  coachingNotes:'Keep exactly two rounds. Use the Torque Fitness TANK M4 at Level 3 on the same approximately 20-yard gym lane when available, and record that equipment label in the existing sled fields. Level 3 is a resistance setting, not a weight. Do not use total circuit time to auto-progress, add a third round, extend hard-cardio duration, or increase TANK resistance.'
 });
 delete byId.gymConditioningCircuit.plannedRounds;
 const plankIndex=prescriptionSnapshot.exercises.findIndex(exercise=>exercise.id==='plank');
 prescriptionSnapshot.exercises.splice(plankIndex+1,0,{
  id:'sidePlank',name:'Side plank',prescription:'3 × 55 sec each side',type:'timed',sets:3,targetRpe:'6–8',
  prescribedTimes:['0:55','0:55','0:55'],coachingNotes:'Maintain a clean hip and lumbar position and stop a set rather than extending through compensation.'
 });
 return {
  id:'synthetic-oct17-v1519-strength3',date:'2026-10-17',updatedAt:'2026-10-17T18:00:00.000Z',
  dayKey:'strengthLowerSdc',dayLabel:'Strength 3 — Lower / Full Body and SDC',sessionType:'primary',advancesPrimaryRotation:true,
  programId:PROGRAM.id,programName:PROGRAM.name,programVersion:'1.5.19',programEffectiveDate:'2026-10-14',activeRunStage:'',
  targetSessionRpe:'7–8',duration:'64',sessionRpe:'7',painDuring:'0',notes:'Invented October 17 compatibility fixture.',
  prescriptionSnapshot,
  exercises:[
   {exerciseId:'gymConditioningCircuit',name:'Gym conditioning circuit',type:'circuit',circuitVersion:'foundation-1.4.5',rounds:'2',rpe:'7',completed:true,components:${JSON.stringify(completedActiveCircuitComponents)},notes:'Invented historical two-round circuit result.'},
   {exerciseId:'sidePlank',name:'Side plank',type:'timed',sets:'3',times:'',rpe:'',completed:false,notes:'Invented planned-only side-plank record.'}
  ]
 };
})())`));
const normalizedOct17V1519=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticOct17V1519Strength3Fixture)}))`));
assert.equal(normalizedOct17V1519.programVersion,'1.5.19','the October 17 workout retains its immutable saved version');
assert.equal(normalizedOct17V1519.programEffectiveDate,'2026-10-14');
assert.deepEqual(normalizedOct17V1519.prescriptionSnapshot,syntheticOct17V1519Strength3Fixture.prescriptionSnapshot,'normalization preserves the complete invented October 17 v1.5.19 snapshot');
assert.deepEqual(normalizedOct17V1519.exercises,syntheticOct17V1519Strength3Fixture.exercises,'normalization preserves the invented two-round circuit and planned-only side plank');
const oct17V1519Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedOct17V1519)}))`));
const oct17V1519ById=Object.fromEntries(oct17V1519Definition.exercises.map(exercise=>[exercise.id,exercise]));
const oct17V1519Results=Object.fromEntries(normalizedOct17V1519.exercises.map(exercise=>[exercise.exerciseId,exercise]));
assert.equal(oct17V1519Definition.focus,'Lower and full-body strength followed by the capped two-round SDC circuit and trunk work.');
assert.equal(oct17V1519Definition.targetDuration,'Approximately 60–75 minutes');
assert.equal(oct17V1519Definition.targetSessionRpe,'7–8');
assert.equal(oct17V1519ById.gymConditioningCircuit.prescription,'Exactly 2 rounds: 30-sec farmer carry, 6 lateral step-ups each side, approximately 30-sec hard cardio, one backward sled drag, one forward sled push, then 2:30 rest');
assert.equal(oct17V1519ById.gymConditioningCircuit.circuitVersion,'foundation-1.4.5');
assert.equal(oct17V1519ById.gymConditioningCircuit.plannedRounds,undefined,'the historical snapshot keeps its original v1.5.19 shape');
assert.equal(oct17V1519ById.gymConditioningCircuit.targetRpe,'7–8');
assert.equal(oct17V1519ById.sidePlank.prescription,'3 × 55 sec each side');
assert.deepEqual(oct17V1519ById.sidePlank.prescribedTimes,['0:55','0:55','0:55']);
assert.equal(oct17V1519ById.handReleasePushups,undefined,'the v1.5.19 snapshot does not inherit the new Strength 3 HRPU');
assert.equal(evaluate(`circuitTemplate(${JSON.stringify(oct17V1519ById.gymConditioningCircuit)}).plannedRounds`),2,'the saved exact-two-round prescription restores its historical round target without changing the template');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(oct17V1519ById.gymConditioningCircuit)},${JSON.stringify(oct17V1519Results.gymConditioningCircuit)})`),'met','the October 17 two-round result still meets its saved v1.5.19 prescription');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(oct17V1519ById.sidePlank)},${JSON.stringify(oct17V1519Results.sidePlank)})`),'not_assessable','the planned-but-uncompleted October 17 side plank remains not assessable rather than failed');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(snapshotBackedV1520ById.gymConditioningCircuit)},${JSON.stringify(oct17V1519Results.gymConditioningCircuit)})`),'modified','the historical two-round result differs only when deliberately compared with the later v1.5.20 one-round rule');
const editedOct17V1519=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedOct17V1519)},notes:'Invented edited October 17 note.'}))`));
assert.deepEqual(editedOct17V1519.prescriptionSnapshot,syntheticOct17V1519Strength3Fixture.prescriptionSnapshot,'editing preserves the October 17 v1.5.19 snapshot');
assert.deepEqual(editedOct17V1519.exercises,syntheticOct17V1519Strength3Fixture.exercises,'editing preserves the historical two-round circuit and planned-only side plank');
const importedOct17V1519=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticOct17V1519Strength3Fixture))})))`));
assert.deepEqual(importedOct17V1519.prescriptionSnapshot,syntheticOct17V1519Strength3Fixture.prescriptionSnapshot,'JSON import preserves the October 17 v1.5.19 snapshot');
assert.deepEqual(importedOct17V1519.exercises,syntheticOct17V1519Strength3Fixture.exercises,'JSON import preserves the October 17 v1.5.19 results');
elements.exportFrom.value='2026-10-17';
elements.exportTo.value='2026-10-17';
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticOct17V1519Strength3Fixture)})]`);
const oct17V1519Markdown=evaluate('buildMd()');
assert.match(oct17V1519Markdown,/\*\*Program:\*\* AFT Foundation Block 1 · version 1\.5\.33/,'the export header uses the current public-app version');
assert.match(oct17V1519Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.19/,'the October 17 session retains its immutable saved version');
assert.match(oct17V1519Markdown,/Gym conditioning circuit[\s\S]*Planned: Exactly 2 rounds[\s\S]*target RPE 7–8[\s\S]*Prescription adherence: Met/);
assert.match(oct17V1519Markdown,/Side plank[\s\S]*Planned: 3 × 55 sec each side[\s\S]*Status: Not marked complete[\s\S]*Prescription adherence: Not assessable[\s\S]*Completed result: 3 sets/);
assert.doesNotMatch(oct17V1519Markdown,/Planned: Exactly 1 controlled round|low-dose maintenance exposure/,'the October 17 export never substitutes v1.5.20 circuit guidance');
const oct17V1519Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(oct17V1519Backup.version,11);
assert.equal(oct17V1519Backup.currentProgram.version,'1.5.33');
assert.deepEqual(oct17V1519Backup.entries[0].prescriptionSnapshot,syntheticOct17V1519Strength3Fixture.prescriptionSnapshot,'JSON backup preserves the complete October 17 snapshot');
assert.deepEqual(oct17V1519Backup.entries[0].exercises,syntheticOct17V1519Strength3Fixture.exercises,'JSON backup preserves the October 17 circuit and uncompleted side plank');
const oct17V1519Csv=evaluate('buildCsv()');
assert.match(oct17V1519Csv,/"1\.5\.19"/);
assert.match(oct17V1519Csv,/"Exactly 2 rounds: 30-sec farmer carry/);
assert.match(oct17V1519Csv,/"3 × 55 sec each side"/);
assert.equal(evaluate(`persistEntries('Before synthetic October 17 v1.5.19 persistence test')`),true);
const reloadedOct17V1519=JSON.parse(evaluate('JSON.stringify(loadEntries()[0])'));
assert.deepEqual(reloadedOct17V1519.prescriptionSnapshot,syntheticOct17V1519Strength3Fixture.prescriptionSnapshot,'local persistence preserves the October 17 v1.5.19 snapshot');
assert.deepEqual(reloadedOct17V1519.exercises,syntheticOct17V1519Strength3Fixture.exercises,'local persistence preserves the two-round circuit and planned-only side plank');
assert.equal(evaluate(`nextWorkoutDay([normalizeEntry(${JSON.stringify(syntheticOct17V1519Strength3Fixture)})])`),'strengthUpperAft','the saved primary Strength 3 entry still wraps to Strength 1');

const snapshotlessOct17V1519Fixture={
 id:'synthetic-snapshotless-oct17-v1519-strength3',date:'2026-10-17',updatedAt:'2026-10-17T19:00:00.000Z',
 dayKey:'strengthLowerSdc',dayLabel:'Strength 3 — Lower / Full Body and SDC',sessionType:'primary',advancesPrimaryRotation:true,
 programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.19',programEffectiveDate:'2026-10-14',
 targetSessionRpe:'7–8',duration:'62',sessionRpe:'7',notes:'Invented snapshotless October 17 compatibility fixture.',
 exercises:[
  {exerciseId:'romanianDeadlift',name:'Romanian deadlift',prescription:'155 lb total for 2 × 8',type:'weighted',unit:'lb',sets:'2',targetLoad:155,targetLoadVariation:'Barbell',targetRpe:'6–8',variations:['Barbell','Dumbbells','Smith machine'],defaultVariation:'Barbell',barWeights:{'Barbell':45,'Smith machine':20},coachingNotes:'Invented saved v1.5.19 grip guidance.',variation:'Barbell',load:'55',loadMode:'platesPerSide',barWeight:'45',reps:'8, 8',rpe:'7',completed:true},
  {exerciseId:'gymConditioningCircuit',name:'Gym conditioning circuit',prescription:'Exactly 2 rounds: 30-sec farmer carry, 6 lateral step-ups each side, approximately 30-sec hard cardio, one backward sled drag, one forward sled push, then 2:30 rest',type:'circuit',circuitVersion:'foundation-1.4.5',targetRpe:'7–8',defaults:{carryLoad:'45',carrySeconds:'30',stepReps:'6',intervalSeconds:'30',restSeconds:'150'},modalities:['Bike','Rower','Elliptical','Short safe sprint'],coachingNotes:'Invented saved v1.5.19 two-round circuit guidance.',rounds:'2',rpe:'7',completed:true,components:completedActiveCircuitComponents},
  {exerciseId:'sidePlank',name:'Side plank',prescription:'3 × 55 sec each side',type:'timed',sets:'3',targetRpe:'6–8',prescribedTimes:['0:55','0:55','0:55'],coachingNotes:'Invented saved v1.5.19 side-plank guidance.',times:'',rpe:'',completed:false}
 ]
};
const normalizedSnapshotlessOct17V1519=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(snapshotlessOct17V1519Fixture)}))`));
assert.equal(normalizedSnapshotlessOct17V1519.prescriptionSnapshot,undefined,'the snapshotless compatibility path remains snapshotless');
const snapshotlessOct17V1519Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedSnapshotlessOct17V1519)}))`));
const snapshotlessOct17V1519ById=Object.fromEntries(snapshotlessOct17V1519Definition.exercises.map(exercise=>[exercise.id,exercise]));
const snapshotlessOct17V1519Results=Object.fromEntries(normalizedSnapshotlessOct17V1519.exercises.map(exercise=>[exercise.exerciseId,exercise]));
assert.equal(snapshotlessOct17V1519Definition.focus,'Historical workout using its saved exercise list.','snapshotless history does not inherit the active v1.5.21 focus');
assert.equal(snapshotlessOct17V1519Definition.targetDuration,undefined,'snapshotless history does not inherit the active v1.5.21 duration');
assert.equal(snapshotlessOct17V1519Definition.targetSessionRpe,'7–8');
assert.equal(snapshotlessOct17V1519ById.romanianDeadlift.coachingNotes,'Invented saved v1.5.19 grip guidance.','snapshotless history does not inherit later active strap guidance');
assert.equal(snapshotlessOct17V1519ById.handReleasePushups,undefined,'snapshotless v1.5.19 history does not inherit the active v1.5.21 support exposure');
assert.equal(snapshotlessOct17V1519ById.gymConditioningCircuit.prescription,'Exactly 2 rounds: 30-sec farmer carry, 6 lateral step-ups each side, approximately 30-sec hard cardio, one backward sled drag, one forward sled push, then 2:30 rest');
assert.equal(snapshotlessOct17V1519ById.gymConditioningCircuit.plannedRounds,undefined);
assert.equal(evaluate(`circuitTemplate(${JSON.stringify(snapshotlessOct17V1519ById.gymConditioningCircuit)}).plannedRounds`),2,'snapshotless exact-two-round history recovers its saved round target');
assert.equal(snapshotlessOct17V1519ById.sidePlank.prescription,'3 × 55 sec each side','snapshotless history retains the removed active exercise from saved fields');
assert.deepEqual(snapshotlessOct17V1519ById.sidePlank.prescribedTimes,['0:55','0:55','0:55']);
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(snapshotlessOct17V1519ById.gymConditioningCircuit)},${JSON.stringify(snapshotlessOct17V1519Results.gymConditioningCircuit)})`),'met','the snapshotless historical two-round circuit remains met');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(snapshotlessOct17V1519ById.sidePlank)},${JSON.stringify(snapshotlessOct17V1519Results.sidePlank)})`),'not_assessable','the snapshotless planned-but-uncompleted side plank remains not assessable');
const importedSnapshotlessOct17V1519=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(snapshotlessOct17V1519Fixture))})))`));
assert.deepEqual(importedSnapshotlessOct17V1519.exercises,normalizedSnapshotlessOct17V1519.exercises,'JSON import preserves snapshotless v1.5.19 circuit and side-plank fields');
const editedSnapshotlessOct17V1519=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedSnapshotlessOct17V1519)},notes:'Invented snapshotless October 17 edit.'}))`));
assert.deepEqual(editedSnapshotlessOct17V1519.exercises,normalizedSnapshotlessOct17V1519.exercises,'editing preserves snapshotless v1.5.19 circuit and side-plank fields');
elements.exportFrom.value='2026-10-17';
elements.exportTo.value='2026-10-17';
evaluate(`entries=[normalizeEntry(${JSON.stringify(snapshotlessOct17V1519Fixture)})]`);
const snapshotlessOct17V1519Markdown=evaluate('buildMd()');
assert.match(snapshotlessOct17V1519Markdown,/Gym conditioning circuit[\s\S]*Planned: Exactly 2 rounds[\s\S]*Prescription adherence: Met/);
assert.match(snapshotlessOct17V1519Markdown,/Side plank[\s\S]*Planned: 3 × 55 sec each side[\s\S]*Prescription adherence: Not assessable/);
assert.doesNotMatch(snapshotlessOct17V1519Markdown,/Planned: Exactly 1 controlled round|Use chalk first|low-dose maintenance exposure/,'snapshotless export does not inherit v1.5.20 guidance');
const snapshotlessOct17V1519Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.deepEqual(snapshotlessOct17V1519Backup.entries[0].exercises,normalizedSnapshotlessOct17V1519.exercises,'JSON backup preserves snapshotless v1.5.19 circuit and side-plank fields');
assert.equal(evaluate(`persistEntries('Before synthetic snapshotless October 17 persistence test')`),true);
assert.deepEqual(JSON.parse(evaluate('JSON.stringify(loadEntries()[0].exercises)')),normalizedSnapshotlessOct17V1519.exercises,'local persistence preserves snapshotless v1.5.19 circuit and side-plank fields');

const snapshotlessV1516Strength1Fixture={
 id:'synthetic-snapshotless-v1516-strength1',date:'2000-01-16',updatedAt:'2000-01-16T18:00:00.000Z',
 dayKey:'strengthUpperAft',dayLabel:'Strength 1 — Upper Body and AFT Calisthenics',sessionType:'primary',advancesPrimaryRotation:true,
 programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.16',programEffectiveDate:'2000-01-16',
 exercises:[
  {exerciseId:'handReleasePushups',name:'Hand-release push-ups',prescription:'5 × 12',type:'body',sets:'5',targetRpe:'6–8',reps:'12, 12, 12, 12, 12',rpe:'7',completed:true,notes:'Invented snapshotless compatibility result.'},
  {exerciseId:'overheadPress',name:'Seated dumbbell overhead press',prescription:'30 lb per hand for 3 × 8',type:'weighted',unit:'lb per hand',sets:'3',targetRpe:'7–8',variation:'Seated dumbbell press',load:'30',reps:'8, 8, 8',rpe:'7',completed:true}
 ]
};
const snapshotlessV1516Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(snapshotlessV1516Strength1Fixture)}))`));
const snapshotlessV1516Pushups=snapshotlessV1516Definition.exercises.find(exercise=>exercise.id==='handReleasePushups');
const snapshotlessV1516Press=snapshotlessV1516Definition.exercises.find(exercise=>exercise.id==='overheadPress');
assert.equal(snapshotlessV1516Pushups.prescription,'5 × 12','snapshotless history reconstructs its saved prescription');
assert.equal(snapshotlessV1516Pushups.targetRpe,'6–8','snapshotless history reconstructs its saved effort target');
assert.equal(snapshotlessV1516Pushups.prescribedReps,undefined,'snapshotless history does not inherit active exact per-set targets');
assert.equal(snapshotlessV1516Pushups.coachingNotes,undefined,'snapshotless history does not inherit active coaching notes');
assert.equal(snapshotlessV1516Pushups.adherenceTarget,undefined,'snapshotless history does not inherit other active adherence metadata');
['completed','sets','reps','rpe','notes'].forEach(field=>assert.equal(snapshotlessV1516Pushups[field],undefined,`snapshotless definition reconstruction excludes result-only ${field}`));
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(snapshotlessV1516Pushups)},${JSON.stringify(snapshotlessV1516Strength1Fixture.exercises[0])})`),'met','the invented snapshotless five-by-twelve result is assessed against its saved prescription');
assert.deepEqual(snapshotlessV1516Press.variations,['Seated dumbbell press','Standing dumbbell press','Machine shoulder press'],'snapshotless history still receives current logging-only variation choices');
assert.equal(snapshotlessV1516Press.defaultVariation,'Seated dumbbell press');
assert.equal(snapshotlessV1516Press.targetLoad,undefined,'logging-option fallback does not import the active load target');
assert.equal(snapshotlessV1516Press.coachingNotes,undefined,'logging-option fallback does not import active coaching notes');
['completed','sets','reps','rpe','load','variation'].forEach(field=>assert.equal(snapshotlessV1516Press[field],undefined,`snapshotless definition reconstruction excludes result-only ${field}`));
const syntheticOct13V1518Strength1Fixture=JSON.parse(evaluate(`JSON.stringify((()=>{
 const prescriptionSnapshot=frozenV1528Strength1Snapshot();
 const byId=Object.fromEntries(prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 Object.assign(byId.handReleasePushups,{
  prescription:'Set 1: 15 continuous reps; Sets 2–5: 10 reps',sets:5,prescribedReps:[15,10,10,10,10],targetRpe:'Set 1 ≤8; sets 2–5 6–7',
  coachingNotes:'Use controlled, test-standard repetitions. Complete set 1 without an in-set rest and stop at 15; stop the set rather than pausing to finish, grinding, or reaching technical failure. Rest 3 minutes after set 1, then rest 90–120 seconds between sets 2–5. Do not add a maximal set, extra repetitions, or a skill microdose. Future progression applies only to set 1 and remains coach-directed after a clean response at no more than RPE 8.'
 });
 Object.assign(byId.verticalPull,{
  prescription:'Next smallest increment above 176 lb on the same seated machine (approximately 187 lb displayed if it uses 11-lb increments) for 3 × 8–10',sets:3,targetRpe:'6–8',
  coachingNotes:'Use the next smallest machine increment above 176 lb only on the same seated machine and setup. Approximately 187 lb is guidance for an 11-lb stack increment, not a universal target for a different cable or pulley setup. Cap every set at 10 repetitions.'
 });
 return {
  id:'synthetic-oct13-v1518-strength1',date:'2026-10-13',updatedAt:'2026-10-13T18:00:00.000Z',
  dayKey:'strengthUpperAft',dayLabel:SESSIONS.strengthUpperAft.label,sessionType:'primary',advancesPrimaryRotation:true,
  programId:PROGRAM.id,programName:PROGRAM.name,programVersion:'1.5.18',programEffectiveDate:'2026-10-09',activeRunStage:'',
  targetSessionRpe:'6–7',duration:'60',sessionRpe:'7',painDuring:'0',notes:'Invented October 13 compatibility fixture.',
  prescriptionSnapshot,
  exercises:[
   {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'5',reps:'15, 10, 10, 10, 10',rpe:'7',completed:true,notes:'Invented historical push-up result.'},
   {exerciseId:'verticalPull',name:'Lat pulldown',type:'weighted',unit:'lb',variation:'Seated lat pulldown',variationId:'seatedLatPulldown',load:'191',sets:'3',reps:'8, 9, 10',rpe:'7',completed:true,notes:'Invented historical same-machine result.'},
   {exerciseId:'lateralRaise',name:'Cable lateral raise',type:'weighted',unit:'lb per hand',variation:'Dumbbell lateral raise',variationId:'dumbbellLateralRaise',load:'14',sets:'2',reps:'12, 12',rpe:'7',completed:true,notes:'Invented historical equipment-substitution result.'}
  ]
 };
})())`));
const normalizedOct13V1518=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticOct13V1518Strength1Fixture)}))`));
assert.equal(normalizedOct13V1518.programVersion,'1.5.18');
assert.equal(normalizedOct13V1518.programEffectiveDate,'2026-10-09');
assert.equal(normalizedOct13V1518.activeRunStage,'');
assert.deepEqual(normalizedOct13V1518.prescriptionSnapshot,syntheticOct13V1518Strength1Fixture.prescriptionSnapshot,'normalization preserves the complete invented October 13 v1.5.18 snapshot');
assert.deepEqual(normalizedOct13V1518.exercises,syntheticOct13V1518Strength1Fixture.exercises,'normalization preserves every invented October 13 result');
const oct13V1518Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedOct13V1518)}))`));
const oct13V1518ById=Object.fromEntries(oct13V1518Definition.exercises.map(exercise=>[exercise.id,exercise]));
const oct13V1518Results=Object.fromEntries(normalizedOct13V1518.exercises.map(exercise=>[exercise.exerciseId,exercise]));
assert.equal(oct13V1518ById.handReleasePushups.prescription,'Set 1: 15 continuous reps; Sets 2–5: 10 reps');
assert.deepEqual(oct13V1518ById.handReleasePushups.prescribedReps,[15,10,10,10,10]);
assert.equal(oct13V1518ById.handReleasePushups.targetRpe,'Set 1 ≤8; sets 2–5 6–7');
assert.match(oct13V1518ById.handReleasePushups.coachingNotes,/stop at 15/);
assert.equal(oct13V1518ById.verticalPull.prescription,'Next smallest increment above 176 lb on the same seated machine (approximately 187 lb displayed if it uses 11-lb increments) for 3 × 8–10');
assert.match(oct13V1518ById.verticalPull.coachingNotes,/above 176 lb.*187 lb.*Cap every set at 10 repetitions/);
assert.equal(oct13V1518ById.lateralRaise.prescription,'Next smallest comparable increment above 33 lb displayed per side on the same pain-free cable setup (approximately 44 lb if applicable) for 2 × 12–15','the October 13 snapshot retains the active v1.5.18 cable prescription');
assert.equal(oct13V1518Results.lateralRaise.variation,'Dumbbell lateral raise','the invented October 13 result retains its non-comparable equipment substitution');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(oct13V1518ById.handReleasePushups)},${JSON.stringify(oct13V1518Results.handReleasePushups)})`),'met','the historical exact repetitions meet the saved v1.5.18 target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Pushups},${JSON.stringify(oct13V1518Results.handReleasePushups)})`),'below_target','the historical 15-repetition first set is below the new active 20-repetition target only when deliberately compared across versions');

const snapshotlessOct13V1518Fixture={
 id:'synthetic-snapshotless-oct13-v1518-strength1',date:'2026-10-13',updatedAt:'2026-10-13T19:00:00.000Z',
 dayKey:'strengthUpperAft',dayLabel:'Strength 1 — Upper Body and AFT Calisthenics',sessionType:'primary',advancesPrimaryRotation:true,
 programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.18',programEffectiveDate:'2026-10-09',activeRunStage:'',
 exercises:[{
  exerciseId:'handReleasePushups',name:'Hand-release push-ups',prescription:'Set 1: 15 continuous reps; Sets 2–5: 10 reps',type:'body',sets:'5',
  prescribedReps:[15,10,10,10,10],targetRpe:'Set 1 ≤8; sets 2–5 6–7',coachingNotes:'Invented saved v1.5.18 guidance ending at 15.',
  reps:'15, 10, 10, 10, 10',rpe:'7',completed:true,notes:'Invented snapshotless exact-repetition result.'
 }]
};
const normalizedSnapshotlessOct13V1518=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(snapshotlessOct13V1518Fixture)}))`));
const snapshotlessOct13V1518Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedSnapshotlessOct13V1518)}))`));
const snapshotlessOct13V1518Pushups=snapshotlessOct13V1518Definition.exercises.find(exercise=>exercise.id==='handReleasePushups');
assert.equal(snapshotlessOct13V1518Pushups.prescription,'Set 1: 15 continuous reps; Sets 2–5: 10 reps');
assert.deepEqual(snapshotlessOct13V1518Pushups.prescribedReps,[15,10,10,10,10],'snapshotless v1.5.18 history retains its saved exact repetition array');
assert.equal(snapshotlessOct13V1518Pushups.targetRpe,'Set 1 ≤8; sets 2–5 6–7');
assert.equal(snapshotlessOct13V1518Pushups.coachingNotes,'Invented saved v1.5.18 guidance ending at 15.','snapshotless history does not inherit active v1.5.19 coaching guidance');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(snapshotlessOct13V1518Pushups)},${JSON.stringify(normalizedSnapshotlessOct13V1518.exercises[0])})`),'met');
const importedSnapshotlessOct13V1518=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(snapshotlessOct13V1518Fixture))})))`));
assert.deepEqual(importedSnapshotlessOct13V1518.exercises,normalizedSnapshotlessOct13V1518.exercises,'JSON import preserves the invented snapshotless v1.5.18 exact-repetition record');
const editedSnapshotlessOct13V1518=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedSnapshotlessOct13V1518)},notes:'Invented snapshotless edit-path note.'}))`));
assert.deepEqual(editedSnapshotlessOct13V1518.exercises,normalizedSnapshotlessOct13V1518.exercises,'editing preserves the invented snapshotless v1.5.18 exact-repetition record');
elements.exportFrom.value='2026-10-13';
elements.exportTo.value='2026-10-13';
evaluate(`entries=[normalizeEntry(${JSON.stringify(snapshotlessOct13V1518Fixture)})]`);
const snapshotlessOct13V1518Markdown=evaluate('buildMd()');
assert.match(snapshotlessOct13V1518Markdown,/Hand-release push-ups[\s\S]*Planned: Set 1: 15 continuous reps; Sets 2–5: 10 reps/);
assert.doesNotMatch(snapshotlessOct13V1518Markdown,/Planned: Set 1: 17 continuous reps/,'snapshotless export does not inherit the active v1.5.19 repetition target');
const snapshotlessOct13V1518Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.deepEqual(snapshotlessOct13V1518Backup.entries[0].exercises,normalizedSnapshotlessOct13V1518.exercises,'JSON backup preserves the invented snapshotless v1.5.18 exact-repetition record');
assert.match(evaluate('buildCsv()'),/"Set 1: 15 continuous reps; Sets 2–5: 10 reps"/);
assert.equal(evaluate(`persistEntries('Before synthetic snapshotless October 13 persistence test')`),true);
assert.deepEqual(JSON.parse(evaluate('JSON.stringify(loadEntries()[0].exercises)')),normalizedSnapshotlessOct13V1518.exercises,'local persistence preserves the invented snapshotless v1.5.18 exact-repetition record');

const editedOct13V1518=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedOct13V1518)},notes:'Invented edited October 13 note.'}))`));
assert.deepEqual(editedOct13V1518.prescriptionSnapshot,syntheticOct13V1518Strength1Fixture.prescriptionSnapshot,'editing preserves the October 13 v1.5.18 snapshot');
assert.deepEqual(editedOct13V1518.exercises,syntheticOct13V1518Strength1Fixture.exercises,'editing preserves every invented October 13 result');
const importedOct13V1518=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticOct13V1518Strength1Fixture))})))`));
assert.deepEqual(importedOct13V1518.prescriptionSnapshot,syntheticOct13V1518Strength1Fixture.prescriptionSnapshot,'JSON import preserves the October 13 v1.5.18 snapshot');
assert.deepEqual(importedOct13V1518.exercises,syntheticOct13V1518Strength1Fixture.exercises,'JSON import preserves every invented October 13 result');
elements.exportFrom.value='2026-10-13';
elements.exportTo.value='2026-10-13';
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticOct13V1518Strength1Fixture)})]`);
const oct13V1518Markdown=evaluate('buildMd()');
assert.match(oct13V1518Markdown,/\*\*Program:\*\* AFT Foundation Block 1 · version 1\.5\.33/,'the export header uses the current public-app version');
assert.match(oct13V1518Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.18/,'the October 13 session retains its immutable saved version');
assert.match(oct13V1518Markdown,/Hand-release push-ups[\s\S]*Planned: Set 1: 15 continuous reps; Sets 2–5: 10 reps/);
assert.match(oct13V1518Markdown,/Lat pulldown[\s\S]*Planned: Next smallest increment above 176 lb[\s\S]*approximately 187 lb/);
assert.match(oct13V1518Markdown,/Cable lateral raise[\s\S]*Planned: Next smallest comparable increment above 33 lb[\s\S]*Completed result: Dumbbell lateral raise/);
assert.doesNotMatch(oct13V1518Markdown,/Planned: Set 1: 17 continuous reps|Planned: Next smallest increment above 187 lb/,'the October 13 export never substitutes v1.5.19 targets');
const oct13V1518Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(oct13V1518Backup.version,11);
assert.equal(oct13V1518Backup.currentProgram.version,'1.5.33');
assert.deepEqual(oct13V1518Backup.entries[0].prescriptionSnapshot,syntheticOct13V1518Strength1Fixture.prescriptionSnapshot,'JSON backup preserves the complete October 13 snapshot');
assert.deepEqual(oct13V1518Backup.entries[0].exercises,syntheticOct13V1518Strength1Fixture.exercises,'JSON backup preserves every invented October 13 result');
const oct13V1518Csv=evaluate('buildCsv()');
assert.match(oct13V1518Csv,/"1\.5\.18"/);
assert.match(oct13V1518Csv,/"Set 1: 15 continuous reps; Sets 2–5: 10 reps"/);
assert.match(oct13V1518Csv,/"Next smallest increment above 176 lb on the same seated machine \(approximately 187 lb displayed if it uses 11-lb increments\) for 3 × 8–10"/);
assert.equal(evaluate(`persistEntries('Before synthetic October 13 persistence test')`),true);
const reloadedOct13V1518=JSON.parse(evaluate('JSON.stringify(loadEntries()[0])'));
assert.deepEqual(reloadedOct13V1518.prescriptionSnapshot,syntheticOct13V1518Strength1Fixture.prescriptionSnapshot,'local persistence preserves the October 13 v1.5.18 snapshot');
assert.deepEqual(reloadedOct13V1518.exercises,syntheticOct13V1518Strength1Fixture.exercises,'local persistence preserves every invented October 13 result');
assert.equal(evaluate(`nextWorkoutDay([normalizeEntry(${JSON.stringify(syntheticOct13V1518Strength1Fixture)})])`),'strengthHeavyCarry','the saved primary Strength 1 entry still advances to Strength 2');

const syntheticOct8V1517Strength3Fixture=JSON.parse(evaluate(`JSON.stringify((()=>{
 const prescriptionSnapshot=clone(${JSON.stringify(syntheticOct17V1519Strength3Fixture.prescriptionSnapshot)});
 const byId=Object.fromEntries(prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 Object.assign(byId.sidePlank,{
  prescription:'3 × 50 sec each side',sets:3,targetRpe:'6–8',prescribedTimes:['0:50','0:50','0:50'],
  coachingNotes:'Maintain a clean position and stop a set rather than extending through lumbar or hip-position compensation.'
 });
 Object.assign(byId.hammerCurl,{
  prescription:'25 lb per hand for 2 × 15',sets:2,targetLoad:25,targetLoadVariation:'Dumbbell hammer curl',targetRpe:'7–9',
  coachingNotes:'Use 25 lb per hand for two controlled sets of 15. Progress repetitions at the confirmed working load and do not increase load yet.'
 });
 return {
  id:'synthetic-oct8-v1517-strength3',date:'2026-10-08',updatedAt:'2026-10-08T18:00:00.000Z',
  dayKey:'strengthLowerSdc',dayLabel:SESSIONS.strengthLowerSdc.label,sessionType:'primary',advancesPrimaryRotation:true,
  programId:PROGRAM.id,programName:PROGRAM.name,programVersion:'1.5.17',programEffectiveDate:'2026-10-07',activeRunStage:'',
  targetSessionRpe:'7–8',duration:'61',sessionRpe:'7',painDuring:'0',notes:'Invented October 8 compatibility fixture.',
  prescriptionSnapshot,
  exercises:[
   {exerciseId:'sidePlank',name:'Side plank',type:'timed',sets:'3',times:'50, 50, 50',rpe:'6',completed:true,notes:'Invented historical side-plank result.'},
   {exerciseId:'hammerCurl',name:'Hammer curl',type:'weighted',unit:'lb per hand',variation:'Dumbbell hammer curl',variationId:'dumbbellHammerCurl',load:'25',sets:'2',reps:'15, 15',rpe:'7',completed:true,notes:'Invented historical hammer-curl result.'}
  ]
 };
})())`));
const normalizedOct8V1517=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticOct8V1517Strength3Fixture)}))`));
assert.equal(normalizedOct8V1517.programVersion,'1.5.17','the October 8 workout retains its immutable saved version');
assert.equal(normalizedOct8V1517.programEffectiveDate,'2026-10-07');
assert.equal(normalizedOct8V1517.activeRunStage,'');
assert.deepEqual(normalizedOct8V1517.prescriptionSnapshot,syntheticOct8V1517Strength3Fixture.prescriptionSnapshot,'normalization preserves the complete invented October 8 snapshot');
assert.deepEqual(normalizedOct8V1517.exercises,syntheticOct8V1517Strength3Fixture.exercises,'normalization preserves every invented October 8 result');
const oct8V1517Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedOct8V1517)}))`));
const oct8V1517ById=Object.fromEntries(oct8V1517Definition.exercises.map(exercise=>[exercise.id,exercise]));
assert.equal(oct8V1517ById.sidePlank.prescription,'3 × 50 sec each side');
assert.deepEqual(oct8V1517ById.sidePlank.prescribedTimes,['0:50','0:50','0:50']);
assert.match(oct8V1517ById.sidePlank.coachingNotes,/lumbar or hip-position compensation/);
assert.equal(oct8V1517ById.hammerCurl.prescription,'25 lb per hand for 2 × 15');
assert.equal(oct8V1517ById.hammerCurl.targetLoad,25);
assert.equal(oct8V1517ById.hammerCurl.targetLoadVariation,'Dumbbell hammer curl');
assert.match(oct8V1517ById.hammerCurl.coachingNotes,/do not increase load yet/);
const oct8V1517Results=Object.fromEntries(normalizedOct8V1517.exercises.map(exercise=>[exercise.exerciseId,exercise]));
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(oct8V1517ById.sidePlank)},${JSON.stringify(oct8V1517Results.sidePlank)})`),'met','the invented historical side-plank result is assessed against its saved v1.5.17 snapshot');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(oct8V1517ById.hammerCurl)},${JSON.stringify(oct8V1517Results.hammerCurl)})`),'met','the invented historical hammer-curl result is assessed against its saved v1.5.17 snapshot');
assert.equal(evaluate(`SESSIONS.strengthLowerSdc.exercises.some(exercise=>exercise.id==='sidePlank')`),false,'the historical October 8 side plank remains assessable without returning to the active exercise list');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3HammerCurl},${JSON.stringify(oct8V1517Results.hammerCurl)})`),'modified','the immutable 25-lb hammer-curl result is modified only against the new active target');
const editedOct8V1517=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedOct8V1517)},notes:'Invented edited October 8 note.'}))`));
assert.deepEqual(editedOct8V1517.prescriptionSnapshot,syntheticOct8V1517Strength3Fixture.prescriptionSnapshot,'editing preserves the October 8 v1.5.17 snapshot');
assert.deepEqual(editedOct8V1517.exercises,syntheticOct8V1517Strength3Fixture.exercises,'editing preserves every invented October 8 result');
const importedOct8V1517=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticOct8V1517Strength3Fixture))})))`));
assert.deepEqual(importedOct8V1517.prescriptionSnapshot,syntheticOct8V1517Strength3Fixture.prescriptionSnapshot,'JSON import preserves the October 8 v1.5.17 snapshot');
assert.deepEqual(importedOct8V1517.exercises,syntheticOct8V1517Strength3Fixture.exercises,'JSON import preserves every invented October 8 result');
elements.exportFrom.value='2026-10-08';
elements.exportTo.value='2026-10-08';
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticOct8V1517Strength3Fixture)})]`);
const oct8V1517Markdown=evaluate('buildMd()');
assert.match(oct8V1517Markdown,/\*\*Program:\*\* AFT Foundation Block 1 · version 1\.5\.33/,'the export header uses the current public-app version');
assert.match(oct8V1517Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.17/,'the October 8 session retains its immutable saved version');
assert.match(oct8V1517Markdown,/Side plank[\s\S]*Planned: 3 × 50 sec each side/);
assert.match(oct8V1517Markdown,/Hammer curl[\s\S]*Planned: 25 lb per hand for 2 × 15/);
assert.doesNotMatch(oct8V1517Markdown,/Planned: 3 × 55 sec each side|expected 30 lb per hand/,'the October 8 export never substitutes v1.5.18 targets');
const oct8V1517Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(oct8V1517Backup.version,11);
assert.equal(oct8V1517Backup.currentProgram.version,'1.5.33');
assert.deepEqual(oct8V1517Backup.entries[0].prescriptionSnapshot,syntheticOct8V1517Strength3Fixture.prescriptionSnapshot,'JSON backup preserves the complete October 8 snapshot');
assert.deepEqual(oct8V1517Backup.entries[0].exercises,syntheticOct8V1517Strength3Fixture.exercises,'JSON backup preserves every invented October 8 result');
const oct8V1517Csv=evaluate('buildCsv()');
assert.match(oct8V1517Csv,/"1\.5\.17"/);
assert.match(oct8V1517Csv,/"3 × 50 sec each side"/);
assert.match(oct8V1517Csv,/"25 lb per hand for 2 × 15"/);
assert.equal(evaluate(`persistEntries('Before synthetic October 8 persistence test')`),true);
const reloadedOct8V1517=JSON.parse(evaluate('JSON.stringify(loadEntries()[0])'));
assert.deepEqual(reloadedOct8V1517.prescriptionSnapshot,syntheticOct8V1517Strength3Fixture.prescriptionSnapshot,'local persistence preserves the October 8 v1.5.17 snapshot');
assert.deepEqual(reloadedOct8V1517.exercises,syntheticOct8V1517Strength3Fixture.exercises,'local persistence preserves every invented October 8 result');
assert.equal(evaluate(`nextWorkoutDay([normalizeEntry(${JSON.stringify(syntheticOct8V1517Strength3Fixture)})])`),'strengthUpperAft','the saved primary Strength 3 entry still wraps to Strength 1');

const syntheticOct6V1516Strength2Fixture=JSON.parse(evaluate(`JSON.stringify((()=>{
 const prescriptionSnapshot=frozenV1522Strength2Snapshot();
 const byId=Object.fromEntries(prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 Object.assign(byId.handReleasePushups,{
  prescription:'4 × 10',sets:4,targetRpe:'5–7',
  coachingNotes:'Use four equal, technically clean, submaximal sets of 10 and stop before failure. This remains the lower-volume second weekly hand-release push-up exposure.'
 });
 delete byId.handReleasePushups.prescribedReps;
 byId.loadedCarry.coachingNotes='Aim for approximately 40 yd per trip. Keep the current load and do not progress it while Strength 3 includes the SDC circuit.';
 return {
 id:'synthetic-oct6-v1516-strength2',date:'2026-10-06',updatedAt:'2026-10-06T18:00:00.000Z',
 dayKey:'strengthHeavyCarry',dayLabel:SESSIONS.strengthHeavyCarry.label,sessionType:'primary',advancesPrimaryRotation:true,
 programId:PROGRAM.id,programName:PROGRAM.name,programVersion:'1.5.16',programEffectiveDate:'2026-10-05',activeRunStage:'',
 targetSessionRpe:'6–8',duration:'64',sessionRpe:'7',painDuring:'0',notes:'Invented October 6 compatibility fixture.',
 prescriptionSnapshot,
 exercises:[
  {exerciseId:'deadlift',name:'Trap-bar deadlift',type:'weighted',unit:'lb total',variation:'Trap / hex bar',load:'75',loadMode:'platesPerSide',barWeight:'45',totalLoad:'195',sets:'3',reps:'5, 5, 5',rpe:'7',completed:true},
  {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'4',reps:'10, 10, 10, 10',rpe:'6',completed:true},
  {exerciseId:'squatOrLegPress',name:'Leg press',type:'weighted',unit:'lb plates total',variation:'Leg press',load:'160',totalLoad:'160',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true},
  {exerciseId:'horizontalPress',name:'Dumbbell bench press',type:'weighted',unit:'lb per hand',variation:'Dumbbell bench press',load:'40',totalLoad:'40',sets:'3',reps:'8, 8, 8',rpe:'7',completed:true},
  {exerciseId:'seatedRow',name:'Seated cable row',type:'weighted',unit:'lb',variation:'Seated cable row',load:'165',totalLoad:'165',sets:'3',reps:'8, 8, 8',rpe:'7',completed:true},
  {exerciseId:'loadedCarry',name:'Farmer carry',type:'carry',unit:'lb per hand',variation:'Farmer carry',load:'45',sets:'4',distance:'40',rpe:'7',completed:true},
  {exerciseId:'plank',name:'Front plank',type:'timed',sets:'3',times:'0:50, 0:50, 0:50',rpe:'7',completed:true}
 ]
 };
})())`));
const normalizedOct6V1516=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticOct6V1516Strength2Fixture)}))`));
assert.equal(normalizedOct6V1516.programVersion,'1.5.16','the October 6 workout retains its immutable saved version');
assert.equal(normalizedOct6V1516.programEffectiveDate,'2026-10-05');
assert.equal(normalizedOct6V1516.activeRunStage,'');
assert.deepEqual(normalizedOct6V1516.prescriptionSnapshot,syntheticOct6V1516Strength2Fixture.prescriptionSnapshot,'normalization preserves the complete invented October 6 snapshot');
assert.deepEqual(normalizedOct6V1516.exercises,syntheticOct6V1516Strength2Fixture.exercises,'normalization preserves every invented October 6 result');
const oct6V1516Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedOct6V1516)}))`));
const oct6V1516ById=Object.fromEntries(oct6V1516Definition.exercises.map(exercise=>[exercise.id,exercise]));
const oct6V1516Results=Object.fromEntries(normalizedOct6V1516.exercises.map(exercise=>[exercise.exerciseId,exercise]));
assert.equal(oct6V1516ById.deadlift.prescription,'195 lb total for 3 × 5');
assert.equal(oct6V1516ById.handReleasePushups.prescription,'4 × 10');
assert.equal(oct6V1516ById.handReleasePushups.prescribedReps,undefined,'the unchanged Strength 2 push-up snapshot stays uniform');
assert.equal(oct6V1516ById.plank.prescription,'3 × 50 sec');
oct6V1516Definition.exercises.forEach(definition=>{
 const result=oct6V1516Results[definition.id];
 assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(definition)},${JSON.stringify(result)})`),'met',`${definition.id} remains assessable against the immutable October 6 snapshot`);
});
const editedOct6V1516=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedOct6V1516)},notes:'Invented edited October 6 note.'}))`));
assert.deepEqual(editedOct6V1516.prescriptionSnapshot,syntheticOct6V1516Strength2Fixture.prescriptionSnapshot,'editing preserves the October 6 v1.5.16 snapshot');
assert.deepEqual(editedOct6V1516.exercises,syntheticOct6V1516Strength2Fixture.exercises,'editing preserves every invented October 6 result');
const importedOct6V1516=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticOct6V1516Strength2Fixture))})))`));
assert.deepEqual(importedOct6V1516.prescriptionSnapshot,syntheticOct6V1516Strength2Fixture.prescriptionSnapshot,'JSON import preserves the October 6 v1.5.16 snapshot');
assert.deepEqual(importedOct6V1516.exercises,syntheticOct6V1516Strength2Fixture.exercises,'JSON import preserves every invented October 6 result');
elements.exportFrom.value='2026-10-06';
elements.exportTo.value='2026-10-06';
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticOct6V1516Strength2Fixture)})]`);
const oct6V1516Markdown=evaluate('buildMd()');
assert.match(oct6V1516Markdown,/\*\*Program:\*\* AFT Foundation Block 1 · version 1\.5\.33/,'the export header uses the current public-app version');
assert.match(oct6V1516Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.16/,'the October 6 session retains its immutable saved version');
assert.match(oct6V1516Markdown,/Trap-bar deadlift[\s\S]*Planned: 195 lb total for 3 × 5/);
assert.match(oct6V1516Markdown,/Front plank[\s\S]*Planned: 3 × 50 sec/);
const oct6V1516Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(oct6V1516Backup.version,11);
assert.equal(oct6V1516Backup.currentProgram.version,'1.5.33');
assert.deepEqual(oct6V1516Backup.entries[0].prescriptionSnapshot,syntheticOct6V1516Strength2Fixture.prescriptionSnapshot,'JSON backup preserves the complete October 6 snapshot');
assert.deepEqual(oct6V1516Backup.entries[0].exercises,syntheticOct6V1516Strength2Fixture.exercises,'JSON backup preserves every invented October 6 result');
assert.equal(evaluate(`persistEntries('Before synthetic October 6 persistence test')`),true);
const reloadedOct6V1516=JSON.parse(evaluate('JSON.stringify(loadEntries()[0])'));
assert.deepEqual(reloadedOct6V1516.prescriptionSnapshot,syntheticOct6V1516Strength2Fixture.prescriptionSnapshot,'local persistence preserves the October 6 v1.5.16 snapshot');
assert.deepEqual(reloadedOct6V1516.exercises,syntheticOct6V1516Strength2Fixture.exercises,'local persistence preserves every invented October 6 result');

const syntheticOct4V1515Strength1Fixture=JSON.parse(evaluate(`JSON.stringify((()=>{
 const prescriptionSnapshot=frozenV1528Strength1Snapshot();
 const byId=Object.fromEntries(prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 Object.assign(byId.handReleasePushups,{
  prescription:'5 × 12',sets:5,targetRpe:'6–8',
  coachingNotes:'Keep all five sets equal, technically clean, and submaximal. Maintain strong whole-body bracing, stop before failure, and do not add a maximal set.'
 });
 delete byId.handReleasePushups.prescribedReps;
 Object.assign(byId.overheadPress,{
  prescription:'25 lb per hand for 3 × 10',sets:3,targetLoad:25,targetLoadVariation:'Seated dumbbell press',targetRpe:'7–8',
  coachingNotes:'Hand-release push-ups remain the AFT-priority first movement. Confirm all three clean sets of 10 behind the new 5 × 12 hand-release push-up dose. Do not add make-up repetitions, grind, or train to failure. The prior eligibility gate for a later 30 lb-per-hand return has been met, but do not return to 30 lb per hand until the larger hand-release push-up dose is tolerated and a later coach-directed program version explicitly authorizes it.'
 });
 Object.assign(byId.chestSupportedRow,{
  prescription:'110 lb displayed on the same confirmed machine/setup for 3 × 10',sets:3,targetRpe:'7–8',
  coachingNotes:'Use 110 lb displayed only on the same confirmed machine and setup for three clean sets of 10. Do not treat 110 lb as comparable on another row machine, and do not increase the displayed load yet.'
 });
 delete byId.chestSupportedRow.targetLoad;
 delete byId.chestSupportedRow.targetLoadVariation;
 return {
  id:'synthetic-oct4-v1515-strength1',date:'2026-10-04',updatedAt:'2026-10-04T18:00:00.000Z',
  dayKey:'strengthUpperAft',dayLabel:'Strength 1 — Upper Body and AFT Calisthenics',sessionType:'primary',advancesPrimaryRotation:true,
  programId:PROGRAM.id,programName:PROGRAM.name,programVersion:'1.5.15',programEffectiveDate:'2026-10-02',activeRunStage:'',
  targetSessionRpe:'6–7',duration:'68',sessionRpe:'7',painDuring:'0',notes:'Invented October 4 compatibility fixture.',
  prescriptionSnapshot,
  exercises:[
   {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'5',reps:'12, 12, 12, 12, 12',rpe:'7',completed:true,notes:'Invented historical push-up result.'},
   {exerciseId:'overheadPress',name:'Seated dumbbell overhead press',type:'weighted',unit:'lb per hand',variation:'Seated dumbbell press',variationId:'seatedumbbellress',load:'25',sets:'3',reps:'10, 10, 10',rpe:'6',completed:true,notes:'Invented historical press result.'},
   {exerciseId:'chestSupportedRow',name:'Machine row',type:'weighted',unit:'lb',variation:'Machine row',variationId:'machineRow',load:'110',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true,notes:'Invented historical row result.'}
  ]
 };
})())`));
const normalizedOct4V1515=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticOct4V1515Strength1Fixture)}))`));
assert.equal(normalizedOct4V1515.programVersion,'1.5.15');
assert.equal(normalizedOct4V1515.activeRunStage,'');
assert.deepEqual(normalizedOct4V1515.prescriptionSnapshot,syntheticOct4V1515Strength1Fixture.prescriptionSnapshot,'normalization preserves the immutable October 4 v1.5.15 prescription snapshot');
assert.deepEqual(normalizedOct4V1515.exercises,syntheticOct4V1515Strength1Fixture.exercises,'normalization preserves every invented October 4 result');
const oct4V1515Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedOct4V1515)}))`));
const oct4V1515ById=Object.fromEntries(oct4V1515Definition.exercises.map(exercise=>[exercise.id,exercise]));
assert.equal(oct4V1515ById.handReleasePushups.prescription,'5 × 12');
assert.equal(oct4V1515ById.handReleasePushups.prescribedReps,undefined,'the October 4 snapshot is not backfilled with v1.5.17 per-set metadata');
assert.equal(oct4V1515ById.overheadPress.prescription,'25 lb per hand for 3 × 10');
assert.equal(oct4V1515ById.overheadPress.targetLoad,25);
assert.equal(oct4V1515ById.chestSupportedRow.prescription,'110 lb displayed on the same confirmed machine/setup for 3 × 10');
assert.equal(oct4V1515ById.chestSupportedRow.targetLoad,undefined,'the historical machine-row snapshot retains no universal load target');
const oct4V1515Results=Object.fromEntries(normalizedOct4V1515.exercises.map(exercise=>[exercise.exerciseId,exercise]));
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(oct4V1515ById.handReleasePushups)},${JSON.stringify(oct4V1515Results.handReleasePushups)})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(oct4V1515ById.overheadPress)},${JSON.stringify(oct4V1515Results.overheadPress)})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(oct4V1515ById.chestSupportedRow)},${JSON.stringify(oct4V1515Results.chestSupportedRow)})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Pushups},${JSON.stringify(oct4V1515Results.handReleasePushups)})`),'modified','the immutable five-by-twelve result is assessed as a modification only against the new active per-set target');
const oct4PressAgainstActive=JSON.parse(evaluate(`JSON.stringify(prescriptionAdherenceDetail(${activeStrength1Press},${JSON.stringify(oct4V1515Results.overheadPress)}))`));
assert.equal(oct4PressAgainstActive.value,'modified','the invented historical press meets its own snapshot but uses less than the new active load');
assert.ok(oct4PressAgainstActive.reasons.some(reason=>reason.code==='load_below_target'));
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Row},${JSON.stringify(oct4V1515Results.chestSupportedRow)})`),'met','the setup-specific active row cue intentionally does not universalize the new stack load');
const editedOct4V1515=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedOct4V1515)},notes:'Invented edited October 4 note.'}))`));
assert.deepEqual(editedOct4V1515.prescriptionSnapshot,syntheticOct4V1515Strength1Fixture.prescriptionSnapshot,'editing preserves the October 4 v1.5.15 snapshot');
assert.deepEqual(editedOct4V1515.exercises,syntheticOct4V1515Strength1Fixture.exercises,'editing preserves every invented October 4 result');
const importedOct4V1515=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticOct4V1515Strength1Fixture))})))`));
assert.deepEqual(importedOct4V1515.prescriptionSnapshot,syntheticOct4V1515Strength1Fixture.prescriptionSnapshot,'JSON import preserves the October 4 v1.5.15 snapshot');
assert.deepEqual(importedOct4V1515.exercises,syntheticOct4V1515Strength1Fixture.exercises,'JSON import preserves every invented October 4 result');
elements.exportFrom.value='2026-10-04';
elements.exportTo.value='2026-10-04';
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticOct4V1515Strength1Fixture)})]`);
const oct4V1515Markdown=evaluate('buildMd()');
assert.match(oct4V1515Markdown,/\*\*Program:\*\* AFT Foundation Block 1 · version 1\.5\.33/,'the export header uses the current public-app version');
assert.match(oct4V1515Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.15/,'the October 4 session retains its immutable saved version');
assert.match(oct4V1515Markdown,/Seated dumbbell overhead press[\s\S]*Planned: 25 lb per hand for 3 × 10/);
assert.match(oct4V1515Markdown,/Machine row[\s\S]*Planned: 110 lb displayed on the same confirmed machine\/setup for 3 × 10/);
assert.doesNotMatch(oct4V1515Markdown,/Current coach-directed run stage/);
const oct4V1515Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(oct4V1515Backup.version,11);
assert.equal(oct4V1515Backup.currentProgram.version,'1.5.33');
assert.deepEqual(oct4V1515Backup.entries[0].prescriptionSnapshot,syntheticOct4V1515Strength1Fixture.prescriptionSnapshot,'JSON backup preserves the complete October 4 snapshot');
assert.deepEqual(oct4V1515Backup.entries[0].exercises,syntheticOct4V1515Strength1Fixture.exercises,'JSON backup preserves every invented October 4 result');
const oct4V1515Csv=evaluate('buildCsv()');
assert.match(oct4V1515Csv,/"1\.5\.15"/);
assert.match(oct4V1515Csv,/"25 lb per hand for 3 × 10"/);
assert.match(oct4V1515Csv,/"110 lb displayed on the same confirmed machine\/setup for 3 × 10"/);
assert.equal(evaluate(`persistEntries('Before synthetic October 4 persistence test')`),true);
const reloadedOct4V1515=JSON.parse(evaluate('JSON.stringify(loadEntries()[0])'));
assert.deepEqual(reloadedOct4V1515.prescriptionSnapshot,syntheticOct4V1515Strength1Fixture.prescriptionSnapshot,'local persistence preserves the October 4 v1.5.15 snapshot');
assert.deepEqual(reloadedOct4V1515.exercises,syntheticOct4V1515Strength1Fixture.exercises,'local persistence preserves every invented October 4 result');
assert.equal(evaluate(`nextWorkoutDay([normalizeEntry(${JSON.stringify(syntheticOct4V1515Strength1Fixture)})])`),'strengthHeavyCarry','the saved primary Strength 1 entry still advances to Strength 2');

const syntheticOct1V1514Strength3Fixture=JSON.parse(evaluate(`JSON.stringify((()=>{
 const prescriptionSnapshot=clone(${JSON.stringify(syntheticOct17V1519Strength3Fixture.prescriptionSnapshot)});
 const byId=Object.fromEntries(prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 Object.assign(byId.inclinePress,{
  prescription:'35 lb per hand for 3 × 9',sets:3,targetLoad:35,targetLoadVariation:'Incline dumbbell press',targetRpe:'7–8',
  coachingNotes:'Repeat 35 lb per hand until all three sets of 9 are completed cleanly. Do not increase load or add make-up repetitions. Use adequate rest and stop before grinding or technical failure.'
 });
 Object.assign(byId.oneArmRow,{
  prescription:'50 lb for 3 × 9 each side',sets:3,targetLoad:50,targetLoadVariation:'One-arm dumbbell row',targetRpe:'6–8',
  coachingNotes:'Progress repetitions at the confirmed 50 lb load. Keep both sides technically clean and do not increase load yet.'
 });
 Object.assign(byId.plank,{
  prescription:'3 × 50 sec',sets:3,targetRpe:'6–8',prescribedTimes:['0:50','0:50','0:50'],
  coachingNotes:'Maintain a clean position and stop a set rather than extending through lumbar compensation.'
 });
 Object.assign(byId.sidePlank,{
  prescription:'3 × 50 sec each side',sets:3,targetRpe:'6–8',prescribedTimes:['0:50','0:50','0:50'],
  coachingNotes:'Maintain a clean position and stop a set rather than extending through lumbar or hip-position compensation.'
 });
 Object.assign(byId.hammerCurl,{
  prescription:'25 lb per hand for 2 × 15',sets:2,targetLoad:25,targetLoadVariation:'Dumbbell hammer curl',targetRpe:'7–9',
  coachingNotes:'Use 25 lb per hand for two controlled sets of 15. Progress repetitions at the confirmed working load and do not increase load yet.'
 });
 Object.assign(byId.overheadTricepsExtension,{
  prescription:'110 lb displayed on the same confirmed rope/cable setup for 2 × 12',sets:2,targetRpe:'7–9',
  coachingNotes:'Use 110 lb displayed only on the same confirmed rope and cable setup for two sets of 12. Progress repetitions at this confirmed displayed load before another stack increase. Do not transfer the displayed value to another cable, pulley, attachment, or machine setup. Keep a pain-free shoulder position and controlled stretch.'
 });
 return {
  id:'synthetic-oct1-v1514-strength3',date:'2026-10-01',updatedAt:'2026-10-01T18:00:00.000Z',
  dayKey:'strengthLowerSdc',dayLabel:'Strength 3 — Lower / Full Body and SDC',sessionType:'primary',advancesPrimaryRotation:true,
  programId:PROGRAM.id,programName:PROGRAM.name,programVersion:'1.5.14',programEffectiveDate:'2026-09-30',activeRunStage:'',
  targetSessionRpe:'7–8',duration:'71',sessionRpe:'7',painDuring:'0',notes:'Invented October 1 compatibility fixture.',
  prescriptionSnapshot,
  exercises:[
   {exerciseId:'inclinePress',name:'Incline dumbbell press',type:'weighted',unit:'lb per hand',variation:'Incline dumbbell press',variationId:'inclineumbbellress',load:'35',sets:'3',reps:'9, 9, 9',rpe:'7',completed:true,notes:'Invented historical incline-press result.'},
   {exerciseId:'oneArmRow',name:'One-arm dumbbell row',type:'weighted',unit:'lb',variation:'One-arm dumbbell row',variationId:'onermumbbellow',load:'50',sets:'3',reps:'9, 9, 9',rpe:'7',completed:true,notes:'Invented historical row result.'},
   {exerciseId:'plank',name:'Front plank',type:'timed',sets:'3',times:'50, 50, 50',rpe:'7',completed:true,notes:'Invented historical plank result.'},
   {exerciseId:'overheadTricepsExtension',name:'Overhead cable triceps extension',type:'weighted',unit:'lb total',variation:'Rope overhead cable extension',variationId:'ropeOverheadCableExtension',load:'110',sets:'2',reps:'12, 12',rpe:'8',completed:true,notes:'Invented historical triceps result.'}
  ]
 };
})())`));
const normalizedOct1V1514=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticOct1V1514Strength3Fixture)}))`));
assert.equal(normalizedOct1V1514.programVersion,'1.5.14');
assert.equal(normalizedOct1V1514.activeRunStage,'');
assert.deepEqual(normalizedOct1V1514.prescriptionSnapshot,syntheticOct1V1514Strength3Fixture.prescriptionSnapshot,'normalization preserves the immutable October 1 v1.5.14 prescription snapshot');
assert.deepEqual(normalizedOct1V1514.exercises,syntheticOct1V1514Strength3Fixture.exercises,'normalization preserves every invented October 1 result');
const oct1V1514Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedOct1V1514)}))`));
const oct1V1514ById=Object.fromEntries(oct1V1514Definition.exercises.map(exercise=>[exercise.id,exercise]));
assert.equal(oct1V1514ById.inclinePress.prescription,'35 lb per hand for 3 × 9');
assert.equal(oct1V1514ById.oneArmRow.prescription,'50 lb for 3 × 9 each side');
assert.equal(oct1V1514ById.plank.prescription,'3 × 50 sec');
assert.deepEqual(oct1V1514ById.plank.prescribedTimes,['0:50','0:50','0:50']);
assert.equal(oct1V1514ById.overheadTricepsExtension.prescription,'110 lb displayed on the same confirmed rope/cable setup for 2 × 12');
assert.equal(oct1V1514ById.overheadTricepsExtension.targetLoad,undefined);
const oct1V1514Results=Object.fromEntries(normalizedOct1V1514.exercises.map(exercise=>[exercise.exerciseId,exercise]));
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(oct1V1514ById.inclinePress)},${JSON.stringify(oct1V1514Results.inclinePress)})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(oct1V1514ById.oneArmRow)},${JSON.stringify(oct1V1514Results.oneArmRow)})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(oct1V1514ById.plank)},${JSON.stringify(oct1V1514Results.plank)})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(oct1V1514ById.overheadTricepsExtension)},${JSON.stringify(oct1V1514Results.overheadTricepsExtension)})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3Incline},${JSON.stringify(oct1V1514Results.inclinePress)})`),'below_target','the invented saved incline press meets its own snapshot but is below the new active repetition target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3Row},${JSON.stringify(oct1V1514Results.oneArmRow)})`),'below_target','the invented saved row meets its own snapshot but is below the new active repetition target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength3Plank},${JSON.stringify(oct1V1514Results.plank)})`),'below_target','the invented saved plank meets its own snapshot but is below the new active duration');
const editedOct1V1514=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedOct1V1514)},notes:'Invented edited October 1 note.'}))`));
assert.deepEqual(editedOct1V1514.prescriptionSnapshot,syntheticOct1V1514Strength3Fixture.prescriptionSnapshot,'editing preserves the October 1 v1.5.14 snapshot');
assert.deepEqual(editedOct1V1514.exercises,syntheticOct1V1514Strength3Fixture.exercises,'editing preserves every invented October 1 result');
const importedOct1V1514=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticOct1V1514Strength3Fixture))})))`));
assert.deepEqual(importedOct1V1514.prescriptionSnapshot,syntheticOct1V1514Strength3Fixture.prescriptionSnapshot,'JSON import preserves the October 1 v1.5.14 snapshot');
assert.deepEqual(importedOct1V1514.exercises,syntheticOct1V1514Strength3Fixture.exercises,'JSON import preserves every invented October 1 result');
elements.exportFrom.value='2026-10-01';
elements.exportTo.value='2026-10-01';
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticOct1V1514Strength3Fixture)})]`);
const oct1V1514Markdown=evaluate('buildMd()');
assert.match(oct1V1514Markdown,/\*\*Program:\*\* AFT Foundation Block 1 · version 1\.5\.33/,'the export header uses the current public-app version');
assert.match(oct1V1514Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.14/,'the October 1 session retains its immutable saved version');
assert.match(oct1V1514Markdown,/Incline dumbbell press[\s\S]*Planned: 35 lb per hand for 3 × 9/);
assert.match(oct1V1514Markdown,/One-arm dumbbell row[\s\S]*Planned: 50 lb for 3 × 9 each side/);
assert.match(oct1V1514Markdown,/Front plank[\s\S]*Planned: 3 × 50 sec/);
assert.match(oct1V1514Markdown,/Overhead cable triceps extension[\s\S]*Planned: 110 lb displayed on the same confirmed rope\/cable setup for 2 × 12/);
assert.doesNotMatch(oct1V1514Markdown,/Current coach-directed run stage/);
const oct1V1514Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(oct1V1514Backup.version,11);
assert.equal(oct1V1514Backup.currentProgram.version,'1.5.33');
assert.deepEqual(oct1V1514Backup.entries[0].prescriptionSnapshot,syntheticOct1V1514Strength3Fixture.prescriptionSnapshot,'JSON backup preserves the complete October 1 snapshot');
assert.deepEqual(oct1V1514Backup.entries[0].exercises,syntheticOct1V1514Strength3Fixture.exercises,'JSON backup preserves every invented October 1 result');
const oct1V1514Csv=evaluate('buildCsv()');
assert.match(oct1V1514Csv,/"1\.5\.14"/);
assert.match(oct1V1514Csv,/"35 lb per hand for 3 × 9"/);
assert.match(oct1V1514Csv,/"50 lb for 3 × 9 each side"/);
assert.match(oct1V1514Csv,/"3 × 50 sec"/);
assert.match(oct1V1514Csv,/"110 lb displayed on the same confirmed rope\/cable setup for 2 × 12"/);
assert.equal(evaluate(`persistEntries('Before synthetic October 1 persistence test')`),true);
const reloadedOct1V1514=JSON.parse(evaluate('JSON.stringify(loadEntries()[0])'));
assert.deepEqual(reloadedOct1V1514.prescriptionSnapshot,syntheticOct1V1514Strength3Fixture.prescriptionSnapshot,'local persistence preserves the October 1 v1.5.14 snapshot');
assert.deepEqual(reloadedOct1V1514.exercises,syntheticOct1V1514Strength3Fixture.exercises,'local persistence preserves every invented October 1 result');
assert.equal(evaluate(`nextWorkoutDay([normalizeEntry(${JSON.stringify(syntheticOct1V1514Strength3Fixture)})])`),'strengthUpperAft','the saved primary Strength 3 entry still wraps to Strength 1');

const syntheticSep29V1513Strength2Fixture=JSON.parse(evaluate(`JSON.stringify((()=>{
 const prescriptionSnapshot=frozenV1522Strength2Snapshot();
 const byId=Object.fromEntries(prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 Object.assign(byId.handReleasePushups,{
  prescription:'4 × 10',sets:4,targetRpe:'5–7',
  coachingNotes:'Use four equal, technically clean, submaximal sets of 10 and stop before failure. This remains the lower-volume second weekly hand-release push-up exposure.'
 });
 delete byId.handReleasePushups.prescribedReps;
 byId.loadedCarry.coachingNotes='Aim for approximately 40 yd per trip. Keep the current load and do not progress it while Strength 3 includes the SDC circuit.';
 Object.assign(byId.deadlift,{
  prescription:'185 lb total for 3 × 5',targetLoad:185,targetLoadVariation:'Trap / hex bar',targetRpe:'6–8',
  coachingNotes:'Use the trap/hex bar when available. Hold 185 lb for a full-volume confirmation, maintain technically clean repetitions, do not pursue grinders, and do not make another load jump next cycle. Record the actual bar weight and plate weight per side; use another listed variation when equipment requires it. Future progression remains coach-directed and performance-based.'
 });
 Object.assign(byId.seatedRow,{
  prescription:'154 lb displayed on the same cable setup for 3 × 10',targetLoad:154,targetLoadVariation:'Seated cable row',targetRpe:'6–8',
  coachingNotes:'Hold 154 lb displayed for confirmation only on the same seated cable-row setup. Do not treat the displayed stack value as directly comparable on another cable, pulley, or machine setup.'
 });
 Object.assign(byId.plank,{
  prescription:'3 × 45 sec',sets:3,targetRpe:'6–8',prescribedTimes:['0:45','0:45','0:45'],
  coachingNotes:'Maintain clean front-plank technique throughout each set.'
 });
 return {
  id:'synthetic-sep29-v1513-strength2',date:'2026-09-29',updatedAt:'2026-09-29T18:00:00.000Z',
  dayKey:'strengthHeavyCarry',dayLabel:'Strength 2 — Heavy Strength and Carries',sessionType:'primary',advancesPrimaryRotation:true,
  programId:PROGRAM.id,programName:PROGRAM.name,programVersion:'1.5.13',programEffectiveDate:'2026-09-28',activeRunStage:'',
  targetSessionRpe:'6–8',duration:'66',sessionRpe:'7',painDuring:'0',notes:'Invented September 29 compatibility fixture.',
  prescriptionSnapshot,
  exercises:[
   {exerciseId:'deadlift',name:'Trap-bar deadlift',type:'weighted',unit:'lb',variation:'Trap / hex bar',variationId:'trapBar',load:'70',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5',rpe:'7',completed:true,notes:'Invented historical deadlift result.'},
   {exerciseId:'seatedRow',name:'Seated cable row',type:'weighted',unit:'lb',variation:'Seated cable row',variationId:'seatedCableRow',load:'154',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true,notes:'Invented historical row result.'},
   {exerciseId:'plank',name:'Front plank',type:'timed',sets:'3',times:'45, 45, 45',rpe:'7',completed:true,notes:'Invented historical plank result.'}
  ]
 };
})())`));
const normalizedSep29V1513=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticSep29V1513Strength2Fixture)}))`));
assert.equal(normalizedSep29V1513.programVersion,'1.5.13');
assert.equal(normalizedSep29V1513.activeRunStage,'');
assert.deepEqual(normalizedSep29V1513.prescriptionSnapshot,syntheticSep29V1513Strength2Fixture.prescriptionSnapshot,'normalization preserves the immutable September 29 v1.5.13 prescription snapshot');
assert.deepEqual(normalizedSep29V1513.exercises,syntheticSep29V1513Strength2Fixture.exercises,'normalization preserves every invented September 29 result');
const sep29V1513Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedSep29V1513)}))`));
const sep29V1513ById=Object.fromEntries(sep29V1513Definition.exercises.map(exercise=>[exercise.id,exercise]));
assert.equal(sep29V1513ById.deadlift.prescription,'185 lb total for 3 × 5');
assert.equal(sep29V1513ById.deadlift.targetLoad,185);
assert.equal(sep29V1513ById.seatedRow.prescription,'154 lb displayed on the same cable setup for 3 × 10');
assert.equal(sep29V1513ById.seatedRow.targetLoad,154);
assert.equal(sep29V1513ById.plank.prescription,'3 × 45 sec');
assert.deepEqual(sep29V1513ById.plank.prescribedTimes,['0:45','0:45','0:45']);
const sep29V1513Results=Object.fromEntries(normalizedSep29V1513.exercises.map(exercise=>[exercise.exerciseId,exercise]));
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(sep29V1513ById.deadlift)},${JSON.stringify(sep29V1513Results.deadlift)})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(sep29V1513ById.seatedRow)},${JSON.stringify(sep29V1513Results.seatedRow)})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(sep29V1513ById.plank)},${JSON.stringify(sep29V1513Results.plank)})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2Deadlift},${JSON.stringify(sep29V1513Results.deadlift)})`),'modified','the invented saved deadlift is below the new active load but meets its own snapshot');
assert.equal(evaluate(`prescriptionAdherence(${currentActiveStrength2Row},${JSON.stringify(sep29V1513Results.seatedRow)})`),'modified','the invented saved row is below the new active load but meets its own snapshot');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength2Plank},${JSON.stringify(sep29V1513Results.plank)})`),'below_target','the invented saved plank is below the new active duration but meets its own snapshot');
const editedSep29V1513=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedSep29V1513)},notes:'Invented edited September 29 note.'}))`));
assert.deepEqual(editedSep29V1513.prescriptionSnapshot,syntheticSep29V1513Strength2Fixture.prescriptionSnapshot,'editing preserves the September 29 v1.5.13 snapshot');
assert.deepEqual(editedSep29V1513.exercises,syntheticSep29V1513Strength2Fixture.exercises,'editing preserves the September 29 results');
const importedSep29V1513=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticSep29V1513Strength2Fixture))})))`));
assert.deepEqual(importedSep29V1513.prescriptionSnapshot,syntheticSep29V1513Strength2Fixture.prescriptionSnapshot,'JSON import preserves the September 29 v1.5.13 snapshot');
assert.deepEqual(importedSep29V1513.exercises,syntheticSep29V1513Strength2Fixture.exercises,'JSON import preserves every September 29 result');
elements.exportFrom.value='2026-09-29';
elements.exportTo.value='2026-09-29';
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticSep29V1513Strength2Fixture)})]`);
const sep29V1513Markdown=evaluate('buildMd()');
assert.match(sep29V1513Markdown,/\*\*Program:\*\* AFT Foundation Block 1 · version 1\.5\.33/,'the export header uses the current public-app version');
assert.match(sep29V1513Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.13/,'the September 29 session retains its immutable saved version');
assert.match(sep29V1513Markdown,/Trap-bar deadlift[\s\S]*Planned: 185 lb total for 3 × 5/);
assert.match(sep29V1513Markdown,/Seated cable row[\s\S]*Planned: 154 lb displayed on the same cable setup for 3 × 10/);
assert.match(sep29V1513Markdown,/Front plank[\s\S]*Planned: 3 × 45 sec/);
assert.doesNotMatch(sep29V1513Markdown,/Current coach-directed run stage/);
const sep29V1513Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(sep29V1513Backup.version,11);
assert.equal(sep29V1513Backup.currentProgram.version,'1.5.33');
assert.deepEqual(sep29V1513Backup.entries[0].prescriptionSnapshot,syntheticSep29V1513Strength2Fixture.prescriptionSnapshot,'JSON backup preserves the complete September 29 snapshot');
assert.deepEqual(sep29V1513Backup.entries[0].exercises,syntheticSep29V1513Strength2Fixture.exercises,'JSON backup preserves every September 29 result');
const sep29V1513Csv=evaluate('buildCsv()');
assert.match(sep29V1513Csv,/"1\.5\.13"/);
assert.match(sep29V1513Csv,/"185 lb total for 3 × 5"/);
assert.match(sep29V1513Csv,/"154 lb displayed on the same cable setup for 3 × 10"/);
assert.match(sep29V1513Csv,/"3 × 45 sec"/);
assert.equal(evaluate(`persistEntries('Before synthetic September 29 persistence test')`),true);
const reloadedSep29V1513=JSON.parse(evaluate('JSON.stringify(loadEntries()[0])'));
assert.deepEqual(reloadedSep29V1513.prescriptionSnapshot,syntheticSep29V1513Strength2Fixture.prescriptionSnapshot,'local persistence preserves the September 29 v1.5.13 snapshot');
assert.deepEqual(reloadedSep29V1513.exercises,syntheticSep29V1513Strength2Fixture.exercises,'local persistence preserves every September 29 result');
assert.equal(evaluate(`nextWorkoutDay([normalizeEntry(${JSON.stringify(syntheticSep29V1513Strength2Fixture)})])`),'strengthLowerSdc','the saved primary Strength 2 entry still advances to Strength 3');

const syntheticSep27V1512Strength1Fixture=JSON.parse(evaluate(`JSON.stringify((()=>{
 const prescriptionSnapshot=frozenV1528Strength1Snapshot();
 const byId=Object.fromEntries(prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 Object.assign(byId.handReleasePushups,{
  prescription:'5 × 11',sets:5,targetRpe:'6–8',
  coachingNotes:'Keep all five sets equal, technically clean, and submaximal. Maintain strong whole-body bracing, stop before failure, and do not turn any set into a maximal test.'
 });
 delete byId.handReleasePushups.prescribedReps;
 Object.assign(byId.overheadPress,{
  prescription:'25 lb per hand for 3 × 8–10',sets:3,targetLoad:25,targetLoadVariation:'Seated dumbbell press',targetRpe:'7–8',
  coachingNotes:'Use controlled, technically clean, submaximal repetitions. Cap each set at 10. Do not add make-up repetitions or train to failure. Do not return to 30 lb per hand until all three sets of 10 are completed cleanly at no more than RPE 8 and a later coach-directed program version authorizes the increase.'
 });
 Object.assign(byId.chestSupportedRow,{
  prescription:'110 lb displayed on the same confirmed machine/setup for 3 × 9',sets:3,targetRpe:'7–8',
  coachingNotes:'Progress repetitions at 110 lb displayed only on the same confirmed machine and setup. Do not treat 110 lb as comparable on another machine.'
 });
 delete byId.chestSupportedRow.targetLoad;
 delete byId.chestSupportedRow.targetLoadVariation;
 return {
  id:'synthetic-sep27-v1512-strength1',date:'2026-09-27',updatedAt:'2026-09-27T18:00:00.000Z',
  dayKey:'strengthUpperAft',dayLabel:'Strength 1 — Upper Body and AFT Calisthenics',sessionType:'primary',advancesPrimaryRotation:true,
  programId:PROGRAM.id,programName:PROGRAM.name,programVersion:'1.5.12',programEffectiveDate:'2026-09-23',activeRunStage:'',
  targetSessionRpe:'6–7',duration:'61',sessionRpe:'7',painDuring:'0',notes:'Invented September 27 compatibility fixture.',
  prescriptionSnapshot,
  exercises:[
   {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'5',reps:'11, 11, 11, 11, 11',rpe:'7',completed:true,notes:'Invented historical push-up result.'},
   {exerciseId:'overheadPress',name:'Seated dumbbell overhead press',type:'weighted',unit:'lb per hand',variation:'Seated dumbbell press',load:'25',sets:'3',reps:'9, 9, 9',rpe:'7',completed:true,notes:'Invented historical press result.'},
   {exerciseId:'chestSupportedRow',name:'Machine row',type:'weighted',unit:'lb',variation:'Machine row',load:'110',sets:'3',reps:'9, 9, 9',rpe:'7',completed:true,notes:'Invented historical row result.'}
  ]
 };
})())`));
const normalizedSep27V1512=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticSep27V1512Strength1Fixture)}))`));
assert.equal(normalizedSep27V1512.programVersion,'1.5.12');
assert.equal(normalizedSep27V1512.activeRunStage,'');
assert.deepEqual(normalizedSep27V1512.prescriptionSnapshot,syntheticSep27V1512Strength1Fixture.prescriptionSnapshot,'normalization preserves the immutable September 27 v1.5.12 prescription snapshot');
assert.deepEqual(normalizedSep27V1512.exercises,syntheticSep27V1512Strength1Fixture.exercises,'normalization preserves every invented September 27 result');
const sep27V1512Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedSep27V1512)}))`));
const sep27V1512ById=Object.fromEntries(sep27V1512Definition.exercises.map(exercise=>[exercise.id,exercise]));
assert.equal(sep27V1512ById.handReleasePushups.prescription,'5 × 11');
assert.equal(sep27V1512ById.overheadPress.prescription,'25 lb per hand for 3 × 8–10');
assert.equal(sep27V1512ById.overheadPress.targetLoad,25);
assert.equal(sep27V1512ById.chestSupportedRow.prescription,'110 lb displayed on the same confirmed machine/setup for 3 × 9');
assert.equal(sep27V1512ById.chestSupportedRow.targetLoad,undefined,'the historical machine-row snapshot retains no universal load target');
const sep27V1512Results=Object.fromEntries(normalizedSep27V1512.exercises.map(exercise=>[exercise.exerciseId,exercise]));
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(sep27V1512ById.handReleasePushups)},${JSON.stringify(sep27V1512Results.handReleasePushups)})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(sep27V1512ById.overheadPress)},${JSON.stringify(sep27V1512Results.overheadPress)})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(sep27V1512ById.chestSupportedRow)},${JSON.stringify(sep27V1512Results.chestSupportedRow)})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Pushups},${JSON.stringify(sep27V1512Results.handReleasePushups)})`),'modified','the invented saved five-by-eleven result meets its own snapshot but modifies the new exact active target');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Press},${JSON.stringify(sep27V1512Results.overheadPress)})`),'modified','the invented saved result uses less than the new active press load but meets its own snapshot');
assert.equal(evaluate(`prescriptionAdherence(${activeStrength1Row},${JSON.stringify(sep27V1512Results.chestSupportedRow)})`),'met','the invented saved row result is within the new repetition range while the setup-specific load stays non-universal');
const editedSep27V1512=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedSep27V1512)},notes:'Invented edited September 27 note.'}))`));
assert.deepEqual(editedSep27V1512.prescriptionSnapshot,syntheticSep27V1512Strength1Fixture.prescriptionSnapshot,'editing preserves the September 27 v1.5.12 snapshot');
assert.deepEqual(editedSep27V1512.exercises,syntheticSep27V1512Strength1Fixture.exercises,'editing preserves the September 27 results');
const importedSep27V1512=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticSep27V1512Strength1Fixture))})))`));
assert.deepEqual(importedSep27V1512.prescriptionSnapshot,syntheticSep27V1512Strength1Fixture.prescriptionSnapshot,'JSON import preserves the September 27 v1.5.12 snapshot');
assert.deepEqual(importedSep27V1512.exercises,syntheticSep27V1512Strength1Fixture.exercises,'JSON import preserves every September 27 result');
elements.exportFrom.value='2026-09-27';
elements.exportTo.value='2026-09-27';
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticSep27V1512Strength1Fixture)})]`);
const sep27V1512Markdown=evaluate('buildMd()');
assert.match(sep27V1512Markdown,/\*\*Program:\*\* AFT Foundation Block 1 · version 1\.5\.33/,'the export header uses the current public-app version');
assert.match(sep27V1512Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.12/,'the September 27 session retains its immutable saved version');
assert.match(sep27V1512Markdown,/Hand-release push-ups[\s\S]*Planned: 5 × 11/);
assert.match(sep27V1512Markdown,/Seated dumbbell overhead press[\s\S]*Planned: 25 lb per hand for 3 × 8–10/);
assert.match(sep27V1512Markdown,/Machine row[\s\S]*Planned: 110 lb displayed on the same confirmed machine\/setup for 3 × 9/);
assert.doesNotMatch(sep27V1512Markdown,/Current coach-directed run stage/);
const sep27V1512Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(sep27V1512Backup.version,11);
assert.equal(sep27V1512Backup.currentProgram.version,'1.5.33');
assert.deepEqual(sep27V1512Backup.entries[0].prescriptionSnapshot,syntheticSep27V1512Strength1Fixture.prescriptionSnapshot,'JSON backup preserves the complete September 27 snapshot');
assert.deepEqual(sep27V1512Backup.entries[0].exercises,syntheticSep27V1512Strength1Fixture.exercises,'JSON backup preserves every September 27 result');
const sep27V1512Csv=evaluate('buildCsv()');
assert.match(sep27V1512Csv,/"1\.5\.12"/);
assert.match(sep27V1512Csv,/"5 × 11"/);
assert.match(sep27V1512Csv,/"25 lb per hand for 3 × 8–10"/);
assert.match(sep27V1512Csv,/"110 lb displayed on the same confirmed machine\/setup for 3 × 9"/);
assert.equal(evaluate(`persistEntries('Before synthetic September 27 persistence test')`),true);
const reloadedSep27V1512=JSON.parse(evaluate('JSON.stringify(loadEntries()[0])'));
assert.deepEqual(reloadedSep27V1512.prescriptionSnapshot,syntheticSep27V1512Strength1Fixture.prescriptionSnapshot,'local persistence preserves the September 27 v1.5.12 snapshot');
assert.deepEqual(reloadedSep27V1512.exercises,syntheticSep27V1512Strength1Fixture.exercises,'local persistence preserves every September 27 result');
assert.equal(evaluate(`nextWorkoutDay([normalizeEntry(${JSON.stringify(syntheticSep27V1512Strength1Fixture)})])`),'strengthHeavyCarry','the saved primary Strength 1 entry still advances to Strength 2');

const syntheticSep22V1511Strength2Fixture=JSON.parse(evaluate(`JSON.stringify((()=>{
 const prescriptionSnapshot=frozenV1522Strength2Snapshot();
 const byId=Object.fromEntries(prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 Object.assign(byId.deadlift,{
  prescription:'175 lb total for 3 × 5',targetLoad:175,targetLoadVariation:'Trap / hex bar',
  coachingNotes:'Use the trap/hex bar when available. Hold 175 lb for confirmation, maintain technically clean repetitions, and do not pursue grinders or another load jump next cycle. Record the actual bar weight and plate weight per side; use another listed variation when equipment requires it. Future progression remains coach-directed and performance-based.'
 });
 Object.assign(byId.handReleasePushups,{
  prescription:'4 × 9',sets:4,targetRpe:'5–7',
  coachingNotes:'Use four equal, technically clean sets of 9 and stop before failure.'
 });
 delete byId.handReleasePushups.prescribedReps;
 Object.assign(byId.squatOrLegPress,{
  prescription:'Next smallest comparable increment above 140 lb on the same machine/setup for 3 × 8–10',
  coachingNotes:'Use the next smallest increment above 140 lb only on the same comparable leg-press machine and setup. Do not treat the displayed value as comparable on other equipment, and keep all three sets controlled at approximately RPE 7.'
 });
 delete byId.squatOrLegPress.targetLoad;
 delete byId.squatOrLegPress.targetLoadVariation;
 Object.assign(byId.seatedRow,{
  prescription:'132 lb displayed on the same cable setup for 3 × 10',
  coachingNotes:'Hold 132 lb displayed for confirmation only on the same seated cable-row setup. Do not treat it as directly comparable on another cable, pulley, or machine setup.'
 });
 delete byId.seatedRow.targetLoad;
 delete byId.seatedRow.targetLoadVariation;
 return {
  id:'synthetic-sep22-v1511-strength2',date:'2026-09-22',updatedAt:'2026-09-22T18:00:00.000Z',
  dayKey:'strengthHeavyCarry',dayLabel:'Strength 2 — Heavy Strength and Carries',sessionType:'primary',advancesPrimaryRotation:true,
  programId:PROGRAM.id,programName:PROGRAM.name,programVersion:'1.5.11',programEffectiveDate:'2026-09-21',activeRunStage:'',
  targetSessionRpe:'6–8',duration:'67',sessionRpe:'7',painDuring:'0',notes:'Invented September 22 compatibility fixture.',
  prescriptionSnapshot,
  exercises:[
   {exerciseId:'deadlift',name:'Trap-bar deadlift',type:'weighted',unit:'lb',variation:'Trap / hex bar',variationId:'trapBar',load:'70',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5',rpe:'7',completed:true,notes:'Invented historical deadlift result.'},
   {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'4',reps:'9, 9, 9, 9',rpe:'6',completed:true},
   {exerciseId:'squatOrLegPress',name:'Leg press',type:'weighted',unit:'lb',variation:'Leg press',variationId:'unspecifiedLegPress',load:'160',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true},
   {exerciseId:'seatedRow',name:'Seated cable row',type:'weighted',unit:'lb',variation:'Seated cable row',variationId:'seatedCableRow',load:'154',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true}
  ]
 };
})())`));
const normalizedSep22V1511=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticSep22V1511Strength2Fixture)}))`));
assert.equal(normalizedSep22V1511.programVersion,'1.5.11');
assert.equal(normalizedSep22V1511.activeRunStage,'');
assert.deepEqual(normalizedSep22V1511.prescriptionSnapshot,syntheticSep22V1511Strength2Fixture.prescriptionSnapshot,'normalization preserves the immutable September 22 v1.5.11 prescription snapshot');
assert.deepEqual(normalizedSep22V1511.exercises,syntheticSep22V1511Strength2Fixture.exercises,'normalization preserves every invented September 22 result');
const sep22V1511Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedSep22V1511)}))`));
const sep22V1511ById=Object.fromEntries(sep22V1511Definition.exercises.map(exercise=>[exercise.id,exercise]));
assert.equal(sep22V1511ById.deadlift.prescription,'175 lb total for 3 × 5');
assert.equal(sep22V1511ById.deadlift.targetLoad,175);
assert.equal(sep22V1511ById.handReleasePushups.prescription,'4 × 9');
assert.match(sep22V1511ById.squatOrLegPress.prescription,/above 140 lb.*3 × 8–10/);
assert.equal(sep22V1511ById.squatOrLegPress.targetLoad,undefined,'the historical generic leg-press prescription never acquires the active 160-lb target');
assert.equal(sep22V1511ById.seatedRow.prescription,'132 lb displayed on the same cable setup for 3 × 10');
assert.equal(sep22V1511ById.seatedRow.targetLoad,undefined,'the historical setup-specific row cue never acquires the active 154-lb target');
const sep22Results=Object.fromEntries(normalizedSep22V1511.exercises.map(exercise=>[exercise.exerciseId,exercise]));
const sep22DeadliftAdherence=JSON.parse(evaluate(`JSON.stringify(prescriptionAdherenceDetail(${JSON.stringify(sep22V1511ById.deadlift)},${JSON.stringify(sep22Results.deadlift)}))`));
assert.equal(sep22DeadliftAdherence.value,'modified','the invented 185-lb result is assessed above the saved 175-lb target');
assert.ok(sep22DeadliftAdherence.reasons.some(reason=>reason.code==='load_above_target'&&reason.expected===175&&reason.actual===185));
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(sep22V1511ById.handReleasePushups)},${JSON.stringify(sep22Results.handReleasePushups)})`),'met');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(sep22V1511ById.squatOrLegPress)},${JSON.stringify(sep22Results.squatOrLegPress)})`),'met','the historical generic leg-press cue is not rewritten into an exact active load target');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(sep22V1511ById.seatedRow)},${JSON.stringify(sep22Results.seatedRow)})`),'met','the historical stack cue is not rewritten into an exact active row target');
const editedSep22V1511=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedSep22V1511)},notes:'Invented edited September 22 note.'}))`));
assert.deepEqual(editedSep22V1511.prescriptionSnapshot,syntheticSep22V1511Strength2Fixture.prescriptionSnapshot,'editing preserves the September 22 v1.5.11 snapshot');
assert.deepEqual(editedSep22V1511.exercises,syntheticSep22V1511Strength2Fixture.exercises,'editing preserves the September 22 results');
const importedSep22V1511=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticSep22V1511Strength2Fixture))})))`));
assert.deepEqual(importedSep22V1511.prescriptionSnapshot,syntheticSep22V1511Strength2Fixture.prescriptionSnapshot,'JSON import preserves the September 22 v1.5.11 snapshot');
assert.deepEqual(importedSep22V1511.exercises,syntheticSep22V1511Strength2Fixture.exercises,'JSON import preserves every September 22 result');
elements.exportFrom.value='2026-09-22';
elements.exportTo.value='2026-09-22';
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticSep22V1511Strength2Fixture)})]`);
const sep22V1511Markdown=evaluate('buildMd()');
assert.match(sep22V1511Markdown,/\*\*Program:\*\* AFT Foundation Block 1 · version 1\.5\.33/,'the export header uses the current public-app version');
assert.match(sep22V1511Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.11/,'the September 22 session retains its immutable saved version');
assert.match(sep22V1511Markdown,/Trap-bar deadlift[\s\S]*Planned: 175 lb total for 3 × 5[\s\S]*Prescription adherence: Modified[\s\S]*Load above target: 185 lb completed vs 175 lb prescribed[\s\S]*185 lb total/);
assert.match(sep22V1511Markdown,/Leg press[\s\S]*Planned: Next smallest comparable increment above 140 lb[\s\S]*Completed result: Leg press · 160 lb plates total \(80 lb\/side; carriage excluded\)/);
assert.match(sep22V1511Markdown,/Seated cable row[\s\S]*Planned: 132 lb displayed[\s\S]*Completed result: Seated cable row · 154 lb/);
assert.doesNotMatch(sep22V1511Markdown,/Current coach-directed run stage/);
const sep22V1511Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(sep22V1511Backup.version,11);
assert.equal(sep22V1511Backup.currentProgram.version,'1.5.33');
assert.deepEqual(sep22V1511Backup.entries[0].prescriptionSnapshot,syntheticSep22V1511Strength2Fixture.prescriptionSnapshot,'JSON backup preserves the complete September 22 snapshot');
assert.deepEqual(sep22V1511Backup.entries[0].exercises,syntheticSep22V1511Strength2Fixture.exercises,'JSON backup preserves every September 22 result');
const sep22V1511Csv=evaluate('buildCsv()');
assert.match(sep22V1511Csv,/"1\.5\.11"/);
assert.match(sep22V1511Csv,/"175 lb total for 3 × 5"/);
assert.match(sep22V1511Csv,/"Next smallest comparable increment above 140 lb on the same machine\/setup for 3 × 8–10"/);
assert.match(sep22V1511Csv,/"Leg press · 160 lb plates total \(80 lb\/side; carriage excluded\) · 3 sets · reps 10, 10, 10 · RPE 7"/);
assert.match(sep22V1511Csv,/"132 lb displayed on the same cable setup for 3 × 10"/);
assert.equal(evaluate(`persistEntries('Before synthetic September 22 persistence test')`),true);
const reloadedSep22V1511=JSON.parse(evaluate('JSON.stringify(loadEntries()[0])'));
assert.deepEqual(reloadedSep22V1511.prescriptionSnapshot,syntheticSep22V1511Strength2Fixture.prescriptionSnapshot,'local persistence preserves the September 22 v1.5.11 snapshot');
assert.deepEqual(reloadedSep22V1511.exercises,syntheticSep22V1511Strength2Fixture.exercises,'local persistence preserves every September 22 result');

const syntheticSep18V159Strength1Fixture=JSON.parse(evaluate(`JSON.stringify((()=>{
 const prescriptionSnapshot=frozenV1528Strength1Snapshot();
 const historicalPushups=prescriptionSnapshot.exercises.find(exercise=>exercise.id==='handReleasePushups');
 Object.assign(historicalPushups,{
  prescription:'5 × 11',sets:5,targetRpe:'6–8',
  coachingNotes:'Keep all five sets equal, technically clean, and submaximal. Maintain strong whole-body bracing, stop before failure, and do not turn any set into a maximal test.'
 });
 delete historicalPushups.prescribedReps;
 const historicalPress=prescriptionSnapshot.exercises.find(exercise=>exercise.id==='overheadPress');
 Object.assign(historicalPress,{
  prescription:'30 lb per hand for 3 × 9',targetLoad:30,targetRpe:'7–9',
  coachingNotes:'Hold the current 30 lb-per-hand load until all three sets of 9 are completed cleanly. Do not increase the load, add make-up repetitions, or turn the target into a failure test.'
 });
 return {
  id:'synthetic-sep18-v159-strength1',date:'2026-09-18',updatedAt:'2026-09-18T18:00:00.000Z',
  dayKey:'strengthUpperAft',dayLabel:'Strength 1 — Upper Body and AFT Calisthenics',sessionType:'primary',advancesPrimaryRotation:true,
  programId:PROGRAM.id,programName:PROGRAM.name,programVersion:'1.5.9',programEffectiveDate:'2026-09-17',activeRunStage:4,
  targetSessionRpe:'6–7',duration:'64',sessionRpe:'7',painDuring:'0',notes:'Invented snapshot-compatibility fixture.',
  prescriptionSnapshot,
  exercises:[{
   exerciseId:'overheadPress',name:'Seated dumbbell overhead press',type:'weighted',unit:'lb per hand',
   variation:'Seated dumbbell press',load:'30',sets:'3',reps:'9, 9, 9',rpe:'8',completed:true,
   notes:'Invented historical press result.'
  }]
 };
})())`));
const normalizedSep18V159=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticSep18V159Strength1Fixture)}))`));
assert.deepEqual(normalizedSep18V159.prescriptionSnapshot,syntheticSep18V159Strength1Fixture.prescriptionSnapshot,'normalization preserves the complete invented September 18 v1.5.9 snapshot');
assert.deepEqual(normalizedSep18V159.exercises,syntheticSep18V159Strength1Fixture.exercises,'normalization preserves every invented September 18 result');
const sep18V159Definition=JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedSep18V159)}))`));
const sep18V159PressDefinition=sep18V159Definition.exercises.find(exercise=>exercise.id==='overheadPress');
assert.equal(sep18V159PressDefinition.prescription,'30 lb per hand for 3 × 9');
assert.equal(sep18V159PressDefinition.targetLoad,30);
assert.equal(sep18V159PressDefinition.targetRpe,'7–9');
assert.equal(evaluate(`prescriptionAdherence(${JSON.stringify(sep18V159PressDefinition)},${JSON.stringify(normalizedSep18V159.exercises[0])})`),'met','the historical result is assessed against its saved v1.5.9 target');
const editedSep18V159=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(normalizedSep18V159)},notes:'Invented edited history note.'}))`));
assert.deepEqual(editedSep18V159.prescriptionSnapshot,syntheticSep18V159Strength1Fixture.prescriptionSnapshot,'editing never replaces the v1.5.9 snapshot with active targets');
assert.deepEqual(editedSep18V159.exercises,syntheticSep18V159Strength1Fixture.exercises,'editing preserves the historical results');
const importedSep18V159=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticSep18V159Strength1Fixture))})))`));
assert.deepEqual(importedSep18V159.prescriptionSnapshot,syntheticSep18V159Strength1Fixture.prescriptionSnapshot,'JSON import preserves the v1.5.9 snapshot');
assert.deepEqual(importedSep18V159.exercises,syntheticSep18V159Strength1Fixture.exercises,'JSON import preserves the v1.5.9 results');
elements.exportFrom.value='2026-09-18';
elements.exportTo.value='2026-09-18';
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticSep18V159Strength1Fixture)})]`);
const sep18V159Markdown=evaluate('buildMd()');
assert.match(sep18V159Markdown,/\*\*Program:\*\* AFT Foundation Block 1 · version 1\.5\.33/,'the export header uses the current v1.5.33 program');
assert.doesNotMatch(sep18V159Markdown,/Current coach-directed run stage/,'current-program exports omit an active AFT run-stage line');
assert.match(sep18V159Markdown,/active run stage 4/,'historical session metadata retains its saved AFT run stage');
assert.match(sep18V159Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.9/,'the September 18 session retains its saved public-app version');
assert.match(sep18V159Markdown,/Seated dumbbell overhead press[\s\S]*Planned: 30 lb per hand for 3 × 9/,'the September 18 press target remains frozen');
const sep18V159Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.deepEqual(sep18V159Backup.entries[0].prescriptionSnapshot,syntheticSep18V159Strength1Fixture.prescriptionSnapshot,'JSON backup preserves the complete v1.5.9 snapshot');
assert.deepEqual(sep18V159Backup.entries[0].exercises,syntheticSep18V159Strength1Fixture.exercises,'JSON backup preserves every v1.5.9 result');
assert.equal(evaluate(`persistEntries('Before synthetic September 18 persistence test')`),true);
const reloadedSep18V159=JSON.parse(evaluate('JSON.stringify(loadEntries()[0])'));
assert.deepEqual(reloadedSep18V159.prescriptionSnapshot,syntheticSep18V159Strength1Fixture.prescriptionSnapshot,'local persistence preserves the v1.5.9 snapshot');
assert.deepEqual(reloadedSep18V159.exercises,syntheticSep18V159Strength1Fixture.exercises,'local persistence preserves every v1.5.9 result');

elements.exportFrom.value='2026-08-07';
elements.exportTo.value='2026-08-07';
evaluate(`entries=[
 {
  id:'july-31-day-4',date:'2026-07-31',updatedAt:'2026-07-31T19:00:00.000Z',dayKey:'day4',dayLabel:'Day 4 — Run and Calisthenics',sessionType:'primary',programVersion:'1.2',
  prescriptionSnapshot:{sessionKey:'day4',sessionType:'primary',label:'Day 4 — Run and Calisthenics',exercises:[
   {id:'mobility',name:'Mobility',prescription:'5–10 minutes',type:'timed'}
  ]},
  exercises:[{exerciseId:'mobility',name:'Mobility',type:'timed',times:'8',completed:true}]
 },
 {
  id:'august-3-hrpu',date:'2026-08-03',updatedAt:'2026-08-03T19:00:00.000Z',dayKey:'day2',dayLabel:'Day 2 — Upper Body and Easy Cardio',sessionType:'primary',programVersion:'1.3',
  exercises:[{exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'5',reps:'6, 6, 6, 6, 4',completed:true}]
 },
 {
  id:'august-7-day-4',date:'2026-08-07',updatedAt:'2026-08-07T19:00:00.000Z',dayKey:'day4',dayLabel:'Day 4 — Run and Calisthenics',sessionType:'primary',programId:PROGRAM.id,programName:PROGRAM.name,
  programVersion:'1.3',programEffectiveDate:'2026-08-01',activeRunStage:2,duration:'45',sessionRpe:'6',painDuring:'2',painLocation:'synthetic test shoulder',
  prescriptionSnapshot:{sessionKey:'day4',sessionType:'primary',label:'Day 4 — Run and Calisthenics',targetSessionRpe:'6–7',exercises:[
   {id:'primaryRun',name:'Walk / run intervals',prescription:'Stage 2 — 1:00 walk / 1:30 run × 8',type:'run',runStage:2},
   {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'4 × 6',type:'body',sets:4},
   {id:'plank',name:'Front plank',prescription:'Set 1: 30 sec · Set 2: 30 sec · Set 3: 25 sec',type:'timed',sets:3,prescribedTimes:['0:30','0:30','0:25']},
   {id:'mobility',name:'Mobility',prescription:'5–10 minutes',type:'timed'}
  ]},
  exercises:[
   {exerciseId:'primaryRun',name:'Walk / run intervals',type:'run',runStage:'2',walkMinutes:'1',runMinutes:'1.5',rounds:'8',completedRounds:'8',programmedIntervalTime:'20:00',totalTime:'23:00',distance:'1.81',warmupMinutes:'5',runPain:'2',rpe:'6',completed:true,exercisePain:{severity:2,laterality:'bilateral',location:'synthetic test shoulder',causedExerciseToStop:false,note:'Synthetic fixture exercise-pain note.'}},
   {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'4',reps:'6, 6, 6, 6',completed:true},
   {exerciseId:'plank',name:'Front plank',type:'timed',sets:'3',times:'30, 30, 30',completed:true},
   {exerciseId:'mobility',name:'Mobility',type:'timed',times:'8',completed:true}
  ]
 }
].map(normalizeEntry)`);
assert.equal(evaluate(`definitionForSavedEntry(entries.find(entry=>entry.id==='august-7-day-4')).exercises.find(exercise=>exercise.id==='primaryRun').runStage`),2,'the historical August 7 prescription remains Stage 2');
assert.equal(evaluate(`weeklyMetricsForSelection(filtered(),entries)[0].pushups`),52,'a narrow export still uses the full Monday–Sunday practice total');
const august7Markdown=evaluate('buildMd()');
assert.match(august7Markdown,/\| Aug 3, 2026 \| 52 \| 0 \| 0 \| 0 \| 52 \| 1:30 \|/);
assert.match(august7Markdown,/Walk \/ run intervals[\s\S]*Prescription adherence: Met/);
assert.match(august7Markdown,/Total elapsed time: 23:00/);
assert.match(august7Markdown,/Exercise-specific pain: 2\/10 · Bilateral · synthetic test shoulder · did not stop the exercise/);
assert.match(august7Markdown,/Exercise-pain note:[\s\S]*Synthetic fixture exercise-pain note\./);
assert.match(august7Markdown,/Run discomfort: 2\/10[\s\S]*Exercise RPE: 6\/10/);
assert.match(august7Markdown,/Previous comparable result:[\s\S]*Timed results: 8:00/,'legacy mobility is interpreted from its saved minute-based prescription');
assert.equal(evaluate(`(()=>{const entry=normalizeEntry(JSON.parse(JSON.stringify(entries.find(item=>item.id==='july-31-day-4'))));const definition=definitionForSavedEntry(entry).exercises[0];return compactResultSummary(definition,entry.exercises[0])})()`),'8:00','JSON round-trip preserves definition-aware legacy mobility display');

elements.exportFrom.value='2026-08-05';
elements.exportTo.value='2026-08-05';
evaluate('entries=[august5Fixture]');
const august5Markdown=evaluate('buildMd()');
assert.match(august5Markdown,/Romanian deadlift[\s\S]*Prescription adherence: Modified[\s\S]*Load above target: 105 lb completed vs 95 lb prescribed/);
assert.ok(august5Markdown.indexOf('**Farmer carry**')<august5Markdown.indexOf('**Backward sled drag**'));
assert.ok(august5Markdown.indexOf('**Backward sled drag**')<august5Markdown.indexOf('**Forward sled push**'));
assert.match(august5Markdown,/Direction: Backward drag/);
assert.match(august5Markdown,/Distance: Unknown \/ not recorded/);
assert.match(august5Markdown,/Load: Unknown \/ not recorded/);
assert.match(august5Markdown,/Backward sled drag was added outside the versioned prescription/);
assert.match(august5Markdown,/Forward sled push was added outside the versioned prescription/);
assert.match(august5Markdown,/Historical circuit used approximately 30 seconds of hard cardio/);
const august5Csv=evaluate('buildCsv()');
assert.match(august5Csv,/"adherence_reasons"/);
assert.match(august5Csv,/"circuit_components_json"/);
assert.match(august5Csv,/"backwardSledDrag"/);
assert.match(august5Csv,/""loadMode"":""unknown""/);
assert.match(august5Csv,/"Load above target: 105 lb completed vs 95 lb prescribed"/);
elements.exportFrom.value='2026-08-12';
elements.exportTo.value='2026-08-12';
evaluate('entries=[directiveFixture]');
const directiveMarkdown=evaluate('buildMd()');
assert.match(directiveMarkdown,/Applied coach directive: Next Day 3 only/);
assert.match(directiveMarkdown,/Coach-directive adherence: Met/);
assert.match(directiveMarkdown,/Prescription adherence: Modified/);
const directiveCsv=evaluate('buildCsv()');
assert.match(directiveCsv,/"day3-sled-exposure-after-2026-08-05"/);
assert.match(directiveCsv,/"met"/);

elements.exportFrom.value='2026-07-01';
elements.exportTo.value='2026-08-03';
evaluate(`{
 const snapshot=snapshotSession(LEGACY_SESSIONS.day2);
 const savedPress=snapshot.exercises.find(exercise=>exercise.id==='overheadPress');
 savedPress.prescription='3 × 8–10';
 delete savedPress.targetLoad;
 delete savedPress.targetLoadVariation;
 const savedRow=snapshot.exercises.find(exercise=>exercise.id==='chestSupportedRow');
 savedRow.name='Chest-supported or machine row';
 savedRow.prescription='3 × 10–12';
 delete savedRow.targetLoad;
 delete savedRow.targetLoadVariation;
 const savedLateral=snapshot.exercises.find(exercise=>exercise.id==='lateralRaise');
 savedLateral.name='Dumbbell lateral raises';
 delete savedLateral.variations;
 delete savedLateral.defaultVariation;
 entries=[
  {
   id:'july-27-day-2',date:'2026-07-27',updatedAt:'2026-07-27T18:00:00.000Z',dayKey:'day2',dayLabel:'Day 2 — Upper Body and Easy Cardio',sessionType:'primary',programVersion:'1.2',
   exercises:[
    {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'5',reps:'10, 8, 4, 5, 5',rpe:'8',completed:true},
    {exerciseId:'overheadPress',name:'Seated dumbbell overhead press',type:'weighted',unit:'lb per hand',variation:'Seated dumbbell press',load:'25',sets:'3',reps:'8, 8, 8',rpe:'6',completed:true},
    {exerciseId:'lateralRaise',name:'Dumbbell lateral raises',type:'weighted',unit:'lb per hand',variation:'Machine lateral raise',load:'20',sets:'2',reps:'12, 12',rpe:'6',completed:true}
   ]
  },
  {
   id:'august-3-day-2',date:'2026-08-03',updatedAt:'2026-08-03T19:00:00.000Z',dayKey:'day2',dayLabel:'Day 2 — Upper Body and Easy Cardio',sessionType:'primary',
   programId:PROGRAM.id,programName:PROGRAM.name,programVersion:'1.3',programEffectiveDate:'2026-08-01',duration:'65',sessionRpe:'7',preSoreness:'1',readiness:'2',sleepQuality:'fair',painDuring:'2',painLocation:'synthetic test shoulder',
   notes:'Synthetic fixture recovery note.',prescriptionSnapshot:snapshot,
   exercises:[
    {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'5',reps:'6, 6, 6, 6, 4',rpe:'7',completed:true},
    {exerciseId:'verticalPull',name:'Lat pulldown',type:'weighted',unit:'lb',variation:'Lat pulldown',load:'132',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true,notes:'Original pulldown note.'},
    {exerciseId:'overheadPress',name:'Seated dumbbell overhead press',type:'weighted',unit:'lb per hand',variation:'Seated dumbbell press',load:'25',sets:'3',reps:'8, 8, 6',rpe:'8',completed:true},
    {exerciseId:'chestSupportedRow',name:'Chest-supported or machine row',type:'weighted',unit:'lb',variation:'Machine row',load:'77',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true},
    {exerciseId:'lateralRaise',name:'Dumbbell lateral raises',type:'weighted',unit:'lb per hand',load:'10',sets:'2',reps:'10, 10',rpe:'7',completed:true,exercisePain:{severity:2,location:'synthetic test shoulder',laterality:'bilateral',note:'Synthetic fixture exercise-pain note.',causedExerciseToStop:false}},
    {exerciseId:'trunkStability',name:'Dead bug or Pallof press',type:'body',variation:'Dead bug',sets:'3',reps:'10, 10, 10',rpe:'6',completed:true},
    {exerciseId:'easyCardio',name:'Easy cardio',type:'cardio',modality:'Stationary bike',minutes:'20',distance:'5.5',outputUnit:'mi',rpe:'4',completed:true}
   ]
  },
  {
   id:'august-5-day-2',date:'2026-08-05',updatedAt:'2026-08-05T19:00:00.000Z',dayKey:'day2',dayLabel:'Day 2 — Upper Body and Easy Cardio',sessionType:'primary',programVersion:'1.3',
   exercises:[{exerciseId:'overheadPress',name:'Seated dumbbell overhead press',type:'weighted',unit:'lb per hand',variation:'Seated dumbbell press',load:'30',sets:'3',reps:'8, 8, 8',rpe:'7',completed:true}]
  }
 ];
}`);
const august3Adherence=JSON.parse(evaluate(`JSON.stringify((()=>{
 const entry=entries.find(item=>item.id==='august-3-day-2');
 const definition=definitionForSavedEntry(entry);
 return Object.fromEntries(definition.exercises.map((planned,index)=>[
  planned.id,prescriptionAdherence(planned,findSavedExercise(planned,entry.exercises,index))
 ]));
})())`));
assert.equal(august3Adherence.handReleasePushups,'below_target');
assert.equal(august3Adherence.verticalPull,'met');
assert.equal(august3Adherence.overheadPress,'below_target');
assert.equal(august3Adherence.chestSupportedRow,'met');
assert.equal(august3Adherence.lateralRaise,'below_target');
assert.equal(august3Adherence.trunkStability,'met');
assert.equal(august3Adherence.easyCardio,'below_target');
const august3Markdown=evaluate('buildMd()');
assert.match(august3Markdown,/## AFT-event practice volume/);
assert.match(august3Markdown,/Practice volume reflects accumulated training work and is not a benchmark or official AFT event result\./);
assert.match(august3Markdown,/sleep quality Fair/);
assert.match(august3Markdown,/Active coach note: Use a pain-free machine or cuffed-cable variation/);
assert.match(august3Markdown,/Exercise-specific pain: 2\/10 · Bilateral · synthetic test shoulder · did not stop the exercise/);
assert.match(august3Markdown,/Exercise-pain note:[\s\S]*Synthetic fixture exercise-pain note\./);
const august3Section=august3Markdown.slice(august3Markdown.indexOf('### Aug 3, 2026'));
assert.equal((august3Section.match(/Previous comparable result:/g)||[]).length,2,'only push-ups and overhead press have a directly comparable prior result');
assert.match(august3Section,/Previous comparable result:[\s\S]*Date: Jul 27, 2026[\s\S]*Repetitions: 10, 8, 4, 5, 5[\s\S]*Total repetitions: 32/);
assert.match(august3Section,/Previous comparable result:[\s\S]*Load: 25 lb\/hand[\s\S]*Repetitions: 8, 8, 8[\s\S]*Exercise RPE: 6\/10/);
assert.doesNotMatch(august3Section,/Load: 30 lb\/hand/,'future workouts are never selected as previous results');
assert.doesNotMatch(august3Section,/Load: 20 lb\/hand/,'incompatible lateral-raise equipment is omitted');
const august3Json=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(august3Json.version,11);
assert.equal(august3Json.entries.find(entry=>entry.id==='august-3-day-2').sleepQuality,'fair');
assert.equal(august3Json.entries.find(entry=>entry.id==='august-3-day-2').exercises.find(exercise=>exercise.exerciseId==='lateralRaise').exercisePain.laterality,'bilateral');
const august3Csv=evaluate('buildCsv()');
assert.match(august3Csv,/"sleep_quality"/);
assert.match(august3Csv,/"prescription_adherence"/);
assert.match(august3Csv,/"exercise_pain_severity"/);
assert.match(august3Csv,/"fair"/);
assert.match(august3Csv,/"synthetic test shoulder"/);
const august3RoundTrip=evaluate(`normalizeEntry(${JSON.stringify(JSON.parse(evaluate('JSON.stringify(entries.find(item=>item.id==="august-3-day-2"))')))})`);
assert.equal(august3RoundTrip.sleepQuality,'fair');
assert.equal(august3RoundTrip.exercises.find(exercise=>exercise.exerciseId==='lateralRaise').exercisePain.severity,2);
const overrideRoundTrip=evaluate(`normalizeEntry({id:'override',date:'2026-08-03',dayKey:'day2',exercises:[{exerciseId:'overheadPress',type:'weighted',adherenceOverride:{value:'met',reason:'Coach-approved modification'}}]})`);
assert.equal(overrideRoundTrip.exercises[0].adherenceOverride.reason,'Coach-approved modification');
const overrideBackup=JSON.parse(evaluate(`entries=[normalizeEntry({id:'override',date:'2026-08-03',dayKey:'day2',exercises:[{exerciseId:'overheadPress',type:'weighted',adherenceOverride:{value:'met',reason:'Coach-approved modification'}}]})];JSON.stringify(buildJsonBackup())`));
assert.equal(overrideBackup.entries[0].exercises[0].adherenceOverride.value,'met');

elements.exportFrom.value='2026-07-01';
elements.exportTo.value='2026-07-31';
evaluate(`entries=[{
 id:'saved',
 date:'2026-07-29',
 dayKey:'day4',
 dayLabel:'Day 4 — Run and Calisthenics',
 sessionType:'primary',
 programId:PROGRAM.id,
 programName:PROGRAM.name,
 programVersion:'1.2',
 programEffectiveDate:'2026-07-29',
 activeRunStage:1,
 duration:'30',
 sessionRpe:'6',
 preSoreness:'2',
 readiness:'4',
 painDuring:'0',
 painLocation:'',
 postSoreness:'',
 notes:'Good session.\\nEnergy stayed steady.',
 prescriptionSnapshot:{sessionKey:'day4',sessionType:'primary',label:'Day 4 — Run and Calisthenics',targetSessionRpe:'6–7',exercises:[
  {id:'primaryRun',name:'Walk / run intervals',prescription:'Stage 1 — 1:00 walk / 1:00 run × 10',type:'run',runStage:1}
 ]},
 exercises:[
  {exerciseId:'primaryRun',name:'Walk / run intervals',prescription:'Stage 1',type:'run',runStage:'1',walkMinutes:'1',runMinutes:'1',rounds:'10',completedRounds:'10',programmedIntervalTime:'20:00',totalTime:'24:00',distance:'1.86',deviceReportedPace:'14:16',runPain:'0',completed:true,rpe:'5',notes:'Relaxed pace.\\nNo pain.'}
 ]
}]`);
const markdown=evaluate('buildMd()');
assert.match(markdown,/AFT Foundation Block 1 · version 1\.5\.33/);
assert.doesNotMatch(markdown,/Current coach-directed run stage/,'current export headers do not advertise an AFT-managed run stage');
assert.match(markdown,/active run stage 1/,'historical entries keep their saved run-stage metadata');
assert.match(markdown,/Program: AFT Foundation Block 1 · version 1\.2/,'historical entry version must remain visible');
assert.match(markdown,/Planned:/);
assert.match(markdown,/Status: Completed/);
assert.match(markdown,/Programmed interval time: 20:00/);
assert.match(markdown,/Total elapsed time: 24:00/);
assert.match(markdown,/Calculated average pace: 12:54\/mi \(based on total elapsed time\)/);
assert.match(markdown,/Device-reported pace: 14:16\/mi/);
assert.doesNotMatch(markdown,/undefined\/10/,'missing legacy pain must stay out of the report');
assert.match(markdown,/Exercise notes:[\s\S]*Relaxed pace\.[\s\S]*No pain\./);
assert.match(markdown,/Post-session notes:[\s\S]*Good session\.[\s\S]*Energy stayed steady\./);
assert.ok(markdown.endsWith('Review this training block, compare the completed results with the prescribed targets, identify recovery or injury concerns, and provide the next coach-directed program update while keeping the November Army Fitness Test goal in mind.\n'));
const csv=evaluate('buildCsv()');
assert.match(csv,/"programmed_interval_time"/);
assert.match(csv,/"total_elapsed_time"/);
assert.match(csv,/"calculated_average_pace"/);
assert.match(csv,/"device_reported_pace"/);
assert.match(csv,/"variation_id"/);
assert.match(csv,/"20:00"/);
assert.match(csv,/"12:54"/);
assert.match(csv,/"14:16"/);
assert.match(csv,/"Relaxed pace\.\nNo pain\."/);
const jsonBackup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(jsonBackup.version,11);
assert.equal(jsonBackup.currentProgram.version,'1.5.33');
assert.equal(jsonBackup.currentProgram.runStage,null,'JSON backup metadata records that the current AFT program has no run stage');
assert.equal(jsonBackup.entries[0].exercises[0].deviceReportedPace,'14:16');

elements.exportFrom.value='2026-09-03';
elements.exportTo.value='2026-09-03';
evaluate(`entries=[normalizeEntry(${syntheticSep3V151Day3Fixture})]`);
const sep3Markdown=evaluate('buildMd()');
assert.match(sep3Markdown,/\*\*Program:\*\* AFT Foundation Block 1 · version 1\.5\.33/,'the export header uses the current public-app version');
assert.match(sep3Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.1/,'the September 3 session retains its immutable saved version');
assert.match(sep3Markdown,/Romanian deadlift[\s\S]*Planned: 135 lb total for 2 × 8/,'the September 3 export uses its saved prescription snapshot');
assert.doesNotMatch(sep3Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.2/,'the unapplied v1.5.2 app version is never synthesized');

elements.exportFrom.value='2026-09-05';
elements.exportTo.value='2026-09-05';
evaluate(`entries=[normalizeEntry(${syntheticSep5V153Day4Fixture})]`);
const sep5Markdown=evaluate('buildMd()');
assert.match(sep5Markdown,/\*\*Program:\*\* AFT Foundation Block 1 · version 1\.5\.33/,'the export header uses the current v1.5.33 program');
assert.match(sep5Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.3/,'the September 5 session retains its immutable saved version');
assert.match(sep5Markdown,/Front plank[\s\S]*Planned: 3 × 45 sec/,'the September 5 export uses its saved plank prescription');
assert.doesNotMatch(sep5Markdown,/Front plank[\s\S]*Planned: 3 × 50 sec/,'the active plank target does not rewrite September 5 history');

const alternativeExportFixture=JSON.parse(JSON.stringify(syntheticSep10V155AlternativeFixture));
elements.exportFrom.value='2026-09-10';
elements.exportTo.value='2026-09-10';
evaluate(`entries=[normalizeEntry(${JSON.stringify(alternativeExportFixture)})]`);
const alternativeMarkdown=evaluate('buildMd()');
assert.match(alternativeMarkdown,/\*\*Primary sessions:\*\* 1/,'the alternative counts as a primary workout in coach export totals');
assert.match(alternativeMarkdown,/Day 1 — Illness Recovery/);
assert.match(alternativeMarkdown,/Session category: Primary workout/);
assert.match(alternativeMarkdown,/Rotation equivalent: Day 1 — Deadlift and Intervals/);
assert.match(alternativeMarkdown,/Coach instructions: Stop for symptom recurrence/);
assert.doesNotMatch(alternativeMarkdown,/Session category: Recovery session/);
const alternativeJson=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(alternativeJson.version,11,'the additive rotation mapping does not require a schema migration');
assert.equal(alternativeJson.entries[0].dayKey,'day1IllnessRecovery');
assert.equal(alternativeJson.entries[0].rotationDayKey,'day1');
assert.equal(alternativeJson.entries[0].sessionType,'primary');
assert.equal(alternativeJson.entries[0].advancesPrimaryRotation,true);
assert.equal(alternativeJson.entries[0].prescriptionSnapshot.rotationDayKey,'day1');
assert.deepEqual(alternativeJson.entries[0].prescriptionSnapshot,syntheticSep10V155AlternativeFixture.prescriptionSnapshot,'JSON export preserves the complete retired prescription snapshot');
assert.deepEqual(alternativeJson.entries[0].exercises,syntheticSep10V155AlternativeFixture.exercises,'JSON export preserves all retired-session results');
const alternativeCsv=evaluate('buildCsv()');
assert.match(alternativeCsv,/"session_key","day","rotation_day_key","advances_primary_rotation","coach_directed_alternative"/);
assert.match(alternativeCsv,/"primary","day1IllnessRecovery","Day 1 — Illness Recovery","day1","yes","yes"/,'CSV preserves the session and rotation mapping');
assert.equal(evaluate('nextWorkoutDay(entries)'),'strengthUpperAft','retired primary history defaults to the first active session at the rotation boundary');
assert.equal(evaluate(`persistEntries('Before alternative persistence test')`),true);
const locallyPersistedAlternative=JSON.parse(storage.get('aftWorkoutEntries.v1'))[0];
assert.equal(locallyPersistedAlternative.dayKey,'day1IllnessRecovery');
assert.equal(locallyPersistedAlternative.rotationDayKey,'day1');
assert.equal(locallyPersistedAlternative.prescriptionSnapshot.rotationDayKey,'day1','local persistence keeps the immutable mapping snapshot');
assert.deepEqual(locallyPersistedAlternative.prescriptionSnapshot,syntheticSep10V155AlternativeFixture.prescriptionSnapshot,'local persistence keeps the complete retired prescription');
assert.deepEqual(locallyPersistedAlternative.exercises,syntheticSep10V155AlternativeFixture.exercises,'local persistence keeps every historical result');
const reloadedHistoricalAlternative=JSON.parse(evaluate('JSON.stringify(loadEntries()[0])'));
assert.equal(reloadedHistoricalAlternative.dayKey,'day1IllnessRecovery','local reload accepts a snapshot-backed retired session key');
assert.deepEqual(reloadedHistoricalAlternative.prescriptionSnapshot,syntheticSep10V155AlternativeFixture.prescriptionSnapshot);
assert.deepEqual(reloadedHistoricalAlternative.exercises,syntheticSep10V155AlternativeFixture.exercises);
const recoveredHistoricalMapping=JSON.parse(evaluate(`JSON.stringify((()=>{const raw=${JSON.stringify(syntheticSep10V155AlternativeFixture)};delete raw.rotationDayKey;delete raw.advancesPrimaryRotation;return normalizeEntry(raw)})())`));
assert.equal(recoveredHistoricalMapping.rotationDayKey,'day1','import normalization can recover the mapping from the immutable snapshot without an active definition');
assert.equal(recoveredHistoricalMapping.advancesPrimaryRotation,true);

elements.exportFrom.value='2026-09-13';
elements.exportTo.value='2026-09-13';
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticSep13V156Day2Fixture)})]`);
const sep13Markdown=evaluate('buildMd()');
assert.match(sep13Markdown,/\*\*Program:\*\* AFT Foundation Block 1 · version 1\.5\.33/,'the export header uses the current v1.5.33 program');
assert.match(sep13Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.6/,'the September 13 session retains its saved public-app version');
assert.match(sep13Markdown,/Hand-release push-ups[\s\S]*Planned: 5 × 10/,'the September 13 push-up target remains frozen');
assert.match(sep13Markdown,/Lat pulldown[\s\S]*Planned: Next smallest increment above 165 lb[\s\S]*approximately 176 lb/,'the September 13 pulldown target remains frozen');
assert.match(sep13Markdown,/Seated dumbbell overhead press[\s\S]*Planned: 30 lb per hand for 3 × 9/,'the September 13 OHP target remains frozen');
assert.match(sep13Markdown,/Machine row[\s\S]*Planned: Next smallest increment above 99 lb[\s\S]*approximately 110 lb/,'the September 13 row target remains frozen');
assert.match(sep13Markdown,/Cable lateral raise[\s\S]*Planned: 33 lb displayed per side[\s\S]*2 × 20/,'the September 13 lateral-raise target remains frozen');
assert.match(sep13Markdown,/Cable fly \/ pec deck[\s\S]*Planned: 77 lb displayed[\s\S]*2 × 15/,'the September 13 pec-deck target remains frozen');
assert.doesNotMatch(sep13Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.2/,'v1.5.2 is never synthesized into public history');
const sep13Json=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.equal(sep13Json.version,11,'the v1.5.9 session-layout update keeps data schema 11');
assert.deepEqual(sep13Json.entries[0].prescriptionSnapshot,syntheticSep13V156Day2Fixture.prescriptionSnapshot,'JSON export preserves the complete September 13 snapshot');
assert.deepEqual(sep13Json.entries[0].exercises,syntheticSep13V156Day2Fixture.exercises,'JSON export preserves every September 13 result');
const sep13Csv=evaluate('buildCsv()');
assert.match(sep13Csv,/"1\.5\.6"/,'CSV retains the historical program version');
assert.match(sep13Csv,/"5 × 10"/,'CSV uses the historical push-up prescription');
assert.match(sep13Csv,/"176"/,'CSV retains the historical seated-pulldown result');
assert.equal(evaluate('nextWorkoutDay(entries)'),'strengthUpperAft','legacy Day 2 history remains primary while the active boundary defaults to Strength 1');
assert.equal(evaluate(`persistEntries('Before September 13 persistence test')`),true);
const locallyPersistedSep13=JSON.parse(storage.get('aftWorkoutEntries.v1'))[0];
assert.deepEqual(locallyPersistedSep13.prescriptionSnapshot,syntheticSep13V156Day2Fixture.prescriptionSnapshot,'local persistence keeps the complete September 13 snapshot');
assert.deepEqual(locallyPersistedSep13.exercises,syntheticSep13V156Day2Fixture.exercises,'local persistence keeps every September 13 result');
const reloadedSep13=JSON.parse(evaluate('JSON.stringify(loadEntries()[0])'));
assert.equal(reloadedSep13.programVersion,'1.5.6');
assert.deepEqual(reloadedSep13.prescriptionSnapshot,syntheticSep13V156Day2Fixture.prescriptionSnapshot,'local reload keeps the immutable v1.5.6 snapshot');
assert.deepEqual(reloadedSep13.exercises,syntheticSep13V156Day2Fixture.exercises,'local reload keeps RPE, pain, notes, and all other results');

const syntheticV157LegacyDay3Fixture=JSON.parse(evaluate(`JSON.stringify({
 id:'synthetic-v157-legacy-day3',date:'2000-01-01',updatedAt:'2000-01-01T12:00:00.000Z',
 dayKey:'day3',dayLabel:LEGACY_SESSIONS.day3.label,sessionType:'primary',advancesPrimaryRotation:true,
 programId:PROGRAM.id,programName:PROGRAM.name,programVersion:'1.5.7',programEffectiveDate:'2026-09-14',activeRunStage:4,
 targetSessionRpe:LEGACY_SESSIONS.day3.targetSessionRpe,duration:'63',sessionRpe:'7',painDuring:'0',notes:'Invented compatibility result.',
 prescriptionSnapshot:snapshotSession(LEGACY_SESSIONS.day3),
 exercises:[
  {exerciseId:'romanianDeadlift',name:'Romanian deadlift',type:'weighted',variation:'Barbell',variationId:'barbell',load:'50',loadMode:'plates',barWeight:'45',sets:'2',reps:'8, 8',rpe:'7',completed:true,notes:'Invented clean-repetition result.'},
  {exerciseId:'gymConditioningCircuit',name:'Gym conditioning circuit',type:'circuit',circuitVersion:'foundation-1.4.5',rounds:'2',rpe:'7',completed:true,notes:'Invented two-round result.'},
  {exerciseId:'sidePlank',name:'Side plank',type:'timed',sets:'3',times:'45, 45, 45',rpe:'7',completed:true}
 ]
})`));
const normalizedV157Legacy=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(syntheticV157LegacyDay3Fixture)}))`));
assert.equal(normalizedV157Legacy.dayKey,'day3');
assert.equal(normalizedV157Legacy.programVersion,'1.5.7');
assert.equal(evaluate(`isPrimaryEntry(${JSON.stringify(normalizedV157Legacy)})`),true,'a v1.5.7 legacy Day 3 record remains primary after the active rotation changes');
assert.deepEqual(normalizedV157Legacy.prescriptionSnapshot,syntheticV157LegacyDay3Fixture.prescriptionSnapshot,'normalization preserves the invented v1.5.7 legacy snapshot');
assert.deepEqual(normalizedV157Legacy.exercises,syntheticV157LegacyDay3Fixture.exercises,'normalization preserves every invented legacy result');
const importedV157Legacy=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticV157LegacyDay3Fixture))})))`));
assert.deepEqual(importedV157Legacy.prescriptionSnapshot,syntheticV157LegacyDay3Fixture.prescriptionSnapshot,'JSON import normalization preserves the invented v1.5.7 snapshot');
assert.deepEqual(importedV157Legacy.exercises,syntheticV157LegacyDay3Fixture.exercises,'JSON import normalization preserves the invented v1.5.7 results');
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticV157LegacyDay3Fixture)})]`);
const v157LegacyBackup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.deepEqual(v157LegacyBackup.entries[0].prescriptionSnapshot,syntheticV157LegacyDay3Fixture.prescriptionSnapshot,'JSON backup preserves the invented v1.5.7 legacy snapshot');
assert.deepEqual(v157LegacyBackup.entries[0].exercises,syntheticV157LegacyDay3Fixture.exercises,'JSON backup preserves the invented v1.5.7 legacy results');
assert.equal(evaluate(`persistEntries('Before synthetic v1.5.7 legacy persistence test')`),true);
const reloadedV157Legacy=JSON.parse(evaluate('JSON.stringify(loadEntries()[0])'));
assert.deepEqual(reloadedV157Legacy.prescriptionSnapshot,syntheticV157LegacyDay3Fixture.prescriptionSnapshot,'local persistence preserves the invented v1.5.7 legacy snapshot');
assert.deepEqual(reloadedV157Legacy.exercises,syntheticV157LegacyDay3Fixture.exercises,'local persistence preserves the invented v1.5.7 legacy results');

const representativeLegacyEntries=JSON.parse(evaluate(`JSON.stringify(['day1','day2','day3','day4'].map((dayKey,index)=>normalizeEntry({
 id:'synthetic-legacy-'+dayKey,date:'2000-02-0'+(index+1),dayKey,dayLabel:LEGACY_SESSIONS[dayKey].label,
 sessionType:'primary',advancesPrimaryRotation:true,programVersion:'1.5.7',prescriptionSnapshot:snapshotSession(LEGACY_SESSIONS[dayKey]),
 exercises:[{exerciseId:LEGACY_SESSIONS[dayKey].exercises[0].id,name:LEGACY_SESSIONS[dayKey].exercises[0].name,type:LEGACY_SESSIONS[dayKey].exercises[0].type,completed:true,notes:'Invented legacy result.'}]
})))`));
assert.deepEqual(representativeLegacyEntries.map(entry=>entry.dayKey),['day1','day2','day3','day4']);
assert.equal(evaluate(`(${JSON.stringify(representativeLegacyEntries)}).every(isPrimaryEntry)`),true,'representative legacy Day 1–Day 4 records remain primary');
assert.equal(evaluate(`(${JSON.stringify(representativeLegacyEntries)}).every(entry=>definitionForSavedEntry(entry).key===entry.dayKey)`),true,'representative legacy Day 1–Day 4 snapshots remain editable');
const editedRepresentativeLegacy=JSON.parse(evaluate(`JSON.stringify((${JSON.stringify(representativeLegacyEntries)}).map(entry=>normalizeEntry({...entry,notes:'Invented edited legacy note.'})))`));
assert.equal(editedRepresentativeLegacy.every(entry=>entry.notes==='Invented edited legacy note.'),true);
assert.equal(editedRepresentativeLegacy.every((entry,index)=>JSON.stringify(entry.prescriptionSnapshot)===JSON.stringify(representativeLegacyEntries[index].prescriptionSnapshot)),true,'editing representative legacy entries never replaces their snapshots');
evaluate(`entries=(${JSON.stringify(representativeLegacyEntries)}).map(normalizeEntry)`);
const representativeLegacyBackup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
const importedRepresentativeLegacy=JSON.parse(evaluate(`JSON.stringify(${JSON.stringify(representativeLegacyBackup.entries)}.map(entry=>normalizeEntry(JSON.parse(JSON.stringify(entry)))))`));
assert.deepEqual(importedRepresentativeLegacy,representativeLegacyEntries,'representative legacy Day 1–Day 4 entries round-trip through JSON export and import normalization');
assert.equal(evaluate(`persistEntries('Before representative legacy persistence test')`),true);
assert.deepEqual(JSON.parse(evaluate('JSON.stringify(loadEntries())')),representativeLegacyEntries.slice().reverse(),'representative legacy Day 1–Day 4 entries round-trip through local persistence');
elements.exportFrom.value='2000-02-01';
elements.exportTo.value='2000-02-04';
assert.match(evaluate('buildMd()'),/\*\*Primary sessions:\*\* 4/,'legacy primary entries remain included in coach-export totals');

const syntheticSep16V159Run2Entry=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({
 id:'synthetic-sep16-v159-run2',date:'2026-09-16',updatedAt:'2026-09-16T18:00:00.000Z',
 dayKey:'runStageB',dayLabel:LEGACY_SESSIONS.runStageB.label,sessionType:'primary',advancesPrimaryRotation:true,
 programId:PROGRAM.id,programName:PROGRAM.name,programVersion:'1.5.9',programEffectiveDate:'2026-09-17',activeRunStage:4,
 targetSessionRpe:LEGACY_SESSIONS.runStageB.targetSessionRpe,duration:'34',sessionRpe:'5',painDuring:'0',notes:'Invented September 16 compatibility result.',
 prescriptionSnapshot:snapshotSession(LEGACY_SESSIONS.runStageB),
 exercises:[{exerciseId:'primaryRun',name:'Walk / run intervals',type:'run',runStage:'4',walkMinutes:'1',runMinutes:'2.5',rounds:'6',completedRounds:'6',programmedIntervalTime:'21:00',totalTime:'23:00',rpe:'5',completed:true,notes:'Invented controlled run result.'}]
}))`));
assert.equal(syntheticSep16V159Run2Entry.programVersion,'1.5.9');
assert.equal(syntheticSep16V159Run2Entry.activeRunStage,4);
assert.equal(syntheticSep16V159Run2Entry.prescriptionSnapshot.sessionKey,'runStageB');
assert.equal(syntheticSep16V159Run2Entry.prescriptionSnapshot.exercises[0].id,'primaryRun','the September 16 snapshot retains its raw run exercise ID');
assert.equal(evaluate(`exerciseIdentity(${JSON.stringify(syntheticSep16V159Run2Entry.prescriptionSnapshot.exercises[0])})`),'runWalkIntervals','the historical primaryRun ID retains its canonical result alias');
assert.equal(evaluate(`findSavedExercise(LEGACY_SESSIONS.runStageB.exercises[0],${JSON.stringify(syntheticSep16V159Run2Entry.exercises)},0).exerciseId`),'primaryRun','alias lookup resolves the saved September 16 run result without rewriting it');
assert.equal(syntheticSep16V159Run2Entry.exercises[0].programmedIntervalTime,'21:00');
assert.equal(syntheticSep16V159Run2Entry.exercises[0].totalTime,'23:00','programmed interval time remains distinct from total elapsed time');
assert.equal(evaluate(`definitionForSavedEntry(${JSON.stringify(syntheticSep16V159Run2Entry)}).key`),'runStageB','the September 16 Run 2 remains editable through historical definition lookup');
evaluate(`entries=[normalizeEntry(${JSON.stringify(syntheticSep16V159Run2Entry)})]`);
const sep16V159Run2Backup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.deepEqual(sep16V159Run2Backup.entries[0],syntheticSep16V159Run2Entry,'the September 16 Run 2 round-trips through JSON export');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(normalizeEntry(JSON.parse(${JSON.stringify(JSON.stringify(syntheticSep16V159Run2Entry))})))`)),syntheticSep16V159Run2Entry,'the September 16 Run 2 round-trips through JSON import normalization');
assert.equal(evaluate(`persistEntries('Before synthetic September 16 persistence test')`),true);
assert.deepEqual(JSON.parse(evaluate('JSON.stringify(loadEntries()[0])')),syntheticSep16V159Run2Entry,'the September 16 Run 2 round-trips through local persistence');
elements.exportFrom.value='2026-09-16';
elements.exportTo.value='2026-09-16';
const sep16V159Run2Markdown=evaluate('buildMd()');
assert.doesNotMatch(sep16V159Run2Markdown,/Current coach-directed run stage/,'historical Run 2 exports do not imply an active AFT stage');
assert.match(sep16V159Run2Markdown,/Run 2 — Controlled Stage 4 and Mobility/);
assert.match(sep16V159Run2Markdown,/Program: AFT Foundation Block 1 · version 1\.5\.9/,'the September 16 Run 2 retains its saved public-app version');
assert.match(sep16V159Run2Markdown,/active run stage 4/,'the September 16 Run 2 retains saved historical stage metadata');
assert.match(sep16V159Run2Markdown,/Programmed interval time: 21:00/);
assert.match(sep16V159Run2Markdown,/Total elapsed time: 23:00/);
assert.match(evaluate('buildCsv()'),/"runStageB"/,'CSV remains coach-readable for a retired session key');
assert.equal(fs.readFileSync(path.join(root,'program-config.js'),'utf8').includes("version:'1.5.8'"),false,'public v1.5.8 is not synthesized as a runtime definition');

const normalized=evaluate(`normalizeEntry({
 id:'old',date:'2026-07-01',dayKey:'day1',painScore:'4',
 exercises:[{name:'Trap-bar deadlift',type:'weighted',load:'100'}]
})`);
assert.equal(normalized.painScore,'4');
assert.equal(normalized.painDuring,'','legacy pain is not reinterpreted as new pain');
assert.equal(normalized.sleepQuality,'','legacy sessions have no inferred sleep quality');
assert.equal(normalized.exercises[0].exercisePain,undefined,'legacy exercises have no inferred pain object');
assert.equal(normalized.exercises[0].loadMode,undefined,'legacy weight mode must not be guessed');
assert.equal(evaluate(`calculatedPaceDetails({type:'run',distance:'',totalTime:''}).value`),'','older runs without new pace fields remain valid');

elements.exportFrom.value='2026-08-03';
elements.exportTo.value='2026-08-09';
evaluate(`entries=[normalizeEntry({
 id:'microdose-export',date:'2026-08-06',updatedAt:'2026-08-06T18:00:00.000Z',dayKey:'skillMicrodose',
 dayLabel:SESSIONS.skillMicrodose.label,sessionType:'skill_microdose',duration:'10',sessionRpe:'3',preSoreness:'1',readiness:'4',painDuring:'0',
 programId:'aft-skill-microdose',programName:'AFT Skill Microdose',programVersion:'1.0',programEffectiveDate:'2026-08-06',
 templateId:'aft-skill-microdose',templateName:'AFT Skill Microdose',templateVersion:'1.0',templateEffectiveDate:'2026-08-06',
 weeklySkillDoseGroupId:'aft_pushup_plank_microdose',weeklySkillDoseWeek:'2026-08-03',weeklyFrequencyOverride:true,
 weeklyFrequencyOverrideReason:'additional_coach_directed_skill_session',prescriptionSnapshot:snapshotSession(SESSIONS.skillMicrodose),
 exercises:[
  {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',completed:true,sets:'3',reps:'4, 4, 4',rpe:'3'},
  {exerciseId:'plank',name:'Front plank',type:'timed',completed:true,sets:'3',times:'20, 20, 20',rpe:'3'},
  {exerciseId:'mobility',name:'Optional gentle mobility',type:'timed',completed:false,times:''}
 ]
})]`);
const microdoseMetrics=evaluate('weeklyMetrics(entries)[0]');
assert.equal(microdoseMetrics.pushups,12,'microdose push-ups count as weekly practice volume');
assert.equal(microdoseMetrics.plankSeconds,60,'microdose front-plank time counts as weekly practice volume');
const microdoseMarkdown=evaluate('buildMd()');
assert.match(microdoseMarkdown,/\*\*Skill microdose sessions:\*\* 1/);
assert.match(microdoseMarkdown,/Session category: AFT Skill Microdose/);
assert.match(microdoseMarkdown,/Template: AFT Skill Microdose · version 1\.0/);
assert.match(microdoseMarkdown,/Does not advance the primary workout rotation/);
assert.match(microdoseMarkdown,/standard weekly frequency exceeded/);
assert.match(microdoseMarkdown,/Hand-release push-ups[\s\S]*Prescription adherence: Met/);
assert.match(microdoseMarkdown,/Front plank[\s\S]*Prescription adherence: Met/);
const microdoseCsv=evaluate('buildCsv()');
assert.match(microdoseCsv,/"session_type"/);
assert.match(microdoseCsv,/"template_version"/);
assert.match(microdoseCsv,/"weekly_frequency_override"/);
assert.match(microdoseCsv,/"skill_microdose"/);
assert.match(microdoseCsv,/"additional_coach_directed_skill_session"/);
const microdoseRoundTrip=evaluate('normalizeEntry(JSON.parse(JSON.stringify(entries[0])))');
assert.equal(microdoseRoundTrip.sessionType,'skill_microdose');
assert.equal(microdoseRoundTrip.templateVersion,'1.0');
assert.equal(microdoseRoundTrip.weeklyFrequencyOverride,true);

const volumeMicrodoseEntry=JSON.parse(evaluate(`JSON.stringify({
 id:'volume-microdose-export',date:'2026-10-28',updatedAt:'2026-10-28T20:00:00.000Z',dayKey:'hrpuVolumeMicrodose',
 dayLabel:SESSIONS.hrpuVolumeMicrodose.label,sessionType:'skill_microdose',advancesPrimaryRotation:false,hardCapRpe:SESSIONS.hrpuVolumeMicrodose.hardCapRpe,
 duration:'240',sessionRpe:'4',painDuring:'0',notes:'Invented all-day volume fixture.',
 programId:'aft-hrpu-volume-microdose',programName:'Optional HRPU Volume Microdose',programVersion:'1.0',programEffectiveDate:'2026-10-28',
 templateId:SESSIONS.hrpuVolumeMicrodose.templateId,templateName:SESSIONS.hrpuVolumeMicrodose.templateName,
 templateVersion:SESSIONS.hrpuVolumeMicrodose.templateVersion,templateEffectiveDate:SESSIONS.hrpuVolumeMicrodose.templateEffectiveDate,
 weeklySkillDoseGroupId:SESSIONS.hrpuVolumeMicrodose.weeklySkillDoseGroupId,frequency:SESSIONS.hrpuVolumeMicrodose.frequency,
 weeklyFrequency:SESSIONS.hrpuVolumeMicrodose.weeklyFrequency,requiredExerciseIds:SESSIONS.hrpuVolumeMicrodose.requiredExerciseIds,
 weeklySkillDoseWeek:'2026-10-26',weeklyFrequencyOverride:true,weeklyFrequencyOverrideReason:'additional_coach_directed_skill_session',prescriptionSnapshot:snapshotSession(SESSIONS.hrpuVolumeMicrodose),
 exercises:[{exerciseId:'handReleasePushups',name:'Hand-release push-ups',prescription:'4 × 5 across the day',type:'body',targetRpe:'3–4',completed:true,sets:'4',reps:'5, 5, 5, 5',rpe:'4',exercisePain:{severity:0,location:'wrist',laterality:'bilateral',causedExerciseToStop:false},notes:'Invented clean sets.'}]
})`));
const normalizedVolumeMicrodose=JSON.parse(evaluate(`JSON.stringify(normalizeEntry(${JSON.stringify(volumeMicrodoseEntry)}))`));
assert.deepEqual(normalizedVolumeMicrodose.prescriptionSnapshot,volumeMicrodoseEntry.prescriptionSnapshot,'normalization preserves the full auxiliary-template snapshot');
assert.deepEqual(normalizedVolumeMicrodose.requiredExerciseIds,['handReleasePushups']);
assert.equal(normalizedVolumeMicrodose.advancesPrimaryRotation,false);
assert.equal(normalizedVolumeMicrodose.weeklyFrequencyOverrideReason,'additional_coach_directed_skill_session','the explicit additional-session override retains its reason');
assert.equal(normalizedVolumeMicrodose.prescriptionSnapshot.hardCapRpe,5);
assert.equal(JSON.parse(evaluate(`JSON.stringify(definitionForSavedEntry(${JSON.stringify(normalizedVolumeMicrodose)}))`)).exercises[0].prescription,'4 × 5 across the day');
const editedVolumeMicrodose=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({...${JSON.stringify(volumeMicrodoseEntry)},notes:'Invented edited note.'}))`));
assert.deepEqual(editedVolumeMicrodose.prescriptionSnapshot,volumeMicrodoseEntry.prescriptionSnapshot,'editing cannot replace the saved auxiliary-template snapshot');
evaluate(`entries=[normalizeEntry(${JSON.stringify(volumeMicrodoseEntry)})]`);
elements.exportFrom.value='2026-10-26';
elements.exportTo.value='2026-11-01';
const volumeMicrodoseBackup=JSON.parse(evaluate('JSON.stringify(buildJsonBackup())'));
assert.deepEqual(volumeMicrodoseBackup.entries[0],normalizedVolumeMicrodose,'JSON backup preserves the complete volume-microdose document');
assert.equal(evaluate(`persistEntries('Before volume microdose persistence test')`),true);
assert.deepEqual(JSON.parse(evaluate('JSON.stringify(loadEntries()[0])')),normalizedVolumeMicrodose,'local persistence preserves the complete volume-microdose document');
const volumeMicrodoseMarkdown=evaluate('buildMd()');
assert.match(volumeMicrodoseMarkdown,/Session category: Optional HRPU Volume Microdose/);
assert.match(volumeMicrodoseMarkdown,/Template: Optional HRPU Volume Microdose · version 1\.0/);
assert.match(volumeMicrodoseMarkdown,/hard cap RPE 5/);
assert.match(volumeMicrodoseMarkdown,/Additional coach-directed session; standard weekly frequency exceeded/);
assert.match(volumeMicrodoseMarkdown,/\| Primary HRPU reps \| Volume-microdose sets \| Volume-microdose reps \| Other skill-microdose HRPU reps \| Combined HRPU reps \|/);
assert.match(volumeMicrodoseMarkdown,/\| 0 \| 4 \| 20 \| 0 \| 20 \|/,'Markdown reports the category-specific and combined weekly totals');
const volumeMicrodoseCsv=evaluate('buildCsv()');
assert.match(volumeMicrodoseCsv,/"required_exercise_ids"/);
assert.match(volumeMicrodoseCsv,/"Optional HRPU Volume Microdose"/);
assert.match(volumeMicrodoseCsv,/"aft-hrpu-volume-microdose"/);
assert.match(volumeMicrodoseCsv,/"handReleasePushups"/);
assert.equal(evaluate(`sessionCategoryLabel(${JSON.stringify(volumeMicrodoseEntry)})`),'Optional HRPU Volume Microdose','history/category labels distinguish the auxiliary template');
evaluate('renderProgress()');
assert.match(elements.weeklyTestProgress.innerHTML,/Primary: 0 reps/);
assert.match(elements.weeklyTestProgress.innerHTML,/Volume: 4 sets · 20 reps/);
assert.match(elements.weeklyTestProgress.innerHTML,/Combined: 20 reps/);

const snapshotAuthoritativeMicrodose=JSON.parse(evaluate(`JSON.stringify(normalizeEntry({
 id:'snapshot-authoritative-microdose',date:'2026-10-29',dayKey:'hrpuVolumeMicrodose',dayLabel:'Optional AFT Skill Microdose',
 sessionType:'primary',templateId:'aft-hrpu-volume-microdose',templateName:'Stale top-level template',templateVersion:'9.9',
 templateEffectiveDate:'2099-01-01',weeklySkillDoseGroupId:'stale_group',frequency:'stale_frequency',weeklyFrequency:9,
 requiredExerciseIds:['handReleasePushups'],prescriptionSnapshot:snapshotSession(SESSIONS.skillMicrodose),
 exercises:[{exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'3',reps:'4, 4, 4',completed:true}]
}))`));
assert.equal(evaluate(`isSkillMicrodoseEntry(${JSON.stringify(snapshotAuthoritativeMicrodose)})`),true,'snapshot session type governs historical auxiliary-session classification');
assert.equal(evaluate(`microdoseTemplateIdentity(${JSON.stringify(snapshotAuthoritativeMicrodose)})`),'aft-skill-microdose','snapshot template identity beats conflicting top-level metadata');
assert.equal(evaluate(`microdoseTemplateIdentity({dayKey:'hrpuVolumeMicrodose',prescriptionSnapshot:{sessionKey:'skillMicrodose'}})`),'aft-skill-microdose','snapshot session key governs legacy identity when the saved snapshot has no explicit template ID');
assert.equal(evaluate(`microdoseTemplateName(${JSON.stringify(snapshotAuthoritativeMicrodose)})`),'AFT Skill Microdose','snapshot template name beats conflicting top-level metadata');
assert.deepEqual(JSON.parse(evaluate(`JSON.stringify(requiredSkillDoseExerciseIds(${JSON.stringify(snapshotAuthoritativeMicrodose)}))`)),['handReleasePushups','plank'],'snapshot required IDs beat an HRPU-only top-level value');
assert.equal(evaluate(`skillDoseGroupIdentity(${JSON.stringify(snapshotAuthoritativeMicrodose)})`),'aft_pushup_plank_microdose','snapshot weekly group beats conflicting top-level metadata');
assert.equal(evaluate(`weeklySkillDoseEntryStatus(${JSON.stringify(snapshotAuthoritativeMicrodose)})`),'partial','snapshot-required plank work cannot be silently satisfied by conflicting top-level metadata');
evaluate(`entries=[${JSON.stringify(snapshotAuthoritativeMicrodose)}]`);
elements.exportFrom.value='2026-10-29';
elements.exportTo.value='2026-10-29';
evaluate('renderHistory()');
assert.match(elements.historyList.innerHTML,/AFT Skill Microdose · v1\.0/,'history renders the immutable snapshot template identity and version');
assert.doesNotMatch(elements.historyList.innerHTML,/Stale top-level template|v9\.9/,'history does not relabel a snapshot-backed entry from stale top-level metadata');
const snapshotAuthoritativeMarkdown=evaluate('buildMd()');
assert.match(snapshotAuthoritativeMarkdown,/Template: AFT Skill Microdose · version 1\.0/,'Markdown exports snapshot template metadata');
assert.doesNotMatch(snapshotAuthoritativeMarkdown,/Stale top-level template|version 9\.9/,'Markdown ignores conflicting top-level template metadata');
const snapshotAuthoritativeCsv=evaluate('buildCsv()');
assert.match(snapshotAuthoritativeCsv,/"aft-skill-microdose","AFT Skill Microdose","1\.0","2026-08-06","aft_pushup_plank_microdose","once_per_monday_sunday_week","handReleasePushups\|frontPlank"/,'CSV exports snapshot template, group, frequency, and required IDs');
assert.doesNotMatch(snapshotAuthoritativeCsv,/"Stale top-level template"|"9\.9"|"stale_group"|"stale_frequency"/,'CSV ignores conflicting top-level template metadata');

storage.set('aftWorkoutEntries.v1',JSON.stringify([{id:'before'}]));
evaluate(`entries=[{
 id:'after',date:'2026-07-30',dayKey:'day1',dayLabel:'Day 1',
 sessionType:'primary',exercises:[]
}]`);
assert.equal(evaluate(`persistEntries('Before test write')`),true);
const restorePoints=evaluate('loadSnapshots()');
assert.equal(restorePoints[0].reason,'Before test write');
assert.deepEqual(JSON.parse(restorePoints[0].raw),[{id:'before'}]);
assert.equal(JSON.parse(storage.get('aftWorkoutEntries.v1'))[0].id,'after');

const originalStorageSetItem=context.localStorage.setItem;
const storedValueBytes=()=>[...storage.values()].reduce((total,value)=>total+Buffer.byteLength(String(value)),0);
const quotaPreviousEntries=[{
 id:'quota-before',date:'2026-11-17',dayKey:'strengthLowerSdc',dayLabel:'Strength 3',
 sessionType:'primary',exercises:[],notes:'q'.repeat(1600)
}];
const quotaNextEntries=[...quotaPreviousEntries,{
 id:'quota-after',date:'2026-11-18',dayKey:'strengthLowerSdc',dayLabel:'Strength 3',
 sessionType:'primary',exercises:[],notes:'New workout that must win over rolling restore points.'
}];
const quotaPreviousRaw=JSON.stringify(quotaPreviousEntries);
const quotaNextRaw=JSON.stringify(quotaNextEntries);
const quotaRestorePoints=[
 {id:'quota-newest',createdAt:'2026-11-17T18:00:00.000Z',reason:'Newest synthetic restore point',raw:quotaPreviousRaw},
 {id:'quota-middle',createdAt:'2026-11-16T18:00:00.000Z',reason:'Middle synthetic restore point',raw:quotaPreviousRaw},
 {id:'quota-oldest',createdAt:'2026-11-15T18:00:00.000Z',reason:'Oldest synthetic restore point',raw:quotaPreviousRaw}
];
storage.clear();
storage.set('aftWorkoutEntries.v1',quotaPreviousRaw);
storage.set('aftWorkoutSnapshots.v1',JSON.stringify(quotaRestorePoints));
const quotaInitialBytes=storedValueBytes();
const quotaCanonicalGrowth=Buffer.byteLength(quotaNextRaw)-Buffer.byteLength(quotaPreviousRaw);
const syntheticQuotaLimit=quotaInitialBytes+Math.max(1,Math.floor(quotaCanonicalGrowth/2));
context.localStorage.setItem=(key,value)=>{
 const serialized=String(value);
 const current=storage.has(key)?Buffer.byteLength(String(storage.get(key))):0;
 const projected=storedValueBytes()-current+Buffer.byteLength(serialized);
 if(projected>syntheticQuotaLimit){
  const error=new Error('Synthetic local-storage quota exceeded');
  error.name='QuotaExceededError';
  error.code=22;
  throw error;
 }
 storage.set(key,serialized);
};
evaluate(`entries=${JSON.stringify(quotaNextEntries)}`);
const originalConsoleWarn=context.console.warn;
context.console.warn=()=>{};
let quotaPersisted;
try{
 quotaPersisted=evaluate(`persistEntries('Before quota recovery test',{trackCloud:false})`);
}finally{
 context.console.warn=originalConsoleWarn;
}
assert.equal(quotaPersisted,true,'a canonical workout save prunes old restore points and retries when storage quota is exhausted');
assert.deepEqual(JSON.parse(storage.get('aftWorkoutEntries.v1')),quotaNextEntries,'the current workout is canonical after quota recovery');
assert.equal(JSON.parse(storage.get('aftWorkoutSnapshots.v1')||'[]').some(snapshot=>snapshot.id==='quota-oldest'),false,'quota recovery removes the oldest restore point before sacrificing the current workout');

const nonQuotaPreviousEntries=[{id:'nonquota-before',date:'2026-11-17',dayKey:'strengthUpperAft',dayLabel:'Strength 1',sessionType:'primary',exercises:[]}];
const nonQuotaNextEntries=[...nonQuotaPreviousEntries,{id:'nonquota-after',date:'2026-11-18',dayKey:'strengthHeavyCarry',dayLabel:'Strength 2',sessionType:'primary',exercises:[]}];
const nonQuotaPreviousRaw=JSON.stringify(nonQuotaPreviousEntries);
const nonQuotaRestorePoints=[{id:'nonquota-restore',createdAt:'2026-11-17T18:00:00.000Z',reason:'Synthetic retained restore point',raw:nonQuotaPreviousRaw}];
storage.clear();
storage.set('aftWorkoutEntries.v1',nonQuotaPreviousRaw);
storage.set('aftWorkoutSnapshots.v1',JSON.stringify(nonQuotaRestorePoints));
context.localStorage.setItem=(key,value)=>{
 if(key==='aftWorkoutEntries.v1'){
  const error=new Error('Synthetic storage security failure');
  error.name='SecurityError';
  throw error;
 }
 storage.set(key,String(value));
};
evaluate(`entries=${JSON.stringify(nonQuotaNextEntries)}`);
const originalConsoleError=context.console.error;
context.console.error=()=>{};
try{
 assert.equal(evaluate(`persistEntries('Before non-quota failure test',{trackCloud:false})`),false,'a true non-quota storage failure is reported instead of pruning restore points');
}finally{
 context.console.error=originalConsoleError;
 context.localStorage.setItem=originalStorageSetItem;
}
assert.equal(storage.get('aftWorkoutEntries.v1'),nonQuotaPreviousRaw,'a true non-quota failure preserves the prior canonical workout data');
assert.deepEqual(JSON.parse(storage.get('aftWorkoutSnapshots.v1')),nonQuotaRestorePoints,'a non-quota failure does not discard unrelated restore points');

// Synthetic export-only fixtures. Exercise logs and saved prescriptions must remain unchanged.
{
 const saved=(id,date,dayKey,exercises,extra={})=>({
  id,date,dayKey,dayLabel:dayKey==='strengthUpperAft'?'Strength 1':'Strength 2',
  programVersion:'1.5.29',sessionType:'primary',exercises,...extra
 });
 const lift=(exerciseId,variation,load,reps,extra={})=>({
  exerciseId,name:variation,type:'weighted',variation,load,reps,unit:'lb',
  sets:String(reps.split(',').length),completed:true,rpe:'6.5',...extra
 });
 const pushups=reps=>({...lift('handReleasePushups','', '',reps),name:'Hand-release push-ups',type:'body'});
 const first=saved('prior','2099-05-04','strengthUpperAft',[
  lift('verticalPull','Machine lat pulldown','47','8, 8'),
  pushups('9, 5, 5'),
  lift('machineChestPress','Chest-press machine','73','10, 10',{unit:'lb displayed'})
 ]);
 const other=saved('other','2099-05-05','strengthUpperAft',[lift('verticalPull','Seated lat pulldown','999','9, 9')]);
 const middle=saved('mid','2099-05-06','strengthHeavyCarry',[pushups('4, 4')]);
 const current=saved('selected','2099-05-07','strengthUpperAft',[
  lift('verticalPull','Machine lat pulldown','51','8, 8'),
  pushups('9, 5, 5'),
  lift('machineChestPress','Chest-press machine','73','11, 10',{unit:'lb displayed',notes:'private machine setup',exercisePain:{severity:1,note:'private symptom'}}),
  lift('overheadPress','Seated dumbbell press','16','6, 6',{unit:'lb per hand'}),
  lift('lateralRaise','Cable lateral raise','12','7, 7',{unit:'lb per side'}),
  lift('preacherCurl','EZ-bar preacher curl','23','8',{completed:false,notes:'private unchecked'}),
  lift('hammerCurl','Dumbbell hammer curl','17','8, , 7'),
  lift('assistedDip','Assisted chest dip','36','8, 8',{unit:'lb assistance'}),
  lift('oneArmRow','One-arm dumbbell row','18','8, 8',{prescription:'2 × 8 each side'}),
  {exerciseId:'plank',name:'Front plank',type:'timed',times:'0:37, 0:37',completed:true},
  {exerciseId:'loadedCarry',name:'Farmer carry',type:'carry',variation:'Farmer carry',prescription:'two trips',unit:'lb per hand',sets:'2',distance:'32',carrySeconds:'21',load:'26',completed:true},
  lift('deadlift','Trap / hex bar','17','5, 5',{loadMode:'platesPerSide',barWeight:'40'}),
  {exerciseId:'unused',name:'Unused slot',type:'weighted',prescription:'500 lb',completed:false}
 ],{duration:'34',sessionRpe:'7.5',painDuring:0,readiness:'4',notes:'private post-session notes'});
 const future=saved('future','2099-05-08','strengthUpperAft',[lift('verticalPull','Machine lat pulldown','888','8, 8')]);
 const sample=[middle,other,first,current,future];
 const original=evaluate('entries');
 evaluate(`entries=${JSON.stringify(sample)}; exportDatesEdited=true; reportFormat='summary'`);
 for(const key of ['copyMarkdownButton','downloadMarkdownButton','reportHint','reportSession'])elements[key]={value:''};
 elements.reportSessionWrap={classList:classList('hidden')};
 elements.exportFrom.value=elements.exportTo.value=current.date;
 const brief=evaluate('updatePreview()');
 assert.equal(brief,elements.markdownPreview.value);
 assert.match(brief,/v1\.5\.29/);
 assert.match(brief,/34 min · Session RPE 7\.5\/10 · Pain 0\/10/);
 assert.match(brief,/51 lb · 2 × 8 · RPE 6\.5 · prev .*47 lb/);
 assert.match(brief,/Hand-release push-ups.*same as /,'separate practice doses are not compared');
 assert.match(brief,/private symptom.*private machine setup/);
 assert.match(brief,/unconfirmed.*private unchecked/);
 assert.match(brief,/Unlogged — Unused slot/);
 assert.match(brief,/private post-session notes/);
 assert.equal(evaluate(`reportException({type:'weighted',targetLoad:35,adherenceTarget:{kind:'reps',sets:2,minReps:10,maxReps:12},unit:'lb per hand'}, {completed:true,type:'weighted',load:'32',reps:'10, 11',sets:'2'})`),'Modified, target 35 lb per hand');
 assert.equal(evaluate("reportComparison({id:'handReleasePushups',type:'body'},{completed:true,rpe:5},[entries[2]])"),'');
 assert.match(brief,/Week of .*46 HRPU/,'weekly practice includes prior sessions in the same week');
 assert.doesNotMatch(brief,/999|888|500 lb|Coaching request|## Sessions|132 lb/);
 const whoop=evaluate("reportFormat='whoop';updatePreview()");
 assert.equal(whoop,elements.markdownPreview.value);
 assert.match(whoop,/Machine chest press — 73 lb displayed · 2 sets \(11, 10 reps\) · RPE 6\.5/);
 assert.match(whoop,/16 lb\/hand/);
 assert.match(whoop,/12 lb\/side/);
 assert.match(whoop,/36 lb assistance/);
 assert.match(whoop,/2 × 8 per side/);
 assert.match(whoop,/Front plank — 2 × 37 sec/);
 assert.match(whoop,/2 trips × 32 yd.*21 sec\/trip.*26 lb\/hand/);
 assert.match(whoop,/Trap-bar deadlift — 74 lb total/);
 assert.doesNotMatch(whoop,/symptom|private|Pain|Readiness|prev |47 lb|Week of|500 lb|unused|curl|132 lb|v1\.5|coach/i);
 assert.equal(evaluate(`buildWhoopText(${JSON.stringify(saved('empty',current.date,current.dayKey,[pushups(''),pushups('0'),{...pushups('5'),completed:false}]))})`),'');
 assert.equal(evaluate('buildWhoopText({...entries[3],exercises:[],prescriptionSnapshot:{exercises:[{id:"pushup",prescribedReps:[8,8]}]}})'),'');
 elements.exportFrom.value=first.date;
 assert.equal(evaluate('updatePreview()'),whoop,'a range defaults to the latest eligible workout only');
 assert.equal(elements.reportSessionWrap.classList.contains('hidden'),false);
 elements.reportSession.value=first.id;
 const picked=evaluate('updatePreview()');
 assert.match(picked,/47 lb/);
 assert.doesNotMatch(picked,/51 lb|Session RPE/);
 assert.equal(evaluate("reportFormat='full';updatePreview()"),evaluate('buildMd()'));
 assert.match(elements.markdownPreview.value,/## Coaching request/);
 assert.equal(elements.exportFrom.value,first.date);
 assert.equal(elements.reportSessionWrap.classList.contains('hidden'),true);
 assert.deepEqual(JSON.parse(evaluate('JSON.stringify(entries)')),sample);
 elements.exportFrom.value=elements.exportTo.value='2099-05-09';
 assert.equal(evaluate("reportFormat='summary';updatePreview()"),'');
 assert.equal(elements.copyMarkdownButton.disabled,true);
 assert.equal(evaluate("reportFormat='whoop';updatePreview()"),'');
 assert.equal(elements.downloadMarkdownButton.disabled,true);
 evaluate("reportFormat='summary';exportDatesEdited=false;updatePreview()");
 assert.equal(elements.exportFrom.value,evaluate('today()'));
 assert.equal(elements.exportTo.value,evaluate('today()'));
 context.priorReportEntries=original;
 evaluate('entries=priorReportEntries');
 delete context.priorReportEntries;
}

const indexHtml=fs.readFileSync(path.join(root,'index.html'),'utf8');
const appSource=fs.readFileSync(path.join(root,'app.js'),'utf8');
const serviceWorker=fs.readFileSync(path.join(root,'sw.js'),'utf8');
const styles=fs.readFileSync(path.join(root,'styles.css'),'utf8');
assert.match(appSource,/Exercise notes<textarea[^>]+data-field="notes"/,'exercise notes must support detailed multiline comments');
assert.match(appSource,/<details class="plate-calculator hidden" data-plate-calculator>/,'eligible weighted lifts include a collapsed inline plate calculator');
assert.match(appSource,/data-plate-result role="status" aria-live="polite" aria-atomic="true"/,'plate calculations are announced atomically without interrupting other workout status');
assert.match(appSource,/data-plate-target type="text"[^>]+inputmode="decimal"/,'planned plate totals remain directly editable without participating in workout-form validation');
assert.match(appSource,/data-plate-target type="text"[^>]+aria-describedby=/,'the planner target is explicitly described by its result and helper note');
assert.match(appSource,/class="plate-adjustments" role="group" aria-label="Adjust planned total weight"/,'plate adjustments expose a named control group');
assert.match(appSource,/button\.textContent=`Choose \$\{formatLoad\(option\.total\)\} lb · \$\{formatPlateStack\(option\.plates\)\} \/ side/,'nearby load choices distinguish planning from applying and show both plate stacks');
assert.match(appSource,/setApplyLabel\(`Apply \$\{formatLoad\(exact\.total\)\} lb/,'the final action identifies the exact load it will apply');
assert.match(appSource,/applyButton\.focus\(\{preventScroll:true\}\)/,'focus moves to Apply after a generated nearby choice disappears');
assert.match(appSource,/calculator\.open=false;[\s\S]*calculator\.querySelector\('summary'\)\.focus/,'the calculator collapses and restores focus after Apply');
assert.match(appSource,/target\.disabled=unavailable;[\s\S]*adjustButtons\.forEach\(button=>button\.disabled=unavailable\)/,'legacy direct totals disable futile planner controls until a bar is explicit');
assert.doesNotMatch(appSource,/data-field="plate(?:Target|Combination|Calculator)/,'transient plate-calculator state must not enter saved workout records');
assert.match(appSource,/calculatedLabel\.textContent=plateOnly\?'Combined plate weight':'Total training load'/,'leg press labels its direct value as combined plates rather than carriage-inclusive training load');
assert.match(styles,/\.plate-calculator>summary\{[^}]*min-height:48px/,'the collapsed plate calculator remains a full mobile touch target');
assert.match(styles,/input,select,textarea\{[^}]*min-width:0;min-height:48px/,'plate targets inherit the mobile-safe input height');
assert.match(styles,/\.plate-adjustments button\{[^}]*min-height:44px/,'plate adjustment controls retain mobile touch targets');
assert.match(styles,/\.subtle\{[^}]*min-height:44px/,'generated load choices retain mobile touch targets');
assert.match(styles,/\.primary,\.secondary,\.danger,\.file-button\{[^}]*min-height:46px/,'the primary Apply action retains a mobile touch target');
assert.match(styles,/button:focus-visible,summary:focus-visible,a:focus-visible\{[^}]*outline:/,'calculator buttons and summaries retain visible keyboard focus');
assert.match(styles,/\.plate-calculator input,\.plate-adjustments button,\.plate-alternatives button\{border-color:#596768\}/,'plate planner controls retain visible non-text boundaries');
assert.doesNotMatch(styles,/\.sticky-actions\{position:sticky;bottom:calc\(7px/,'mobile workout actions must remain in page flow');
assert.match(styles,/body::before\{position:fixed;[^}]*top:0;[^}]*height:env\(safe-area-inset-top\)/,'keep the status bar background at the viewport top');
assert.doesNotMatch(styles,/\.tabs::?before\{[^}]*safe-area-inset-top/,'the tab bar must not paint over the header');
assert.ok(indexHtml.includes('Training log · Build 86'),'show the app build in the header');
assert.match(indexHtml,/styles\.css\?v=86/);
assert.ok(indexHtml.indexOf('program-config.js?v=86')<indexHtml.indexOf('cloud-config.js?v=86'));
assert.ok(indexHtml.indexOf('cloud-config.js?v=86')<indexHtml.indexOf('cloud-sync.js?v=86'));
assert.ok(indexHtml.indexOf('cloud-sync.js?v=86')<indexHtml.indexOf('app.js?v=86'));
assert.doesNotMatch(indexHtml,/\?v=85/,'the app shell contains no stale v85 asset query');
assert.match(serviceWorker,/aft-workout-tracker-v86/);
assert.match(serviceWorker,/styles\.css\?v=86/);
assert.match(serviceWorker,/program-config\.js\?v=86/);
assert.match(serviceWorker,/cloud-config\.js\?v=86/);
assert.match(serviceWorker,/cloud-sync\.js\?v=86/);
assert.match(serviceWorker,/app\.js\?v=86/);
assert.doesNotMatch(serviceWorker,/\?v=85/,'the service worker contains no stale v85 asset query');
assert.match(indexHtml,/id="sessionRpe"[^>]+step="0\.5"[^>]+inputmode="decimal"/,'session RPE accepts half-point values');
assert.match(appSource,/addEventListener\('invalid',revealInvalidWorkoutControl,true\)/,'invalid workout values must produce visible feedback');
assert.equal((appSource.match(/Component RPE',performance\.rpe,\{min:1,max:10,step:'\.5'\}/g)||[]).length,4,'all circuit component RPE inputs accept half-point values');
assert.match(styles,/\.save-review-dialog\{[^}]*max-height:calc\(100dvh - 28px\)[^}]*overflow:hidden/,'save review remains within the mobile viewport');
assert.match(styles,/\.save-review-issues\{[^}]*overflow:auto/,'long Day 3 review lists scroll without hiding save actions');
assert.ok(indexHtml.indexOf('id="preWorkoutCard"')<indexHtml.indexOf('class="card session-timer-card"'));
assert.ok(indexHtml.indexOf('class="card session-timer-card"')<indexHtml.indexOf('id="exerciseList"'));
assert.match(appSource,/data-fill-prescribed/,'prescription quick-fill remains available for structured strength and timed work');
assert.match(appSource,/confirmDiscardCurrentWorkout/,'workout navigation protects unsaved drafts');
const htmlIds=[...indexHtml.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
assert.equal(new Set(htmlIds).size,htmlIds.length,'HTML IDs must be unique');
const referencedIds=[...appSource.matchAll(/\$\('([^']+)'\)/g)].map(match=>match[1]);
referencedIds.forEach(id=>assert.ok(htmlIds.includes(id),`app.js references missing #${id}`));
[
 'index.html','styles.css','program-config.js','cloud-config.js','cloud-sync.js','app.js','firestore.rules','manifest.webmanifest',
 'icons/icon-192.png','icons/icon-512.png','icons/icon-512-maskable.png','icons/apple-touch-icon.png'
].forEach(asset=>assert.ok(fs.existsSync(path.join(root,asset)),`offline asset missing: ${asset}`));

console.log('AFT model tests passed');

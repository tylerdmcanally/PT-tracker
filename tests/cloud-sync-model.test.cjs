const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const root=path.resolve(__dirname,'..');
const context={
 console,
 Date,
 JSON,
 Number,
 String,
 Boolean,
 Array,
 Object,
 Map,
 Set,
 Promise,
 encodeURIComponent,
 window:{AFT_CLOUD_CONFIG:{enabled:false}}
};
context.window.window=context.window;
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root,'cloud-sync.js'),'utf8'),context,{filename:'cloud-sync.js'});
vm.runInContext(fs.readFileSync(path.join(root,'program-config.js'),'utf8'),context,{filename:'program-config.js'});

const model=context.window.AFTCloud.model;
const currentProgram=JSON.parse(JSON.stringify(context.window.AFT_PROGRAM_CONFIG));
// Workout records in this file are synthetic persistence fixtures, never private user exports.
const workout=(id,updatedAt,extra={})=>({
 id,
 date:'2026-08-17',
 dayKey:'day1',
 updatedAt,
 prescriptionSnapshot:{label:'Day 1',exercises:[{id:'deadlift',prescription:'145 lb total for 3 × 5'}]},
 ...extra
});

const activeSessionSnapshot=sessionKey=>{
 const session=currentProgram.sessions[sessionKey];
 return {
  sessionKey:session.key,
  sessionType:session.sessionType,
  label:session.label,
  focus:session.focus,
  warmup:session.warmup,
  targetSessionRpe:session.targetSessionRpe,
  targetDuration:session.targetDuration,
  advancesPrimaryRotation:session.advancesPrimaryRotation,
  optional:session.optional,
  exercises:JSON.parse(JSON.stringify(session.exercises))
 };
};

const v1532Isolation=require('./v1532-isolation.json');
const freezeV1531Strength1Snapshot=()=>{
 const snapshot=activeSessionSnapshot('strengthUpperAft');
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
};

const freezeV1530Strength1Snapshot=()=>{
 const snapshot=freezeV1531Strength1Snapshot();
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
};

const freezeV1530Strength2Snapshot=()=>{
 const snapshot=activeSessionSnapshot('strengthHeavyCarry');
 const deadlift=snapshot.exercises.find(exercise=>exercise.id==='deadlift');
 Object.assign(deadlift,{
  prescription:'205 lb total for 3 × 5',targetLoad:205,targetRpe:'6–8',
  coachingNotes:'Use the trap/hex bar when available. Hold 205 lb for confirmation before any later coach-directed increase. Keep every repetition technically clean and do not grind. Record the actual bar weight and plate weight per side; use another listed variation when equipment requires it. Future progression remains coach-directed and performance-based.'
 });
 delete deadlift.adherenceTarget;
 return snapshot;
};

const freezeV1530Strength3Snapshot=()=>{
 const snapshot=activeSessionSnapshot('strengthLowerSdc');
 snapshot.exercises=snapshot.exercises.filter(e=>e.id!=='reversePecDeckRearDeltFly')
  .map(e=>JSON.parse(JSON.stringify(v1532Isolation[e.id]||e)));
 const hammerCurl=snapshot.exercises.find(exercise=>exercise.id==='hammerCurl');
 Object.assign(hammerCurl,{
  prescription:'Next smallest comparable dumbbell increment above 25 lb per hand (expected 30 lb per hand if available) for 2 × 10–12',targetRpe:'7–9',
  coachingNotes:'Use the next increment only for the same dumbbell variation. Keep repetitions controlled and hold the new load for confirmation. Do not transfer 30 lb per hand to the rope-cable variation.'
 });
 delete hammerCurl.adherenceTarget;
 return snapshot;
};

const freezeV1528Strength1Snapshot=()=>{
 const snapshot=freezeV1530Strength1Snapshot();
 const legacyDay1=currentProgram.legacySessions.day1.exercises;
 const legacyDay2=currentProgram.legacySessions.day2.exercises;
 const machinePressIndex=snapshot.exercises.findIndex(exercise=>exercise.id==='machineChestPress');
 snapshot.exercises.splice(machinePressIndex,1,JSON.parse(JSON.stringify(legacyDay2.find(exercise=>exercise.id==='chestFly'))));
 const preacherIndex=snapshot.exercises.findIndex(exercise=>exercise.id==='preacherCurl');
 snapshot.exercises.splice(preacherIndex,1,JSON.parse(JSON.stringify(legacyDay1.find(exercise=>exercise.id==='preacherCurl'))));
 snapshot.exercises.push(JSON.parse(JSON.stringify(legacyDay1.find(exercise=>exercise.id==='tricepsPressdown'))));
 return snapshot;
};

const freezeV1529Strength1Snapshot=()=>{
 const snapshot=freezeV1530Strength1Snapshot();
 const machinePress=snapshot.exercises.find(exercise=>exercise.id==='machineChestPress');
 Object.assign(machinePress,{
  prescription:'2 × 10–12 at RPE 6–7 on a conservative setup-specific starting load',
  targetRpe:'6–7',
  coachingNotes:'Choose a conservative starting load on the actual chest-press machine that meets RPE 6–7; no numeric load is prescribed or transferable from dumbbell bench or pec deck. Record the machine and seat or handle setup in the existing notes. Use a controlled pain-free range and stop before grinding or technical failure. This replaces pec deck; do not perform both. Hold the initial dose for two completed exposures with a normal next-day and next-primary-push-up response before any later coach-directed progression.'
 });
 delete machinePress.targetLoad;
 delete machinePress.targetLoadVariation;
 return snapshot;
};

const freezeV1528Strength2Snapshot=()=>{
 const snapshot=freezeV1530Strength2Snapshot();
 const legacyDay1=currentProgram.legacySessions.day1.exercises;
 snapshot.exercises=snapshot.exercises.filter(exercise=>exercise.id!=='seatedLegCurl');
 const pressIndex=snapshot.exercises.findIndex(exercise=>exercise.id==='horizontalPress');
 const carryIndex=snapshot.exercises.findIndex(exercise=>exercise.id==='loadedCarry');
 snapshot.exercises.splice(pressIndex,1,JSON.parse(JSON.stringify(legacyDay1.find(exercise=>exercise.id==='horizontalPress'))));
 snapshot.exercises.splice(carryIndex,1,{
  id:'loadedCarry',name:'Farmer carry',prescription:'45 lb per hand for 4 trips of approximately 40 yd',
  type:'carry',unit:'lb per hand',sets:4,targetRpe:'6–8',
  variations:['Farmer carry','Heavy static hold','Suitcase carry'],defaultVariation:'Farmer carry',
  coachingNotes:'Aim for approximately 40 yd per trip. Keep 45 lb per hand as the primary loaded-carry and grip exposure. Do not progress load, distance, or trips.'
 });
 return snapshot;
};

const freezeV1528Strength3Snapshot=()=>{
 const snapshot=freezeV1530Strength3Snapshot();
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
};

const freezeV1525Strength2Targets=snapshot=>{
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
};

const freezeV1527Strength2Target=snapshot=>{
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
};

const syntheticResultsForSnapshot=snapshot=>snapshot.exercises.map(exercise=>({
 exerciseId:exercise.id,
 name:exercise.name,
 prescription:exercise.prescription,
 type:exercise.type,
 unit:exercise.unit||'',
 targetRpe:exercise.targetRpe||'',
 ...(exercise.sets?{sets:String(exercise.sets)}:{}),
 ...(exercise.id==='handReleasePushups'?{
  reps:exercise.diagnosticRepSets?.length
   ? ['25',...exercise.prescribedReps.slice(1)].join(', ')
   : exercise.prescribedReps.join(', '),
  rpe:exercise.notesPrompt?'6':'5'
 }:{}),
 ...(exercise.id==='deadlift'?{variation:'Trap / hex bar',variationId:'trapBar',load:String((Number(exercise.targetLoad??205)-45)/2),loadMode:'platesPerSide',barWeight:'45',reps:'5, 5, 5',rpe:'7'}:{}),
 ...(exercise.id==='verticalPull'?{variation:'Machine lat pulldown',variationId:'machineLatPulldown',load:'110',reps:'8, 9, 10',rpe:'7'}:{}),
 ...(exercise.id==='overheadPress'?{variation:'Seated dumbbell press',variationId:'seatedumbbellress',unit:'lb per hand',load:'30',reps:exercise.adherenceTarget?'9, 9, 9':'8, 8, 8',rpe:'7'}:{}),
 ...(exercise.id==='lateralRaise'?{variation:'Cable lateral raise',variationId:'cableLateralRaise',unit:'lb per side',load:'44',reps:exercise.adherenceTarget?'15, 18':'12, 15',rpe:'8'}:{}),
 ...(exercise.id==='machineChestPress'?{variation:'Chest-press machine',variationId:'machineChestPress',unit:'lb displayed',load:'132',reps:'10, 12',rpe:'6'}:{}),
 ...(exercise.id==='preacherCurl'?{variation:'EZ-bar preacher curl',variationId:'ezBarPreacherCurl',unit:'lb total',load:'30',reps:exercise.adherenceTarget?'12, 15':'10, 15',rpe:'8'}:{}),
 ...(exercise.id==='squatOrLegPress'?{variation:'Seated leg press',variationId:'seatedLegPress',load:'170.5',reps:'8, 10, 10',rpe:'7'}:{}),
 ...(exercise.id==='seatedLegCurl'?{variation:'Seated leg curl',variationId:'seatedLegCurl',unit:'lb displayed',load:'77',reps:'8, 8',rpe:'6'}:{}),
 ...(exercise.id==='horizontalPress'?{variation:'Dumbbell bench press',variationId:'dumbbellBenchPress',unit:'lb per hand',load:String(exercise.targetLoad??40),reps:'8, 8, 8',rpe:'7'}:{}),
 ...(exercise.id==='loadedCarry'?{variation:'Farmer carry',variationId:'farmerCarry',unit:'lb per hand',load:exercise.maxTrips===2?'50':'45',distance:'40',rpe:'6'}:{}),
 ...(exercise.id==='standingCalfRaise'?{variation:'Supported single-leg calf raise',variationId:'supportedingleegalfaise',reps:'10, 10',rpe:'6'}:{}),
 ...(exercise.id==='hammerCurl'?{variation:'Dumbbell hammer curl',variationId:'dumbbellHammerCurl',unit:'lb per hand',load:'30',reps:exercise.adherenceTarget?'12, 15':'10, 12',rpe:'8'}:{}),
 ...(exercise.id==='assistedDip'?{variation:'Assisted chest dip',variationId:'assistedChestDip',unit:'lb assistance',load:'77',totalLoad:'77',reps:'8, 8',rpe:'6'}:{}),
 ...(exercise.id==='plank'?{times:'55, 55, 55',rpe:'6'}:{}),
 completed:true,
 notes:exercise.id==='handReleasePushups'&&exercise.notesPrompt
  ?'20 straight, set 1 RPE 7/10, stopped because prescribed cap.'
  :'Invented full-document persistence result.'
}));

const syntheticStrength3V1514Snapshot={
 sessionKey:'strengthLowerSdc',sessionType:'primary',label:'Strength 3 — Lower / Full Body and SDC',
 focus:'Lower and full-body strength followed by the capped two-round SDC circuit and trunk work.',
 warmup:'Approximately 10 progressive minutes: easy cardio, dynamic hip and ankle preparation, then 2–4 Romanian-deadlift warm-up sets.',
 targetSessionRpe:'7–8',targetDuration:'Approximately 60–75 minutes',advancesPrimaryRotation:true,optional:false,
 exercises:[
  {id:'romanianDeadlift',name:'Romanian deadlift',prescription:'155 lb total for 2 × 8',type:'weighted',unit:'lb',sets:2,targetLoad:155,targetLoadVariation:'Barbell',targetRpe:'6–8',variations:['Barbell','Dumbbells','Smith machine'],defaultVariation:'Barbell',barWeights:{Barbell:45,'Smith machine':20},coachingNotes:'Hold 155 lb for confirmation. Use chalk if available, maintain clean hinge technique, and do not progress again until 155 lb has been completed cleanly within the target effort range. No grinders.'},
  {id:'squatPattern',name:'Goblet squat',prescription:'55 lb for 3 × 10',type:'weighted',unit:'lb',sets:3,targetLoad:55,targetLoadVariation:'Goblet squat',targetRpe:'7–8',variations:['Goblet squat','Front squat','Hack squat','Leg press'],defaultVariation:'Goblet squat',barWeights:{'Front squat':45},coachingNotes:'Hold the goblet-squat load and repetitions while the Romanian deadlift progresses, and preserve leg quality for the conditioning circuit.'},
  {id:'inclinePress',name:'Incline dumbbell press',prescription:'35 lb per hand for 3 × 9',type:'weighted',unit:'lb per hand',sets:3,targetLoad:35,targetLoadVariation:'Incline dumbbell press',targetRpe:'7–8',variations:['Incline dumbbell press','Incline chest-press machine'],defaultVariation:'Incline dumbbell press',coachingNotes:'Repeat 35 lb per hand until all three sets of 9 are completed cleanly. Do not increase load or add make-up repetitions. Use adequate rest and stop before grinding or technical failure.'},
  {id:'oneArmRow',name:'One-arm dumbbell row',prescription:'50 lb for 3 × 9 each side',type:'weighted',unit:'lb',sets:3,targetLoad:50,targetLoadVariation:'One-arm dumbbell row',targetRpe:'6–8',variations:['One-arm dumbbell row','One-arm cable row'],defaultVariation:'One-arm dumbbell row',coachingNotes:'Progress repetitions at the confirmed 50 lb load. Keep both sides technically clean and do not increase load yet.'},
  {id:'singleLegStrength',name:'Split squat',prescription:'Body weight for 2 × 12 each leg with a 3-second descent and 1-second pause',type:'weighted',unit:'lb total',sets:2,targetRpe:'5–7',variations:['Body-weight split squat','Light dumbbell split squat','Forward step-up','Lateral step-up'],defaultVariation:'Body-weight split squat',coachingNotes:'Use body weight for two sets of 12 each leg with a deliberate 3-second descent and 1-second pause at the bottom of every repetition. This is a tempo and quality progression only; do not add external load or extra repetitions.'},
  {id:'gymConditioningCircuit',name:'Gym conditioning circuit',prescription:'Exactly 2 rounds: 30-sec farmer carry, 6 lateral step-ups each side, approximately 30-sec hard cardio, one backward sled drag, one forward sled push, then 2:30 rest',type:'circuit',circuitVersion:'foundation-1.4.5',targetRpe:'7–8',defaults:{carryLoad:'45',carrySeconds:'30',stepReps:'6',intervalSeconds:'30',restSeconds:'150'},modalities:['Bike','Rower','Elliptical','Short safe sprint'],coachingNotes:'Keep exactly two rounds. Use the Torque Fitness TANK M4 at Level 3 on the same approximately 20-yard gym lane when available, and record that equipment label in the existing sled fields. Level 3 is a resistance setting, not a weight. Do not use total circuit time to auto-progress, add a third round, extend hard-cardio duration, or increase TANK resistance.'},
  {id:'plank',name:'Front plank',prescription:'3 × 50 sec',type:'timed',sets:3,targetRpe:'6–8',prescribedTimes:['0:50','0:50','0:50'],coachingNotes:'Maintain a clean position and stop a set rather than extending through lumbar compensation.'},
  {id:'sidePlank',name:'Side plank',prescription:'3 × 50 sec each side',type:'timed',sets:3,targetRpe:'6–8',prescribedTimes:['0:50','0:50','0:50'],coachingNotes:'Maintain a clean position and stop a set rather than extending through lumbar or hip-position compensation.'},
  {id:'hammerCurl',name:'Hammer curl',prescription:'25 lb per hand for 2 × 15',type:'weighted',unit:'lb per hand',sets:2,targetLoad:25,targetLoadVariation:'Dumbbell hammer curl',targetRpe:'7–9',variations:['Dumbbell hammer curl','Rope cable hammer curl'],defaultVariation:'Dumbbell hammer curl',variationUnits:{'Dumbbell hammer curl':'lb per hand','Rope cable hammer curl':'lb total'},group:'armSuperset',optional:true,coachingNotes:'Use 25 lb per hand for two controlled sets of 15. Progress repetitions at the confirmed working load and do not increase load yet.'},
  {id:'overheadTricepsExtension',name:'Overhead cable triceps extension',prescription:'110 lb displayed on the same confirmed rope/cable setup for 2 × 12',type:'weighted',unit:'lb total',sets:2,targetRpe:'7–9',variations:['Rope overhead cable extension','Single-arm overhead cable extension','Other equivalent cable variation'],defaultVariation:'Rope overhead cable extension',variationUnits:{'Rope overhead cable extension':'lb total','Single-arm overhead cable extension':'lb per side','Other equivalent cable variation':'lb total'},group:'armSuperset',optional:true,coachingNotes:'Use 110 lb displayed only on the same confirmed rope and cable setup for two sets of 12. Progress repetitions at this confirmed displayed load before another stack increase. Do not transfer the displayed value to another cable, pulley, attachment, or machine setup. Keep a pain-free shoulder position and controlled stretch.'}
 ]
};

const syntheticStrength3V1515Snapshot=JSON.parse(JSON.stringify(syntheticStrength3V1514Snapshot));
Object.assign(syntheticStrength3V1515Snapshot.exercises.find(exercise=>exercise.id==='inclinePress'),{
 prescription:'35 lb per hand for 3 × 10',
 coachingNotes:'Confirm all three technically clean sets of 10 at the current load before any later load increase. Use normal rest and stop before grinding or technical failure. Do not add make-up repetitions.'
});
Object.assign(syntheticStrength3V1515Snapshot.exercises.find(exercise=>exercise.id==='oneArmRow'),{
 prescription:'50 lb for 3 × 10 each side',
 coachingNotes:'Progress repetitions at the confirmed 50 lb load. Keep both sides technically clean and do not increase load yet.'
});
Object.assign(syntheticStrength3V1515Snapshot.exercises.find(exercise=>exercise.id==='plank'),{
 prescription:'3 × 55 sec',prescribedTimes:['0:55','0:55','0:55']
});
Object.assign(syntheticStrength3V1515Snapshot.exercises.find(exercise=>exercise.id==='overheadTricepsExtension'),{
 prescription:'Next smallest comparable increment above 110 lb displayed on the same confirmed rope/cable setup (approximately 121 lb displayed if it uses 11-lb increments) for 2 × 10–12',
 coachingNotes:'Use the next smallest increment above 110 lb only on the same confirmed rope, cable, pulley, and machine setup. Approximately 121 lb is setup-specific guidance, not a transferable load. Maintain a pain-free shoulder position and controlled stretch, and hold the new increment for confirmation before any later progression.'
});

const syntheticStrength3V1517Snapshot=JSON.parse(JSON.stringify(syntheticStrength3V1515Snapshot));

const syntheticStrength3V1518Snapshot=JSON.parse(JSON.stringify(syntheticStrength3V1517Snapshot));
Object.assign(syntheticStrength3V1518Snapshot.exercises.find(exercise=>exercise.id==='sidePlank'),{
 prescription:'3 × 55 sec each side',prescribedTimes:['0:55','0:55','0:55'],
 coachingNotes:'Maintain a clean hip and lumbar position and stop a set rather than extending through compensation.'
});
Object.assign(syntheticStrength3V1518Snapshot.exercises.find(exercise=>exercise.id==='hammerCurl'),{
 prescription:'Next smallest comparable dumbbell increment above 25 lb per hand (expected 30 lb per hand if available) for 2 × 10–12',targetLoad:30,
 coachingNotes:'Use the next smallest increment only for the same dumbbell variation, keep repetitions controlled, and hold the new load for confirmation. Do not transfer 30 lb per hand to the rope-cable variation.'
});

const syntheticStrength3V1519Snapshot=JSON.parse(JSON.stringify(syntheticStrength3V1518Snapshot));

const syntheticStrength3V1520Snapshot=JSON.parse(JSON.stringify(syntheticStrength3V1519Snapshot));
Object.assign(syntheticStrength3V1520Snapshot,{
 focus:'Lower and full-body strength followed by one controlled SDC-maintenance round and front-plank work.',
 targetSessionRpe:'6–8',
 targetDuration:'Approximately 50–65 minutes'
});
Object.assign(syntheticStrength3V1520Snapshot.exercises.find(exercise=>exercise.id==='romanianDeadlift'),{
 coachingNotes:'Hold 155 lb. Use chalk first and maintain clean hinge technique. If grip threatens hinge position or range of motion, complete set 1 strapless and straps may be used for set 2; record strap use in the exercise notes. Do not use mixed grip, grind, or progress the load yet.'
});
Object.assign(syntheticStrength3V1520Snapshot.exercises.find(exercise=>exercise.id==='squatPattern'),{
 coachingNotes:'Hold the goblet-squat load and repetitions rather than adding lower-body volume so running quality and the one-round SDC-maintenance exposure remain protected.'
});
Object.assign(syntheticStrength3V1520Snapshot.exercises.find(exercise=>exercise.id==='singleLegStrength'),{
 coachingNotes:'Use body weight for two sets of 12 each leg with a deliberate 3-second descent and 1-second pause at the bottom of every repetition. This is a tempo and quality progression only; do not add external load or extra repetitions, and preserve running quality.'
});
Object.assign(syntheticStrength3V1520Snapshot.exercises.find(exercise=>exercise.id==='gymConditioningCircuit'),{
 prescription:'Exactly 1 controlled round: 30-sec farmer carry, 6 lateral step-ups each side, approximately 30-sec hard cardio, one backward sled drag, one forward sled push, then 2:30 recovery',
 plannedRounds:1,
 targetRpe:'6–7',
 coachingNotes:'Keep exactly one controlled round. Use the Torque Fitness TANK M4 at Level 3 on the same approximately 20-yard gym lane when available, and record that equipment label in the existing sled fields. Level 3 is a resistance setting, not a weight. This is a low-dose maintenance exposure, not a score-comparable AFT SDC rehearsal. Do not use total circuit time to auto-progress, add a second round, extend hard cardio, increase TANK resistance, or convert resistance to pounds.'
});
syntheticStrength3V1520Snapshot.exercises=syntheticStrength3V1520Snapshot.exercises.filter(exercise=>exercise.id!=='sidePlank');

const syntheticStrength3Results=({inclineReps,rowReps,plankTimes,tricepsLoad,tricepsReps,sidePlankTimes='50, 50, 50',hammerLoad='25',hammerReps='15, 15'})=>[
 {exerciseId:'romanianDeadlift',name:'Romanian deadlift',type:'weighted',unit:'lb',variation:'Barbell',load:'155',sets:'2',reps:'8, 8',rpe:'7',completed:true,notes:'Invented hinge result.'},
 {exerciseId:'squatPattern',name:'Goblet squat',type:'weighted',unit:'lb',variation:'Goblet squat',load:'55',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true,notes:'Invented squat result.'},
 {exerciseId:'inclinePress',name:'Incline dumbbell press',type:'weighted',unit:'lb per hand',variation:'Incline dumbbell press',load:'35',sets:'3',reps:inclineReps,rpe:'7',completed:true,notes:'Invented incline-press result.'},
 {exerciseId:'oneArmRow',name:'One-arm dumbbell row',type:'weighted',unit:'lb',variation:'One-arm dumbbell row',load:'50',sets:'3',reps:rowReps,rpe:'7',completed:true,notes:'Invented one-arm-row result.'},
 {exerciseId:'singleLegStrength',name:'Split squat',type:'weighted',unit:'lb total',variation:'Body-weight split squat',sets:'2',reps:'12, 12',rpe:'6',completed:true,notes:'Invented tempo split-squat result.'},
 {exerciseId:'gymConditioningCircuit',name:'Gym conditioning circuit',type:'circuit',circuitVersion:'foundation-1.4.5',rounds:'2',rpe:'7',completed:true,notes:'Invented two-round SDC result.',components:[
  {id:'farmerCarry',exerciseId:'loadedCarry',name:'Farmer carry',type:'carry',resultMode:'shared',sharedResult:{performed:true,load:'45',loadUnit:'lb per hand',durationSeconds:'30'}},
  {id:'lateralStepUps',exerciseId:'lateralStepUps',name:'Lateral step-ups',type:'reps',resultMode:'shared',sharedResult:{performed:true,repsPerSide:'6'}},
  {id:'hardCardio',exerciseId:'hardCardio',name:'Hard cardio',type:'cardio',resultMode:'shared',sharedResult:{performed:true,modality:'Bike',durationSeconds:'30'}},
  {id:'backwardSledDrag',exerciseId:'backwardSledDrag',name:'Backward sled drag',type:'sled',resultMode:'shared',sharedResult:{performed:true,trips:'1',distanceMode:'lane_unknown',distanceLabel:'Approximately 20 yd gym lane',equipmentLabel:'Torque Fitness TANK M4 · Level 3',direction:'backward_drag',loadMode:'unknown'}},
  {id:'forwardSledPush',exerciseId:'forwardSledPush',name:'Forward sled push',type:'sled',resultMode:'shared',sharedResult:{performed:true,trips:'1',distanceMode:'lane_unknown',distanceLabel:'Approximately 20 yd gym lane',equipmentLabel:'Torque Fitness TANK M4 · Level 3',direction:'forward_push',loadMode:'unknown'}},
  {id:'rest',exerciseId:'circuitRest',name:'Rest',type:'rest',resultMode:'shared',sharedResult:{performed:true,durationSeconds:'150'}}
 ]},
 {exerciseId:'plank',name:'Front plank',type:'timed',sets:'3',times:plankTimes,rpe:'7',completed:true,notes:'Invented front-plank result.'},
 {exerciseId:'sidePlank',name:'Side plank',type:'timed',sets:'3',times:sidePlankTimes,rpe:'7',completed:true,notes:'Invented side-plank result.'},
 {exerciseId:'hammerCurl',name:'Hammer curl',type:'weighted',unit:'lb per hand',variation:'Dumbbell hammer curl',load:hammerLoad,sets:'2',reps:hammerReps,rpe:'8',completed:true,notes:'Invented hammer-curl result.'},
 {exerciseId:'overheadTricepsExtension',name:'Overhead cable triceps extension',type:'weighted',unit:'lb total',variation:'Rope overhead cable extension',load:tricepsLoad,sets:'2',reps:tricepsReps,rpe:'8',completed:true,notes:'Invented same-setup triceps result.'}
];

const syntheticStrength1V1515Snapshot={
 sessionKey:'strengthUpperAft',sessionType:'primary',label:'Strength 1 — Upper Body and AFT Calisthenics',
 focus:'Upper-body strength and AFT calisthenics with optional arm accessories. No cardio or running follows this session.',
 warmup:'5–8 minutes of easy cardio, shoulder and upper-back movement preparation, then 1–2 easy push-up and pull ramp-up sets.',
 targetSessionRpe:'6–7',targetDuration:'Approximately 60–75 minutes',advancesPrimaryRotation:true,optional:false,
 exercises:[
  {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'5 × 12',type:'body',sets:5,targetRpe:'6–8',coachingNotes:'Keep all five sets equal, technically clean, and submaximal. Maintain strong whole-body bracing, stop before failure, and do not add a maximal set.'},
  {id:'verticalPull',name:'Lat pulldown',prescription:'Next smallest increment above 176 lb on the same seated machine (approximately 187 lb displayed if it uses 11-lb increments) for 3 × 8–10',type:'weighted',unit:'lb',sets:3,targetRpe:'6–8',variations:['Seated lat pulldown','Modified standing lat pulldown','Assisted pull-up','Band-assisted pull-up'],defaultVariation:'Seated lat pulldown',coachingNotes:'Use the next smallest machine increment above 176 lb only on the same seated machine and setup. Approximately 187 lb is guidance for an 11-lb stack increment, not a universal target for a different cable or pulley setup. Cap every set at 10 repetitions.'},
  {id:'overheadPress',name:'Seated dumbbell overhead press',prescription:'25 lb per hand for 3 × 10',type:'weighted',unit:'lb per hand',sets:3,targetLoad:25,targetLoadVariation:'Seated dumbbell press',targetRpe:'7–8',variations:['Seated dumbbell press','Standing dumbbell press','Machine shoulder press'],defaultVariation:'Seated dumbbell press',coachingNotes:'Hand-release push-ups remain the AFT-priority first movement. Confirm all three clean sets of 10 behind the new 5 × 12 hand-release push-up dose. Do not add make-up repetitions, grind, or train to failure. The prior eligibility gate for a later 30 lb-per-hand return has been met, but do not return to 30 lb per hand until the larger hand-release push-up dose is tolerated and a later coach-directed program version explicitly authorizes it.'},
  {id:'chestSupportedRow',name:'Machine row',prescription:'110 lb displayed on the same confirmed machine/setup for 3 × 10',type:'weighted',unit:'lb',sets:3,targetRpe:'7–8',variations:['Dumbbell row','Machine row','T-bar row'],defaultVariation:'Machine row',coachingNotes:'Use 110 lb displayed only on the same confirmed machine and setup for three clean sets of 10. Do not treat 110 lb as comparable on another row machine, and do not increase the displayed load yet.'},
  {id:'lateralRaise',name:'Cable lateral raise',prescription:'Next smallest comparable increment above 33 lb displayed per side on the same pain-free cable setup (approximately 44 lb if applicable) for 2 × 12–15',type:'weighted',unit:'lb per side',sets:2,targetRpe:'7–8',variations:['Cable lateral raise','Cuffed-cable lateral raise','Machine lateral raise','Dumbbell lateral raise'],defaultVariation:'Cable lateral raise',variationUnits:{'Cable lateral raise':'lb per side','Cuffed-cable lateral raise':'lb per side','Machine lateral raise':'lb total','Dumbbell lateral raise':'lb per hand'},coachingNotes:'Use the next smallest comparable increment above 33 lb displayed per side only on the same pain-free cable setup. Approximately 44 lb is setup-specific guidance, not a universal target. Maintain pain-free technique.'},
  {id:'chestFly',name:'Cable fly / pec deck',prescription:'Next smallest comparable increment above 77 lb displayed on the same pec-deck machine/setup (approximately 88 lb if applicable) for 2 × 10–12',type:'weighted',unit:'lb per side',sets:2,targetRpe:'7–9',variations:['Pec deck / machine fly','Cable chest fly'],defaultVariation:'Pec deck / machine fly',variationUnits:{'Cable chest fly':'lb per side','Pec deck / machine fly':'lb total'},coachingNotes:'Use the next smallest comparable increment above 77 lb displayed only on the same pec-deck machine and setup. Approximately 88 lb is setup-specific guidance. Keep the stretch and contraction controlled and stop with approximately 1–3 good repetitions in reserve.'},
  {id:'trunkStability',name:'Dead bug or Pallof press',prescription:'3 × 10 each side',type:'body',sets:3,variations:['Dead bug','Pallof press'],defaultVariation:'Dead bug',coachingNotes:'Keep the movement slow and controlled. Use a full exhale and deliberate brace rather than increasing repetitions because the current variation feels easy.'},
  {id:'preacherCurl',name:'Preacher curl',prescription:'30 lb total on the same EZ-bar setup, or the next smallest comparable load below 40 lb if 30 lb is unavailable, for 2 × 10–15',type:'weighted',unit:'lb total',sets:2,targetLoad:30,targetLoadVariation:'EZ-bar preacher curl',targetRpe:'7–9',variations:['Machine preacher curl','EZ-bar preacher curl','Dumbbell preacher curl','Cable preacher curl'],defaultVariation:'EZ-bar preacher curl',variationUnits:{'Machine preacher curl':'lb total','EZ-bar preacher curl':'lb total','Dumbbell preacher curl':'lb per hand','Cable preacher curl':'lb total'},group:'armSuperset',optional:true,coachingNotes:'Use 30 lb total on the same EZ-bar setup when available; otherwise use the next smallest comparable load below 40 lb. Other variations are not directly load-comparable. Use controlled full repetitions and return to 40 lb only after a future coach-directed progression.'},
  {id:'tricepsPressdown',name:'Cable triceps pressdown',prescription:'Next smallest comparable increment above 77 lb displayed on the same cable setup (approximately 88 lb displayed if it uses 11-lb increments) for 2 × 10–12',type:'weighted',unit:'lb total',sets:2,targetRpe:'7–9',group:'armSuperset',optional:true,coachingNotes:'Use the next smallest increment above 77 lb only on the same comparable machine and cable setup. Approximately 88 lb is guidance for the same 11-lb increment stack, not a universal cable load. Progression remains coach-directed.'}
 ]
};

const syntheticStrength1V1516Snapshot=JSON.parse(JSON.stringify(syntheticStrength1V1515Snapshot));
Object.assign(syntheticStrength1V1516Snapshot.exercises.find(exercise=>exercise.id==='overheadPress'),{
 prescription:'30 lb per hand for 3 × 8',targetLoad:30,
 coachingNotes:'Hand-release push-ups remain the AFT-priority first movement. Use controlled, technically clean, submaximal repetitions. Do not add make-up repetitions, grind, or train to failure. Hold 30 lb per hand for confirmation before any later repetition or load progression.'
});
Object.assign(syntheticStrength1V1516Snapshot.exercises.find(exercise=>exercise.id==='chestSupportedRow'),{
 prescription:'Next smallest comparable increment above 110 lb displayed on the same confirmed machine/setup (approximately 121 lb displayed if it uses 11-lb increments) for 3 × 8–10',
 coachingNotes:'Use the next increment above 110 lb only on the same confirmed machine and setup. Approximately 121 lb is setup-specific guidance, not a transferable load. Hold the new increment for confirmation before any later progression.'
});

const syntheticStrength1V1517Snapshot=JSON.parse(JSON.stringify(syntheticStrength1V1516Snapshot));
Object.assign(syntheticStrength1V1517Snapshot.exercises.find(exercise=>exercise.id==='handReleasePushups'),{
 prescription:'Set 1: 15 continuous reps; Sets 2–5: 10 reps',
 prescribedReps:[15,10,10,10,10],
 targetRpe:'Set 1 ≤8; sets 2–5 6–7',
 coachingNotes:'Use controlled test-standard repetitions. Complete set 1 continuously without an in-set rest and stop at 15; stop the set rather than pausing to finish, grinding, or reaching technical failure. Rest 3 minutes after set 1, then rest 90–120 seconds between sets 2–5. Do not add a maximal set, extra repetitions, or a skill microdose. Future progression applies only to set 1 and remains coach-directed after a clean response at no more than RPE 8.'
});

const syntheticStrength1V1518Snapshot=JSON.parse(JSON.stringify(syntheticStrength1V1517Snapshot));

const syntheticStrength1V1519Snapshot=JSON.parse(JSON.stringify(syntheticStrength1V1518Snapshot));
Object.assign(syntheticStrength1V1519Snapshot.exercises.find(exercise=>exercise.id==='handReleasePushups'),{
 prescription:'Set 1: 17 continuous reps; Sets 2–5: 10 reps',
 prescribedReps:[17,10,10,10,10],
 coachingNotes:'Use controlled, test-standard repetitions. Complete set 1 without an in-set rest and stop at 17; stop the set rather than pausing to finish, grinding, or reaching technical failure. Rest 3 minutes after set 1, then 90–120 seconds between sets 2–5. Do not add a maximal set, extra repetitions, or a skill microdose. Future progression still applies only to set 1 and remains coach-directed after a clean response at no more than RPE 8.'
});
Object.assign(syntheticStrength1V1519Snapshot.exercises.find(exercise=>exercise.id==='verticalPull'),{
 prescription:'Next smallest increment above 187 lb on the same seated machine (approximately 198 lb displayed if it uses 11-lb increments) for 3 × 8–10',
 coachingNotes:'Use the next smallest machine increment above 187 lb only on the same seated machine and setup. Approximately 198 lb is guidance only if that stack uses 11-lb increments; it is not a universal load for another cable, pulley, or machine. Cap every set at 10 repetitions and hold the new increment for confirmation before any later progression.'
});

const syntheticStrength1Results=({overheadLoad,overheadReps,rowLoad,rowReps,pushupReps='12, 12, 12, 12, 12',pushupRpe='7',pulldownLoad='187',pulldownReps='8, 8, 8',pulldownRpe='7'})=>[
 {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'5',reps:pushupReps,rpe:pushupRpe,completed:true,notes:'Invented clean push-up result.'},
 {exerciseId:'verticalPull',name:'Lat pulldown',type:'weighted',unit:'lb',variation:'Seated lat pulldown',variationId:'seatedLatPulldown',load:pulldownLoad,sets:'3',reps:pulldownReps,rpe:pulldownRpe,completed:true,notes:'Invented same-machine pulldown result.'},
 {exerciseId:'overheadPress',name:'Seated dumbbell overhead press',type:'weighted',unit:'lb per hand',variation:'Seated dumbbell press',variationId:'seatedDumbbellPress',load:overheadLoad,sets:'3',reps:overheadReps,rpe:'7',completed:true,notes:'Invented overhead-press result.'},
 {exerciseId:'chestSupportedRow',name:'Machine row',type:'weighted',unit:'lb',variation:'Machine row',variationId:'machineRow',load:rowLoad,sets:'3',reps:rowReps,rpe:'7',completed:true,notes:'Invented same-machine row result.'},
 {exerciseId:'lateralRaise',name:'Cable lateral raise',type:'weighted',unit:'lb per side',variation:'Cable lateral raise',variationId:'cableLateralRaise',load:'44',sets:'2',reps:'12, 12',rpe:'7',completed:true,notes:'Invented same-setup lateral-raise result.'},
 {exerciseId:'chestFly',name:'Cable fly / pec deck',type:'weighted',unit:'lb total',variation:'Pec deck / machine fly',variationId:'pecDeckMachineFly',load:'88',sets:'2',reps:'10, 10',rpe:'8',completed:true,notes:'Invented same-machine fly result.'},
 {exerciseId:'trunkStability',name:'Dead bug or Pallof press',type:'body',variation:'Dead bug',variationId:'deadBug',sets:'3',reps:'10, 10, 10',rpe:'6',completed:true,notes:'Invented trunk-stability result.'},
 {exerciseId:'preacherCurl',name:'Preacher curl',type:'weighted',unit:'lb total',variation:'EZ-bar preacher curl',variationId:'ezBarPreacherCurl',load:'30',sets:'2',reps:'12, 12',rpe:'8',completed:true,notes:'Invented same-setup curl result.'},
 {exerciseId:'tricepsPressdown',name:'Cable triceps pressdown',type:'weighted',unit:'lb total',load:'88',sets:'2',reps:'10, 10',rpe:'8',completed:true,notes:'Invented same-cable pressdown result.'}
];

{
 const state=model.normalizeState({userId:'account-a',records:{}});
 assert.equal(state.userId,'account-a','sync state remains bound to the original account');
}

{
 const local=[workout('local-only','2026-08-17T10:00:00.000Z')];
 const result=model.mergeWorkoutRecords(local,[],null);
 assert.equal(result.entries.length,1);
 assert.equal(result.uploads.length,1,'an existing device workout is uploaded on first sync');
 assert.deepEqual(result.uploads[0].payload.prescriptionSnapshot,local[0].prescriptionSnapshot,'historical prescription snapshots remain intact');
}

{
 const alternative=workout('illness-recovery','2026-09-10T18:00:00.000Z',{
  date:'2026-09-10',
  dayKey:'day1IllnessRecovery',
  dayLabel:'Day 1 — Illness Recovery',
  rotationDayKey:'day1',
  sessionType:'primary',
  advancesPrimaryRotation:true,
  coachDirectedAlternative:true,
  programVersion:'1.5.5',
  programEffectiveDate:'2026-09-10',
  prescriptionSnapshot:{
   sessionKey:'day1IllnessRecovery',sessionType:'primary',rotationDayKey:'day1',coachDirectedAlternative:true,
   label:'Day 1 — Illness Recovery',exercises:[{id:'illnessReturnCheck',prescription:'10 minutes easy stationary bike or walk'}]
  }
 });
 const upload=model.mergeWorkoutRecords([alternative],[],null).uploads[0];
 assert.deepEqual(upload.payload,alternative,'Firebase upload queues the complete alternative workout document');
 const pulled=model.mergeWorkoutRecords([], [{...upload,changedAt:'2026-09-10T19:00:00.000Z'}], null);
 assert.equal(pulled.entries[0].dayKey,'day1IllnessRecovery');
 assert.equal(pulled.entries[0].rotationDayKey,'day1');
 assert.equal(pulled.entries[0].prescriptionSnapshot.rotationDayKey,'day1','Firebase round trips preserve immutable rotation mapping');
 assert.equal(pulled.entries[0].prescriptionSnapshot.exercises[0].id,'illnessReturnCheck');
}

{
 const sep13=workout('synthetic-sep13-v156-day2','2026-09-13T18:00:00.000Z',{
  date:'2026-09-13',dayKey:'day2',dayLabel:'Day 2 — Upper Body and Easy Cardio',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.6',programEffectiveDate:'2026-09-11',
  activeRunStage:4,targetSessionRpe:'6–7',duration:'74',sessionRpe:'6',painDuring:'0',notes:'Synthetic September 13 cloud fixture.',
  prescriptionSnapshot:{sessionKey:'day2',sessionType:'primary',label:'Day 2 — Upper Body and Easy Cardio',targetSessionRpe:'6–7',advancesPrimaryRotation:true,exercises:[
   {id:'handReleasePushups',prescription:'5 × 10',type:'body',sets:5,targetRpe:'6–8'},
   {id:'verticalPull',prescription:'Next smallest increment above 165 lb on the same seated machine (approximately 176 lb displayed if it uses 11-lb increments) for 3 × 8–10',type:'weighted',sets:3,targetRpe:'6–8',defaultVariation:'Seated lat pulldown'},
   {id:'overheadPress',prescription:'30 lb per hand for 3 × 9',type:'weighted',sets:3,targetLoad:30,targetLoadVariation:'Seated dumbbell press',targetRpe:'7–9'},
   {id:'chestSupportedRow',prescription:'Next smallest increment above 99 lb on the same machine (approximately 110 lb displayed if it uses 11-lb increments) for 3 × 8–10',type:'weighted',sets:3,targetRpe:'7–8',defaultVariation:'Machine row'},
   {id:'lateralRaise',prescription:'33 lb displayed per side on the same comparable cable setup for 2 × 20',type:'weighted',sets:2,targetRpe:'7–8',defaultVariation:'Cable lateral raise'},
   {id:'chestFly',prescription:'77 lb displayed on the same pec-deck machine/setup for 2 × 15',type:'weighted',sets:2,targetRpe:'7–9',defaultVariation:'Pec deck / machine fly'},
   {id:'trunkStability',prescription:'3 × 10 each side',type:'body',sets:3,defaultVariation:'Dead bug'},
   {id:'easyCardio',prescription:'25–30 minutes',type:'cardio',targetRpe:'4–5'}
  ]},
  exercises:[
   {exerciseId:'handReleasePushups',type:'body',sets:'5',reps:'10, 10, 10, 10, 10',rpe:'6',completed:true,notes:'Synthetic clean-set result.'},
   {exerciseId:'verticalPull',type:'weighted',variation:'Seated lat pulldown',variationId:'seatedLatPulldown',load:'176',sets:'3',reps:'10, 10, 12',rpe:'8',completed:true},
   {exerciseId:'overheadPress',type:'weighted',variation:'Seated dumbbell press',load:'30',sets:'3',reps:'9, 9, 7',rpe:'9',completed:true,exercisePain:{severity:0,note:'Synthetic no-pain result.',causedExerciseToStop:false}},
   {exerciseId:'chestSupportedRow',type:'weighted',variation:'Machine row',variationId:'machineRow',load:'110',sets:'3',reps:'8, 8, 8',rpe:'7',completed:true},
   {exerciseId:'lateralRaise',type:'weighted',variation:'Cable lateral raise',variationId:'cableLateralRaise',load:'33',sets:'2',reps:'20, 20',rpe:'8',completed:true},
   {exerciseId:'chestFly',type:'weighted',variation:'Pec deck / machine fly',variationId:'pecDeckMachineFly',load:'77',sets:'2',reps:'15, 15',rpe:'8',completed:true},
   {exerciseId:'trunkStability',type:'body',variation:'Dead bug',sets:'3',reps:'10, 10, 10',rpe:'5',completed:true},
   {exerciseId:'easyCardio',type:'cardio',modality:'Bike',minutes:'30',rpe:'4',completed:true}
  ]
 });
 const upload=model.mergeWorkoutRecords([sep13],[],null).uploads[0];
 assert.deepEqual(upload.payload,sep13,'Firebase upload queues the complete synthetic September 13 document');
 const pulled=model.mergeWorkoutRecords([], [{...upload,changedAt:'2026-09-13T19:00:00.000Z'}], null);
 assert.deepEqual(pulled.entries[0],sep13,'Firebase round trips preserve the immutable v1.5.6 snapshot and every result field');
}

{
 const legacyV157=workout('synthetic-v157-legacy-day3','2000-01-01T12:00:00.000Z',{
  date:'2000-01-01',dayKey:'day3',dayLabel:'Day 3 — Lower Strength and Gym Conditioning',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.7',programEffectiveDate:'2026-09-14',
  activeRunStage:4,targetSessionRpe:'7–8',duration:'63',sessionRpe:'7',painDuring:'0',notes:'Invented compatibility result.',
  prescriptionSnapshot:{sessionKey:'day3',sessionType:'primary',label:'Day 3 — Lower Strength and Gym Conditioning',targetSessionRpe:'7–8',advancesPrimaryRotation:true,optional:false,exercises:[
   {id:'romanianDeadlift',name:'Romanian deadlift',prescription:'145 lb total for 2 × 8',type:'weighted',unit:'lb',sets:2,targetLoad:145,targetLoadVariation:'Barbell',targetRpe:'6–8'},
   {id:'gymConditioningCircuit',name:'Gym conditioning circuit',prescription:'Exactly 2 rounds',type:'circuit',circuitVersion:'foundation-1.4.5',targetRpe:'7–8'},
   {id:'sidePlank',name:'Side plank',prescription:'3 × 45 sec each side',type:'timed',sets:3,targetRpe:'6–8',prescribedTimes:['0:45','0:45','0:45']}
  ]},
  exercises:[
   {exerciseId:'romanianDeadlift',name:'Romanian deadlift',type:'weighted',variation:'Barbell',variationId:'barbell',load:'50',loadMode:'plates',barWeight:'45',sets:'2',reps:'8, 8',rpe:'7',completed:true,notes:'Invented clean-repetition result.'},
   {exerciseId:'gymConditioningCircuit',name:'Gym conditioning circuit',type:'circuit',circuitVersion:'foundation-1.4.5',rounds:'2',rpe:'7',completed:true,notes:'Invented two-round result.'},
   {exerciseId:'sidePlank',name:'Side plank',type:'timed',sets:'3',times:'45, 45, 45',rpe:'7',completed:true}
  ]
 });
 const upload=model.mergeWorkoutRecords([legacyV157],[],null).uploads[0];
 assert.deepEqual(upload.payload,legacyV157,'Firebase upload preserves the complete invented v1.5.7 legacy document');
 const pulled=model.mergeWorkoutRecords([], [{...upload,changedAt:'2000-01-01T13:00:00.000Z'}], null);
 assert.deepEqual(pulled.entries[0],legacyV157,'Firebase round trips preserve the invented v1.5.7 snapshot and results');
}

{
 const sep18V159=workout('synthetic-sep18-v159-strength1','2026-09-18T18:00:00.000Z',{
  date:'2026-09-18',dayKey:'strengthUpperAft',dayLabel:'Strength 1 — Upper Body and AFT Calisthenics',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.9',programEffectiveDate:'2026-09-17',
  activeRunStage:4,targetSessionRpe:'6–7',duration:'64',sessionRpe:'7',painDuring:'0',notes:'Invented September 18 cloud fixture.',
  prescriptionSnapshot:{sessionKey:'strengthUpperAft',sessionType:'primary',label:'Strength 1 — Upper Body and AFT Calisthenics',targetSessionRpe:'6–7',advancesPrimaryRotation:true,optional:false,exercises:[
   {id:'overheadPress',name:'Seated dumbbell overhead press',prescription:'30 lb per hand for 3 × 9',type:'weighted',unit:'lb per hand',sets:3,targetLoad:30,targetLoadVariation:'Seated dumbbell press',targetRpe:'7–9',variations:['Seated dumbbell press','Standing dumbbell press','Machine shoulder press'],defaultVariation:'Seated dumbbell press'}
  ]},
  exercises:[{exerciseId:'overheadPress',name:'Seated dumbbell overhead press',type:'weighted',unit:'lb per hand',variation:'Seated dumbbell press',load:'30',sets:'3',reps:'9, 9, 9',rpe:'8',completed:true,notes:'Invented historical press result.'}]
 });
 const upload=model.mergeWorkoutRecords([sep18V159],[],null).uploads[0];
 assert.deepEqual(upload.payload,sep18V159,'Firebase upload preserves the complete invented September 18 v1.5.9 document');
 const pulled=model.mergeWorkoutRecords([], [{...upload,changedAt:'2026-09-18T19:00:00.000Z'}], null);
 assert.deepEqual(pulled.entries[0],sep18V159,'Firebase round trips preserve the invented v1.5.9 snapshot and results');
}

{
 const retiredRun=workout('synthetic-sep20-v1510-run1','2026-09-20T12:00:00.000Z',{
  date:'2026-09-20',dayKey:'runStageA',dayLabel:'Run 1 — Easy Aerobic Stage 4',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.10',programEffectiveDate:'2026-09-19',
  activeRunStage:4,targetSessionRpe:'4–5',duration:'27',sessionRpe:'4',painDuring:'0',notes:'Invented retired-session result.',
  prescriptionSnapshot:{sessionKey:'runStageA',sessionType:'primary',label:'Run 1 — Easy Aerobic Stage 4',targetSessionRpe:'4–5',advancesPrimaryRotation:true,optional:false,exercises:[
   {id:'runWalkIntervals',name:'Walk / run intervals',prescription:'Stage 4 — 1:00 walk / 2:30 run × 6',type:'interval',runStage:4,targetRpe:'4–5'}
  ]},
  exercises:[{exerciseId:'runWalkIntervals',name:'Walk / run intervals',type:'interval',runStage:'4',walkMinutes:'1',runMinutes:'2.5',rounds:'6',completedRounds:'6',programmedIntervalTime:'21:00',totalTime:'24:00',rpe:'4',completed:true,notes:'Invented historical run result.'}]
 });
 const upload=model.mergeWorkoutRecords([retiredRun],[],null).uploads[0];
 const pulled=model.mergeWorkoutRecords([], [{...upload,changedAt:'2026-09-20T13:00:00.000Z'}], null);
 assert.deepEqual(pulled.entries[0],retiredRun,'Firebase round trips preserve the retired September 20 v1.5.10 Run 1 document');
 assert.equal(pulled.entries[0].activeRunStage,4,'historical AFT run-stage metadata remains intact');
 assert.equal(pulled.entries[0].exercises[0].programmedIntervalTime,'21:00');
 assert.equal(pulled.entries[0].exercises[0].totalTime,'24:00','cloud persistence does not conflate programmed and elapsed run time');
}

{
 const activeStrength=workout('synthetic-v1511-strength1','2026-09-21T12:00:00.000Z',{
  date:'2026-09-21',dayKey:'strengthUpperAft',dayLabel:'Strength 1 — Upper Body and AFT Calisthenics',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.11',programEffectiveDate:'2026-09-21',
  activeRunStage:'',targetSessionRpe:'6–7',duration:'62',sessionRpe:'7',painDuring:'0',notes:'Invented current strength result.',
  prescriptionSnapshot:{sessionKey:'strengthUpperAft',sessionType:'primary',label:'Strength 1 — Upper Body and AFT Calisthenics',targetSessionRpe:'6–7',advancesPrimaryRotation:true,optional:false,exercises:[
   {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'5 × 11',type:'body',sets:5,targetRpe:'6–8'},
   {id:'overheadPress',name:'Seated dumbbell overhead press',prescription:'25 lb per hand for 3 × 8–10',type:'weighted',sets:3,targetLoad:25,targetLoadVariation:'Seated dumbbell press',targetRpe:'7–8'}
  ]},
  exercises:[{exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'5',reps:'11, 11, 11, 11, 11',rpe:'7',completed:true,notes:'Invented current strength result.'}]
 });
 const upload=model.mergeWorkoutRecords([activeStrength],[],null).uploads[0];
 const pulled=model.mergeWorkoutRecords([], [{...upload,changedAt:'2026-09-21T13:00:00.000Z'}], null);
 assert.deepEqual(pulled.entries[0],activeStrength,'Firebase round trips preserve a v1.5.11 strength document without an active AFT run stage');
 assert.equal(pulled.entries[0].activeRunStage,'');
}

{
 const sep22V1511=workout('synthetic-sep22-v1511-strength2','2026-09-22T18:00:00.000Z',{
  date:'2026-09-22',dayKey:'strengthHeavyCarry',dayLabel:'Strength 2 — Heavy Strength and Carries',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.11',programEffectiveDate:'2026-09-21',
  activeRunStage:'',targetSessionRpe:'6–8',duration:'67',sessionRpe:'7',painDuring:'0',notes:'Invented September 22 cloud fixture.',
  prescriptionSnapshot:{sessionKey:'strengthHeavyCarry',sessionType:'primary',label:'Strength 2 — Heavy Strength and Carries',targetSessionRpe:'6–8',advancesPrimaryRotation:true,optional:false,exercises:[
   {id:'deadlift',name:'Trap-bar deadlift',prescription:'175 lb total for 3 × 5',type:'weighted',unit:'lb',sets:3,targetLoad:175,targetLoadVariation:'Trap / hex bar',targetRpe:'6–8',variations:['Trap / hex bar','Conventional barbell','Sumo barbell','Dumbbells'],defaultVariation:'Trap / hex bar'},
   {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'4 × 9',type:'body',sets:4,targetRpe:'5–7'},
   {id:'squatOrLegPress',name:'Leg press',prescription:'Next smallest comparable increment above 140 lb on the same machine/setup for 3 × 8–10',type:'weighted',unit:'lb',sets:3,targetRpe:'7',variations:['Leg press','Lying leg press','Upright leg press','Plate-loaded leg press','Selectorized leg press','Other leg press'],defaultVariation:'Leg press'},
   {id:'horizontalPress',name:'Dumbbell bench press',prescription:'40 lb per hand for 3 × 8',type:'weighted',unit:'lb per hand',sets:3,targetLoad:40,targetLoadVariation:'Dumbbell bench press',targetRpe:'7–8'},
   {id:'seatedRow',name:'Seated cable row',prescription:'132 lb displayed on the same cable setup for 3 × 10',type:'weighted',unit:'lb',sets:3,targetRpe:'6–8',variations:['Seated cable row','Chest-supported machine row'],defaultVariation:'Seated cable row'},
   {id:'loadedCarry',name:'Farmer carry',prescription:'45 lb per hand for 4 trips of approximately 40 yd',type:'carry',unit:'lb per hand',sets:4,targetRpe:'6–8'},
   {id:'plank',name:'Front plank',prescription:'3 × 45 sec',type:'timed',sets:3,targetRpe:'6–8',prescribedTimes:['0:45','0:45','0:45']}
  ]},
  exercises:[
   {exerciseId:'deadlift',name:'Trap-bar deadlift',type:'weighted',unit:'lb',variation:'Trap / hex bar',variationId:'trapBar',load:'70',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5',rpe:'7',completed:true},
   {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'4',reps:'9, 9, 9, 9',rpe:'6',completed:true},
   {exerciseId:'squatOrLegPress',name:'Leg press',type:'weighted',unit:'lb',variation:'Leg press',variationId:'unspecifiedLegPress',load:'160',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true},
   {exerciseId:'seatedRow',name:'Seated cable row',type:'weighted',unit:'lb',variation:'Seated cable row',variationId:'seatedCableRow',load:'154',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true}
  ]
 });
 const upload=model.mergeWorkoutRecords([sep22V1511],[],null).uploads[0];
 assert.deepEqual(upload.payload,sep22V1511,'Firebase upload preserves the complete invented September 22 v1.5.11 document');
 const pulled=model.mergeWorkoutRecords([], [{...upload,changedAt:'2026-09-22T19:00:00.000Z'}], null);
 assert.deepEqual(pulled.entries[0],sep22V1511,'Firebase round trips preserve the immutable September 22 v1.5.11 snapshot and invented results');
 assert.equal(pulled.entries[0].prescriptionSnapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress').targetLoad,undefined,'cloud persistence does not retrofit the active leg-press target into history');
 assert.equal(pulled.entries[0].prescriptionSnapshot.exercises.find(exercise=>exercise.id==='seatedRow').targetLoad,undefined,'cloud persistence does not retrofit the active row target into history');
}

{
 const activeStrength2=workout('synthetic-v1512-strength2','2026-09-23T12:00:00.000Z',{
  date:'2026-09-23',dayKey:'strengthHeavyCarry',dayLabel:'Strength 2 — Heavy Strength and Carries',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.12',programEffectiveDate:'2026-09-23',
  activeRunStage:'',targetSessionRpe:'6–8',duration:'64',sessionRpe:'7',painDuring:'0',notes:'Invented current Strength 2 cloud fixture.',
  prescriptionSnapshot:{sessionKey:'strengthHeavyCarry',sessionType:'primary',label:'Strength 2 — Heavy Strength and Carries',targetSessionRpe:'6–8',advancesPrimaryRotation:true,optional:false,exercises:[
   {id:'deadlift',name:'Trap-bar deadlift',prescription:'185 lb total for 3 × 5',type:'weighted',unit:'lb',sets:3,targetLoad:185,targetLoadVariation:'Trap / hex bar',targetRpe:'6–8',variations:['Trap / hex bar','Conventional barbell','Sumo barbell','Dumbbells'],defaultVariation:'Trap / hex bar'},
   {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'4 × 10',type:'body',sets:4,targetRpe:'5–7'},
   {id:'squatOrLegPress',name:'Leg press',prescription:'160 lb on the same confirmed leg-press machine/setup for 3 × 10',type:'weighted',unit:'lb',sets:3,targetLoad:160,targetLoadVariation:'Leg press',targetRpe:'7',variations:['Leg press','Lying leg press','Upright leg press','Plate-loaded leg press','Selectorized leg press','Other leg press'],defaultVariation:'Leg press'},
   {id:'horizontalPress',name:'Dumbbell bench press',prescription:'40 lb per hand for 3 × 8',type:'weighted',unit:'lb per hand',sets:3,targetLoad:40,targetLoadVariation:'Dumbbell bench press',targetRpe:'7–8'},
   {id:'seatedRow',name:'Seated cable row',prescription:'154 lb displayed on the same cable setup for 3 × 10',type:'weighted',unit:'lb',sets:3,targetLoad:154,targetLoadVariation:'Seated cable row',targetRpe:'6–8',variations:['Seated cable row','Chest-supported machine row'],defaultVariation:'Seated cable row'},
   {id:'loadedCarry',name:'Farmer carry',prescription:'45 lb per hand for 4 trips of approximately 40 yd',type:'carry',unit:'lb per hand',sets:4,targetRpe:'6–8'},
   {id:'plank',name:'Front plank',prescription:'3 × 45 sec',type:'timed',sets:3,targetRpe:'6–8',prescribedTimes:['0:45','0:45','0:45']}
  ]},
  exercises:[
   {exerciseId:'deadlift',name:'Trap-bar deadlift',type:'weighted',unit:'lb',variation:'Trap / hex bar',variationId:'trapBar',load:'70',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5',rpe:'7',completed:true},
   {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'4',reps:'10, 10, 10, 10',rpe:'6',completed:true},
   {exerciseId:'squatOrLegPress',name:'Leg press',type:'weighted',unit:'lb',variation:'Leg press',variationId:'unspecifiedLegPress',load:'160',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true},
   {exerciseId:'seatedRow',name:'Seated cable row',type:'weighted',unit:'lb',variation:'Seated cable row',variationId:'seatedCableRow',load:'154',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true}
  ]
 });
 const upload=model.mergeWorkoutRecords([activeStrength2],[],null).uploads[0];
 assert.deepEqual(upload.payload,activeStrength2,'Firebase upload preserves the complete invented current v1.5.12 Strength 2 document');
 const pulled=model.mergeWorkoutRecords([], [{...upload,changedAt:'2026-09-23T13:00:00.000Z'}], null);
 assert.deepEqual(pulled.entries[0],activeStrength2,'Firebase round trips preserve the v1.5.12 Strength 2 snapshot and invented results');
 assert.equal(pulled.entries[0].activeRunStage,'');
}

{
 const sep27V1512Strength1=workout('synthetic-sep27-v1512-strength1','2026-09-27T18:00:00.000Z',{
  date:'2026-09-27',dayKey:'strengthUpperAft',dayLabel:'Strength 1 — Upper Body and AFT Calisthenics',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.12',programEffectiveDate:'2026-09-23',
  activeRunStage:'',targetSessionRpe:'6–7',duration:'63',sessionRpe:'7',painDuring:'0',notes:'Invented September 27 cloud fixture.',
  prescriptionSnapshot:{sessionKey:'strengthUpperAft',sessionType:'primary',label:'Strength 1 — Upper Body and AFT Calisthenics',targetSessionRpe:'6–7',advancesPrimaryRotation:true,optional:false,exercises:[
   {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'5 × 11',type:'body',sets:5,targetRpe:'6–8'},
   {id:'overheadPress',name:'Seated dumbbell overhead press',prescription:'25 lb per hand for 3 × 8–10',type:'weighted',unit:'lb per hand',sets:3,targetLoad:25,targetLoadVariation:'Seated dumbbell press',targetRpe:'7–8',variations:['Seated dumbbell press','Standing dumbbell press','Machine shoulder press'],defaultVariation:'Seated dumbbell press'},
   {id:'chestSupportedRow',name:'Machine row',prescription:'110 lb displayed on the same confirmed machine/setup for 3 × 9',type:'weighted',unit:'lb',sets:3,targetRpe:'7–8',variations:['Dumbbell row','Machine row','T-bar row'],defaultVariation:'Machine row'}
  ]},
  exercises:[
   {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'5',reps:'11, 11, 11, 11, 11',rpe:'7',completed:true,notes:'Invented historical push-up result.'},
   {exerciseId:'overheadPress',name:'Seated dumbbell overhead press',type:'weighted',unit:'lb per hand',variation:'Seated dumbbell press',variationId:'seatedDumbbellPress',load:'25',sets:'3',reps:'9, 9, 9',rpe:'7',completed:true,notes:'Invented historical press result.'},
   {exerciseId:'chestSupportedRow',name:'Machine row',type:'weighted',unit:'lb',variation:'Machine row',variationId:'machineRow',load:'110',sets:'3',reps:'9, 9, 9',rpe:'7',completed:true,notes:'Invented historical row result.'}
  ]
 });
 const upload=model.mergeWorkoutRecords([sep27V1512Strength1],[],null).uploads[0];
 assert.deepEqual(upload.payload,sep27V1512Strength1,'Firebase upload preserves the complete invented September 27 v1.5.12 Strength 1 document');
 const pulled=model.mergeWorkoutRecords([], [{...upload,changedAt:'2026-09-27T19:00:00.000Z'}], null);
 assert.deepEqual(pulled.entries[0],sep27V1512Strength1,'Firebase round trips preserve the immutable September 27 v1.5.12 snapshot and invented results');
 const historicalById=Object.fromEntries(pulled.entries[0].prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 assert.equal(historicalById.handReleasePushups.prescription,'5 × 11');
 assert.equal(historicalById.overheadPress.prescription,'25 lb per hand for 3 × 8–10');
 assert.equal(historicalById.chestSupportedRow.prescription,'110 lb displayed on the same confirmed machine/setup for 3 × 9');
 assert.equal(historicalById.chestSupportedRow.targetLoad,undefined,'cloud persistence does not retrofit a universal machine-row target into history');
 assert.equal(pulled.entries[0].activeRunStage,'');
}

{
 const activeStrength1=workout('synthetic-v1513-strength1','2026-09-28T12:00:00.000Z',{
  date:'2026-09-28',dayKey:'strengthUpperAft',dayLabel:'Strength 1 — Upper Body and AFT Calisthenics',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.13',programEffectiveDate:'2026-09-28',
  activeRunStage:'',targetSessionRpe:'6–7',duration:'65',sessionRpe:'7',painDuring:'0',notes:'Invented current Strength 1 cloud fixture.',
  prescriptionSnapshot:{sessionKey:'strengthUpperAft',sessionType:'primary',label:'Strength 1 — Upper Body and AFT Calisthenics',targetSessionRpe:'6–7',advancesPrimaryRotation:true,optional:false,exercises:[
   {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'5 × 12',type:'body',sets:5,targetRpe:'6–8'},
   {id:'overheadPress',name:'Seated dumbbell overhead press',prescription:'25 lb per hand for 3 × 10',type:'weighted',unit:'lb per hand',sets:3,targetLoad:25,targetLoadVariation:'Seated dumbbell press',targetRpe:'7–8',variations:['Seated dumbbell press','Standing dumbbell press','Machine shoulder press'],defaultVariation:'Seated dumbbell press'},
   {id:'chestSupportedRow',name:'Machine row',prescription:'110 lb displayed on the same confirmed machine/setup for 3 × 10',type:'weighted',unit:'lb',sets:3,targetRpe:'7–8',variations:['Dumbbell row','Machine row','T-bar row'],defaultVariation:'Machine row'}
  ]},
  exercises:[
   {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'5',reps:'12, 12, 12, 12, 12',rpe:'7',completed:true,notes:'Invented current push-up result.'},
   {exerciseId:'overheadPress',name:'Seated dumbbell overhead press',type:'weighted',unit:'lb per hand',variation:'Seated dumbbell press',variationId:'seatedDumbbellPress',load:'25',sets:'3',reps:'10, 10, 10',rpe:'8',completed:true,notes:'Invented current press result.'},
   {exerciseId:'chestSupportedRow',name:'Machine row',type:'weighted',unit:'lb',variation:'Machine row',variationId:'machineRow',load:'110',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true,notes:'Invented current row result.'}
  ]
 });
 const upload=model.mergeWorkoutRecords([activeStrength1],[],null).uploads[0];
 assert.deepEqual(upload.payload,activeStrength1,'Firebase upload preserves the complete invented current v1.5.13 Strength 1 document');
 const pulled=model.mergeWorkoutRecords([], [{...upload,changedAt:'2026-09-28T13:00:00.000Z'}], null);
 assert.deepEqual(pulled.entries[0],activeStrength1,'Firebase round trips preserve the v1.5.13 Strength 1 snapshot and invented results');
 const activeById=Object.fromEntries(pulled.entries[0].prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 assert.equal(activeById.handReleasePushups.prescription,'5 × 12');
 assert.equal(activeById.overheadPress.prescription,'25 lb per hand for 3 × 10');
 assert.equal(activeById.chestSupportedRow.prescription,'110 lb displayed on the same confirmed machine/setup for 3 × 10');
 assert.equal(activeById.chestSupportedRow.targetLoad,undefined,'the current setup-specific row cue does not become a universal load target in cloud storage');
 assert.equal(pulled.entries[0].activeRunStage,'');
}

{
 const sep29V1513Strength2=workout('synthetic-sep29-v1513-strength2','2026-09-29T18:00:00.000Z',{
  date:'2026-09-29',dayKey:'strengthHeavyCarry',dayLabel:'Strength 2 — Heavy Strength and Carries',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.13',programEffectiveDate:'2026-09-28',
  activeRunStage:'',targetSessionRpe:'6–8',duration:'66',sessionRpe:'7',painDuring:'0',notes:'Invented September 29 Strength 2 cloud fixture.',
  prescriptionSnapshot:{
   sessionKey:'strengthHeavyCarry',sessionType:'primary',label:'Strength 2 — Heavy Strength and Carries',
   focus:'Heavy strength and loaded carries without a post-lift run or arm accessories.',
   warmup:'5–8 minutes of easy cardio, dynamic hip and ankle preparation, then 2–4 progressive deadlift warm-up sets.',
   targetSessionRpe:'6–8',targetDuration:'Approximately 60–70 minutes',advancesPrimaryRotation:true,optional:false,
   exercises:[
    {id:'deadlift',name:'Trap-bar deadlift',prescription:'185 lb total for 3 × 5',type:'weighted',unit:'lb',sets:3,targetLoad:185,targetLoadVariation:'Trap / hex bar',targetRpe:'6–8',variations:['Trap / hex bar','Conventional barbell','Sumo barbell','Dumbbells'],defaultVariation:'Trap / hex bar',barWeights:{'Trap / hex bar':45,'Conventional barbell':45,'Sumo barbell':45},perSideVariations:['Trap / hex bar'],barWeightOptions:[45,55,60],coachingNotes:'Use the trap/hex bar when available. Hold 185 lb for a full-volume confirmation, maintain technically clean repetitions, do not pursue grinders, and do not make another load jump next cycle. Record the actual bar weight and plate weight per side; use another listed variation when equipment requires it. Future progression remains coach-directed and performance-based.'},
    {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'4 × 10',type:'body',sets:4,targetRpe:'5–7',coachingNotes:'Use four equal, technically clean, submaximal sets of 10 and stop before failure. This remains the lower-volume second weekly hand-release push-up exposure.'},
    {id:'squatOrLegPress',name:'Leg press',prescription:'160 lb on the same confirmed leg-press machine/setup for 3 × 10',type:'weighted',unit:'lb',sets:3,targetLoad:160,targetLoadVariation:'Leg press',variations:['Leg press','Lying leg press','Upright leg press','Plate-loaded leg press','Selectorized leg press','Other leg press'],defaultVariation:'Leg press',targetRpe:'7',coachingNotes:'Complete all three sets cleanly at approximately RPE 7 on the same confirmed leg-press machine and setup, and do not increase the load again yet. Do not treat the displayed value as comparable on another leg-press variation or setup.'},
    {id:'horizontalPress',name:'Dumbbell bench press',prescription:'40 lb per hand for 3 × 8',type:'weighted',unit:'lb per hand',sets:3,targetLoad:40,targetLoadVariation:'Dumbbell bench press',targetRpe:'7–8',variations:['Dumbbell bench press','Chest-press machine','Barbell bench press'],defaultVariation:'Dumbbell bench press',barWeights:{'Barbell bench press':45},coachingNotes:'Use controlled repetitions and finish with approximately 2–3 technically good repetitions remaining.'},
    {id:'seatedRow',name:'Seated cable row',prescription:'154 lb displayed on the same cable setup for 3 × 10',type:'weighted',unit:'lb',sets:3,targetLoad:154,targetLoadVariation:'Seated cable row',targetRpe:'6–8',variations:['Seated cable row','Chest-supported machine row'],defaultVariation:'Seated cable row',coachingNotes:'Hold 154 lb displayed for confirmation only on the same seated cable-row setup. Do not treat the displayed stack value as directly comparable on another cable, pulley, or machine setup.'},
    {id:'loadedCarry',name:'Farmer carry',prescription:'45 lb per hand for 4 trips of approximately 40 yd',type:'carry',unit:'lb per hand',sets:4,targetRpe:'6–8',variations:['Farmer carry','Heavy static hold','Suitcase carry'],defaultVariation:'Farmer carry',coachingNotes:'Aim for approximately 40 yd per trip. Keep the current load and do not progress it while Strength 3 includes the SDC circuit.'},
    {id:'plank',name:'Front plank',prescription:'3 × 45 sec',type:'timed',sets:3,targetRpe:'6–8',prescribedTimes:['0:45','0:45','0:45'],coachingNotes:'Maintain clean front-plank technique throughout each set.'}
   ]
  },
  exercises:[
   {exerciseId:'deadlift',name:'Trap-bar deadlift',type:'weighted',unit:'lb',variation:'Trap / hex bar',variationId:'trapBar',load:'70',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5',rpe:'7',completed:true,notes:'Invented historical deadlift result.'},
   {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'4',reps:'10, 10, 10, 10',rpe:'6',completed:true,notes:'Invented historical push-up result.'},
   {exerciseId:'squatOrLegPress',name:'Leg press',type:'weighted',unit:'lb',variation:'Leg press',variationId:'unspecifiedLegPress',load:'160',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true,notes:'Invented historical leg-press result.'},
   {exerciseId:'horizontalPress',name:'Dumbbell bench press',type:'weighted',unit:'lb per hand',variation:'Dumbbell bench press',variationId:'dumbbellBenchPress',load:'40',sets:'3',reps:'8, 8, 8',rpe:'7',completed:true,notes:'Invented historical bench result.'},
   {exerciseId:'seatedRow',name:'Seated cable row',type:'weighted',unit:'lb',variation:'Seated cable row',variationId:'seatedCableRow',load:'154',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true,notes:'Invented historical row result.'},
   {exerciseId:'loadedCarry',name:'Farmer carry',type:'carry',unit:'lb per hand',variation:'Farmer carry',variationId:'farmerCarry',load:'45',sets:'4',distance:'40',rpe:'7',completed:true,notes:'Invented historical carry result.'},
   {exerciseId:'plank',name:'Front plank',type:'timed',sets:'3',times:'45, 45, 45',rpe:'7',completed:true,notes:'Invented historical plank result.'}
  ]
 });
 const upload=model.mergeWorkoutRecords([sep29V1513Strength2],[],null).uploads[0];
 assert.deepEqual(upload.payload,sep29V1513Strength2,'Firebase upload preserves the complete invented September 29 v1.5.13 Strength 2 document');
 const pulled=model.mergeWorkoutRecords([], [{...upload,changedAt:'2026-09-29T19:00:00.000Z'}], null);
 assert.deepEqual(pulled.entries[0],sep29V1513Strength2,'Firebase round trips preserve the immutable September 29 v1.5.13 snapshot and every invented result');
 const historicalById=Object.fromEntries(pulled.entries[0].prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 assert.equal(historicalById.deadlift.targetLoad,185,'cloud persistence does not retrofit the new deadlift load into September 29 history');
 assert.equal(historicalById.seatedRow.targetLoad,154,'cloud persistence does not retrofit the new seated-row load into September 29 history');
 assert.deepEqual(historicalById.plank.prescribedTimes,['0:45','0:45','0:45'],'cloud persistence does not retrofit the new plank duration into September 29 history');
 assert.equal(pulled.entries[0].exercises.find(exercise=>exercise.exerciseId==='deadlift').load,'70','the invented historical plate-per-side result remains intact');
 assert.equal(pulled.entries[0].activeRunStage,'');
}

{
 const activeV1514Strength2=workout('synthetic-v1514-strength2','2026-09-30T18:00:00.000Z',{
  date:'2026-09-30',dayKey:'strengthHeavyCarry',dayLabel:'Strength 2 — Heavy Strength and Carries',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.14',programEffectiveDate:'2026-09-30',
  activeRunStage:'',targetSessionRpe:'6–8',duration:'68',sessionRpe:'7',painDuring:'0',notes:'Invented current v1.5.14 Strength 2 cloud fixture.',
  prescriptionSnapshot:{
   sessionKey:'strengthHeavyCarry',sessionType:'primary',label:'Strength 2 — Heavy Strength and Carries',
   focus:'Heavy strength and loaded carries without a post-lift run or arm accessories.',
   warmup:'5–8 minutes of easy cardio, dynamic hip and ankle preparation, then 2–4 progressive deadlift warm-up sets.',
   targetSessionRpe:'6–8',targetDuration:'Approximately 60–70 minutes',advancesPrimaryRotation:true,optional:false,
   exercises:[
    {id:'deadlift',name:'Trap-bar deadlift',prescription:'195 lb total for 3 × 5',type:'weighted',unit:'lb',sets:3,targetLoad:195,targetLoadVariation:'Trap / hex bar',targetRpe:'6–8',variations:['Trap / hex bar','Conventional barbell','Sumo barbell','Dumbbells'],defaultVariation:'Trap / hex bar',barWeights:{'Trap / hex bar':45,'Conventional barbell':45,'Sumo barbell':45},perSideVariations:['Trap / hex bar'],barWeightOptions:[45,55,60],coachingNotes:'Use the trap/hex bar when available. Hold 195 lb for confirmation before any later coach-directed increase. Keep every repetition technically clean and do not grind. Record the actual bar weight and plate weight per side; use another listed variation when equipment requires it. Future progression remains coach-directed and performance-based.'},
    {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'4 × 10',type:'body',sets:4,targetRpe:'5–7',coachingNotes:'Use four equal, technically clean, submaximal sets of 10 and stop before failure. This remains the lower-volume second weekly hand-release push-up exposure.'},
    {id:'squatOrLegPress',name:'Leg press',prescription:'160 lb on the same confirmed leg-press machine/setup for 3 × 10',type:'weighted',unit:'lb',sets:3,targetLoad:160,targetLoadVariation:'Leg press',variations:['Leg press','Lying leg press','Upright leg press','Plate-loaded leg press','Selectorized leg press','Other leg press'],defaultVariation:'Leg press',targetRpe:'7',coachingNotes:'Complete all three sets cleanly at approximately RPE 7 on the same confirmed leg-press machine and setup, and do not increase the load again yet. Do not treat the displayed value as comparable on another leg-press variation or setup.'},
    {id:'horizontalPress',name:'Dumbbell bench press',prescription:'40 lb per hand for 3 × 8',type:'weighted',unit:'lb per hand',sets:3,targetLoad:40,targetLoadVariation:'Dumbbell bench press',targetRpe:'7–8',variations:['Dumbbell bench press','Chest-press machine','Barbell bench press'],defaultVariation:'Dumbbell bench press',barWeights:{'Barbell bench press':45},coachingNotes:'Use controlled repetitions and finish with approximately 2–3 technically good repetitions remaining.'},
    {id:'seatedRow',name:'Seated cable row',prescription:'Next smallest comparable increment above 154 lb displayed on the same cable setup (approximately 165 lb displayed if it uses 11-lb increments) for 3 × 8–10',type:'weighted',unit:'lb',sets:3,targetLoad:165,targetLoadVariation:'Seated cable row',targetRpe:'6–8',variations:['Seated cable row','Chest-supported machine row'],defaultVariation:'Seated cable row',coachingNotes:'Use the next smallest increment above 154 lb only on the same confirmed seated cable-row setup. Approximately 165 lb is setup-specific guidance, not a universal target for another cable, pulley, or machine. Hold the new increment for confirmation before any later progression.'},
    {id:'loadedCarry',name:'Farmer carry',prescription:'45 lb per hand for 4 trips of approximately 40 yd',type:'carry',unit:'lb per hand',sets:4,targetRpe:'6–8',variations:['Farmer carry','Heavy static hold','Suitcase carry'],defaultVariation:'Farmer carry',coachingNotes:'Aim for approximately 40 yd per trip. Keep the current load and do not progress it while Strength 3 includes the SDC circuit.'},
    {id:'plank',name:'Front plank',prescription:'3 × 50 sec',type:'timed',sets:3,targetRpe:'6–8',prescribedTimes:['0:50','0:50','0:50'],coachingNotes:'Maintain a clean position throughout and stop a set rather than extending through lumbar compensation.'}
   ]
  },
  exercises:[
   {exerciseId:'deadlift',name:'Trap-bar deadlift',type:'weighted',unit:'lb',variation:'Trap / hex bar',variationId:'trapBar',load:'75',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5',rpe:'7',completed:true,notes:'Invented current deadlift result.'},
   {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'4',reps:'10, 10, 10, 10',rpe:'6',completed:true,notes:'Invented current push-up result.'},
   {exerciseId:'squatOrLegPress',name:'Leg press',type:'weighted',unit:'lb',variation:'Leg press',variationId:'unspecifiedLegPress',load:'160',sets:'3',reps:'10, 10, 10',rpe:'7',completed:true,notes:'Invented current leg-press result.'},
   {exerciseId:'horizontalPress',name:'Dumbbell bench press',type:'weighted',unit:'lb per hand',variation:'Dumbbell bench press',variationId:'dumbbellBenchPress',load:'40',sets:'3',reps:'8, 8, 8',rpe:'7',completed:true,notes:'Invented current bench result.'},
   {exerciseId:'seatedRow',name:'Seated cable row',type:'weighted',unit:'lb',variation:'Seated cable row',variationId:'seatedCableRow',load:'165',sets:'3',reps:'8, 8, 8',rpe:'7',completed:true,notes:'Invented current row result.'},
   {exerciseId:'loadedCarry',name:'Farmer carry',type:'carry',unit:'lb per hand',variation:'Farmer carry',variationId:'farmerCarry',load:'45',sets:'4',distance:'40',rpe:'7',completed:true,notes:'Invented current carry result.'},
   {exerciseId:'plank',name:'Front plank',type:'timed',sets:'3',times:'50, 50, 50',rpe:'7',completed:true,notes:'Invented current plank result.'}
  ]
 });
 const oct6V1516Strength2=JSON.parse(JSON.stringify(activeV1514Strength2));
 Object.assign(oct6V1516Strength2,{
  id:'synthetic-oct6-v1516-strength2',date:'2026-10-06',updatedAt:'2026-10-06T18:00:00.000Z',programVersion:'1.5.16',programEffectiveDate:'2026-10-05',
  notes:'Invented October 6 v1.5.16 Strength 2 cloud fixture.'
 });
 const uploads=model.mergeWorkoutRecords([activeV1514Strength2,oct6V1516Strength2],[],null).uploads;
 assert.deepEqual(uploads.find(upload=>upload.entryId===activeV1514Strength2.id).payload,activeV1514Strength2,'Firebase upload preserves the complete invented current v1.5.14 Strength 2 document');
 assert.deepEqual(uploads.find(upload=>upload.entryId===oct6V1516Strength2.id).payload,oct6V1516Strength2,'Firebase upload preserves the complete invented October 6 v1.5.16 Strength 2 document');
 const remote=uploads.map(upload=>({...upload,changedAt:upload.entryId===activeV1514Strength2.id?'2026-09-30T19:00:00.000Z':'2026-10-06T19:00:00.000Z'}));
 const pulled=model.mergeWorkoutRecords([],remote,null).entries;
 assert.deepEqual(pulled.find(entry=>entry.id===activeV1514Strength2.id),activeV1514Strength2,'Firebase round trips preserve the complete v1.5.14 Strength 2 snapshot and every invented result');
 const oct6Historical=pulled.find(entry=>entry.id===oct6V1516Strength2.id);
 assert.deepEqual(oct6Historical,oct6V1516Strength2,'Firebase round trips preserve the immutable October 6 v1.5.16 Strength 2 snapshot and every invented result');
 const activeById=Object.fromEntries(oct6Historical.prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 assert.equal(activeById.deadlift.targetLoad,195);
 assert.equal(activeById.deadlift.targetLoadVariation,'Trap / hex bar');
 assert.equal(activeById.seatedRow.targetLoad,165);
 assert.equal(activeById.seatedRow.targetLoadVariation,'Seated cable row');
 assert.deepEqual(activeById.plank.prescribedTimes,['0:50','0:50','0:50']);
 assert.equal(oct6Historical.exercises.find(exercise=>exercise.exerciseId==='deadlift').load,'75','the invented October 6 plate-per-side result remains intact');
 assert.equal(oct6Historical.exercises.find(exercise=>exercise.exerciseId==='handReleasePushups').reps,'10, 10, 10, 10','the invented October 6 lower-volume push-up result remains intact');
 assert.equal(oct6Historical.activeRunStage,'');
}

{
 const oct1V1514Strength3=workout('synthetic-oct1-v1514-strength3','2026-10-01T18:00:00.000Z',{
  date:'2026-10-01',dayKey:'strengthLowerSdc',dayLabel:'Strength 3 — Lower / Full Body and SDC',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.14',programEffectiveDate:'2026-09-30',
  activeRunStage:'',targetSessionRpe:'7–8',duration:'71',sessionRpe:'7',painDuring:'0',notes:'Invented October 1 v1.5.14 Strength 3 cloud fixture.',
  prescriptionSnapshot:JSON.parse(JSON.stringify(syntheticStrength3V1514Snapshot)),
  exercises:syntheticStrength3Results({inclineReps:'9, 9, 9',rowReps:'9, 9, 9',plankTimes:'50, 50, 50',tricepsLoad:'110',tricepsReps:'12, 12'})
 });
 const oct2V1515Strength3=workout('synthetic-oct2-v1515-strength3','2026-10-02T18:00:00.000Z',{
  date:'2026-10-02',dayKey:'strengthLowerSdc',dayLabel:'Strength 3 — Lower / Full Body and SDC',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.15',programEffectiveDate:'2026-10-02',
  activeRunStage:'',targetSessionRpe:'7–8',duration:'72',sessionRpe:'7',painDuring:'0',notes:'Invented October 2 v1.5.15 Strength 3 cloud fixture.',
  prescriptionSnapshot:JSON.parse(JSON.stringify(syntheticStrength3V1515Snapshot)),
  exercises:syntheticStrength3Results({inclineReps:'10, 10, 10',rowReps:'10, 10, 10',plankTimes:'55, 55, 55',tricepsLoad:'121',tricepsReps:'10, 10'})
 });
 const uploads=model.mergeWorkoutRecords([oct1V1514Strength3,oct2V1515Strength3],[],null).uploads;
 assert.deepEqual(uploads.find(upload=>upload.entryId===oct1V1514Strength3.id).payload,oct1V1514Strength3,'Firebase upload preserves the complete invented October 1 v1.5.14 Strength 3 document');
 assert.deepEqual(uploads.find(upload=>upload.entryId===oct2V1515Strength3.id).payload,oct2V1515Strength3,'Firebase upload preserves the complete invented October 2 v1.5.15 Strength 3 document');
 const remote=uploads.map(upload=>({...upload,changedAt:upload.entryId===oct1V1514Strength3.id?'2026-10-01T19:00:00.000Z':'2026-10-02T19:00:00.000Z'}));
 const pulled=model.mergeWorkoutRecords([],remote,null).entries;
 const historical=pulled.find(entry=>entry.id===oct1V1514Strength3.id);
 const current=pulled.find(entry=>entry.id===oct2V1515Strength3.id);
 assert.deepEqual(historical,oct1V1514Strength3,'Firebase round trips preserve the immutable October 1 v1.5.14 Strength 3 snapshot and every invented result');
 assert.deepEqual(current,oct2V1515Strength3,'Firebase round trips preserve the complete October 2 v1.5.15 Strength 3 snapshot and every invented result');

 const historicalById=Object.fromEntries(historical.prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 const currentById=Object.fromEntries(current.prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 assert.deepEqual(historical.prescriptionSnapshot.exercises.map(exercise=>exercise.id),[
  'romanianDeadlift','squatPattern','inclinePress','oneArmRow','singleLegStrength','gymConditioningCircuit','plank','sidePlank','hammerCurl','overheadTricepsExtension'
 ],'the historical fixture contains every Strength 3 and SDC exercise in stable order');
 assert.deepEqual(current.prescriptionSnapshot.exercises.map(exercise=>exercise.id),historical.prescriptionSnapshot.exercises.map(exercise=>exercise.id),'the current fixture preserves every Strength 3 and SDC stable exercise ID');

 assert.equal(historicalById.inclinePress.prescription,'35 lb per hand for 3 × 9');
 assert.equal(historicalById.oneArmRow.prescription,'50 lb for 3 × 9 each side');
 assert.deepEqual(historicalById.plank.prescribedTimes,['0:50','0:50','0:50']);
 assert.equal(historicalById.overheadTricepsExtension.prescription,'110 lb displayed on the same confirmed rope/cable setup for 2 × 12');
 assert.equal(historical.exercises.find(exercise=>exercise.exerciseId==='inclinePress').reps,'9, 9, 9','invented October 1 incline-press results remain unchanged');
 assert.equal(historical.exercises.find(exercise=>exercise.exerciseId==='oneArmRow').reps,'9, 9, 9','invented October 1 row results remain unchanged');
 assert.equal(historical.exercises.find(exercise=>exercise.exerciseId==='plank').times,'50, 50, 50','invented October 1 plank results remain unchanged');
 assert.equal(historical.exercises.find(exercise=>exercise.exerciseId==='overheadTricepsExtension').load,'110','invented October 1 same-setup triceps results remain unchanged');

 assert.equal(currentById.inclinePress.prescription,'35 lb per hand for 3 × 10');
 assert.equal(currentById.inclinePress.targetLoad,35);
 assert.equal(currentById.inclinePress.targetLoadVariation,'Incline dumbbell press');
 assert.equal(currentById.oneArmRow.prescription,'50 lb for 3 × 10 each side');
 assert.equal(currentById.oneArmRow.targetLoad,50);
 assert.equal(currentById.oneArmRow.targetLoadVariation,'One-arm dumbbell row');
 assert.deepEqual(currentById.plank.prescribedTimes,['0:55','0:55','0:55']);
 assert.match(currentById.overheadTricepsExtension.prescription,/next smallest comparable increment above 110 lb.*approximately 121 lb.*2 × 10–12/i);
 assert.equal(currentById.overheadTricepsExtension.targetLoad,undefined,'setup-specific cable guidance is not stored as a universal target load');
 assert.match(currentById.overheadTricepsExtension.coachingNotes,/same confirmed rope, cable, pulley, and machine setup.*not a transferable load.*hold the new increment for confirmation/i);
 assert.equal(current.exercises.find(exercise=>exercise.exerciseId==='inclinePress').reps,'10, 10, 10');
 assert.equal(current.exercises.find(exercise=>exercise.exerciseId==='oneArmRow').reps,'10, 10, 10');
 assert.equal(current.exercises.find(exercise=>exercise.exerciseId==='plank').times,'55, 55, 55');
 assert.equal(current.exercises.find(exercise=>exercise.exerciseId==='overheadTricepsExtension').load,'121');

 for(const exerciseId of ['romanianDeadlift','squatPattern','singleLegStrength','gymConditioningCircuit','sidePlank','hammerCurl']){
  assert.deepEqual(currentById[exerciseId],historicalById[exerciseId],`${exerciseId} remains unchanged between the invented v1.5.14 and v1.5.15 snapshots`);
 }
 const historicalCircuit=historical.exercises.find(exercise=>exercise.exerciseId==='gymConditioningCircuit');
 const currentCircuit=current.exercises.find(exercise=>exercise.exerciseId==='gymConditioningCircuit');
 assert.deepEqual(currentCircuit,historicalCircuit,'the complete invented two-round SDC result remains unchanged');
 assert.equal(currentCircuit.rounds,'2');
 assert.equal(currentCircuit.components.length,6);
 assert.match(currentCircuit.components.find(component=>component.id==='backwardSledDrag').sharedResult.equipmentLabel,/TANK M4 · Level 3/);
 assert.equal(historical.activeRunStage,'');
 assert.equal(current.activeRunStage,'');
}

{
 const oct8V1517Strength3=workout('synthetic-oct8-v1517-strength3','2026-10-08T18:00:00.000Z',{
  date:'2026-10-08',dayKey:'strengthLowerSdc',dayLabel:'Strength 3 — Lower / Full Body and SDC',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.17',programEffectiveDate:'2026-10-07',
  activeRunStage:'',targetSessionRpe:'7–8',duration:'64',sessionRpe:'7',painDuring:'0',notes:'Invented October 8 v1.5.17 Strength 3 cloud fixture.',
  prescriptionSnapshot:JSON.parse(JSON.stringify(syntheticStrength3V1517Snapshot)),
  exercises:syntheticStrength3Results({inclineReps:'10, 10, 10',rowReps:'10, 10, 10',plankTimes:'55, 55, 55',tricepsLoad:'121',tricepsReps:'10, 10'})
 });
 const oct9V1518Strength3=workout('synthetic-oct9-v1518-strength3','2026-10-09T18:00:00.000Z',{
  date:'2026-10-09',dayKey:'strengthLowerSdc',dayLabel:'Strength 3 — Lower / Full Body and SDC',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.18',programEffectiveDate:'2026-10-09',
  activeRunStage:'',targetSessionRpe:'7–8',duration:'69',sessionRpe:'8',painDuring:'0',notes:'Invented October 9 v1.5.18 Strength 3 cloud fixture.',
  prescriptionSnapshot:JSON.parse(JSON.stringify(syntheticStrength3V1518Snapshot)),
  exercises:syntheticStrength3Results({inclineReps:'10, 10, 10',rowReps:'10, 10, 10',plankTimes:'55, 55, 55',tricepsLoad:'121',tricepsReps:'10, 10',sidePlankTimes:'55, 55, 55',hammerLoad:'30',hammerReps:'10, 10'})
 });
 const uploads=model.mergeWorkoutRecords([oct8V1517Strength3,oct9V1518Strength3],[],null).uploads;
 assert.deepEqual(uploads.find(upload=>upload.entryId===oct8V1517Strength3.id).payload,oct8V1517Strength3,'Firebase upload preserves the complete invented October 8 v1.5.17 Strength 3 document');
 assert.deepEqual(uploads.find(upload=>upload.entryId===oct9V1518Strength3.id).payload,oct9V1518Strength3,'Firebase upload preserves the complete invented October 9 v1.5.18 Strength 3 document');
 const remoteChangedAt={
  [oct8V1517Strength3.id]:'2026-10-08T19:00:00.000Z',
  [oct9V1518Strength3.id]:'2026-10-09T19:00:00.000Z'
 };
 const remote=uploads.map(upload=>({...upload,changedAt:remoteChangedAt[upload.entryId]}));
 const pulled=model.mergeWorkoutRecords([],remote,null).entries;
 const historical=pulled.find(entry=>entry.id===oct8V1517Strength3.id);
 const active=pulled.find(entry=>entry.id===oct9V1518Strength3.id);
 assert.deepEqual(historical,oct8V1517Strength3,'Firebase round trips preserve the immutable October 8 v1.5.17 Strength 3 snapshot and every invented result');
 assert.deepEqual(active,oct9V1518Strength3,'Firebase round trips preserve the complete October 9 v1.5.18 Strength 3 snapshot and every invented result');

 const historicalById=Object.fromEntries(historical.prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 const activeById=Object.fromEntries(active.prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 const exerciseOrder=['romanianDeadlift','squatPattern','inclinePress','oneArmRow','singleLegStrength','gymConditioningCircuit','plank','sidePlank','hammerCurl','overheadTricepsExtension'];
 assert.deepEqual(historical.prescriptionSnapshot.exercises.map(exercise=>exercise.id),exerciseOrder,'the October 8 fixture contains every Strength 3 and SDC exercise in stable order');
 assert.deepEqual(active.prescriptionSnapshot.exercises.map(exercise=>exercise.id),exerciseOrder,'the v1.5.18 fixture preserves every Strength 3 and SDC stable exercise ID and order');

 assert.equal(historicalById.sidePlank.prescription,'3 × 50 sec each side');
 assert.deepEqual(historicalById.sidePlank.prescribedTimes,['0:50','0:50','0:50']);
 assert.equal(historicalById.sidePlank.targetRpe,'6–8');
 assert.equal(historicalById.hammerCurl.prescription,'25 lb per hand for 2 × 15');
 assert.equal(historicalById.hammerCurl.targetLoad,25);
 assert.equal(historicalById.hammerCurl.targetLoadVariation,'Dumbbell hammer curl');
 assert.equal(historical.exercises.find(exercise=>exercise.exerciseId==='sidePlank').times,'50, 50, 50','the invented October 8 side-plank result remains unchanged');
 assert.equal(historical.exercises.find(exercise=>exercise.exerciseId==='hammerCurl').load,'25','the invented October 8 hammer-curl load remains unchanged');
 assert.equal(historical.exercises.find(exercise=>exercise.exerciseId==='hammerCurl').reps,'15, 15','the invented October 8 hammer-curl repetitions remain unchanged');

 assert.equal(activeById.sidePlank.prescription,'3 × 55 sec each side');
 assert.deepEqual(activeById.sidePlank.prescribedTimes,['0:55','0:55','0:55']);
 assert.equal(activeById.sidePlank.targetRpe,'6–8');
 assert.match(activeById.sidePlank.coachingNotes,/clean hip and lumbar position.*stop a set.*compensation/i);
 assert.match(activeById.hammerCurl.prescription,/next smallest comparable dumbbell increment above 25 lb per hand.*30 lb per hand.*2 × 10–12/i);
 assert.equal(activeById.hammerCurl.targetLoad,30);
 assert.equal(activeById.hammerCurl.targetLoadVariation,'Dumbbell hammer curl');
 assert.deepEqual(activeById.hammerCurl.variations,['Dumbbell hammer curl','Rope cable hammer curl']);
 assert.deepEqual(activeById.hammerCurl.variationUnits,{'Dumbbell hammer curl':'lb per hand','Rope cable hammer curl':'lb total'});
 assert.equal(activeById.hammerCurl.defaultVariation,'Dumbbell hammer curl');
 assert.equal(activeById.hammerCurl.group,'armSuperset');
 assert.equal(activeById.hammerCurl.optional,true);
 assert.equal(activeById.hammerCurl.targetRpe,'7–9');
 assert.match(activeById.hammerCurl.coachingNotes,/same dumbbell variation.*controlled.*hold the new load for confirmation.*not transfer.*rope-cable variation/i);
 assert.equal(active.exercises.find(exercise=>exercise.exerciseId==='sidePlank').times,'55, 55, 55');
 assert.equal(active.exercises.find(exercise=>exercise.exerciseId==='hammerCurl').load,'30');
 assert.equal(active.exercises.find(exercise=>exercise.exerciseId==='hammerCurl').reps,'10, 10');

 for(const exerciseId of exerciseOrder.filter(exerciseId=>!['sidePlank','hammerCurl'].includes(exerciseId))){
  assert.deepEqual(activeById[exerciseId],historicalById[exerciseId],`${exerciseId} remains unchanged between the invented v1.5.17 and v1.5.18 Strength 3 snapshots`);
  assert.deepEqual(active.exercises.find(exercise=>exercise.exerciseId===exerciseId),historical.exercises.find(exercise=>exercise.exerciseId===exerciseId),`${exerciseId} keeps its complete invented result across the v1.5.17 and v1.5.18 Strength 3 fixtures`);
 }
 const historicalCircuit=historical.exercises.find(exercise=>exercise.exerciseId==='gymConditioningCircuit');
 const activeCircuit=active.exercises.find(exercise=>exercise.exerciseId==='gymConditioningCircuit');
 assert.deepEqual(activeCircuit,historicalCircuit,'the complete invented two-round SDC result remains unchanged in the v1.5.18 Firebase fixture');
 assert.equal(activeCircuit.rounds,'2');
 assert.deepEqual(activeCircuit.components.map(component=>component.id),['farmerCarry','lateralStepUps','hardCardio','backwardSledDrag','forwardSledPush','rest']);
 assert.match(activeCircuit.components.find(component=>component.id==='backwardSledDrag').sharedResult.equipmentLabel,/TANK M4 · Level 3/);
 assert.equal(historical.programVersion,'1.5.17');
 assert.equal(active.programVersion,'1.5.18');
 assert.equal(historical.activeRunStage,'');
 assert.equal(active.activeRunStage,'');
}

{
 const oct17Results=syntheticStrength3Results({
  inclineReps:'10, 10, 10',rowReps:'10, 10, 10',plankTimes:'55, 55, 55',
  tricepsLoad:'121',tricepsReps:'10, 10',sidePlankTimes:'',hammerLoad:'30',hammerReps:'11, 10'
 });
 Object.assign(oct17Results.find(exercise=>exercise.exerciseId==='sidePlank'),{
  sets:'3',times:'',rpe:'',completed:false,notes:'Invented planned-but-uncompleted side-plank result.'
 });
 const oct18Results=syntheticStrength3Results({
  inclineReps:'10, 10, 10',rowReps:'10, 10, 10',plankTimes:'55, 55, 55',
  tricepsLoad:'121',tricepsReps:'11, 10',hammerLoad:'30',hammerReps:'10, 10'
 }).filter(exercise=>exercise.exerciseId!=='sidePlank');
 Object.assign(oct18Results.find(exercise=>exercise.exerciseId==='gymConditioningCircuit'),{
  rounds:'1',rpe:'6',notes:'Invented one-round SDC-maintenance result.'
 });

 const oct17V1519Strength3=workout('synthetic-oct17-v1519-strength3','2026-10-17T18:00:00.000Z',{
  date:'2026-10-17',dayKey:'strengthLowerSdc',dayLabel:'Strength 3 — Lower / Full Body and SDC',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.19',programEffectiveDate:'2026-10-14',
  activeRunStage:'',targetSessionRpe:'7–8',duration:'63',sessionRpe:'7',painDuring:'0',notes:'Invented October 17 v1.5.19 Strength 3 cloud fixture; values are synthetic.',
  prescriptionSnapshot:JSON.parse(JSON.stringify(syntheticStrength3V1519Snapshot)),
  exercises:oct17Results
 });
 const oct18V1520Strength3=workout('synthetic-oct18-v1520-strength3','2026-10-18T18:00:00.000Z',{
  date:'2026-10-18',dayKey:'strengthLowerSdc',dayLabel:'Strength 3 — Lower / Full Body and SDC',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.20',programEffectiveDate:'2026-10-18',
  activeRunStage:'',targetSessionRpe:'6–8',duration:'57',sessionRpe:'6',painDuring:'0',notes:'Invented October 18 v1.5.20 Strength 3 cloud fixture; values are synthetic.',
  prescriptionSnapshot:JSON.parse(JSON.stringify(syntheticStrength3V1520Snapshot)),
  exercises:oct18Results
 });

 const uploads=model.mergeWorkoutRecords([oct17V1519Strength3,oct18V1520Strength3],[],null).uploads;
 assert.deepEqual(uploads.find(upload=>upload.entryId===oct17V1519Strength3.id).payload,oct17V1519Strength3,'Firebase upload preserves the complete invented October 17 v1.5.19 Strength 3 document');
 assert.deepEqual(uploads.find(upload=>upload.entryId===oct18V1520Strength3.id).payload,oct18V1520Strength3,'Firebase upload preserves the complete invented v1.5.20 Strength 3 document');
 const remoteChangedAt={
  [oct17V1519Strength3.id]:'2026-10-17T19:00:00.000Z',
  [oct18V1520Strength3.id]:'2026-10-18T19:00:00.000Z'
 };
 const remote=uploads.map(upload=>({...upload,changedAt:remoteChangedAt[upload.entryId]}));
 const pulled=model.mergeWorkoutRecords([],remote,null).entries;
 const historical=pulled.find(entry=>entry.id===oct17V1519Strength3.id);
 const active=pulled.find(entry=>entry.id===oct18V1520Strength3.id);
 assert.deepEqual(historical,oct17V1519Strength3,'Firebase round trips preserve the immutable invented October 17 v1.5.19 snapshot, two-round circuit, and planned-but-uncompleted side plank');
 assert.deepEqual(active,oct18V1520Strength3,'Firebase round trips preserve the complete invented v1.5.20 Strength 3 snapshot, one-round circuit, and every invented result');

 const historicalById=Object.fromEntries(historical.prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 const activeById=Object.fromEntries(active.prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 const historicalOrder=['romanianDeadlift','squatPattern','inclinePress','oneArmRow','singleLegStrength','gymConditioningCircuit','plank','sidePlank','hammerCurl','overheadTricepsExtension'];
 const activeOrder=['romanianDeadlift','squatPattern','inclinePress','oneArmRow','singleLegStrength','gymConditioningCircuit','plank','hammerCurl','overheadTricepsExtension'];
 assert.deepEqual(historical.prescriptionSnapshot.exercises.map(exercise=>exercise.id),historicalOrder,'the immutable October 17 snapshot retains every v1.5.19 Strength 3 exercise ID in stable order');
 assert.deepEqual(active.prescriptionSnapshot.exercises.map(exercise=>exercise.id),activeOrder,'the v1.5.20 snapshot removes only active side plank and preserves every remaining stable exercise ID in order');
 assert.equal(activeById.sidePlank,undefined,'the active v1.5.20 Strength 3 snapshot has no side-plank definition');
 assert.equal(active.exercises.some(exercise=>exercise.exerciseId==='sidePlank'),false,'the active v1.5.20 result array has no synthesized side-plank result');
 assert.equal(activeById.handReleasePushups,undefined,'the immutable v1.5.20 Strength 3 snapshot does not inherit the v1.5.21 push-up exposure');
 assert.equal(active.exercises.some(exercise=>exercise.exerciseId==='handReleasePushups'),false,'the immutable v1.5.20 result array does not gain a synthesized Strength 3 push-up result');

 assert.equal(historical.prescriptionSnapshot.focus,'Lower and full-body strength followed by the capped two-round SDC circuit and trunk work.');
 assert.equal(historical.prescriptionSnapshot.targetDuration,'Approximately 60–75 minutes');
 assert.equal(historical.prescriptionSnapshot.targetSessionRpe,'7–8');
 assert.equal(active.prescriptionSnapshot.focus,'Lower and full-body strength followed by one controlled SDC-maintenance round and front-plank work.');
 assert.equal(active.prescriptionSnapshot.targetDuration,'Approximately 50–65 minutes');
 assert.equal(active.prescriptionSnapshot.targetSessionRpe,'6–8');

 assert.equal(historicalById.sidePlank.prescription,'3 × 55 sec each side');
 assert.deepEqual(historicalById.sidePlank.prescribedTimes,['0:55','0:55','0:55']);
 assert.equal(historicalById.sidePlank.targetRpe,'6–8');
 const historicalSidePlank=historical.exercises.find(exercise=>exercise.exerciseId==='sidePlank');
 assert.equal(historicalSidePlank.completed,false,'the invented October 17 side plank remains planned but uncompleted');
 assert.equal(historicalSidePlank.times,'','the uncompleted historical side plank does not gain synthesized times');
 assert.equal(historicalSidePlank.rpe,'','the uncompleted historical side plank remains not assessable from its saved result');

 const historicalCircuitPlan=historicalById.gymConditioningCircuit;
 const activeCircuitPlan=activeById.gymConditioningCircuit;
 assert.equal(historicalCircuitPlan.circuitVersion,'foundation-1.4.5');
 assert.match(historicalCircuitPlan.prescription,/exactly 2 rounds/i);
 assert.equal(historicalCircuitPlan.plannedRounds,undefined,'the immutable v1.5.19 circuit definition is not backfilled with the v1.5.20 planned-round field');
 assert.equal(historicalCircuitPlan.targetRpe,'7–8');
 assert.equal(historicalCircuitPlan.defaults.restSeconds,'150');
 assert.equal(activeCircuitPlan.circuitVersion,'foundation-1.4.5');
 assert.equal(activeCircuitPlan.prescription,'Exactly 1 controlled round: 30-sec farmer carry, 6 lateral step-ups each side, approximately 30-sec hard cardio, one backward sled drag, one forward sled push, then 2:30 recovery');
 assert.equal(activeCircuitPlan.plannedRounds,1,'Firebase round trips preserve the structured v1.5.20 one-round prescription');
 assert.equal(activeCircuitPlan.targetRpe,'6–7');
 assert.deepEqual(activeCircuitPlan.defaults,historicalCircuitPlan.defaults,'v1.5.20 retains all circuit defaults including the 150-second recovery');
 assert.deepEqual(activeCircuitPlan.modalities,historicalCircuitPlan.modalities,'v1.5.20 retains every circuit modality');
 assert.match(activeCircuitPlan.coachingNotes,/exactly one controlled round.*low-dose maintenance exposure.*not a score-comparable AFT SDC rehearsal.*do not.*add a second round.*convert resistance to pounds/i);

 const historicalCircuit=historical.exercises.find(exercise=>exercise.exerciseId==='gymConditioningCircuit');
 const activeCircuit=active.exercises.find(exercise=>exercise.exerciseId==='gymConditioningCircuit');
 const stableComponents=[
  ['farmerCarry','loadedCarry'],['lateralStepUps','lateralStepUps'],['hardCardio','hardCardio'],
  ['backwardSledDrag','backwardSledDrag'],['forwardSledPush','forwardSledPush'],['rest','circuitRest']
 ];
 assert.equal(historicalCircuit.rounds,'2','the immutable invented October 17 circuit remains two completed rounds');
 assert.equal(activeCircuit.rounds,'1','the invented active v1.5.20 circuit remains one completed round');
 assert.deepEqual(historicalCircuit.components.map(component=>[component.id,component.exerciseId]),stableComponents,'October 17 retains every stable circuit component ID');
 assert.deepEqual(activeCircuit.components.map(component=>[component.id,component.exerciseId]),stableComponents,'v1.5.20 retains every stable circuit component ID');
 assert.deepEqual(activeCircuit.components,historicalCircuit.components,'the component result structure survives unchanged while the active prescribed round count changes');
 assert.equal(activeCircuit.components.find(component=>component.id==='rest').sharedResult.durationSeconds,'150');
 const activeSled=activeCircuit.components.find(component=>component.id==='backwardSledDrag').sharedResult;
 assert.equal(activeSled.equipmentLabel,'Torque Fitness TANK M4 · Level 3');
 assert.equal(activeSled.loadMode,'unknown');
 assert.equal(activeSled.load,undefined,'TANK M4 Level 3 is not converted to pounds during Firebase round trips');

 assert.equal(activeById.romanianDeadlift.prescription,'155 lb total for 2 × 8');
 assert.equal(activeById.romanianDeadlift.sets,2);
 assert.equal(activeById.romanianDeadlift.targetLoad,155);
 assert.equal(activeById.romanianDeadlift.targetRpe,'6–8');
 assert.match(activeById.romanianDeadlift.coachingNotes,/chalk first.*grip threatens hinge position.*set 1 strapless.*straps may be used for set 2.*exercise notes.*do not use mixed grip.*progress the load/i);
 assert.equal(active.exercises.find(exercise=>exercise.exerciseId==='romanianDeadlift').strapUse,undefined,'strap guidance does not add a new result field or schema shape');
 for(const exerciseId of ['inclinePress','oneArmRow','plank','hammerCurl','overheadTricepsExtension']){
  assert.deepEqual(activeById[exerciseId],historicalById[exerciseId],`${exerciseId} remains unchanged between the invented v1.5.19 and v1.5.20 snapshots`);
 }
 assert.equal(historical.programVersion,'1.5.19');
 assert.equal(historical.programEffectiveDate,'2026-10-14');
 assert.equal(active.programVersion,'1.5.20');
 assert.equal(active.programEffectiveDate,'2026-10-18');
 assert.equal(historical.activeRunStage,'');
 assert.equal(active.activeRunStage,'');
}

{
 const sessionKeys=['strengthUpperAft','strengthHeavyCarry','strengthLowerSdc'];
 const dates=['2099-01-01','2099-01-02','2099-01-03'];
 const entries=sessionKeys.map((sessionKey,index)=>{
  const prescriptionSnapshot=activeSessionSnapshot(sessionKey);
  return workout(`synthetic-v1533-${sessionKey}`,`${dates[index]}T18:00:00.000Z`,{
   date:dates[index],
   dayKey:sessionKey,
   dayLabel:prescriptionSnapshot.label,
   sessionType:'primary',
   advancesPrimaryRotation:true,
   programId:currentProgram.id,
   programName:currentProgram.name,
   programVersion:'1.5.33',
   programEffectiveDate:'2026-12-30',
   activeRunStage:'',
   targetSessionRpe:prescriptionSnapshot.targetSessionRpe,
   duration:'50',
   sessionRpe:'6',
   painDuring:'0',
   notes:'Invented v1.5.33 full-document Firebase fixture; all values are synthetic.',
   prescriptionSnapshot,
   exercises:syntheticResultsForSnapshot(prescriptionSnapshot)
  });
 });

 const uploads=model.mergeWorkoutRecords(entries,[],null).uploads;
 assert.equal(uploads.length,3,'Firebase queues one complete v1.5.33 document for every active strength session');
 entries.forEach(entry=>{
  assert.deepEqual(uploads.find(upload=>upload.entryId===entry.id).payload,entry,`Firebase upload preserves the complete invented ${entry.dayKey} v1.5.33 document`);
 });
 const remote=uploads.map((upload,index)=>({...upload,changedAt:`${dates[index]}T19:00:00.000Z`}));
 const pulled=model.mergeWorkoutRecords([],remote,null).entries;
 entries.forEach(entry=>{
  assert.deepEqual(pulled.find(candidate=>candidate.id===entry.id),entry,`Firebase round trips preserve the complete invented ${entry.dayKey} v1.5.33 document`);
 });

 const byKey=Object.fromEntries(pulled.map(entry=>[entry.dayKey,entry]));
 const expectedOrders={
  strengthUpperAft:['handReleasePushups','verticalPull','overheadPress','chestSupportedRow','lateralRaise','reversePecDeckRearDeltFly','machineChestPress','trunkStability','preacherCurl'],
  strengthHeavyCarry:['deadlift','handReleasePushups','squatOrLegPress','seatedLegCurl','horizontalPress','seatedRow','loadedCarry','plank'],
  strengthLowerSdc:['romanianDeadlift','squatPattern','handReleasePushups','inclinePress','oneArmRow','singleLegStrength','standingCalfRaise','plank','hammerCurl','assistedDip']
 };
 Object.entries(expectedOrders).forEach(([sessionKey,exerciseOrder])=>{
  assert.deepEqual(byKey[sessionKey].prescriptionSnapshot.exercises.map(exercise=>exercise.id),exerciseOrder,`${sessionKey} preserves its exact active v1.5.33 exercise order through Firebase`);
  assert.deepEqual(byKey[sessionKey].exercises.map(exercise=>exercise.exerciseId),exerciseOrder,`${sessionKey} preserves its complete invented result order through Firebase`);
 });

 const pushupDefinitions=sessionKeys.map(sessionKey=>byKey[sessionKey].prescriptionSnapshot.exercises.find(exercise=>exercise.id==='handReleasePushups'));
 assert.deepEqual(pushupDefinitions[0].prescribedReps,[20,10,10,10,10],'Strength 1 preserves the active exact first set plus four back-offs through Firebase');
 assert.equal(pushupDefinitions[0].diagnosticRepSets,undefined,'the active full document contains no consumed diagnostic marker');
 assert.equal(pushupDefinitions[0].notesPrompt,'___ straight, set 1 RPE ___/10, stopped because ___','the active Strength 1 notes cue persists only in prescription metadata');
 assert.deepEqual(pushupDefinitions[1].prescribedReps,[8,8,8],'Strength 2 preserves the new exact 3 × 8 target through Firebase');
 assert.deepEqual(pushupDefinitions[2].prescribedReps,[8,8],'Strength 3 preserves the new exact 2 × 8 target through Firebase');
 assert.equal(pushupDefinitions[1].notesPrompt,undefined,'Strength 2 does not gain the long-set cue through Firebase');
 assert.equal(pushupDefinitions[2].notesPrompt,undefined,'Strength 3 does not gain the long-set cue through Firebase');
 assert.deepEqual(pushupDefinitions.map(exercise=>exercise.sets),[5,3,2]);
 assert.deepEqual(pushupDefinitions.map(exercise=>exercise.targetRpe),['Set 1 ≤8; sets 2–5 6–7','5–6','5–6']);
 assert.equal(pushupDefinitions.flatMap(exercise=>exercise.prescribedReps).filter(reps=>reps!=null).reduce((sum,reps)=>sum+reps,0),100,'the three round-tripped active snapshots retain exactly 100 prescribed HRPU repetitions');
 sessionKeys.forEach(sessionKey=>{
  const result=byKey[sessionKey].exercises.find(exercise=>exercise.exerciseId==='handReleasePushups');
  assert.equal(result.prescribedReps,undefined,`${sessionKey} keeps exact targets in snapshot metadata without changing the completed-result shape`);
  assert.equal(result.notesPrompt,undefined,`${sessionKey} does not add notes-cue metadata to the completed-result shape`);
 });
 assert.equal(byKey.strengthUpperAft.exercises.find(exercise=>exercise.exerciseId==='handReleasePushups').reps,'20, 10, 10, 10, 10');
 const activeStrength1PushupResult=byKey.strengthUpperAft.exercises.find(exercise=>exercise.exerciseId==='handReleasePushups');
 assert.equal(activeStrength1PushupResult.rpe,'6','Firebase preserves exercise RPE as its own result field');
 assert.equal(activeStrength1PushupResult.notes,'20 straight, set 1 RPE 7/10, stopped because prescribed cap.','Firebase preserves the cue response in the existing notes field');
 assert.equal(activeStrength1PushupResult.set1Rpe,undefined);
 assert.equal(activeStrength1PushupResult.stopReason,undefined);

 const activeStrength1=byKey.strengthUpperAft;
 const activeStrength1PulldownDefinition=activeStrength1.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='verticalPull');
 const activeStrength1PulldownResult=activeStrength1.exercises.find(exercise=>exercise.exerciseId==='verticalPull');
 assert.equal(activeStrength1PulldownDefinition.defaultVariation,'Machine lat pulldown');
 assert.equal(activeStrength1PulldownDefinition.targetLoad,undefined);
 assert.ok(activeStrength1PulldownDefinition.variations.includes('Seated lat pulldown'));
 assert.equal(activeStrength1PulldownResult.variationId,'machineLatPulldown');
 assert.equal(activeStrength1PulldownResult.load,'110');
 const activeStrength1PressDefinition=activeStrength1.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='overheadPress');
 const activeStrength1LateralDefinition=activeStrength1.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='lateralRaise');
 const activeStrength1PreacherDefinition=activeStrength1.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='preacherCurl');
 assert.equal(activeStrength1PressDefinition.prescription,'30 lb per hand for 3 × 9');
 assert.deepEqual(activeStrength1PressDefinition.adherenceTarget,{kind:'reps',sets:3,minReps:9,maxReps:9});
 assert.equal(activeStrength1LateralDefinition.targetLoad,44);
 assert.equal(activeStrength1LateralDefinition.targetLoadVariation,'Cable lateral raise');
 assert.equal(activeStrength1LateralDefinition.targetRpe,'Sets 1–2 7–8; set 3 8–9');
 assert.deepEqual(activeStrength1LateralDefinition.adherenceTarget,{kind:'reps',sets:3,minReps:15,maxReps:18});
 assert.equal(activeStrength1PreacherDefinition.prescription,'30 lb total on the same EZ-bar setup for 3 × 12–15');
 assert.equal(activeStrength1PreacherDefinition.targetRpe,'Sets 1–2 7–8; set 3 8–9');
 assert.deepEqual(activeStrength1PreacherDefinition.adherenceTarget,{kind:'reps',sets:3,minReps:12,maxReps:15});
 const activeStrength1MachinePressDefinition=activeStrength1.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='machineChestPress');
 const activeStrength1MachinePressResult=activeStrength1.exercises.find(exercise=>exercise.exerciseId==='machineChestPress');
 assert.equal(activeStrength1MachinePressDefinition.targetLoad,132);
 assert.equal(activeStrength1MachinePressDefinition.targetLoadVariation,'Chest-press machine');
 assert.deepEqual(activeStrength1MachinePressDefinition.adherenceTarget,{kind:'reps',sets:2,minReps:10,maxReps:12});
 assert.equal(activeStrength1MachinePressResult.variationId,'machineChestPress');
 assert.equal(activeStrength1MachinePressResult.load,'132');

 const activeStrength2=byKey.strengthHeavyCarry;
 const activeStrength2DeadliftDefinition=activeStrength2.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='deadlift');
 const activeStrength2DeadliftResult=activeStrength2.exercises.find(exercise=>exercise.exerciseId==='deadlift');
 assert.equal(activeStrength2DeadliftDefinition.prescription,'210 lb total for 3 × 5');
 assert.equal(activeStrength2DeadliftDefinition.targetLoad,210);
 assert.equal(activeStrength2DeadliftDefinition.targetLoadVariation,'Trap / hex bar');
 assert.equal(activeStrength2DeadliftDefinition.targetRpe,'7–8');
 assert.deepEqual(activeStrength2DeadliftDefinition.adherenceTarget,{kind:'reps',sets:3,minReps:5,maxReps:5});
 assert.equal(activeStrength2DeadliftDefinition.defaultVariation,'Trap / hex bar');
 assert.equal(activeStrength2DeadliftResult.variation,'Trap / hex bar');
 assert.equal(activeStrength2DeadliftResult.variationId,'trapBar');
 assert.equal(activeStrength2DeadliftResult.load,'82.5');
 assert.equal(activeStrength2DeadliftResult.loadMode,'platesPerSide');
 assert.equal(activeStrength2DeadliftResult.barWeight,'45');
 assert.equal(activeStrength2DeadliftResult.reps,'5, 5, 5');
 const activeStrength2LegPressDefinition=activeStrength2.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress');
 const activeStrength2LegPressResult=activeStrength2.exercises.find(exercise=>exercise.exerciseId==='squatOrLegPress');
 assert.equal(activeStrength2LegPressDefinition.prescription,'170.5 lb displayed on the same exact seated leg-press machine/setup for 3 × 8–10');
 assert.equal(activeStrength2LegPressDefinition.targetLoad,170.5);
 assert.deepEqual(activeStrength2LegPressDefinition.adherenceTarget,{kind:'reps',sets:3,minReps:8,maxReps:10});
 assert.equal(activeStrength2LegPressDefinition.targetLoadVariation,'Seated leg press');
 assert.equal(activeStrength2LegPressDefinition.defaultVariation,'Seated leg press');
 assert.deepEqual(activeStrength2LegPressDefinition.variations,['Seated leg press','Leg press','Lying leg press','Upright leg press','Plate-loaded leg press','Selectorized leg press','Other leg press']);
 assert.equal(activeStrength2LegPressResult.variation,'Seated leg press');
 assert.equal(activeStrength2LegPressResult.variationId,'seatedLegPress');
 assert.equal(activeStrength2LegPressResult.load,'170.5');
 assert.equal(activeStrength2LegPressResult.reps,'8, 10, 10');
 assert.equal(activeStrength2LegPressResult.rpe,'7');
 const activeStrength2LegCurlDefinition=activeStrength2.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='seatedLegCurl');
 const activeStrength2LegCurlResult=activeStrength2.exercises.find(exercise=>exercise.exerciseId==='seatedLegCurl');
 assert.equal(activeStrength2LegCurlDefinition.targetLoad,77);
 assert.equal(activeStrength2LegCurlDefinition.optional,true);
 assert.equal(activeStrength2LegCurlResult.variationId,'seatedLegCurl');
 assert.equal(activeStrength2LegCurlResult.load,'77');
 const activeStrength2BenchDefinition=activeStrength2.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='horizontalPress');
 const activeStrength2BenchResult=activeStrength2.exercises.find(exercise=>exercise.exerciseId==='horizontalPress');
 assert.equal(activeStrength2BenchDefinition.targetLoad,45);
 assert.equal(activeStrength2BenchResult.load,'45');
 const activeStrength2CarryDefinition=activeStrength2.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='loadedCarry');
 const activeStrength2CarryResult=activeStrength2.exercises.find(exercise=>exercise.exerciseId==='loadedCarry');
 assert.equal(activeStrength2CarryDefinition.maxTrips,2);
 assert.equal(activeStrength2CarryDefinition.sets,2);
 assert.equal(activeStrength2CarryResult.sets,'2');
 assert.equal(activeStrength2CarryResult.load,'50');
 const activeStrength2PlankDefinition=activeStrength2.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='plank');
 const activeStrength2PlankResult=activeStrength2.exercises.find(exercise=>exercise.exerciseId==='plank');
 assert.equal(activeStrength2PlankDefinition.prescription,'3 × 55 sec');
 assert.deepEqual(activeStrength2PlankDefinition.prescribedTimes,['0:55','0:55','0:55']);
 assert.equal(activeStrength2PlankResult.times,'55, 55, 55');
 assert.equal(activeStrength2PlankResult.rpe,'6');

 const activeStrength3=byKey.strengthLowerSdc;
 assert.equal(activeStrength3.dayLabel,'Strength 3 — Lower / Full Body and Push Support');
 assert.equal(activeStrength3.prescriptionSnapshot.targetDuration,'Approximately 45–60 minutes');
 const activeStrength3CalfDefinition=activeStrength3.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='standingCalfRaise');
 const activeStrength3CalfResult=activeStrength3.exercises.find(exercise=>exercise.exerciseId==='standingCalfRaise');
 assert.equal(activeStrength3CalfDefinition.prescription,'Body weight for 2 × 10 each side');
 assert.deepEqual(activeStrength3CalfDefinition.prescribedReps,[10,10]);
 assert.equal(activeStrength3CalfDefinition.targetRpe,'6');
 assert.equal(activeStrength3CalfDefinition.defaultVariation,'Supported single-leg calf raise');
 assert.equal(activeStrength3CalfDefinition.targetLoad,undefined);
 assert.equal(activeStrength3CalfResult.variation,'Supported single-leg calf raise');
 assert.equal(activeStrength3CalfResult.variationId,'supportedingleegalfaise');
 assert.equal(activeStrength3CalfResult.load,undefined,'body-weight calf work does not invent a load');
 assert.equal(activeStrength3CalfResult.reps,'10, 10');
 assert.equal(activeStrength3CalfResult.rpe,'6');
 const activeStrength3DipDefinition=activeStrength3.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='assistedDip');
 const activeStrength3DipResult=activeStrength3.exercises.find(exercise=>exercise.exerciseId==='assistedDip');
 assert.equal(activeStrength3DipDefinition.unit,'lb assistance');
 assert.equal(activeStrength3DipDefinition.targetLoad,77);
 assert.equal(activeStrength3DipResult.unit,'lb assistance');
 assert.equal(activeStrength3DipResult.load,'77');
 assert.equal(activeStrength3DipResult.totalLoad,'77');
 const activeStrength3HammerDefinition=activeStrength3.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='hammerCurl');
 assert.equal(activeStrength3HammerDefinition.prescription,'30 lb per hand with dumbbells for 3 × 12–15');
 assert.equal(activeStrength3HammerDefinition.targetRpe,'Sets 1–2 7–8; set 3 8–9');
 assert.deepEqual(activeStrength3HammerDefinition.adherenceTarget,{kind:'reps',sets:3,minReps:12,maxReps:15});
 assert.equal(activeStrength3.prescriptionSnapshot.exercises.some(exercise=>exercise.id==='gymConditioningCircuit'),false,'the v1.5.33 active Strength 3 cloud document contains no routine circuit definition');
 assert.equal(activeStrength3.prescriptionSnapshot.exercises.some(exercise=>exercise.id==='sidePlank'),false,'the v1.5.33 active Strength 3 cloud document keeps side plank retired');
 assert.equal(activeStrength3.exercises.some(exercise=>['gymConditioningCircuit','sidePlank'].includes(exercise.exerciseId)),false,'Firebase does not synthesize retired Strength 3 results');
 assert.equal(currentProgram.version,'1.5.33');
 assert.equal(currentProgram.effectiveDate,'2026-12-30');
 assert.deepEqual(currentProgram.rotation,sessionKeys);
}

{
 const prescriptionSnapshot=freezeV1531Strength1Snapshot();
 const pushupDefinition=prescriptionSnapshot.exercises.find(exercise=>exercise.id==='handReleasePushups');
 assert.equal(pushupDefinition.notesPrompt,undefined,'the frozen v1.5.31 cloud snapshot has no v1.5.32 notes cue');
 assert.match(pushupDefinition.coachingNotes,/Use controlled, test-standard repetitions.*Future first-set progression remains coach-directed.*no more than RPE 8/i);
 assert.doesNotMatch(pushupDefinition.coachingNotes,/Only the coach may change the opener|review steps 22, 24, 26, 28, and 30/i);
 const pushupResult={
  exerciseId:'handReleasePushups',name:'Hand-release push-ups',prescription:pushupDefinition.prescription,
  type:'body',sets:'5',reps:'20, 10, 10, 10, 10',rpe:'6',completed:true,
  notes:'Invented immutable v1.5.31 opener note.'
 };
 const snapshotEntry=workout('synthetic-v1531-strength1-snapshot','2099-02-27T18:00:00.000Z',{
  date:'2099-02-27',dayKey:'strengthUpperAft',dayLabel:prescriptionSnapshot.label,sessionType:'primary',advancesPrimaryRotation:true,
  programId:currentProgram.id,programName:currentProgram.name,programVersion:'1.5.31',programEffectiveDate:'2026-12-27',activeRunStage:'',
  targetSessionRpe:prescriptionSnapshot.targetSessionRpe,duration:'50',sessionRpe:'6',painDuring:'0',
  notes:'Invented immutable v1.5.31 snapshot-backed cloud fixture.',prescriptionSnapshot,exercises:[pushupResult]
 });
 const snapshotlessEntry=JSON.parse(JSON.stringify(snapshotEntry));
 snapshotlessEntry.id='synthetic-v1531-strength1-snapshotless';
 snapshotlessEntry.updatedAt='2099-02-27T18:05:00.000Z';
 snapshotlessEntry.notes='Invented immutable v1.5.31 snapshotless cloud fixture.';
 delete snapshotlessEntry.prescriptionSnapshot;
 Object.assign(snapshotlessEntry.exercises[0],{
  prescribedReps:[20,10,10,10,10],targetRpe:pushupDefinition.targetRpe,coachingNotes:pushupDefinition.coachingNotes
 });
 const entries=[snapshotEntry,snapshotlessEntry];
 const uploads=model.mergeWorkoutRecords(entries,[],null).uploads;
 assert.equal(uploads.length,2,'Firebase queues both immutable v1.5.31 history paths');
 const pulled=model.mergeWorkoutRecords([],uploads.map((upload,index)=>({...upload,changedAt:`2099-02-27T19:0${index}:00.000Z`})),null).entries;
 entries.forEach(entry=>assert.deepEqual(pulled.find(candidate=>candidate.id===entry.id),entry,'Firebase preserves the complete immutable v1.5.31 document'));
 pulled.forEach(entry=>{
  const result=entry.exercises.find(exercise=>exercise.exerciseId==='handReleasePushups');
  assert.equal(result.rpe,'6');
  assert.equal(result.notes,'Invented immutable v1.5.31 opener note.');
  assert.equal(result.notesPrompt,undefined,'v1.5.31 results never gain the active notes cue');
 });
 assert.equal(pulled.find(entry=>entry.prescriptionSnapshot)?.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='handReleasePushups').notesPrompt,undefined,'the v1.5.31 snapshot stays cue-free after cloud round trip');
}

{
 const frozenSnapshots={
  strengthUpperAft:freezeV1530Strength1Snapshot(),
  strengthHeavyCarry:freezeV1530Strength2Snapshot(),
  strengthLowerSdc:freezeV1530Strength3Snapshot()
 };
 const frozenDefinitions={
  overheadPress:frozenSnapshots.strengthUpperAft.exercises.find(exercise=>exercise.id==='overheadPress'),
  lateralRaise:frozenSnapshots.strengthUpperAft.exercises.find(exercise=>exercise.id==='lateralRaise'),
  preacherCurl:frozenSnapshots.strengthUpperAft.exercises.find(exercise=>exercise.id==='preacherCurl'),
  deadlift:frozenSnapshots.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='deadlift'),
  hammerCurl:frozenSnapshots.strengthLowerSdc.exercises.find(exercise=>exercise.id==='hammerCurl')
 };
 assert.equal(frozenDefinitions.overheadPress.prescription,'30 lb per hand for 3 × 8');
 assert.equal(frozenDefinitions.lateralRaise.prescription,'Next smallest comparable increment above 33 lb displayed per side on the same pain-free cable setup (approximately 44 lb if applicable) for 2 × 12–15');
 assert.equal(frozenDefinitions.lateralRaise.targetLoad,undefined);
 assert.equal(frozenDefinitions.lateralRaise.targetLoadVariation,undefined);
 assert.equal(frozenDefinitions.preacherCurl.prescription,'30 lb total on the same EZ-bar setup, or the next smallest comparable load below 40 lb if 30 lb is unavailable, for 2 × 10–15');
 assert.equal(frozenDefinitions.deadlift.prescription,'205 lb total for 3 × 5');
 assert.equal(frozenDefinitions.deadlift.targetLoad,205);
 assert.equal(frozenDefinitions.deadlift.targetRpe,'6–8');
 assert.equal(frozenDefinitions.hammerCurl.prescription,'Next smallest comparable dumbbell increment above 25 lb per hand (expected 30 lb per hand if available) for 2 × 10–12');
 Object.values(frozenDefinitions).forEach(definition=>assert.equal(definition.adherenceTarget,undefined,`${definition.id} immutable v1.5.30 cloud definition has no v1.5.31 cap metadata`));
 assert.equal(frozenSnapshots.strengthUpperAft.exercises.find(exercise=>exercise.id==='handReleasePushups').notesPrompt,undefined,'v1.5.30 cloud history never inherits the v1.5.32 notes cue');

 const snapshotBacked=Object.entries(frozenSnapshots).map(([dayKey,prescriptionSnapshot],index)=>workout(`synthetic-v1530-${dayKey}-snapshot-cloud`,`2099-03-01T1${index}:00:00.000Z`,{
  date:'2099-03-01',dayKey,dayLabel:prescriptionSnapshot.label,sessionType:'primary',advancesPrimaryRotation:true,
  programId:currentProgram.id,programName:currentProgram.name,programVersion:'1.5.30',programEffectiveDate:'2026-12-27',activeRunStage:'',
  targetSessionRpe:prescriptionSnapshot.targetSessionRpe,duration:'50',sessionRpe:'7',painDuring:'0',
  notes:'Invented immutable v1.5.30 snapshot-backed Firebase fixture.',prescriptionSnapshot,
  exercises:syntheticResultsForSnapshot(prescriptionSnapshot)
 }));
 const snapshotless=snapshotBacked.map((entry,index)=>{
  const copy=JSON.parse(JSON.stringify(entry));
  copy.id=`synthetic-v1530-${entry.dayKey}-snapshotless-cloud`;
  copy.updatedAt=`2099-03-01T2${index}:00:00.000Z`;
  copy.notes='Invented immutable v1.5.30 snapshotless Firebase fixture.';
  delete copy.prescriptionSnapshot;
  return copy;
 });
 const originals=[...snapshotBacked,...snapshotless];
 const uploads=model.mergeWorkoutRecords(originals,[],null).uploads;
 assert.equal(uploads.length,6,'Firebase queues all snapshot-backed and snapshotless v1.5.30 compatibility documents');
 originals.forEach(entry=>assert.deepEqual(uploads.find(upload=>upload.entryId===entry.id).payload,entry,`Firebase upload preserves the complete invented ${entry.id} document`));
 const remote=uploads.map((upload,index)=>({...upload,changedAt:`2099-03-01T3${index}:00:00.000Z`}));
 const pulled=model.mergeWorkoutRecords([],remote,null).entries;
 originals.forEach(entry=>assert.deepEqual(pulled.find(candidate=>candidate.id===entry.id),entry,`Firebase round trip preserves the complete invented ${entry.id} document`));
 pulled.filter(entry=>entry.programVersion==='1.5.30').forEach(entry=>{
  assert.equal(entry.programEffectiveDate,'2026-12-27','same-effective-date v1.5.30 metadata remains intact');
  if(entry.prescriptionSnapshot){
   entry.prescriptionSnapshot.exercises.filter(exercise=>Object.hasOwn(frozenDefinitions,exercise.id)).forEach(exercise=>{
    assert.equal(exercise.adherenceTarget,undefined,'Firebase never backfills v1.5.31 cap metadata into a v1.5.30 snapshot');
   });
  }else{
   assert.equal(entry.prescriptionSnapshot,undefined,'snapshotless v1.5.30 history remains snapshotless');
  }
 });
}

{
 const prescriptionSnapshot=freezeV1529Strength1Snapshot();
 const historicalMachinePress=prescriptionSnapshot.exercises.find(exercise=>exercise.id==='machineChestPress');
 assert.equal(historicalMachinePress.targetLoad,undefined,'the frozen v1.5.29 cloud snapshot has no numeric machine-press target');
 assert.equal(historicalMachinePress.targetLoadVariation,undefined,'the frozen v1.5.29 cloud snapshot has no load-target variation');
 const snapshotBacked=workout('synthetic-v1529-machine-press-snapshot-cloud','2099-02-01T18:00:00.000Z',{
  date:'2099-02-01',dayKey:'strengthUpperAft',dayLabel:prescriptionSnapshot.label,sessionType:'primary',advancesPrimaryRotation:true,
  programId:currentProgram.id,programName:currentProgram.name,programVersion:'1.5.29',programEffectiveDate:'2026-12-05',activeRunStage:'',
  targetSessionRpe:prescriptionSnapshot.targetSessionRpe,duration:'60',sessionRpe:'6',painDuring:'0',
  notes:'Invented immutable v1.5.29 open-load machine-press Firebase fixture.',prescriptionSnapshot,
  exercises:[{
   exerciseId:'machineChestPress',name:'Machine chest press',prescription:historicalMachinePress.prescription,type:'weighted',unit:'lb displayed',
   variation:'Chest-press machine',variationId:'machineChestPress',load:'55',sets:'2',reps:'10, 12',rpe:'6',completed:true,
   notes:'Invented open-load historical result.'
  }]
 });
 const snapshotless=JSON.parse(JSON.stringify(snapshotBacked));
 snapshotless.id='synthetic-v1529-machine-press-snapshotless-cloud';
 snapshotless.updatedAt='2099-02-01T18:05:00.000Z';
 snapshotless.notes='Invented immutable snapshotless v1.5.29 open-load machine-press Firebase fixture.';
 delete snapshotless.prescriptionSnapshot;
 Object.assign(snapshotless.exercises[0],{
  adherenceTarget:JSON.parse(JSON.stringify(historicalMachinePress.adherenceTarget)),
  targetRpe:historicalMachinePress.targetRpe,
  variations:JSON.parse(JSON.stringify(historicalMachinePress.variations)),
  defaultVariation:historicalMachinePress.defaultVariation,
  coachingNotes:historicalMachinePress.coachingNotes
 });
 const originals=[snapshotBacked,snapshotless];
 const uploads=model.mergeWorkoutRecords(originals,[],null).uploads;
 assert.equal(uploads.length,2,'Firebase queues both v1.5.29 open-load compatibility documents');
 originals.forEach(entry=>assert.deepEqual(uploads.find(upload=>upload.entryId===entry.id).payload,entry,`Firebase upload preserves the complete invented ${entry.id} document`));
 const remote=uploads.map((upload,index)=>({...upload,changedAt:`2099-02-01T19:0${index}:00.000Z`}));
 const pulled=model.mergeWorkoutRecords([],remote,null).entries;
 originals.forEach(entry=>assert.deepEqual(pulled.find(candidate=>candidate.id===entry.id),entry,`Firebase round trip preserves the complete invented ${entry.id} document`));
 const pulledSnapshot=pulled.find(entry=>entry.id===snapshotBacked.id);
 const pulledSnapshotless=pulled.find(entry=>entry.id===snapshotless.id);
 const pulledMachinePress=pulledSnapshot.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='machineChestPress');
 assert.equal(pulledMachinePress.targetLoad,undefined,'Firebase does not backfill the active 132-lb target into a v1.5.29 snapshot');
 assert.equal(pulledMachinePress.targetLoadVariation,undefined,'Firebase does not backfill active target-variation metadata');
 assert.equal(pulledSnapshot.exercises[0].load,'55');
 assert.equal(pulledSnapshotless.prescriptionSnapshot,undefined,'snapshotless v1.5.29 history stays snapshotless through Firebase');
 assert.equal(pulledSnapshotless.exercises[0].targetLoad,undefined,'snapshotless v1.5.29 history stays open-load');
 assert.equal(pulledSnapshotless.exercises[0].targetLoadVariation,undefined,'snapshotless v1.5.29 history stays free of active variation targeting');
 assert.equal(pulledSnapshotless.exercises[0].load,'55');
}

{
 const frozenSnapshots={
  strengthUpperAft:freezeV1528Strength1Snapshot(),
  strengthHeavyCarry:freezeV1528Strength2Snapshot(),
  strengthLowerSdc:freezeV1528Strength3Snapshot()
 };
 const expectedOrders={
  strengthUpperAft:['handReleasePushups','verticalPull','overheadPress','chestSupportedRow','lateralRaise','chestFly','trunkStability','preacherCurl','tricepsPressdown'],
  strengthHeavyCarry:['deadlift','handReleasePushups','squatOrLegPress','horizontalPress','seatedRow','loadedCarry','plank'],
  strengthLowerSdc:['romanianDeadlift','squatPattern','handReleasePushups','inclinePress','oneArmRow','singleLegStrength','standingCalfRaise','plank','hammerCurl','overheadTricepsExtension']
 };
 const snapshotBacked=Object.entries(frozenSnapshots).map(([dayKey,prescriptionSnapshot],index)=>{
  const exercises=syntheticResultsForSnapshot(prescriptionSnapshot);
  const overrides={
   chestFly:{unit:'lb total',variation:'Pec deck / machine fly',variationId:'pecDeckMachineFly',load:'88',reps:'10, 10',rpe:'8'},
   tricepsPressdown:{unit:'lb total',load:'88',reps:'10, 10',rpe:'8'},
   overheadTricepsExtension:{unit:'lb total',variation:'Rope overhead cable extension',variationId:'ropeOverheadCableExtension',load:'121',reps:'10, 10',rpe:'8'}
  };
  exercises.forEach(exercise=>Object.assign(exercise,overrides[exercise.exerciseId]||{}));
  return workout(`synthetic-v1528-${dayKey}-cloud`,`2026-11-19T1${index}:00:00.000Z`,{
   date:'2026-11-19',dayKey,dayLabel:prescriptionSnapshot.label,sessionType:'primary',advancesPrimaryRotation:true,
   programId:currentProgram.id,programName:currentProgram.name,programVersion:'1.5.28',programEffectiveDate:'2026-11-19',activeRunStage:'',
   targetSessionRpe:prescriptionSnapshot.targetSessionRpe,duration:'50',sessionRpe:'6',painDuring:'0',
   notes:'Invented immutable snapshot-backed v1.5.28 Firebase fixture.',prescriptionSnapshot,exercises
  });
 });
 const snapshotless=snapshotBacked.map((entry,index)=>{
  const copy=JSON.parse(JSON.stringify(entry));
  copy.id+=`-snapshotless`;
  copy.updatedAt=`2026-11-19T2${index}:00:00.000Z`;
  copy.notes='Invented immutable snapshotless v1.5.28 Firebase fixture.';
  delete copy.prescriptionSnapshot;
  return copy;
 });
 const originals=[...snapshotBacked,...snapshotless];
 snapshotBacked.forEach(entry=>{
  assert.deepEqual(entry.prescriptionSnapshot.exercises.map(exercise=>exercise.id),expectedOrders[entry.dayKey]);
  assert.equal(entry.prescriptionSnapshot.exercises.some(exercise=>['machineChestPress','seatedLegCurl','assistedDip'].includes(exercise.id)),false);
 });
 assert.equal(frozenSnapshots.strengthHeavyCarry.exercises.find(exercise=>exercise.id==='loadedCarry').maxTrips,undefined,'the v1.5.28 carry has no inherited exact-maximum field');
 const uploads=model.mergeWorkoutRecords(originals,[],null).uploads;
 assert.equal(uploads.length,6,'Firebase queues all snapshot-backed and snapshotless v1.5.28 compatibility documents');
 originals.forEach(entry=>assert.deepEqual(uploads.find(upload=>upload.entryId===entry.id).payload,entry,`Firebase upload preserves the complete invented ${entry.id} document`));
 const remote=uploads.map((upload,index)=>({...upload,changedAt:`2026-11-19T3${index}:00:00.000Z`}));
 const pulled=model.mergeWorkoutRecords([],remote,null).entries;
 originals.forEach(entry=>assert.deepEqual(pulled.find(candidate=>candidate.id===entry.id),entry,`Firebase pull preserves the complete invented ${entry.id} document`));
 const pulledById=Object.fromEntries(pulled.map(entry=>[entry.id,entry]));
 assert.equal(pulledById['synthetic-v1528-strengthUpperAft-cloud'].exercises.find(exercise=>exercise.exerciseId==='chestFly').load,'88');
 assert.equal(pulledById['synthetic-v1528-strengthHeavyCarry-cloud'].exercises.find(exercise=>exercise.exerciseId==='horizontalPress').load,'40');
 assert.equal(pulledById['synthetic-v1528-strengthHeavyCarry-cloud'].exercises.find(exercise=>exercise.exerciseId==='loadedCarry').sets,'4');
 assert.equal(pulledById['synthetic-v1528-strengthLowerSdc-cloud'].exercises.find(exercise=>exercise.exerciseId==='overheadTricepsExtension').load,'121');
 snapshotless.forEach(entry=>assert.equal(pulledById[entry.id].prescriptionSnapshot,undefined,'snapshotless v1.5.28 documents remain snapshotless through Firebase'));
}

{
 const historicalStrength2Snapshot=freezeV1527Strength2Target(freezeV1528Strength2Snapshot());
 const historicalStrength2LegPress=historicalStrength2Snapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress');
 const historicalStrength2=workout('synthetic-snapshot-backed-v1527-strength2-cloud','2026-11-18T18:00:00.000Z',{
  date:'2026-11-18',dayKey:'strengthHeavyCarry',dayLabel:historicalStrength2Snapshot.label,sessionType:'primary',advancesPrimaryRotation:true,
  programId:currentProgram.id,programName:currentProgram.name,programVersion:'1.5.27',programEffectiveDate:'2026-11-19',activeRunStage:'',
  targetSessionRpe:historicalStrength2Snapshot.targetSessionRpe,duration:'50',sessionRpe:'7',painDuring:'0',
  notes:'Invented immutable snapshot-backed v1.5.27 Strength 2 Firebase fixture.',prescriptionSnapshot:historicalStrength2Snapshot,
  exercises:[{
   exerciseId:'squatOrLegPress',name:'Leg press',prescription:historicalStrength2LegPress.prescription,type:'weighted',unit:'lb',
   variation:'Seated leg press',variationId:'seatedLegPress',load:'170.5',sets:'3',reps:'8, 10, 10',rpe:'7',completed:true,
   notes:'Invented immutable v1.5.27 same-machine result.'
  }]
 });
 const snapshotlessStrength2=JSON.parse(JSON.stringify(historicalStrength2));
 snapshotlessStrength2.id='synthetic-snapshotless-v1527-strength2-cloud';
 snapshotlessStrength2.notes='Invented immutable snapshotless v1.5.27 Strength 2 Firebase fixture.';
 delete snapshotlessStrength2.prescriptionSnapshot;
 Object.assign(snapshotlessStrength2.exercises[0],{
  targetLoad:historicalStrength2LegPress.targetLoad,
  targetLoadVariation:historicalStrength2LegPress.targetLoadVariation,
  targetRpe:historicalStrength2LegPress.targetRpe,
  variations:JSON.parse(JSON.stringify(historicalStrength2LegPress.variations)),
  defaultVariation:historicalStrength2LegPress.defaultVariation,
  coachingNotes:historicalStrength2LegPress.coachingNotes
 });
 const historicalStrength3Snapshot=freezeV1528Strength3Snapshot();
 const historicalStrength3Calf=historicalStrength3Snapshot.exercises.find(exercise=>exercise.id==='standingCalfRaise');
 const historicalStrength3=workout('synthetic-snapshot-backed-v1527-strength3-cloud','2026-11-18T18:05:00.000Z',{
  date:'2026-11-18',dayKey:'strengthLowerSdc',dayLabel:historicalStrength3Snapshot.label,sessionType:'primary',advancesPrimaryRotation:true,
  programId:currentProgram.id,programName:currentProgram.name,programVersion:'1.5.27',programEffectiveDate:'2026-11-19',activeRunStage:'',
  targetSessionRpe:historicalStrength3Snapshot.targetSessionRpe,duration:'50',sessionRpe:'7',painDuring:'0',
  notes:'Invented immutable snapshot-backed v1.5.27 Strength 3 Firebase fixture.',prescriptionSnapshot:historicalStrength3Snapshot,
  exercises:[{
   exerciseId:'standingCalfRaise',name:'Supported standing calf raise',prescription:historicalStrength3Calf.prescription,type:'weighted',unit:'lb total',
   variation:'Supported single-leg calf raise',variationId:'supportedingleegalfaise',sets:'2',reps:'10, 10',rpe:'6',completed:true,
   notes:'Invented immutable v1.5.27 calf result.'
  }]
 });
 const originals=[historicalStrength2,snapshotlessStrength2,historicalStrength3];
 const uploads=model.mergeWorkoutRecords(originals,[],null).uploads;
 assert.equal(uploads.length,3,'Firebase queues frozen v1.5.27 snapshot-backed, snapshotless, and calf-history documents');
 originals.forEach(entry=>assert.deepEqual(uploads.find(upload=>upload.entryId===entry.id).payload,entry,`Firebase upload preserves the complete invented ${entry.id} document`));
 const remote=uploads.map((upload,index)=>({...upload,changedAt:`2026-11-18T19:0${index}:00.000Z`}));
 const pulled=model.mergeWorkoutRecords([],remote,null).entries;
 originals.forEach(entry=>assert.deepEqual(pulled.find(candidate=>candidate.id===entry.id),entry,`Firebase pull preserves the complete invented ${entry.id} document`));
 const pulledSnapshotBacked=pulled.find(entry=>entry.id===historicalStrength2.id);
 const pulledSnapshotless=pulled.find(entry=>entry.id===snapshotlessStrength2.id);
 const pulledStrength3=pulled.find(entry=>entry.id===historicalStrength3.id);
 assert.equal(pulledSnapshotBacked.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress').targetLoad,165,'snapshot-backed v1.5.27 history keeps the old conditional target');
 assert.equal(pulledSnapshotBacked.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress').adherenceTarget,undefined,'snapshot-backed v1.5.27 history does not inherit the active per-set maximum');
 assert.equal(pulledSnapshotBacked.exercises[0].load,'170.5','snapshot-backed v1.5.27 history keeps its saved result');
 assert.equal(pulledSnapshotless.prescriptionSnapshot,undefined,'snapshotless v1.5.27 history stays snapshotless through Firebase');
 assert.equal(pulledSnapshotless.exercises[0].targetLoad,165,'snapshotless v1.5.27 history keeps its saved target metadata');
 assert.equal(pulledSnapshotless.exercises[0].load,'170.5','snapshotless v1.5.27 history keeps its saved result');
 assert.ok(pulledStrength3.prescriptionSnapshot.exercises.some(exercise=>exercise.id==='standingCalfRaise'),'v1.5.27 Strength 3 Firebase history keeps the calf definition');
 assert.equal(pulledStrength3.exercises[0].exerciseId,'standingCalfRaise');
}

{
 const historicalSnapshot=freezeV1528Strength3Snapshot();
 historicalSnapshot.exercises=historicalSnapshot.exercises.filter(exercise=>exercise.id!=='standingCalfRaise');
 const expectedHistoricalOrder=['romanianDeadlift','squatPattern','handReleasePushups','inclinePress','oneArmRow','singleLegStrength','plank','hammerCurl','overheadTricepsExtension'];
 const historicalResults=syntheticResultsForSnapshot(historicalSnapshot);
 const snapshotBacked=workout('synthetic-snapshot-backed-nov16-v1526-strength3-cloud','2026-11-16T18:00:00.000Z',{
  date:'2026-11-16',dayKey:'strengthLowerSdc',dayLabel:historicalSnapshot.label,sessionType:'primary',advancesPrimaryRotation:true,
  programId:currentProgram.id,programName:currentProgram.name,programVersion:'1.5.26',programEffectiveDate:'2026-11-11',activeRunStage:'',
  targetSessionRpe:historicalSnapshot.targetSessionRpe,duration:'50',sessionRpe:'7',painDuring:'0',
  notes:'Invented immutable snapshot-backed v1.5.26 Strength 3 Firebase fixture.',prescriptionSnapshot:historicalSnapshot,
  exercises:historicalResults
 });
 const snapshotless=JSON.parse(JSON.stringify(snapshotBacked));
 snapshotless.id='synthetic-snapshotless-nov16-v1526-strength3-cloud';
 snapshotless.notes='Invented immutable snapshotless v1.5.26 Strength 3 Firebase fixture.';
 delete snapshotless.prescriptionSnapshot;
 const originals=[snapshotBacked,snapshotless];
 const uploads=model.mergeWorkoutRecords(originals,[],null).uploads;
 assert.equal(uploads.length,2,'Firebase queues both calf-free v1.5.26 Strength 3 compatibility documents');
 originals.forEach(entry=>assert.deepEqual(uploads.find(upload=>upload.entryId===entry.id).payload,entry,`Firebase upload preserves the complete invented ${entry.id} document`));
 const remote=uploads.map((upload,index)=>({...upload,changedAt:`2026-11-16T19:0${index}:00.000Z`}));
 const pulled=model.mergeWorkoutRecords([],remote,null).entries;
 originals.forEach(entry=>assert.deepEqual(pulled.find(candidate=>candidate.id===entry.id),entry,`Firebase pull preserves the complete invented ${entry.id} document`));
 const pulledSnapshotBacked=pulled.find(entry=>entry.id===snapshotBacked.id);
 const pulledSnapshotless=pulled.find(entry=>entry.id===snapshotless.id);
 assert.equal(pulledSnapshotBacked.programVersion,'1.5.26');
 assert.equal(pulledSnapshotBacked.programEffectiveDate,'2026-11-11');
 assert.deepEqual(pulledSnapshotBacked.prescriptionSnapshot.exercises.map(exercise=>exercise.id),expectedHistoricalOrder,'snapshot-backed v1.5.26 history remains calf-free');
 assert.deepEqual(pulledSnapshotBacked.exercises.map(exercise=>exercise.exerciseId),expectedHistoricalOrder,'snapshot-backed v1.5.26 results remain complete for their saved prescription');
 assert.equal(pulledSnapshotBacked.exercises.every(exercise=>exercise.completed),true);
 assert.equal(pulledSnapshotBacked.prescriptionSnapshot.exercises.some(exercise=>exercise.id==='standingCalfRaise'),false);
 assert.equal(pulledSnapshotless.prescriptionSnapshot,undefined,'Firebase does not synthesize a current snapshot for snapshotless v1.5.26 history');
 assert.deepEqual(pulledSnapshotless.exercises.map(exercise=>exercise.exerciseId),expectedHistoricalOrder,'snapshotless v1.5.26 results remain complete and calf-free');
 assert.equal(pulledSnapshotless.exercises.every(exercise=>exercise.completed),true);
 assert.equal(pulledSnapshotless.exercises.some(exercise=>exercise.exerciseId==='standingCalfRaise'),false,'Firebase never retrofits the v1.5.27 calf result into v1.5.26 history');
}

{
 const historicalSnapshot=freezeV1525Strength2Targets(freezeV1528Strength2Snapshot());
 const historicalLegPress=historicalSnapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress');
 const historicalPlank=historicalSnapshot.exercises.find(exercise=>exercise.id==='plank');
 const snapshotBacked=workout('synthetic-nov10-v1525-strength2-cloud','2026-11-10T18:00:00.000Z',{
  date:'2026-11-10',dayKey:'strengthHeavyCarry',dayLabel:historicalSnapshot.label,sessionType:'primary',advancesPrimaryRotation:true,
  programId:currentProgram.id,programName:currentProgram.name,programVersion:'1.5.25',programEffectiveDate:'2026-11-05',activeRunStage:'',
  targetSessionRpe:historicalSnapshot.targetSessionRpe,duration:'55',sessionRpe:'6',painDuring:'0',
  notes:'Invented immutable v1.5.25 Strength 2 Firebase fixture.',prescriptionSnapshot:historicalSnapshot,
  exercises:[
   {exerciseId:'squatOrLegPress',name:'Leg press',prescription:historicalLegPress.prescription,type:'weighted',unit:'lb',sets:'3',variation:'Seated leg press',variationId:'seatedLegPress',load:'154',reps:'10, 10, 10',rpe:'6',completed:true,notes:'Invented immutable seated-machine result.'},
   {exerciseId:'plank',name:'Front plank',prescription:historicalPlank.prescription,type:'timed',sets:'3',times:'50, 50, 50',rpe:'6',completed:true,notes:'Invented immutable front-plank result.'}
  ]
 });
 const snapshotless=JSON.parse(JSON.stringify(snapshotBacked));
 snapshotless.id='synthetic-snapshotless-nov10-v1525-strength2-cloud';
 snapshotless.notes='Invented snapshotless v1.5.25 Strength 2 Firebase fixture.';
 delete snapshotless.prescriptionSnapshot;
 Object.assign(snapshotless.exercises[0],{
  targetLoad:historicalLegPress.targetLoad,
  targetLoadVariation:historicalLegPress.targetLoadVariation,
  targetRpe:historicalLegPress.targetRpe,
  variations:JSON.parse(JSON.stringify(historicalLegPress.variations)),
  defaultVariation:historicalLegPress.defaultVariation,
  coachingNotes:historicalLegPress.coachingNotes
 });
 Object.assign(snapshotless.exercises[1],{
  prescribedTimes:JSON.parse(JSON.stringify(historicalPlank.prescribedTimes)),
  targetRpe:historicalPlank.targetRpe,
  coachingNotes:historicalPlank.coachingNotes
 });
 const originals=[snapshotBacked,snapshotless];
 const uploads=model.mergeWorkoutRecords(originals,[],null).uploads;
 assert.equal(uploads.length,2,'Firebase queues both v1.5.25 Strength 2 compatibility documents');
 originals.forEach(entry=>assert.deepEqual(uploads.find(upload=>upload.entryId===entry.id).payload,entry,`Firebase upload preserves the complete invented ${entry.id} document`));
 const remote=uploads.map((upload,index)=>({...upload,changedAt:`2026-11-10T19:0${index}:00.000Z`}));
 const pulled=model.mergeWorkoutRecords([],remote,null).entries;
 originals.forEach(entry=>assert.deepEqual(pulled.find(candidate=>candidate.id===entry.id),entry,`Firebase pull preserves the complete invented ${entry.id} document`));
 const pulledSnapshotBacked=pulled.find(entry=>entry.id===snapshotBacked.id);
 const pulledSnapshotless=pulled.find(entry=>entry.id===snapshotless.id);
 const pulledLegPress=pulledSnapshotBacked.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress');
 const pulledPlank=pulledSnapshotBacked.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='plank');
 assert.equal(pulledSnapshotBacked.programVersion,'1.5.25');
 assert.equal(pulledSnapshotBacked.programEffectiveDate,'2026-11-05');
 assert.equal(pulledLegPress.prescription,'154 lb displayed on the same exact seated leg-press machine/setup for 3 × 10');
 assert.equal(pulledLegPress.targetLoad,154,'the immutable snapshot does not inherit the active 165-lb target');
 assert.equal(pulledLegPress.targetLoadVariation,'Seated leg press');
 assert.equal(pulledSnapshotBacked.exercises[0].variationId,'seatedLegPress');
 assert.equal(pulledSnapshotBacked.exercises[0].load,'154');
 assert.equal(pulledSnapshotBacked.exercises[0].reps,'10, 10, 10');
 assert.equal(pulledPlank.prescription,'3 × 50 sec');
 assert.deepEqual(pulledPlank.prescribedTimes,['0:50','0:50','0:50'],'the immutable snapshot does not inherit active 55-second sets');
 assert.equal(pulledSnapshotBacked.exercises[1].times,'50, 50, 50');
 assert.equal(pulledSnapshotless.prescriptionSnapshot,undefined,'Firebase does not synthesize a snapshot for v1.5.25 snapshotless history');
 assert.equal(pulledSnapshotless.exercises[0].prescription,'154 lb displayed on the same exact seated leg-press machine/setup for 3 × 10');
 assert.equal(pulledSnapshotless.exercises[0].targetLoad,154,'Firebase preserves the snapshotless historical load target');
 assert.equal(pulledSnapshotless.exercises[0].variationId,'seatedLegPress');
 assert.equal(pulledSnapshotless.exercises[0].load,'154');
 assert.deepEqual(pulledSnapshotless.exercises[1].prescribedTimes,['0:50','0:50','0:50'],'Firebase preserves the snapshotless historical plank target');
 assert.equal(pulledSnapshotless.exercises[1].times,'50, 50, 50');
}

{
 const historicalSnapshot=freezeV1525Strength2Targets(freezeV1528Strength2Snapshot());
 const historicalDeadlift=historicalSnapshot.exercises.find(exercise=>exercise.id==='deadlift');
 Object.assign(historicalDeadlift,{
  prescription:'195 lb total for 3 × 5',
  targetLoad:195,
  targetLoadVariation:'Trap / hex bar',
  targetRpe:'6–8',
  coachingNotes:'Use the trap/hex bar when available. Hold 195 lb for confirmation before any later coach-directed increase. Keep every repetition technically clean and do not grind. Record the actual bar weight and plate weight per side; use another listed variation when equipment requires it. Future progression remains coach-directed and performance-based.'
 });
 const snapshotBacked=workout('synthetic-nov4-v1524-deadlift-cloud','2026-11-04T18:00:00.000Z',{
  date:'2026-11-04',dayKey:'strengthHeavyCarry',dayLabel:historicalSnapshot.label,sessionType:'primary',advancesPrimaryRotation:true,
  programId:currentProgram.id,programName:currentProgram.name,programVersion:'1.5.24',programEffectiveDate:'2026-11-03',activeRunStage:'',
  targetSessionRpe:historicalSnapshot.targetSessionRpe,duration:'60',sessionRpe:'6',painDuring:'0',
  notes:'Invented immutable v1.5.24 deadlift Firebase fixture.',prescriptionSnapshot:historicalSnapshot,
  exercises:[{
   exerciseId:'deadlift',name:'Trap-bar deadlift',prescription:historicalDeadlift.prescription,type:'weighted',unit:'lb',sets:'3',
   variation:'Trap / hex bar',variationId:'trapBar',load:'75',loadMode:'platesPerSide',barWeight:'45',reps:'5, 5, 5',rpe:'6',completed:true,
   notes:'Invented immutable 195-lb deadlift result.'
  }]
 });
 const snapshotless=JSON.parse(JSON.stringify(snapshotBacked));
 snapshotless.id='synthetic-snapshotless-nov4-v1524-deadlift-cloud';
 snapshotless.notes='Invented snapshotless v1.5.24 deadlift Firebase fixture.';
 delete snapshotless.prescriptionSnapshot;
 Object.assign(snapshotless.exercises[0],{
  targetLoad:historicalDeadlift.targetLoad,
  targetLoadVariation:historicalDeadlift.targetLoadVariation,
  targetRpe:historicalDeadlift.targetRpe,
  variations:JSON.parse(JSON.stringify(historicalDeadlift.variations)),
  defaultVariation:historicalDeadlift.defaultVariation,
  barWeights:JSON.parse(JSON.stringify(historicalDeadlift.barWeights)),
  perSideVariations:JSON.parse(JSON.stringify(historicalDeadlift.perSideVariations)),
  barWeightOptions:JSON.parse(JSON.stringify(historicalDeadlift.barWeightOptions)),
  coachingNotes:historicalDeadlift.coachingNotes
 });
 const originals=[snapshotBacked,snapshotless];
 const uploads=model.mergeWorkoutRecords(originals,[],null).uploads;
 assert.equal(uploads.length,2,'Firebase queues both v1.5.24 deadlift compatibility documents');
 originals.forEach(entry=>assert.deepEqual(uploads.find(upload=>upload.entryId===entry.id).payload,entry,`Firebase upload preserves the complete invented ${entry.id} document`));
 const remote=uploads.map((upload,index)=>({...upload,changedAt:`2026-11-04T19:0${index}:00.000Z`}));
 const pulled=model.mergeWorkoutRecords([],remote,null).entries;
 originals.forEach(entry=>assert.deepEqual(pulled.find(candidate=>candidate.id===entry.id),entry,`Firebase pull preserves the complete invented ${entry.id} document`));
 const pulledSnapshotBacked=pulled.find(entry=>entry.id===snapshotBacked.id);
 const pulledSnapshotless=pulled.find(entry=>entry.id===snapshotless.id);
 const pulledDeadliftDefinition=pulledSnapshotBacked.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='deadlift');
 assert.equal(pulledSnapshotBacked.programVersion,'1.5.24');
 assert.equal(pulledDeadliftDefinition.prescription,'195 lb total for 3 × 5');
 assert.equal(pulledDeadliftDefinition.targetLoad,195);
 assert.equal(pulledDeadliftDefinition.targetLoadVariation,'Trap / hex bar');
 assert.equal(pulledSnapshotBacked.exercises[0].variationId,'trapBar');
 assert.equal(pulledSnapshotBacked.exercises[0].load,'75');
 assert.equal(pulledSnapshotBacked.exercises[0].loadMode,'platesPerSide');
 assert.equal(pulledSnapshotBacked.exercises[0].barWeight,'45');
 assert.equal(pulledSnapshotless.prescriptionSnapshot,undefined,'Firebase does not synthesize a snapshot for v1.5.24 snapshotless history');
 assert.equal(pulledSnapshotless.exercises[0].prescription,'195 lb total for 3 × 5');
 assert.equal(pulledSnapshotless.exercises[0].targetLoad,195,'Firebase preserves the saved historical target rather than applying active 205 lb');
 assert.equal(pulledSnapshotless.exercises[0].load,'75');
 assert.equal(pulledSnapshotless.exercises[0].barWeight,'45');
}

{
 const historicalSnapshot=freezeV1528Strength1Snapshot();
 const historicalPushups=historicalSnapshot.exercises.find(exercise=>exercise.id==='handReleasePushups');
 Object.assign(historicalPushups,{
  prescription:'Set 1: 2:00 test-standard diagnostic; Sets 2–5: 10 reps',
  sets:5,
  prescribedReps:[null,10,10,10,10],
  diagnosticRepSets:[{setNumber:1,durationSeconds:120}],
  targetRpe:'Set 1: diagnostic; sets 2–5 6–7',
  coachingNotes:'Next Strength 1 only: use an external two-minute clock for set 1 and record the total valid test-standard repetitions completed before time expires, plus RPE and useful pacing or pause notes. There is no fixed repetition target for set 1. This diagnostic replaces the prior 17-repetition first set; it is not an added set or a recurring maximal test. Recover adequately, then complete sets 2–5 at 10 repetitions with 90–120 seconds rest. Do not add repetitions, another diagnostic, or a skill microdose. Await a later coach-directed first-set prescription after this result.'
 });
 const snapshotBacked=workout('synthetic-nov2-v1523-diagnostic-cloud','2026-11-02T18:00:00.000Z',{
  date:'2026-11-02',dayKey:'strengthUpperAft',dayLabel:historicalSnapshot.label,sessionType:'primary',advancesPrimaryRotation:true,
  programId:currentProgram.id,programName:currentProgram.name,programVersion:'1.5.23',programEffectiveDate:'2026-10-29',activeRunStage:'',
  targetSessionRpe:historicalSnapshot.targetSessionRpe,duration:'60',sessionRpe:'7',painDuring:'0',
  notes:'Invented immutable v1.5.23 diagnostic Firebase fixture.',prescriptionSnapshot:historicalSnapshot,
  exercises:[{
   exerciseId:'handReleasePushups',name:'Hand-release push-ups',prescription:historicalPushups.prescription,type:'body',sets:'5',
   reps:'30, 10, 10, 10, 10',rpe:'7',completed:true,notes:'Invented diagnostic-compatibility result.'
  }]
 });
 const snapshotless=JSON.parse(JSON.stringify(snapshotBacked));
 snapshotless.id='synthetic-snapshotless-nov2-v1523-diagnostic-cloud';
 delete snapshotless.prescriptionSnapshot;
 Object.assign(snapshotless.exercises[0],{
  prescribedReps:JSON.parse(JSON.stringify(historicalPushups.prescribedReps)),
  diagnosticRepSets:JSON.parse(JSON.stringify(historicalPushups.diagnosticRepSets)),
  targetRpe:historicalPushups.targetRpe,
  coachingNotes:historicalPushups.coachingNotes
 });
 const originals=[snapshotBacked,snapshotless];
 const uploads=model.mergeWorkoutRecords(originals,[],null).uploads;
 originals.forEach(entry=>assert.deepEqual(uploads.find(upload=>upload.entryId===entry.id).payload,entry,`Firebase upload preserves the complete invented ${entry.id} document`));
 const remote=uploads.map((upload,index)=>({...upload,changedAt:`2026-11-02T19:0${index}:00.000Z`}));
 const pulled=model.mergeWorkoutRecords([],remote,null).entries;
 originals.forEach(entry=>assert.deepEqual(pulled.find(candidate=>candidate.id===entry.id),entry,`Firebase round trips preserve the complete invented ${entry.id} document`));
 const pulledSnapshot=pulled.find(entry=>entry.id===snapshotBacked.id);
 const pulledSnapshotless=pulled.find(entry=>entry.id===snapshotless.id);
 const pulledPushups=pulledSnapshot.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='handReleasePushups');
 assert.equal(pulledSnapshot.programVersion,'1.5.23');
 assert.equal(pulledSnapshot.programEffectiveDate,'2026-10-29');
 assert.deepEqual(pulledPushups.prescribedReps,[null,10,10,10,10]);
 assert.deepEqual(pulledPushups.diagnosticRepSets,[{setNumber:1,durationSeconds:120}]);
 assert.equal(pulledSnapshot.exercises[0].reps,'30, 10, 10, 10, 10');
 assert.equal(pulledSnapshotless.prescriptionSnapshot,undefined,'snapshotless v1.5.23 diagnostic history stays snapshotless through Firebase');
 assert.deepEqual(pulledSnapshotless.exercises[0].prescribedReps,[null,10,10,10,10],'snapshotless Firebase history never inherits the active 20-repetition target');
 assert.deepEqual(pulledSnapshotless.exercises[0].diagnosticRepSets,[{setNumber:1,durationSeconds:120}]);
 assert.equal(pulledSnapshotless.exercises[0].reps,'30, 10, 10, 10, 10');
}

{
 const historicalSnapshot=freezeV1528Strength2Snapshot();
 const historicalLegPress=historicalSnapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress');
 Object.assign(historicalLegPress,{
  prescription:'160 lb on the same confirmed leg-press machine/setup for 3 × 10',
  targetLoad:160,
  targetLoadVariation:'Leg press',
  variations:['Leg press','Lying leg press','Upright leg press','Plate-loaded leg press','Selectorized leg press','Other leg press'],
  defaultVariation:'Leg press',
  targetRpe:'7',
  coachingNotes:'Complete all three sets cleanly at approximately RPE 7 on the same confirmed leg-press machine and setup, and do not increase the load again yet. Do not treat the displayed value as comparable on another leg-press variation or setup.'
 });
 const oct28V1522=workout('synthetic-oct28-v1522-strength2-cloud','2026-10-28T18:00:00.000Z',{
  date:'2026-10-28',dayKey:'strengthHeavyCarry',dayLabel:'Strength 2 — Heavy Strength and Carries',sessionType:'primary',advancesPrimaryRotation:true,
  programId:currentProgram.id,programName:currentProgram.name,programVersion:'1.5.22',programEffectiveDate:'2026-10-27',activeRunStage:'',
  targetSessionRpe:'6–8',duration:'60',sessionRpe:'6',painDuring:'0',notes:'Invented October 28 immutable-history cloud fixture.',
  prescriptionSnapshot:historicalSnapshot,
  exercises:[
   {exerciseId:'deadlift',name:'Trap-bar deadlift',type:'weighted',unit:'lb',variation:'Trap / hex bar',variationId:'trapBar',load:'',loadMode:'platesPerSide',barWeight:'45',sets:'3',reps:'5, 5, 5',rpe:'6',completed:true,notes:'Invented result with intentionally unrecorded load.'},
   {exerciseId:'squatOrLegPress',name:'Leg press',type:'weighted',unit:'lb',variation:'Other leg press',variationId:'otherLegPress',load:'154',sets:'3',reps:'10, 10, 10',rpe:'6',completed:true,notes:'Invented historical other-machine result.'}
  ]
 });
 const oct21V1521=JSON.parse(JSON.stringify(oct28V1522));
 Object.assign(oct21V1521,{
  id:'synthetic-oct21-v1521-strength2-cloud',date:'2026-10-21',updatedAt:'2026-10-21T18:00:00.000Z',
  programVersion:'1.5.21',programEffectiveDate:'2026-10-18',notes:'Invented October 21 immutable-history cloud fixture.'
 });
 Object.assign(oct21V1521.exercises[1],{
  variation:'Upright leg press',variationId:'uprightLegPress',notes:'Invented historical upright-machine result.'
 });
 const snapshotlessOct28V1522=JSON.parse(JSON.stringify(oct28V1522));
 snapshotlessOct28V1522.id='synthetic-snapshotless-oct28-v1522-strength2-cloud';
 delete snapshotlessOct28V1522.prescriptionSnapshot;
 Object.assign(snapshotlessOct28V1522.exercises[1],{
  prescription:historicalLegPress.prescription,
  targetLoad:historicalLegPress.targetLoad,
  targetLoadVariation:historicalLegPress.targetLoadVariation,
  targetRpe:historicalLegPress.targetRpe,
  variations:JSON.parse(JSON.stringify(historicalLegPress.variations)),
  defaultVariation:historicalLegPress.defaultVariation,
  coachingNotes:historicalLegPress.coachingNotes
 });
 const originals=[oct21V1521,oct28V1522,snapshotlessOct28V1522];
 const uploads=model.mergeWorkoutRecords(originals,[],null).uploads;
 originals.forEach(entry=>assert.deepEqual(uploads.find(upload=>upload.entryId===entry.id).payload,entry,`Firebase upload preserves the complete invented ${entry.id} document`));
 const remote=uploads.map((upload,index)=>({...upload,changedAt:`2026-10-${index===0?'21':'28'}T19:0${index}:00.000Z`}));
 const pulled=model.mergeWorkoutRecords([],remote,null).entries;
 originals.forEach(entry=>assert.deepEqual(pulled.find(candidate=>candidate.id===entry.id),entry,`Firebase round trips preserve the complete invented ${entry.id} document`));
 const pulledOct21=pulled.find(entry=>entry.id===oct21V1521.id);
 const pulledOct28=pulled.find(entry=>entry.id===oct28V1522.id);
 const pulledSnapshotless=pulled.find(entry=>entry.id===snapshotlessOct28V1522.id);
 assert.equal(pulledOct21.programVersion,'1.5.21');
 assert.equal(pulledOct21.exercises[1].variation,'Upright leg press');
 assert.equal(pulledOct21.exercises[1].variationId,'uprightLegPress');
 assert.equal(pulledOct21.exercises[1].load,'154');
 assert.equal(pulledOct28.programVersion,'1.5.22');
 assert.equal(pulledOct28.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress').targetLoad,160);
 assert.equal(pulledOct28.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress').targetLoadVariation,'Leg press');
 assert.equal(pulledOct28.prescriptionSnapshot.exercises.find(exercise=>exercise.id==='squatOrLegPress').variations.includes('Seated leg press'),false,'the saved v1.5.22 snapshot is not backfilled with the prospective seated branch');
 assert.equal(pulledOct28.exercises[0].load,'','the blank historical deadlift load survives Firebase unchanged');
 assert.equal(pulledOct28.exercises[1].variation,'Other leg press');
 assert.equal(pulledOct28.exercises[1].variationId,'otherLegPress');
 assert.equal(pulledOct28.exercises[1].load,'154');
 assert.equal(pulledSnapshotless.prescriptionSnapshot,undefined,'snapshotless v1.5.22 history stays snapshotless through Firebase');
 assert.equal(pulledSnapshotless.exercises[1].targetLoad,160,'snapshotless v1.5.22 history retains its saved target instead of inheriting 154');
 assert.equal(pulledSnapshotless.exercises[1].targetLoadVariation,'Leg press');
 assert.equal(pulledSnapshotless.exercises[1].variationId,'otherLegPress');
}

{
 const prescriptionSnapshot=freezeV1528Strength1Snapshot();
 const historicalPushups=prescriptionSnapshot.exercises.find(exercise=>exercise.id==='handReleasePushups');
 Object.assign(historicalPushups,{
  prescription:'Set 1: 17 continuous reps; Sets 2–5: 10 reps',
  prescribedReps:[17,10,10,10,10],
  targetRpe:'Set 1 ≤8; sets 2–5 6–7',
  coachingNotes:'Invented saved v1.5.21 fixed-first-set guidance.'
 });
 delete historicalPushups.diagnosticRepSets;
 Object.assign(prescriptionSnapshot.exercises.find(exercise=>exercise.id==='verticalPull'),{
  prescription:'Next smallest increment above 187 lb on the same seated machine (approximately 198 lb displayed if it uses 11-lb increments) for 3 × 8–10',
  variations:['Seated lat pulldown','Modified standing lat pulldown','Assisted pull-up','Band-assisted pull-up'],
  defaultVariation:'Seated lat pulldown',
  coachingNotes:'Invented saved v1.5.21 seated-machine guidance.'
 });
 const historical=workout('synthetic-oct26-v1521-strength1-cloud','2026-10-26T18:00:00.000Z',{
  date:'2026-10-26',
  dayKey:'strengthUpperAft',
  dayLabel:prescriptionSnapshot.label,
  sessionType:'primary',
  advancesPrimaryRotation:true,
  programId:currentProgram.id,
  programName:currentProgram.name,
  programVersion:'1.5.21',
  programEffectiveDate:'2026-10-18',
  activeRunStage:'',
  targetSessionRpe:prescriptionSnapshot.targetSessionRpe,
  duration:'61',
  sessionRpe:'7',
  painDuring:'0',
  notes:'Invented immutable October 26 v1.5.21 Firebase fixture.',
  prescriptionSnapshot,
  exercises:[
   {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'5',reps:'17, 10, 10, 10, 10',rpe:'7',completed:true,notes:'Invented fixed-target result.'},
   {exerciseId:'verticalPull',name:'Lat pulldown',type:'weighted',unit:'lb',variation:'Seated lat pulldown',variationId:'seatedLatPulldown',load:'110',sets:'3',reps:'8, 9, 10',rpe:'7',completed:true,notes:'Invented seated-machine result.'}
  ]
 });
 const upload=model.mergeWorkoutRecords([historical],[],null).uploads[0];
 assert.deepEqual(upload.payload,historical,'Firebase upload preserves the complete invented October 26 v1.5.21 document');
 const pulled=model.mergeWorkoutRecords([],[{...upload,changedAt:'2026-10-26T19:00:00.000Z'}],null).entries[0];
 assert.deepEqual(pulled,historical,'Firebase pull preserves the complete invented October 26 v1.5.21 document');
 const pulledById=Object.fromEntries(pulled.prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 assert.deepEqual(pulledById.handReleasePushups.prescribedReps,[17,10,10,10,10]);
 assert.equal(pulledById.handReleasePushups.diagnosticRepSets,undefined,'historical Firebase data does not acquire the later one-time diagnostic metadata');
 assert.equal(pulledById.verticalPull.defaultVariation,'Seated lat pulldown');
 assert.equal(pulledById.verticalPull.variations.includes('Machine lat pulldown'),false,'historical Firebase snapshots do not inherit the active machine branch');
 assert.equal(pulled.exercises.find(exercise=>exercise.exerciseId==='verticalPull').variationId,'seatedLatPulldown');
}

{
 const session=currentProgram.sessions.hrpuVolumeMicrodose;
 const prescriptionSnapshot={
  sessionKey:session.key,
  sessionType:session.sessionType,
  label:session.label,
  focus:session.focus,
  warmup:session.warmup,
  targetSessionRpe:session.targetSessionRpe,
  hardCapRpe:session.hardCapRpe,
  coachInstructions:session.coachInstructions,
  advancesPrimaryRotation:session.advancesPrimaryRotation,
  templateId:session.templateId,
  templateName:session.templateName,
  templateVersion:session.templateVersion,
  templateEffectiveDate:session.templateEffectiveDate,
  weeklySkillDoseGroupId:session.weeklySkillDoseGroupId,
  requiredExerciseIds:JSON.parse(JSON.stringify(session.requiredExerciseIds)),
  frequency:session.frequency,
  weeklyFrequency:session.weeklyFrequency,
  optional:session.optional,
  exercises:JSON.parse(JSON.stringify(session.exercises))
 };
 const entry=workout('synthetic-hrpu-volume-microdose-cloud','2026-10-28T18:00:00.000Z',{
  date:'2026-10-28',
  dayKey:'hrpuVolumeMicrodose',
  dayLabel:session.label,
  sessionType:'skill_microdose',
  advancesPrimaryRotation:false,
  programId:session.templateId,
  programName:session.templateName,
  programVersion:session.templateVersion,
  programEffectiveDate:session.templateEffectiveDate,
  templateId:session.templateId,
  templateName:session.templateName,
  templateVersion:session.templateVersion,
  templateEffectiveDate:session.templateEffectiveDate,
  weeklySkillDoseGroupId:session.weeklySkillDoseGroupId,
  weeklySkillDoseWeek:'2026-10-26',
  requiredExerciseIds:JSON.parse(JSON.stringify(session.requiredExerciseIds)),
  frequency:session.frequency,
  weeklyFrequency:session.weeklyFrequency,
  weeklyFrequencyOverride:false,
  weeklyFrequencyOverrideReason:'',
  activeRunStage:'',
  targetSessionRpe:session.targetSessionRpe,
  hardCapRpe:session.hardCapRpe,
  duration:'',
  sessionRpe:'4',
  painDuring:'0',
  notes:'Invented all-day HRPU volume fixture.',
  prescriptionSnapshot,
  exercises:[{
   exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'4',reps:'5, 5, 5, 5',rpe:'4',completed:true,
   exercisePain:{severity:1,location:'invented location',laterality:'bilateral',note:'Invented mild signal.',causedExerciseToStop:false},
   notes:'Invented test-standard sets spaced across the day.'
  }]
 });

 const upload=model.mergeWorkoutRecords([entry],[],null).uploads[0];
 assert.deepEqual(upload.payload,entry,'Firebase upload preserves the complete invented HRPU Volume Microdose document');
 const pulled=model.mergeWorkoutRecords([],[{...upload,changedAt:'2026-10-28T19:00:00.000Z'}],null).entries[0];
 assert.deepEqual(pulled,entry,'Firebase pull preserves the complete invented HRPU Volume Microdose document');
 assert.equal(pulled.templateId,'aft-hrpu-volume-microdose');
 assert.equal(pulled.templateName,'Optional HRPU Volume Microdose');
 assert.equal(pulled.templateVersion,'1.0');
 assert.equal(pulled.templateEffectiveDate,'2026-10-28');
 assert.equal(pulled.sessionType,'skill_microdose');
 assert.equal(pulled.advancesPrimaryRotation,false);
 assert.deepEqual(pulled.requiredExerciseIds,['handReleasePushups']);
 assert.equal(pulled.frequency,'once_per_monday_sunday_week');
 assert.equal(pulled.weeklyFrequency,1);
 assert.equal(pulled.hardCapRpe,5);
 assert.equal(pulled.weeklySkillDoseGroupId,'aft_pushup_plank_microdose');
 assert.deepEqual(pulled.prescriptionSnapshot.requiredExerciseIds,['handReleasePushups']);
 assert.equal(pulled.prescriptionSnapshot.weeklyFrequency,1);
 assert.equal(pulled.prescriptionSnapshot.hardCapRpe,5);
 assert.match(pulled.prescriptionSnapshot.coachInstructions,/required two-minute Strength 1 diagnostic was completed Nov(?:ember)? 2.*do not complete.*Nov(?:ember)? 2–8 diagnostic week.*no earlier than the week (?:beginning|of) Nov(?:ember)? 9.*normal delayed upper-body and systemic response/is);
 assert.match(pulled.prescriptionSnapshot.coachInstructions,/remains optional and coach-directed.*app records evidence only and never unlocks progression/is);
 assert.equal(pulled.prescriptionSnapshot.exercises[0].prescription,'4 × 5 across the day');
 assert.deepEqual(pulled.prescriptionSnapshot.exercises[0].prescribedReps,[5,5,5,5]);
 assert.equal(pulled.exercises[0].reps,'5, 5, 5, 5');
 assert.equal(pulled.exercises[0].prescribedReps,undefined,'exact targets remain in snapshot metadata without changing the completed-result shape');
 assert.deepEqual(pulled.exercises[0].exercisePain,entry.exercises[0].exercisePain);
 assert.equal(pulled.exercises[0].notes,'Invented test-standard sets spaced across the day.');
}

{
 const originalSession=currentProgram.sessions.skillMicrodose;
 const historicalSnapshot={
  sessionKey:'skillMicrodose',sessionType:'skill_microdose',label:'Optional AFT Skill Microdose',
  focus:'Invented saved low-fatigue HRPU and plank practice.',warmup:'Invented saved warm-up guidance.',targetSessionRpe:'3–4',
  advancesPrimaryRotation:false,templateId:'aft-skill-microdose',templateName:'AFT Skill Microdose',templateVersion:'1.0',
  templateEffectiveDate:'2026-08-06',weeklySkillDoseGroupId:'aft_pushup_plank_microdose',frequency:'once_per_monday_sunday_week',optional:true,
  exercises:JSON.parse(JSON.stringify(originalSession.exercises))
 };
 const snapshotBacked=workout('synthetic-original-skill-microdose-snapshot-cloud','2026-08-06T18:00:00.000Z',{
  date:'2026-08-06',dayKey:'skillMicrodose',dayLabel:'Optional AFT Skill Microdose',sessionType:'skill_microdose',advancesPrimaryRotation:false,
  programId:'aft-skill-microdose',programName:'AFT Skill Microdose',programVersion:'1.0',programEffectiveDate:'2026-08-06',
  templateId:'aft-skill-microdose',templateName:'AFT Skill Microdose',templateVersion:'1.0',templateEffectiveDate:'2026-08-06',
  weeklySkillDoseGroupId:'aft_pushup_plank_microdose',weeklySkillDoseWeek:'2026-08-03',activeRunStage:'',targetSessionRpe:'3–4',
  duration:'10',sessionRpe:'3',painDuring:'0',notes:'Invented original snapshot-backed microdose.',prescriptionSnapshot:historicalSnapshot,
  exercises:[
   {exerciseId:'handReleasePushups',name:'Hand-release push-ups',type:'body',sets:'3',reps:'4, 4, 4',rpe:'3',completed:true,notes:'Invented original HRPU result.'},
   {exerciseId:'plank',name:'Front plank',type:'timed',sets:'3',times:'20, 20, 20',rpe:'3',completed:true,notes:'Invented original plank result.'}
  ]
 });
 const snapshotless={
  id:'synthetic-original-skill-microdose-snapshotless-cloud',date:'2026-08-13',updatedAt:'2026-08-13T18:00:00.000Z',
  dayKey:'skillMicrodose',dayLabel:'Optional AFT Skill Microdose',sessionType:'skill_microdose',advancesPrimaryRotation:false,
  programId:'aft-skill-microdose',programName:'AFT Skill Microdose',programVersion:'1.0',programEffectiveDate:'2026-08-06',
  templateId:'aft-skill-microdose',templateName:'AFT Skill Microdose',templateVersion:'1.0',templateEffectiveDate:'2026-08-06',
  weeklySkillDoseGroupId:'aft_pushup_plank_microdose',weeklySkillDoseWeek:'2026-08-10',activeRunStage:'',targetSessionRpe:'3–4',
  duration:'9',sessionRpe:'3',painDuring:'0',notes:'Invented original snapshotless microdose.',
  exercises:[
   {exerciseId:'handReleasePushups',name:'Hand-release push-ups',prescription:'3 × 4',type:'body',sets:'3',reps:'4, 4, 4',rpe:'3',completed:true,notes:'Invented snapshotless HRPU result.'},
   {exerciseId:'plank',name:'Front plank',prescription:'3 × 20 sec',type:'timed',sets:'3',times:'20, 20, 20',rpe:'3',completed:true,notes:'Invented snapshotless plank result.'}
  ]
 };

 const originals=[snapshotBacked,snapshotless];
 const uploads=model.mergeWorkoutRecords(originals,[],null).uploads;
 originals.forEach(entry=>assert.deepEqual(uploads.find(upload=>upload.entryId===entry.id).payload,entry,'Firebase preserves each invented original AFT Skill Microdose upload'));
 const remote=uploads.map((upload,index)=>({...upload,changedAt:`2026-08-${index?'13':'06'}T19:00:00.000Z`}));
 const pulled=model.mergeWorkoutRecords([],remote,null).entries;
 originals.forEach(entry=>assert.deepEqual(pulled.find(candidate=>candidate.id===entry.id),entry,'Firebase preserves each invented original AFT Skill Microdose round trip'));

 const pulledSnapshot=pulled.find(entry=>entry.id===snapshotBacked.id);
 const pulledSnapshotless=pulled.find(entry=>entry.id===snapshotless.id);
 assert.equal(pulledSnapshot.templateId,'aft-skill-microdose');
 assert.equal(pulledSnapshot.prescriptionSnapshot.requiredExerciseIds,undefined,'historical snapshots are not backfilled with newly explicit required-exercise metadata');
 assert.deepEqual(pulledSnapshot.prescriptionSnapshot.exercises.map(exercise=>exercise.id),['handReleasePushups','plank','mobility']);
 assert.equal(pulledSnapshot.prescriptionSnapshot.exercises[0].prescription,'3 × 4');
 assert.equal(pulledSnapshot.prescriptionSnapshot.exercises[1].prescription,'3 × 20 sec');
 assert.equal(pulledSnapshotless.prescriptionSnapshot,undefined,'snapshotless original microdose history stays snapshotless');
 assert.equal(pulledSnapshotless.requiredExerciseIds,undefined,'snapshotless original microdose history is not assigned the new template metadata');
 assert.equal(pulledSnapshotless.templateId,'aft-skill-microdose');
 assert.deepEqual(pulledSnapshotless.exercises.map(exercise=>exercise.exerciseId),['handReleasePushups','plank']);
 assert.equal(pulledSnapshotless.exercises[0].prescription,'3 × 4');
 assert.equal(pulledSnapshotless.exercises.some(exercise=>exercise.exerciseId==='frontPlank'),false,'legacy plank identity is not relabeled during cloud persistence');
 assert.equal(pulledSnapshotless.dayKey,'skillMicrodose','original microdose history is not relabeled as the HRPU Volume Microdose');
}

{
 const oct4V1515Strength1=workout('synthetic-oct4-v1515-strength1','2026-10-04T18:00:00.000Z',{
  date:'2026-10-04',dayKey:'strengthUpperAft',dayLabel:'Strength 1 — Upper Body and AFT Calisthenics',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.15',programEffectiveDate:'2026-10-02',
  activeRunStage:'',targetSessionRpe:'6–7',duration:'66',sessionRpe:'7',painDuring:'0',sleepQuality:'Good',notes:'Invented October 4 v1.5.15 Strength 1 cloud fixture.',
  prescriptionSnapshot:JSON.parse(JSON.stringify(syntheticStrength1V1515Snapshot)),
  exercises:syntheticStrength1Results({overheadLoad:'25',overheadReps:'10, 10, 10',rowLoad:'110',rowReps:'10, 10, 10'})
 });
 const oct5V1516Strength1=workout('synthetic-oct5-v1516-strength1','2026-10-05T18:00:00.000Z',{
  date:'2026-10-05',dayKey:'strengthUpperAft',dayLabel:'Strength 1 — Upper Body and AFT Calisthenics',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.16',programEffectiveDate:'2026-10-05',
  activeRunStage:'',targetSessionRpe:'6–7',duration:'67',sessionRpe:'7',painDuring:'0',sleepQuality:'Good',notes:'Invented October 5 v1.5.16 Strength 1 cloud fixture.',
  prescriptionSnapshot:JSON.parse(JSON.stringify(syntheticStrength1V1516Snapshot)),
  exercises:syntheticStrength1Results({overheadLoad:'30',overheadReps:'8, 8, 8',rowLoad:'121',rowReps:'8, 8, 8'})
 });
 const oct7V1517Strength1=workout('synthetic-oct7-v1517-strength1','2026-10-07T18:00:00.000Z',{
  date:'2026-10-07',dayKey:'strengthUpperAft',dayLabel:'Strength 1 — Upper Body and AFT Calisthenics',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.17',programEffectiveDate:'2026-10-07',
  activeRunStage:'',targetSessionRpe:'6–7',duration:'65',sessionRpe:'7',painDuring:'0',sleepQuality:'Good',notes:'Invented October 7 v1.5.17 Strength 1 cloud fixture.',
  prescriptionSnapshot:JSON.parse(JSON.stringify(syntheticStrength1V1517Snapshot)),
  exercises:syntheticStrength1Results({overheadLoad:'30',overheadReps:'8, 8, 8',rowLoad:'121',rowReps:'8, 8, 8',pushupReps:'15, 10, 10, 10, 10',pushupRpe:'8'})
 });
 const oct13V1518Strength1=workout('synthetic-oct13-v1518-strength1','2026-10-13T18:00:00.000Z',{
  date:'2026-10-13',dayKey:'strengthUpperAft',dayLabel:'Strength 1 — Upper Body and AFT Calisthenics',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.18',programEffectiveDate:'2026-10-09',
  activeRunStage:'',targetSessionRpe:'6–7',duration:'61',sessionRpe:'6',painDuring:'0',sleepQuality:'Fair',notes:'Invented October 13 v1.5.18 Strength 1 cloud fixture; values are synthetic.',
  prescriptionSnapshot:JSON.parse(JSON.stringify(syntheticStrength1V1518Snapshot)),
  exercises:syntheticStrength1Results({overheadLoad:'30',overheadReps:'8, 8, 8',rowLoad:'121',rowReps:'8, 8, 8',pushupReps:'15, 10, 10, 10, 10',pushupRpe:'7',pulldownLoad:'187',pulldownReps:'8, 9, 8',pulldownRpe:'7'})
 });
 const oct14V1519Strength1=workout('synthetic-oct14-v1519-strength1','2026-10-14T18:00:00.000Z',{
  date:'2026-10-14',dayKey:'strengthUpperAft',dayLabel:'Strength 1 — Upper Body and AFT Calisthenics',sessionType:'primary',advancesPrimaryRotation:true,
  programId:'aft-foundation-block-1',programName:'AFT Foundation Block 1',programVersion:'1.5.19',programEffectiveDate:'2026-10-14',
  activeRunStage:'',targetSessionRpe:'6–7',duration:'62',sessionRpe:'7',painDuring:'0',sleepQuality:'Good',notes:'Invented October 14 v1.5.19 Strength 1 cloud fixture; values are synthetic.',
  prescriptionSnapshot:JSON.parse(JSON.stringify(syntheticStrength1V1519Snapshot)),
  exercises:syntheticStrength1Results({overheadLoad:'30',overheadReps:'8, 8, 8',rowLoad:'121',rowReps:'8, 8, 8',pushupReps:'17, 10, 10, 10, 10',pushupRpe:'8',pulldownLoad:'198',pulldownReps:'8, 8, 9',pulldownRpe:'7'})
 });
 const uploads=model.mergeWorkoutRecords([oct4V1515Strength1,oct5V1516Strength1,oct7V1517Strength1,oct13V1518Strength1,oct14V1519Strength1],[],null).uploads;
 assert.deepEqual(uploads.find(upload=>upload.entryId===oct4V1515Strength1.id).payload,oct4V1515Strength1,'Firebase upload preserves the complete invented October 4 v1.5.15 Strength 1 document');
 assert.deepEqual(uploads.find(upload=>upload.entryId===oct5V1516Strength1.id).payload,oct5V1516Strength1,'Firebase upload preserves the complete invented October 5 v1.5.16 Strength 1 document');
 assert.deepEqual(uploads.find(upload=>upload.entryId===oct7V1517Strength1.id).payload,oct7V1517Strength1,'Firebase upload preserves the complete invented October 7 v1.5.17 Strength 1 document');
 assert.deepEqual(uploads.find(upload=>upload.entryId===oct13V1518Strength1.id).payload,oct13V1518Strength1,'Firebase upload preserves the complete invented October 13 v1.5.18 Strength 1 document');
 assert.deepEqual(uploads.find(upload=>upload.entryId===oct14V1519Strength1.id).payload,oct14V1519Strength1,'Firebase upload preserves the complete invented October 14 v1.5.19 Strength 1 document');
 const remoteChangedAt={
  [oct4V1515Strength1.id]:'2026-10-04T19:00:00.000Z',
  [oct5V1516Strength1.id]:'2026-10-05T19:00:00.000Z',
  [oct7V1517Strength1.id]:'2026-10-07T19:00:00.000Z',
  [oct13V1518Strength1.id]:'2026-10-13T19:00:00.000Z',
  [oct14V1519Strength1.id]:'2026-10-14T19:00:00.000Z'
 };
 const remote=uploads.map(upload=>({...upload,changedAt:remoteChangedAt[upload.entryId]}));
 const pulled=model.mergeWorkoutRecords([],remote,null).entries;
 const historical=pulled.find(entry=>entry.id===oct4V1515Strength1.id);
 const current=pulled.find(entry=>entry.id===oct5V1516Strength1.id);
 const active=pulled.find(entry=>entry.id===oct7V1517Strength1.id);
 const oct13History=pulled.find(entry=>entry.id===oct13V1518Strength1.id);
 const prospective=pulled.find(entry=>entry.id===oct14V1519Strength1.id);
 assert.deepEqual(historical,oct4V1515Strength1,'Firebase round trips preserve the immutable October 4 v1.5.15 Strength 1 snapshot and every invented result');
 assert.deepEqual(current,oct5V1516Strength1,'Firebase round trips preserve the complete current v1.5.16 Strength 1 snapshot and every invented result');
 assert.deepEqual(active,oct7V1517Strength1,'Firebase round trips preserve the complete active v1.5.17 Strength 1 snapshot, per-set repetition metadata, and every invented result');
 assert.deepEqual(oct13History,oct13V1518Strength1,'Firebase round trips preserve the immutable October 13 v1.5.18 Strength 1 snapshot and every invented result');
 assert.deepEqual(prospective,oct14V1519Strength1,'Firebase round trips preserve the complete v1.5.19 Strength 1 snapshot, per-set repetition metadata, and every invented result');

 const historicalById=Object.fromEntries(historical.prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 const currentById=Object.fromEntries(current.prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 const activeById=Object.fromEntries(active.prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 const oct13ById=Object.fromEntries(oct13History.prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 const prospectiveById=Object.fromEntries(prospective.prescriptionSnapshot.exercises.map(exercise=>[exercise.id,exercise]));
 const exerciseOrder=['handReleasePushups','verticalPull','overheadPress','chestSupportedRow','lateralRaise','chestFly','trunkStability','preacherCurl','tricepsPressdown'];
 assert.deepEqual(historical.prescriptionSnapshot.exercises.map(exercise=>exercise.id),exerciseOrder,'the October 4 fixture contains the complete Strength 1 prescription in stable order');
 assert.deepEqual(current.prescriptionSnapshot.exercises.map(exercise=>exercise.id),exerciseOrder,'the current v1.5.16 fixture preserves every Strength 1 stable exercise ID and order');
 assert.deepEqual(active.prescriptionSnapshot.exercises.map(exercise=>exercise.id),exerciseOrder,'the active v1.5.17 fixture preserves every Strength 1 stable exercise ID and order');
 assert.deepEqual(oct13History.prescriptionSnapshot.exercises.map(exercise=>exercise.id),exerciseOrder,'the immutable October 13 v1.5.18 fixture preserves every Strength 1 stable exercise ID and order');
 assert.deepEqual(prospective.prescriptionSnapshot.exercises.map(exercise=>exercise.id),exerciseOrder,'the v1.5.19 fixture preserves every Strength 1 stable exercise ID and order');

 assert.equal(historicalById.overheadPress.prescription,'25 lb per hand for 3 × 10');
 assert.equal(historicalById.overheadPress.targetLoad,25);
 assert.equal(historicalById.overheadPress.targetLoadVariation,'Seated dumbbell press');
 assert.equal(historicalById.chestSupportedRow.prescription,'110 lb displayed on the same confirmed machine/setup for 3 × 10');
 assert.equal(historicalById.chestSupportedRow.targetLoad,undefined,'October 4 history retains setup-specific row guidance without a universal target load');
 assert.equal(historical.exercises.find(exercise=>exercise.exerciseId==='overheadPress').load,'25','the invented October 4 overhead-press load remains unchanged');
 assert.equal(historical.exercises.find(exercise=>exercise.exerciseId==='overheadPress').reps,'10, 10, 10','the invented October 4 overhead-press repetitions remain unchanged');
 assert.equal(historical.exercises.find(exercise=>exercise.exerciseId==='chestSupportedRow').load,'110','the invented October 4 machine-row load remains unchanged');
 assert.equal(historical.exercises.find(exercise=>exercise.exerciseId==='chestSupportedRow').reps,'10, 10, 10','the invented October 4 machine-row repetitions remain unchanged');

 assert.equal(currentById.overheadPress.prescription,'30 lb per hand for 3 × 8');
 assert.equal(currentById.overheadPress.targetLoad,30);
 assert.equal(currentById.overheadPress.targetLoadVariation,'Seated dumbbell press');
 assert.match(currentById.overheadPress.coachingNotes,/AFT-priority first movement.*controlled, technically clean, submaximal.*no.*make-up repetitions.*grind.*failure.*hold 30 lb per hand for confirmation/i);
 assert.match(currentById.chestSupportedRow.prescription,/next smallest comparable increment above 110 lb.*approximately 121 lb.*3 × 8–10/i);
 assert.equal(currentById.chestSupportedRow.targetLoad,undefined,'the current setup-specific machine-row cue does not become a universal target load in cloud storage');
 assert.match(currentById.chestSupportedRow.coachingNotes,/same confirmed machine and setup.*not a transferable load.*hold the new increment for confirmation/i);
 assert.equal(current.exercises.find(exercise=>exercise.exerciseId==='overheadPress').load,'30');
 assert.equal(current.exercises.find(exercise=>exercise.exerciseId==='overheadPress').reps,'8, 8, 8');
 assert.equal(current.exercises.find(exercise=>exercise.exerciseId==='chestSupportedRow').load,'121');
 assert.equal(current.exercises.find(exercise=>exercise.exerciseId==='chestSupportedRow').reps,'8, 8, 8');

 assert.equal(activeById.handReleasePushups.type,'body');
 assert.equal(activeById.handReleasePushups.sets,5);
 assert.equal(activeById.handReleasePushups.prescription,'Set 1: 15 continuous reps; Sets 2–5: 10 reps');
 assert.deepEqual(activeById.handReleasePushups.prescribedReps,[15,10,10,10,10]);
 assert.equal(activeById.handReleasePushups.targetRpe,'Set 1 ≤8; sets 2–5 6–7');
 assert.match(activeById.handReleasePushups.coachingNotes,/controlled test-standard repetitions.*without an in-set rest.*stop at 15.*rest 3 minutes.*90–120 seconds.*no.*maximal set.*extra repetitions.*skill microdose.*progression applies only to set 1.*coach-directed/i);
 const activePushups=active.exercises.find(exercise=>exercise.exerciseId==='handReleasePushups');
 assert.equal(activePushups.reps,'15, 10, 10, 10, 10');
 assert.equal(activePushups.rpe,'8');
 assert.equal(activePushups.prescribedReps,undefined,'per-set targets remain snapshot metadata and do not change the completed-result shape');
 assert.equal(currentById.handReleasePushups.prescribedReps,undefined,'v1.5.16 history is not backfilled with v1.5.17 per-set metadata');
 assert.equal(historicalById.handReleasePushups.prescribedReps,undefined,'October 4 v1.5.15 history is not backfilled with v1.5.17 per-set metadata');

 assert.deepEqual(oct13History.prescriptionSnapshot,active.prescriptionSnapshot,'Strength 1 remains unchanged from v1.5.17 through the immutable invented October 13 v1.5.18 snapshot');
 assert.equal(oct13ById.handReleasePushups.type,'body');
 assert.equal(oct13ById.handReleasePushups.sets,5);
 assert.equal(oct13ById.handReleasePushups.prescription,'Set 1: 15 continuous reps; Sets 2–5: 10 reps');
 assert.deepEqual(oct13ById.handReleasePushups.prescribedReps,[15,10,10,10,10]);
 assert.equal(oct13ById.handReleasePushups.targetRpe,'Set 1 ≤8; sets 2–5 6–7');
 assert.match(oct13ById.handReleasePushups.coachingNotes,/without an in-set rest.*stop at 15.*rest 3 minutes.*90–120 seconds.*progression applies only to set 1.*coach-directed/i);
 assert.match(oct13ById.verticalPull.prescription,/next smallest increment above 176 lb.*approximately 187 lb.*3 × 8–10/i);
 assert.equal(oct13ById.verticalPull.sets,3);
 assert.equal(oct13ById.verticalPull.targetRpe,'6–8');
 assert.equal(oct13ById.verticalPull.targetLoad,undefined,'the immutable v1.5.18 same-machine pulldown cue does not become a universal target load');
 assert.deepEqual(oct13ById.verticalPull.variations,['Seated lat pulldown','Modified standing lat pulldown','Assisted pull-up','Band-assisted pull-up']);
 assert.equal(oct13ById.verticalPull.defaultVariation,'Seated lat pulldown');
 const oct13Pushups=oct13History.exercises.find(exercise=>exercise.exerciseId==='handReleasePushups');
 const oct13Pulldown=oct13History.exercises.find(exercise=>exercise.exerciseId==='verticalPull');
 assert.equal(oct13Pushups.reps,'15, 10, 10, 10, 10','the deliberately invented October 13 push-up result remains unchanged');
 assert.equal(oct13Pushups.prescribedReps,undefined,'v1.5.18 per-set targets remain snapshot metadata and do not alter the result shape');
 assert.equal(oct13Pulldown.load,'187','the deliberately invented October 13 same-machine pulldown load remains unchanged');
 assert.equal(oct13Pulldown.reps,'8, 9, 8','the deliberately invented October 13 pulldown repetitions remain unchanged');

 assert.equal(prospectiveById.handReleasePushups.type,'body');
 assert.equal(prospectiveById.handReleasePushups.sets,5);
 assert.equal(prospectiveById.handReleasePushups.prescription,'Set 1: 17 continuous reps; Sets 2–5: 10 reps');
 assert.deepEqual(prospectiveById.handReleasePushups.prescribedReps,[17,10,10,10,10]);
 assert.equal(prospectiveById.handReleasePushups.targetRpe,'Set 1 ≤8; sets 2–5 6–7');
 assert.match(prospectiveById.handReleasePushups.coachingNotes,/controlled, test-standard repetitions.*without an in-set rest.*stop at 17.*rest 3 minutes.*90–120 seconds.*no.*maximal set.*extra repetitions.*skill microdose.*only to set 1.*coach-directed/i);
 assert.match(prospectiveById.verticalPull.prescription,/next smallest increment above 187 lb.*approximately 198 lb.*3 × 8–10/i);
 assert.equal(prospectiveById.verticalPull.sets,3);
 assert.equal(prospectiveById.verticalPull.targetRpe,'6–8');
 assert.equal(prospectiveById.verticalPull.targetLoad,undefined,'the v1.5.19 same-machine pulldown cue remains setup guidance rather than a universal target load');
 assert.deepEqual(prospectiveById.verticalPull.variations,oct13ById.verticalPull.variations,'v1.5.19 preserves seated and modified-standing pulldown variation identities');
 assert.equal(prospectiveById.verticalPull.defaultVariation,'Seated lat pulldown');
 assert.match(prospectiveById.verticalPull.coachingNotes,/same seated machine and setup.*198 lb.*not a universal load.*cap every set at 10.*hold the new increment for confirmation/i);
 const prospectivePushups=prospective.exercises.find(exercise=>exercise.exerciseId==='handReleasePushups');
 const prospectivePulldown=prospective.exercises.find(exercise=>exercise.exerciseId==='verticalPull');
 assert.equal(prospectivePushups.reps,'17, 10, 10, 10, 10');
 assert.equal(prospectivePushups.prescribedReps,undefined,'v1.5.19 per-set targets remain snapshot metadata and preserve the existing completed-result shape');
 assert.equal(prospectivePulldown.load,'198');
 assert.equal(prospectivePulldown.reps,'8, 8, 9');

 for(const exerciseId of exerciseOrder.filter(exerciseId=>!['overheadPress','chestSupportedRow'].includes(exerciseId))){
  assert.deepEqual(currentById[exerciseId],historicalById[exerciseId],`${exerciseId} remains unchanged between the invented v1.5.15 and v1.5.16 Strength 1 snapshots`);
  assert.deepEqual(current.exercises.find(exercise=>exercise.exerciseId===exerciseId),historical.exercises.find(exercise=>exercise.exerciseId===exerciseId),`${exerciseId} keeps its complete invented result across the paired Strength 1 fixtures`);
 }
 for(const exerciseId of exerciseOrder.filter(exerciseId=>exerciseId!=='handReleasePushups')){
  assert.deepEqual(activeById[exerciseId],currentById[exerciseId],`${exerciseId} remains unchanged between the invented v1.5.16 and v1.5.17 Strength 1 snapshots`);
  assert.deepEqual(active.exercises.find(exercise=>exercise.exerciseId===exerciseId),current.exercises.find(exercise=>exercise.exerciseId===exerciseId),`${exerciseId} keeps its complete invented result across the v1.5.16 and v1.5.17 Strength 1 fixtures`);
 }
 for(const exerciseId of exerciseOrder.filter(exerciseId=>!['handReleasePushups','verticalPull'].includes(exerciseId))){
  assert.deepEqual(prospectiveById[exerciseId],oct13ById[exerciseId],`${exerciseId} remains unchanged between the invented v1.5.18 and v1.5.19 Strength 1 snapshots`);
  assert.deepEqual(prospective.exercises.find(exercise=>exercise.exerciseId===exerciseId),oct13History.exercises.find(exercise=>exercise.exerciseId===exerciseId),`${exerciseId} keeps its complete invented result across the paired v1.5.18 and v1.5.19 Strength 1 fixtures`);
 }
 assert.equal(historical.programVersion,'1.5.15');
 assert.equal(current.programVersion,'1.5.16');
 assert.equal(active.programVersion,'1.5.17');
 assert.equal(oct13History.programVersion,'1.5.18');
 assert.equal(oct13History.programEffectiveDate,'2026-10-09');
 assert.equal(prospective.programVersion,'1.5.19');
 assert.equal(prospective.programEffectiveDate,'2026-10-14');
 assert.equal(historical.activeRunStage,'');
 assert.equal(current.activeRunStage,'');
 assert.equal(active.activeRunStage,'');
 assert.equal(oct13History.activeRunStage,'');
 assert.equal(prospective.activeRunStage,'');
}

{
 const legacyDays=['day1','day2','day3','day4'].map((dayKey,index)=>workout(`synthetic-legacy-${dayKey}`,`2000-02-0${index+1}T12:00:00.000Z`,{
  date:`2000-02-0${index+1}`,dayKey,dayLabel:`Synthetic ${dayKey}`,sessionType:'primary',advancesPrimaryRotation:true,programVersion:'1.5.7',
  prescriptionSnapshot:{sessionKey:dayKey,sessionType:'primary',label:`Synthetic ${dayKey}`,advancesPrimaryRotation:true,exercises:[{id:`exercise-${index+1}`,prescription:'Invented prescription'}]},
  exercises:[{exerciseId:`exercise-${index+1}`,completed:true,notes:'Invented legacy result.'}]
 }));
 const uploads=model.mergeWorkoutRecords(legacyDays,[],null).uploads;
 const remote=uploads.map((upload,index)=>({...upload,changedAt:`2000-02-0${index+1}T13:00:00.000Z`}));
 const pulled=model.mergeWorkoutRecords([],remote,null).entries;
 assert.equal(JSON.stringify(pulled.map(entry=>entry.dayKey).sort()),JSON.stringify(['day1','day2','day3','day4']),'Firebase retains representative legacy Day 1–Day 4 keys');
 legacyDays.forEach(entry=>assert.deepEqual(pulled.find(candidate=>candidate.id===entry.id),entry,'Firebase preserves each representative legacy workout document'));
}

{
 const local=[workout('shared','2026-08-17T10:00:00.000Z',{notes:'device'})];
 const state=model.ensureStateForEntries(local,null);
 const remote=[{
  entryId:'shared',changedAt:'2026-08-17T12:00:00.000Z',deleted:false,
  payload:workout('shared','2026-08-17T11:00:00.000Z',{notes:'newer cloud copy'})
 }];
 const result=model.mergeWorkoutRecords(local,remote,state);
 assert.equal(result.entries[0].notes,'newer cloud copy');
 assert.equal(result.uploads.length,0);
 assert.equal(result.pulledCount,1);
}

{
 const prior=[workout('updated','2026-08-17T10:00:00.000Z',{notes:'old'})];
 const current=[workout('updated','2026-08-17T11:00:00.000Z',{notes:'new device copy'})];
 const changed=model.recordLocalChanges(prior,current,null,'2026-08-17T12:00:00.000Z');
 const remote=[{entryId:'updated',changedAt:'2026-08-17T10:30:00.000Z',deleted:false,payload:prior[0]}];
 const result=model.mergeWorkoutRecords(current,remote,changed.state);
 assert.equal(result.entries[0].notes,'new device copy');
 assert.equal(result.uploads.length,1,'a newer local edit is queued for upload');
}

{
 const deleted=model.recordLocalChanges(
  [workout('deleted-local','2026-08-17T10:00:00.000Z')],
  [],
  null,
  '2026-08-17T12:00:00.000Z'
 );
 const remote=[{
  entryId:'deleted-local',changedAt:'2026-08-17T11:00:00.000Z',deleted:false,
  payload:workout('deleted-local','2026-08-17T10:00:00.000Z')
 }];
 const result=model.mergeWorkoutRecords([],remote,deleted.state);
 assert.equal(result.entries.length,0,'a newer local deletion cannot be resurrected by an older cloud copy');
 assert.equal(result.uploads[0].deleted,true,'the deletion is uploaded as a tombstone');
}

{
 const local=[workout('deleted-remote','2026-08-17T10:00:00.000Z')];
 const state=model.ensureStateForEntries(local,null);
 const remote=[{entryId:'deleted-remote',changedAt:'2026-08-17T12:00:00.000Z',deleted:true,payload:null}];
 const result=model.mergeWorkoutRecords(local,remote,state);
 assert.equal(result.entries.length,0,'a newer cloud tombstone removes the device copy');
 assert.equal(result.deletedCount,1);
}

{
 const prior=[workout('keep','2026-08-17T10:00:00.000Z'),workout('remove','2026-08-17T10:00:00.000Z')];
 const changed=model.recordLocalChanges(prior,[prior[0]],null,'2026-08-17T12:00:00.000Z');
 assert.equal(JSON.stringify(changed.changedIds),JSON.stringify(['remove']));
 assert.equal(changed.state.records.remove.deleted,true);
 assert.equal(changed.state.records.keep.deleted,false);
}

{
 const local=[workout('valid-local','2026-08-17T10:00:00.000Z')];
 const invalidRemote=[{entryId:'broken',changedAt:'2026-08-17T12:00:00.000Z',deleted:false,payload:null}];
 const result=model.mergeWorkoutRecords(local,invalidRemote,null);
 assert.equal(result.entries.length,1,'malformed cloud records do not displace valid local history');
 assert.equal(result.entries[0].id,'valid-local');
}

console.log('Cloud sync model tests passed.');

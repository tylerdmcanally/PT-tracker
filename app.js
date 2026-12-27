const PROGRAM=window.AFT_PROGRAM_CONFIG;
const RUN_STAGES=PROGRAM.runStages;
const SESSIONS=PROGRAM.sessions;
const LEGACY_SESSIONS=PROGRAM.legacySessions||{};
const ALL_SESSIONS={...LEGACY_SESSIONS,...SESSIONS};
const ROTATION=PROGRAM.rotation;
const RETIRED_ROTATION_ANCHORS={
 runStageA:'strengthUpperAft',
 aerobicBase:'strengthHeavyCarry',
 runStageB:'strengthLowerSdc'
};
const CIRCUIT_TEMPLATES=PROGRAM.circuitTemplates||{};

const KEY='aftWorkoutEntries.v1';
const DRAFT_KEY='aftWorkoutDraft.v1';
const SNAPSHOT_KEY='aftWorkoutSnapshots.v1';
const TIMER_KEY='aftSessionTimer.v1';
const RUN_TIMER_CUE_KEY='aftRunTimerCue.v1';
const BACKUP_META_KEY='aftBackupMeta.v1';
const DATA_VERSION_KEY='aftDataVersion.v1';
const CLOUD_STATE_KEY='aftCloudSyncState.v1';
const DATA_VERSION=11;
const MAX_SNAPSHOTS=5;
const WEEKLY_SKILL_DOSE_GROUP_ID='aft_pushup_plank_microdose';
const HRPU_VOLUME_TEMPLATE_ID='aft-hrpu-volume-microdose';
const PLATE_CALCULATOR_DENOMINATIONS=[45,35,25,10,5,2.5];
const PLATE_ONLY_VARIATIONS=new Set(['Leg press','Plate-loaded leg press']);
const PLATE_ONLY_VARIATION_IDS=new Set(['unspecifiedLegPress','plateLoadedLegPress']);
const LEG_PRESS_VARIATION_IDS=new Set([
 'seatedLegPress','unspecifiedLegPress','lyingLegPress','uprightLegPress',
 'plateLoadedLegPress','selectorizedLegPress','otherLegPress'
]);
const LEG_CURL_VARIATION_IDS=new Set([
 'seatedLegCurl','otherSeatedLegCurl','lyingLegCurl','standingLegCurl'
]);
const ASSISTED_DIP_VARIATION_IDS=new Set(['assistedChestDip','otherAssistedDipMachine']);

const EXERCISE_NAME_IDS={
 'Deadlift':'deadlift','Trap-bar deadlift':'deadlift',
 'Squat or leg press':'squatOrLegPress','Goblet squat or leg press':'squatOrLegPress','Leg press':'squatOrLegPress',
 'Horizontal press':'horizontalPress','Dumbbell bench press':'horizontalPress',
 'Seated row':'seatedRow','Seated cable row':'seatedRow',
 'Loaded carry or hold':'loadedCarry','Farmer carry':'loadedCarry',
 'Plank':'plank','Front plank':'plank',
 'Run / walk intervals':'runWalkIntervals','Walk / run intervals':'runWalkIntervals',
 'Dumbbell curls':'dumbbellCurl','Cable triceps pressdowns':'tricepsPressdown','Cable triceps pressdown':'tricepsPressdown',
 'Preacher curl':'preacherCurl','Hammer curl':'hammerCurl','Cable fly / pec deck':'chestFly','Chest fly':'chestFly',
 'Machine chest press':'machineChestPress','Seated leg curl':'seatedLegCurl','Assisted chest dip':'assistedDip',
 'Overhead cable triceps extension':'overheadTricepsExtension',
 'Hand-release push-ups':'handReleasePushups',
 'Vertical pull':'verticalPull','Lat pulldown or assisted pull-up':'verticalPull','Lat pulldown':'verticalPull',
 'Overhead press':'overheadPress','Dumbbell overhead press':'overheadPress','Seated dumbbell overhead press':'overheadPress',
 'Dumbbell lateral raises':'lateralRaise','Lateral raises':'lateralRaise',
 'Chest-supported row':'chestSupportedRow','Chest-supported or machine row':'chestSupportedRow',
 'Lunge pattern':'lungePattern','Walking lunges':'lungePattern',
 'Trunk stability':'trunkStability','Dead bug or Pallof press':'trunkStability',
 'Easy cardio':'easyCardio',
 'Squat pattern':'squatPattern','Goblet squat, front squat, hack squat, or leg press':'squatPattern','Goblet squat':'squatPattern',
 'Romanian deadlift':'romanianDeadlift',
 'Incline press':'inclinePress','Incline dumbbell press':'inclinePress',
 'One-arm row':'oneArmRow','One-arm dumbbell row':'oneArmRow',
 'Single-leg strength':'singleLegStrength','Split squat or step-up':'singleLegStrength','Split squat':'singleLegStrength',
 'Side plank':'sidePlank','Gym conditioning circuit':'gymConditioningCircuit',
 'Lateral step-ups':'lateralStepUps','Hard cardio':'hardCardio','Rest':'circuitRest',
 'Backward sled drag':'backwardSledDrag','Forward sled push':'forwardSledPush',
 'Primary run':'primaryRun','Mobility':'mobility',
 'Easy stationary bike or walk':'recoveryCardio','Gentle mobility':'recoveryMobility',
 'Return-to-exercise check':'illnessReturnCheck'
};

const EXERCISE_ID_ALIASES={
 trapBarDeadlift:'deadlift',legPress:'squatOrLegPress',seatedCableRow:'seatedRow',farmerCarry:'loadedCarry',
 frontPlank:'plank',cableTricepsPressdown:'tricepsPressdown',primaryRun:'runWalkIntervals'
};

const VARIATION_ID_BY_LABEL={
 'Trap / hex bar':'trapBar','Conventional barbell':'conventionalBarbell','Sumo barbell':'sumoBarbell','Dumbbells':'dumbbells',
 'Seated leg press':'seatedLegPress','Leg press':'unspecifiedLegPress','Lying leg press':'lyingLegPress','Upright leg press':'uprightLegPress',
 'Plate-loaded leg press':'plateLoadedLegPress','Selectorized leg press':'selectorizedLegPress','Other leg press':'otherLegPress',
 'Dumbbell bench press':'dumbbellBenchPress','Barbell bench press':'barbellBenchPress','Chest-press machine':'machineChestPress',
 'Lat pulldown':'latPulldown','Machine lat pulldown':'machineLatPulldown','Seated lat pulldown':'seatedLatPulldown','Modified standing lat pulldown':'modifiedStandingLatPulldown',
 'Assisted pull-up':'assistedPullup','Band-assisted pull-up':'assistedPullup',
 'Seated cable row':'seatedCableRow','Chest-supported machine row':'machineRow','Chest-supported dumbbell row':'chestSupportedDumbbellRow',
 'Dumbbell row':'chestSupportedDumbbellRow','Machine row':'machineRow','T-bar row':'tBarRow',
 'Farmer carry':'farmerCarry','Heavy static hold':'heavyStaticHold','Suitcase carry':'suitcaseCarry',
 'Dumbbell lateral raise':'dumbbellLateralRaise','Machine lateral raise':'machineLateralRaise',
 'Cable lateral raise':'cableLateralRaise','Cuffed-cable lateral raise':'cuffedCableLateralRaise',
 'Machine preacher curl':'machinePreacherCurl','EZ-bar preacher curl':'ezBarPreacherCurl',
 'Dumbbell preacher curl':'dumbbellPreacherCurl','Cable preacher curl':'cablePreacherCurl',
 'Cable chest fly':'cableChestFly','Pec deck / machine fly':'pecDeckMachineFly',
 'Seated leg curl':'seatedLegCurl','Other seated leg-curl machine':'otherSeatedLegCurl',
 'Lying leg curl':'lyingLegCurl','Standing leg curl':'standingLegCurl',
 'Assisted chest dip':'assistedChestDip','Other assisted-dip machine':'otherAssistedDipMachine',
 'Dumbbell hammer curl':'dumbbellHammerCurl','Rope cable hammer curl':'ropeCableHammerCurl',
 'Rope overhead cable extension':'ropeOverheadCableExtension','Single-arm overhead cable extension':'singleArmOverheadCableExtension',
 'Other equivalent cable variation':'otherOverheadCableExtension'
};
const PULLDOWN_VARIATION_IDS=new Set([
 'latPulldown','machineLatPulldown','seatedLatPulldown','modifiedStandingLatPulldown','assistedPullup'
]);

let entries=[];
let editing=null;
let activeSessionDefinition=null;
let activeProgramContext=null;
let activeSavedExercises=[];
let activeWorkoutDate='';
let activeWeeklyOverride=false;
let installPrompt=null;
let runTimerState=null;
let runTimerTick=null;
let runTimerWakeLock=null;
let runTimerAudioContext=null;
let runTimerAlertTimeout=null;
let runTimerSpeechTimeout=null;
let sessionTimerState={elapsedMs:0,running:false,startedAt:null};
let sessionTimerTick=null;
let draftTimer=null;
let suppressDraft=false;
let cloudUser=null;
let cloudSyncTimer=null;
let cloudSyncInFlight=false;
let cloudSyncPending=false;
let expandAllExercises=false;
let exportDatesEdited=false;
let reportFormat='summary';

const $=id=>document.getElementById(id);
const clone=value=>JSON.parse(JSON.stringify(value));
const esc=value=>String(value??'').replace(/[&<>"']/g,character=>({
 '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'
}[character]));
const attr=value=>esc(value).replaceAll('\n',' ');

if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',init);

function init(){
 ensureMigrationSnapshot();
 entries=loadEntries();
 persistKnownHistoricalCorrections();
 populateSessionSelect();
 bind();
 const draft=loadDraft();
 if(draft?.item){
  editing=draft.editingId&&entries.some(entry=>entry.id===draft.editingId)?draft.editingId:null;
  renderWorkout(draft.item);
  restoreSessionTimer();
  toast(`Recovered autosaved workout from ${timeFmt(draft.savedAt)}`);
 }else{
  newWorkout(false);
 }
 renderHistory();
 renderProgress();
 updatePreview();
 renderStorageStatus();
 initCloudBackup();
 registerServiceWorker();
}

function populateSessionSelect(){
 const options=keys=>keys.map(key=>{
  const session=SESSIONS[key];
  const suffix=session.optional&&!/^optional\b/i.test(session.label)?' — Optional':'';
  return `<option value="${attr(key)}">${esc(session.label+suffix)}</option>`;
 }).join('');
 const alternatives=Object.keys(SESSIONS).filter(key=>SESSIONS[key].coachDirectedAlternative);
 $('daySelect').innerHTML=`<optgroup label="Primary rotation">${options(ROTATION)}</optgroup>${alternatives.length?`<optgroup label="Coach-directed alternatives">${options(alternatives)}</optgroup>`:''}<optgroup label="Optional sessions">${options(['recovery','skillMicrodose','hrpuVolumeMicrodose'])}</optgroup>`;
}

function bind(){
 $('daySelect').onchange=event=>{
  const previousKey=activeSessionDefinition?.key||ROTATION[0];
  if(!confirmDiscardCurrentWorkout('switch workout days')){
   event.target.value=previousKey;
   return;
  }
  editing=null;
  clearDraft();
  resetSessionTimer();
  renderWorkout();
  scheduleDraft();
 };
 document.querySelectorAll('.tab').forEach(button=>button.onclick=()=>tab(button.dataset.tab));
 $('workoutForm').onsubmit=saveWorkout;
 $('workoutForm').addEventListener('invalid',revealInvalidWorkoutControl,true);
 $('workoutForm').oninput=event=>{
  if(event.target.id==='painDuring')updatePainVisibility();
  if(['bodyWeight','preSoreness','readiness','sleepQuality'].includes(event.target.id))updatePreWorkoutSummary();
  updateMicrodoseCaution();
  refreshAdherenceForEvent(event.target);
  refreshExerciseCardSummaryForEvent(event.target);
  refreshExerciseExtraForEvent(event.target);
  scheduleDraft();
 };
 $('workoutForm').onchange=event=>{
  if(['bodyWeight','preSoreness','readiness','sleepQuality'].includes(event.target.id))updatePreWorkoutSummary();
  updateMicrodoseCaution();
  refreshAdherenceForEvent(event.target);
  refreshExerciseCardSummaryForEvent(event.target);
  refreshExerciseExtraForEvent(event.target);
  scheduleDraft();
 };
 $('sessionDate').onchange=()=>{
  activeWorkoutDate=$('sessionDate').value||today();
  if(!editing)activeWeeklyOverride=false;
  refreshWeeklySkillDoseUi();
  scheduleDraft();
 };
 $('newWorkoutButton').onclick=()=>newWorkout();
 $('reloadUpdateButton').onclick=()=>{
  saveDraftNow();
  location.reload();
 };
 $('deleteAllButton').onclick=deleteAll;
 document.querySelectorAll('[data-report-format]').forEach(button=>{
  button.onclick=()=>{
   reportFormat=button.dataset.reportFormat;
   updatePreview();
  };
 });
 $('reportSession').onchange=updatePreview;
 $('copyMarkdownButton').onclick=copyMd;
 $('downloadMarkdownButton').onclick=()=>{
  const report=updatePreview();
  if(!report)return;
  if(reportFormat==='full')download(report,`aft-training-update-${today()}.md`,'text/markdown');
  else{
   const workoutDate=reportFormat==='whoop'?entries.find(entry=>entry.id===$('reportSession').value)?.date:'';
   download(report,`aft-${reportFormat}-${workoutDate||$('exportFrom').value||today()}.txt`,'text/plain');
  }
 };
 $('downloadJsonButton').onclick=exportJson;
 $('downloadCsvButton').onclick=exportCsv;
 $('importJsonInput').onchange=importJson;
 const updateExportRange=()=>{
  exportDatesEdited=true;
  $('reportSession').value='';
  updatePreview();
 };
 $('exportFrom').onchange=updateExportRange;
 $('exportTo').onchange=updateExportRange;
 $('restoreSnapshotButton').onclick=restoreLatestSnapshot;
 $('protectStorageButton').onclick=requestStorageProtection;
 $('cloudSignInButton').onclick=signInCloudBackup;
 $('cloudSyncButton').onclick=()=>syncCloudBackup({notify:true});
 $('cloudSignOutButton').onclick=signOutCloudBackup;
 $('startSessionTimerButton').onclick=startSessionTimer;
 $('pauseSessionTimerButton').onclick=pauseSessionTimer;
 $('finishSessionTimerButton').onclick=finishAndSaveSession;
 $('nextExerciseButton').onclick=scrollToNextExercise;
 $('stickyNextExerciseButton').onclick=scrollToNextExercise;
 $('expandAllExercisesButton').onclick=toggleAllExercises;
 $('historyFilter').onchange=renderHistory;
 window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();
  installPrompt=event;
  $('installButton').classList.remove('hidden');
 });
 $('installButton').onclick=async()=>{
  if(!installPrompt)return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt=null;
  $('installButton').classList.add('hidden');
 };
 document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='visible'&&runTimerState?.running)requestRunTimerWakeLock();
  if(document.visibilityState==='visible'&&$('exportTab').classList.contains('active'))updatePreview();
  if(document.visibilityState==='hidden'){
   saveDraftNow();
   persistSessionTimer();
  }
 });
 window.addEventListener('pagehide',()=>{
  saveDraftNow();
  persistSessionTimer();
 });
 window.addEventListener('online',()=>scheduleCloudBackup(100));
}

function registerServiceWorker(){
 if(!('serviceWorker' in navigator))return;
 const hadController=Boolean(navigator.serviceWorker.controller);
 const showUpdate=()=>$('updateBanner').classList.remove('hidden');
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadController)showUpdate()});
 navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(registration=>{
  registration.update().catch(()=>{});
  window.addEventListener('pageshow',()=>registration.update().catch(()=>{}));
  if(registration.waiting&&hadController)showUpdate();
 }).catch(()=>{});
}

function tab(name){
 document.querySelectorAll('.tab').forEach(button=>{
  const active=button.dataset.tab===name;
  button.classList.toggle('active',active);
  if(active)button.setAttribute('aria-current','page');
  else button.removeAttribute('aria-current');
 });
 document.querySelectorAll('.tab-panel').forEach(panel=>panel.classList.remove('active'));
 $(`${name}Tab`).classList.add('active');
 if(name==='history')renderHistory();
 if(name==='progress')renderProgress();
 if(name==='export'){
  updatePreview();
  renderStorageStatus();
 }
 scrollTo({top:0,behavior:'smooth'});
}

function currentProgramMeta(){
 return {
  id:PROGRAM.id,
  name:PROGRAM.name,
  version:PROGRAM.version,
  effectiveDate:PROGRAM.effectiveDate,
  runStage:PROGRAM.currentRunStage
 };
}

function sessionProgramMeta(definition){
 if(!definition?.templateId)return currentProgramMeta();
 return {
  id:definition.templateId,
  name:definition.templateName||definition.label,
  version:definition.templateVersion||'',
  effectiveDate:definition.templateEffectiveDate||'',
  runStage:''
 };
}

function currentSessionDefinition(key){
 return clone(SESSIONS[key]||SESSIONS[ROTATION[0]]);
}

function snapshotSession(definition){
 return {
  sessionKey:definition.key,
  sessionType:definition.sessionType,
  ...(definition.rotationDayKey?{rotationDayKey:definition.rotationDayKey}:{}),
  ...(definition.coachDirectedAlternative?{coachDirectedAlternative:true}:{}),
  label:definition.label,
  focus:definition.focus,
  warmup:definition.warmup,
  targetSessionRpe:definition.targetSessionRpe,
  hardCapRpe:definition.hardCapRpe,
  targetDuration:definition.targetDuration,
  coachInstructions:definition.coachInstructions,
  advancesPrimaryRotation:definition.advancesPrimaryRotation!==false,
  templateId:definition.templateId,
  templateName:definition.templateName,
  templateVersion:definition.templateVersion,
  templateEffectiveDate:definition.templateEffectiveDate,
  weeklySkillDoseGroupId:definition.weeklySkillDoseGroupId,
  frequency:definition.frequency,
  weeklyFrequency:definition.weeklyFrequency,
  requiredExerciseIds:Array.isArray(definition.requiredExerciseIds)?clone(definition.requiredExerciseIds):undefined,
  optional:Boolean(definition.optional),
  exercises:clone(definition.exercises)
 };
}

function definitionForSavedEntry(entry){
 const snapshot=entry?.prescriptionSnapshot;
 if(snapshot&&Array.isArray(snapshot.exercises)){
  const current=ALL_SESSIONS[snapshot.sessionKey||entry.dayKey];
  const exercises=snapshot.exercises.map(saved=>{
   const currentDefinition=loggingOptionsDefinition(saved,current);
   return mergeCurrentLoggingOptions(saved,currentDefinition);
  });
  return {
   key:snapshot.sessionKey||entry.dayKey,
   sessionType:snapshot.sessionType||entry.sessionType||'primary',
   rotationDayKey:snapshot.rotationDayKey||entry.rotationDayKey||current?.rotationDayKey||'',
   coachDirectedAlternative:Boolean(snapshot.coachDirectedAlternative||entry.coachDirectedAlternative||current?.coachDirectedAlternative),
   label:snapshot.label||entry.dayLabel,
   focus:snapshot.focus||'Saved prescription',
   warmup:snapshot.warmup||'',
   targetSessionRpe:snapshot.targetSessionRpe||entry.targetSessionRpe||'',
   hardCapRpe:snapshot.hardCapRpe??entry.hardCapRpe??'',
   targetDuration:snapshot.targetDuration||'',
   coachInstructions:snapshot.coachInstructions||'',
   advancesPrimaryRotation:snapshot.advancesPrimaryRotation!==false,
   templateId:snapshot.templateId||entry.templateId||'',
   templateName:snapshot.templateName||entry.templateName||'',
   templateVersion:snapshot.templateVersion||entry.templateVersion||'',
   templateEffectiveDate:snapshot.templateEffectiveDate||entry.templateEffectiveDate||'',
   weeklySkillDoseGroupId:snapshot.weeklySkillDoseGroupId||entry.weeklySkillDoseGroupId||'',
   frequency:snapshot.frequency||'',
   weeklyFrequency:snapshot.weeklyFrequency??entry.weeklyFrequency??'',
   requiredExerciseIds:Array.isArray(snapshot.requiredExerciseIds)
    ?clone(snapshot.requiredExerciseIds)
    :Array.isArray(entry.requiredExerciseIds)?clone(entry.requiredExerciseIds):undefined,
   optional:Boolean(snapshot.optional),
   exercises
  };
 }
 const current=ALL_SESSIONS[entry.dayKey];
 const savedExercises=Array.isArray(entry.exercises)?entry.exercises:[];
 const exercises=savedExercises.map((saved,index)=>{
  const savedId=exerciseIdentity(saved);
  const matched=loggingOptionsDefinition(saved,current);
  const template=matched||(!savedId?current?.exercises?.[index]:null)||{};
  const historical={
   id:savedId||template.id||`legacy-${index}`,
   name:saved.name||template.name||`Exercise ${index+1}`,
   prescription:saved.prescription||'Legacy saved prescription',
   type:saved.type||template.type||'body',
   unit:saved.unit||template.unit
  };
  [
   'prescribedReps','diagnosticRepSets','prescribedTimes','adherenceTarget','adherenceNotApplicable','skippedSessionNotApplicable',
   'targetLoad','targetLoadVariation','loadTolerance','targetRpe','coachingNotes','prescribedLoad',
   'runStage','circuitVersion','optional','group','defaults','modalities','maxTrips',
   'variations','defaultVariation','barWeights','perSideVariations','barWeightOptions','variationUnits'
  ].forEach(field=>{
   if(saved[field]!==undefined)historical[field]=clone(saved[field]);
  });
  if(saved.variation){
   historical.variations=[...new Set([saved.variation,...(historical.variations||[])])];
   if(!historical.defaultVariation)historical.defaultVariation=saved.variation;
  }
  return mergeCurrentLoggingOptions(historical,template);
 });
 return {
  key:entry.dayKey,
  sessionType:entry.sessionType||'primary',
  rotationDayKey:entry.rotationDayKey||current?.rotationDayKey||'',
  coachDirectedAlternative:Boolean(entry.coachDirectedAlternative||current?.coachDirectedAlternative),
  label:entry.dayLabel||current?.label||'Saved workout',
  focus:'Historical workout using its saved exercise list.',
  warmup:'',
  targetSessionRpe:entry.targetSessionRpe||'',
  hardCapRpe:entry.hardCapRpe??'',
  optional:['recovery','skill_microdose'].includes(entry.sessionType),
  advancesPrimaryRotation:entry.advancesPrimaryRotation!==false&&(entry.sessionType||'primary')==='primary',
  templateId:entry.templateId||'',
  templateName:entry.templateName||'',
  templateVersion:entry.templateVersion||'',
  templateEffectiveDate:entry.templateEffectiveDate||'',
  weeklySkillDoseGroupId:entry.weeklySkillDoseGroupId||'',
  frequency:entry.frequency||'',
  weeklyFrequency:entry.weeklyFrequency??'',
  requiredExerciseIds:Array.isArray(entry.requiredExerciseIds)?clone(entry.requiredExerciseIds):undefined,
  exercises
 };
}

function loggingOptionsDefinition(saved,current){
 const savedId=exerciseIdentity(saved);
 const sameSession=current?.exercises?.find(exercise=>canonicalExerciseId(exercise.id)===savedId)
  ||current?.exercises?.find(exercise=>exercise.name===saved.name);
 if(sameSession)return sameSession;
 return Object.values(ALL_SESSIONS).flatMap(session=>session.exercises||[]).find(exercise=>
  canonicalExerciseId(exercise.id)===savedId||exercise.name===saved.name
 );
}

function mergeCurrentLoggingOptions(saved,current){
 const merged=clone(saved);
 if(!current)return merged;
 if(Array.isArray(current.variations)||Array.isArray(saved.variations)){
  const savedVariations=Array.isArray(saved.variations)?saved.variations:[];
  const currentVariations=Array.isArray(current.variations)?current.variations:[];
  merged.variations=[...new Set([...savedVariations,...currentVariations])];
  if(!merged.defaultVariation&&current.defaultVariation)merged.defaultVariation=current.defaultVariation;
 }
 if(current.barWeights||saved.barWeights)merged.barWeights={...(current.barWeights||{}),...(saved.barWeights||{})};
 if(Array.isArray(current.perSideVariations)||Array.isArray(saved.perSideVariations)){
  merged.perSideVariations=[...new Set([
   ...(Array.isArray(saved.perSideVariations)?saved.perSideVariations:[]),
   ...(Array.isArray(current.perSideVariations)?current.perSideVariations:[])
  ])];
 }
 if(Array.isArray(current.barWeightOptions)||Array.isArray(saved.barWeightOptions)){
  merged.barWeightOptions=[...new Set([
   ...(Array.isArray(saved.barWeightOptions)?saved.barWeightOptions:[]),
   ...(Array.isArray(current.barWeightOptions)?current.barWeightOptions:[])
  ])];
 }
 if(current.variationUnits||saved.variationUnits){
  merged.variationUnits={...(current.variationUnits||{}),...(saved.variationUnits||{})};
 }
 if(Array.isArray(current.modalities)||Array.isArray(saved.modalities)){
  merged.modalities=[...new Set([
   ...(Array.isArray(saved.modalities)?saved.modalities:[]),
   ...(Array.isArray(current.modalities)?current.modalities:[])
  ])];
 }
 return merged;
}

function renderWorkout(saved=null,{preserveSession=false}={}){
 suppressDraft=true;
 expandAllExercises=false;
 const key=saved?.dayKey||$('daySelect').value||ROTATION[0];
 activeSessionDefinition=saved?definitionForSavedEntry(saved):currentSessionDefinition(key);
 activeWeeklyOverride=Boolean(saved?.weeklyFrequencyOverride);
 activeProgramContext=saved?{
  id:saved.programId||'',
  name:saved.programName||'',
  version:saved.programVersion||'',
  effectiveDate:saved.programEffectiveDate||'',
  runStage:saved.activeRunStage??saved.prescriptionSnapshot?.exercises?.find(exercise=>['interval','run'].includes(exercise.type))?.runStage??''
 }:sessionProgramMeta(activeSessionDefinition);
 activeSavedExercises=Array.isArray(saved?.exercises)?clone(saved.exercises):[];
 activeWorkoutDate=saved?.date||$('sessionDate').value||today();
 $('daySelect').value=key;
 const session=activeSessionDefinition;
 const parts=session.label.split('—');
 const isTemplate=session.sessionType==='skill_microdose';
 const isAlternative=Boolean(session.coachDirectedAlternative);
 const summaryEyebrow=isTemplate?'OPTIONAL SESSION':`${parts[0].trim()}${session.optional?' · OPTIONAL':''}`;
 const contextName=session.templateName||saved?.templateName||activeProgramContext.name;
 const contextVersion=session.templateVersion||saved?.templateVersion||activeProgramContext.version;
 const contextEffective=session.templateEffectiveDate||saved?.templateEffectiveDate||activeProgramContext.effectiveDate;
 const programLine=saved
  ?(contextName&&contextVersion?`${contextName} · v${contextVersion}`:'Legacy saved workout')
  :`${contextName} · v${contextVersion}${contextEffective?` · effective ${dateFmt(contextEffective)}`:''}`;
 $('workoutSummary').innerHTML=`
  <p class="eyebrow">${esc(summaryEyebrow)}</p>
  <h2>${esc(parts.slice(1).join('—').trim()||session.label)}</h2>
  <div class="session-targets">${session.targetDuration?`<span>${esc(session.targetDuration.replace(/^Approximately /i,''))}</span>`:''}${session.targetSessionRpe?`<span>RPE ${esc(session.targetSessionRpe)}</span>`:''}${session.hardCapRpe!=null&&session.hardCapRpe!==''?`<span>Hard cap RPE ${esc(session.hardCapRpe)}</span>`:''}</div>
  <details class="session-brief">
   <summary>${isTemplate?'Session guidance':'Warm-up & session plan'}</summary>
   ${session.warmup?`<p class="workout-warmup"><strong>${isTemplate?'Getting started':'Warm-up before Exercise 1'}:</strong> ${esc(session.warmup)}</p>`:''}
   <p>${esc(session.focus)}</p>
   <p class="program-line">${isTemplate?'Auxiliary template: ':'Program: '}${esc(programLine)}</p>
  </details>
  ${isTemplate?'<p class="rotation-note">Does not advance the primary workout rotation or running stage.</p>':isAlternative?'<p class="rotation-note">Coach-directed alternative to standard Day 1. Saving it advances the primary rotation to Day 2.</p>':''}
  ${session.coachInstructions?`<aside class="microdose-instructions"><strong>Coach instructions</strong><p>${esc(session.coachInstructions)}</p></aside>`:''}
  <div data-weekly-skill-status></div>
  <div id="microdoseCaution" class="microdose-caution hidden" role="status"></div>`;
 renderRunProgress(key);
 clearRunTimer();
 $('exerciseList').innerHTML=renderExerciseList(session,saved);
 bindExerciseControls();
 scopeExerciseControlLabels();
 updateWorkoutFlow();
 if(saved){
  $('sessionDate').value=saved.date;
  $('duration').value=saved.duration||'';
  $('sessionRpe').value=saved.sessionRpe||'';
  $('bodyWeight').value=saved.bodyWeight||'';
  $('preSoreness').value=saved.preSoreness??'';
  $('readiness').value=saved.readiness??'';
  $('sleepQuality').value=saved.sleepQuality??'';
  $('painDuring').value=saved.painDuring??'';
  $('painLocation').value=saved.painLocation||'';
  $('postSoreness').value=saved.postSoreness??'';
  $('legacyPainScore').value=saved.painScore??'';
  $('sessionNotes').value=saved.notes||saved.postSessionNotes||'';
 }else{
  if(!$('sessionDate').value)$('sessionDate').value=today();
  if(!preserveSession)clearSessionFields();
 }
 const recovery=session.sessionType==='recovery';
 $('postSorenessWrap').classList.toggle('hidden',!recovery);
 const hasLegacyPain=saved?.painScore!==''&&saved?.painScore!=null&&(saved?.painDuring==null||saved?.painDuring==='');
 $('legacyPainWrap').classList.toggle('hidden',!hasLegacyPain);
 updatePainVisibility();
 updatePreWorkoutSummary();
 refreshWeeklySkillDoseUi();
 updateMicrodoseCaution();
 updateSessionTimer();
 suppressDraft=false;
}

function clearSessionFields(){
 ['duration','sessionRpe','bodyWeight','preSoreness','readiness','sleepQuality','painDuring','painLocation','postSoreness','legacyPainScore','sessionNotes']
  .forEach(id=>$(id).value='');
}

function updatePreWorkoutSummary(){
 const values=[$('bodyWeight').value,$('preSoreness').value,$('readiness').value,$('sleepQuality').value].filter(value=>String(value).trim()!=='');
 $('preWorkoutSummary').textContent=values.length?`${values.length} of 4 recorded`:'Optional';
 $('preWorkoutCard').classList.toggle('has-data',Boolean(values.length));
}

function updatePainVisibility(){
 const hasPain=Number($('painDuring').value)>0;
 $('painLocationWrap').classList.toggle('hidden',!hasPain);
}

function isSkillMicrodoseEntry(entry){
 if(entry?.prescriptionSnapshot?.sessionType)return entry.prescriptionSnapshot.sessionType==='skill_microdose';
 return entry?.sessionType==='skill_microdose'||['skillMicrodose','hrpuVolumeMicrodose'].includes(entry?.dayKey);
}

function microdoseTemplateIdentity(value){
 const explicit=value?.prescriptionSnapshot?.templateId||value?.templateId||'';
 if(explicit)return explicit;
 const key=value?.prescriptionSnapshot?.sessionKey||value?.key||value?.dayKey||'';
 if(key==='skillMicrodose')return 'aft-skill-microdose';
 if(key==='hrpuVolumeMicrodose')return HRPU_VOLUME_TEMPLATE_ID;
 return '';
}

function microdoseTemplateName(value){
 return value?.prescriptionSnapshot?.templateName||value?.templateName||value?.label||value?.dayLabel||'Skill microdose';
}

function sessionCategoryLabel(entry){
 if(isSkillMicrodoseEntry(entry))return microdoseTemplateName(entry);
 if(entry?.sessionType==='recovery')return 'Recovery session';
 return 'Primary workout';
}

function resultSessionSource(entry,exercise){
 if(isSkillMicrodoseEntry(entry))return microdoseTemplateName(entry);
 if(entry?.sessionType==='recovery')return 'Recovery session';
 const identity=exerciseIdentity(exercise);
 if(entry?.dayKey==='day3'&&['handReleasePushups','plank'].includes(identity))return 'Day 3 optional practice';
 return 'Primary workout';
}

function skillDoseExerciseResult(entry,exerciseId){
 const canonicalId=canonicalExerciseId(exerciseId);
 const exercise=(entry?.exercises||[]).find(item=>exerciseIdentity(item)===canonicalId);
 const performance=canonicalId==='handReleasePushups'
  ?parseSetValues(exercise?.reps).some(value=>String(value).trim()!=='')
  :parseSetValues(exercise?.times).some(value=>String(value).trim()!=='');
 return {completed:Boolean(exercise?.completed&&performance),performed:Boolean(exercise&&(exercise.completed||performance))};
}

function legacyDay3SkillDoseEntry(entry){
 return entry?.dayKey==='day3'
  &&!programVersionAtLeast(entry?.programVersion,'1.4')
  &&(!skillDoseGroupIdentity(entry)||skillDoseGroupIdentity(entry)===WEEKLY_SKILL_DOSE_GROUP_ID);
}

function skillDoseGroupIdentity(entry){
 return entry?.prescriptionSnapshot?.weeklySkillDoseGroupId||entry?.weeklySkillDoseGroupId||'';
}

function requiredSkillDoseExerciseIds(entry){
 const snapshotRequired=entry?.prescriptionSnapshot?.requiredExerciseIds;
 const entryRequired=entry?.requiredExerciseIds;
 const explicit=Array.isArray(snapshotRequired)?snapshotRequired:Array.isArray(entryRequired)?entryRequired:null;
 if(explicit)return [...new Set(explicit.map(canonicalExerciseId).filter(Boolean))];
 const templateId=microdoseTemplateIdentity(entry);
 if(templateId===HRPU_VOLUME_TEMPLATE_ID)return ['handReleasePushups'];
 if(templateId==='aft-skill-microdose'||legacyDay3SkillDoseEntry(entry))return ['handReleasePushups','plank'];
 return [];
}

function weeklySkillDoseEntryStatus(entry){
 const legacyDay3=legacyDay3SkillDoseEntry(entry);
 const groupId=skillDoseGroupIdentity(entry);
 if(groupId&&groupId!==WEEKLY_SKILL_DOSE_GROUP_ID)return null;
 const relevant=isSkillMicrodoseEntry(entry)||legacyDay3;
 if(!relevant)return null;
 const requiredIds=requiredSkillDoseExerciseIds(entry);
 if(!requiredIds.length)return null;
 const results=requiredIds.map(exerciseId=>skillDoseExerciseResult(entry,exerciseId));
 if(results.every(result=>result.completed))return 'full';
 if(results.some(result=>result.performed))return 'partial';
 return null;
}

function programVersionAtLeast(value,minimum){
 const parsed=String(value||'').split('.').map(Number);
 const baseline=String(minimum||'').split('.').map(Number);
 if(!parsed.length||parsed.some(part=>!Number.isFinite(part)))return false;
 const length=Math.max(parsed.length,baseline.length);
 for(let index=0;index<length;index+=1){
  const actual=parsed[index]||0,target=baseline[index]||0;
  if(actual!==target)return actual>target;
 }
 return true;
}

function weeklySkillDoseState(value,{source=entries,excludeEntryId=''}={}){
 const week=weekStart(value||today());
 const inWeek=source.filter(entry=>
  (!excludeEntryId||entry.id!==excludeEntryId)
  &&entry.date>=week&&entry.date<=weekEnd(week)
 ).map(entry=>({entry,status:weeklySkillDoseEntryStatus(entry)})).filter(item=>item.status);
 const full=inWeek.find(item=>item.status==='full');
 const partial=inWeek.filter(item=>item.status==='partial');
 return {week,status:full?'full':partial.length?'partial':'available',full,partial};
}

function weeklySkillDoseMessage(state){
 if(state.status==='available')return {
  tone:'available',title:'Available this week',body:`No complete optional skill dose is logged for the week of ${dateFmt(state.week)}.`
 };
 if(state.status==='full'&&state.full&&state.full.entry.dayKey==='day3')return {
  tone:'complete',title:'Weekly skill dose already completed during Day 3',body:'The complete optional Day 3 push-up and plank bundle already satisfied this week’s dose.'
 };
 if(state.status==='full')return {
  tone:'complete',title:'Weekly microdose completed',body:`A complete skill microdose is already logged for ${dateFmt(state.full.entry.date)}.`
 };
 return {
  tone:'partial',title:'Some optional skill work already performed',body:'Part of this week’s optional skill dose is already logged. Skip this session or use the explicit coach-directed override; the prescription will not be rewritten.'
 };
}

function refreshWeeklySkillDoseUi(){
 if(!activeSessionDefinition)return;
 const date=$('sessionDate').value||activeWorkoutDate||today();
 const state=weeklySkillDoseState(date,{excludeEntryId:editing||''});
 const status=$('workoutSummary').querySelector('[data-weekly-skill-status]');
 const isMicrodose=activeSessionDefinition.sessionType==='skill_microdose';
 if(status){
  if(isMicrodose){
   const message=weeklySkillDoseMessage(state);
   const editingCopy=editing?'Editing this saved session. Saving updates it without creating a duplicate.':'';
   const locked=!editing&&!activeWeeklyOverride&&state.status!=='available';
   status.innerHTML=`<aside class="weekly-skill-status weekly-skill-${attr(message.tone)}">
    <strong>${esc(editing?'Saved weekly microdose':message.title)}</strong>
    <p>${esc(editingCopy||message.body)}</p>
    ${locked?'<button class="secondary" type="button" data-weekly-skill-override>Start additional skill session</button>':''}
    ${activeWeeklyOverride?'<p class="weekly-override-active">Additional-session override acknowledged. This save will record that standard weekly frequency was exceeded.</p>':''}
   </aside>`;
   status.querySelector('[data-weekly-skill-override]')?.addEventListener('click',startAdditionalSkillSession);
  }else status.innerHTML='';
 }
 const locked=isMicrodose&&!editing&&!activeWeeklyOverride&&state.status!=='available';
 $('workoutForm').classList.toggle('microdose-locked',locked);
 refreshDay3WeeklySkillGroup(state);
}

function startAdditionalSkillSession(){
 const acknowledged=confirm('The normal weekly optional skill dose has already been partly or fully completed. Start an additional coach-directed skill session and record that the standard weekly frequency was exceeded?');
 if(!acknowledged)return;
 activeWeeklyOverride=true;
 refreshWeeklySkillDoseUi();
 scheduleDraft();
 toast('Additional skill session unlocked · weekly override will be recorded');
}

function refreshDay3WeeklySkillGroup(state){
 const group=document.querySelector('.exercise-group[data-group-key="testSkillPractice"]');
 if(!group)return;
 const suppress=activeSessionDefinition?.key==='day3'&&!editing&&state.status==='full';
 const status=group.querySelector('[data-weekly-group-status]');
 if(status)status.innerHTML=suppress
  ?'<aside class="weekly-group-satisfied"><strong>Weekly skill dose already completed</strong><p>Omit this optional push-up and plank work for this rotation.</p></aside>'
  :'';
 group.classList.toggle('weekly-skill-satisfied',suppress);
 group.querySelectorAll('.exercise-card').forEach(card=>{
  card.dataset.weeklyDisabled=suppress?'true':'';
  card.querySelectorAll('input, select, textarea, button').forEach(control=>{
   if(suppress){
    if(!control.disabled)control.dataset.weeklyDisabled='true';
    control.disabled=true;
   }else if(control.dataset.weeklyDisabled==='true'){
    control.disabled=false;
    delete control.dataset.weeklyDisabled;
   }
  });
 });
 updateWorkoutFlow();
}

function updateMicrodoseCaution(){
 const caution=document.getElementById('microdoseCaution');
 if(!caution)return;
 const isMicrodose=activeSessionDefinition?.sessionType==='skill_microdose';
 const reasons=[];
 if(Number($('preSoreness').value)>2)reasons.push('soreness is above 2/10');
 if($('readiness').value&&Number($('readiness').value)<=2)reasons.push('readiness is below normal');
 if(Number($('painDuring').value)>0)reasons.push('pain has been recorded');
 const show=isMicrodose&&reasons.length;
 caution.classList.toggle('hidden',!show);
 caution.textContent=show?`Caution: ${reasons.join(', ')}. This is optional technique practice; consider skipping it if normal movement is affected. This is not a diagnosis.`:'';
}

function renderExerciseList(session,saved){
 const savedExercises=Array.isArray(saved?.exercises)?saved.exercises:[];
 const exerciseStates=session.exercises.map((definition,index)=>findSavedExercise(definition,savedExercises,index)||defaultExerciseState(definition));
 let expandedIndex=exerciseStates.findIndex((state,index)=>!state.completed&&!isOptionalExercise(session.exercises[index]));
 if(expandedIndex<0)expandedIndex=exerciseStates.findIndex(state=>!state.completed);
 if(expandedIndex<0)expandedIndex=0;
 let html='',openGroup=null,visibleIndex=0;
 session.exercises.forEach((definition,index)=>{
  const groupKey=definition.group||null;
  if(groupKey!==openGroup){
   if(openGroup)html+='</div></section>';
   openGroup=groupKey;
   if(groupKey){
    const group=PROGRAM.groups[groupKey]||{};
    html+=`<section class="exercise-group" data-group-key="${attr(groupKey)}" aria-label="${attr(group.label||groupKey)}">
     <div class="exercise-group-heading">
      <p class="eyebrow">${esc(group.eyebrow||'TRAINING BLOCK')}</p>
      <h2>${esc(group.label||groupKey)}</h2>
      <p>${esc(group.instruction||'')}</p>
      ${group.weeklySkillDoseGroupId?'<div data-weekly-group-status></div>':''}
     </div><div class="exercise-group-cards">`;
   }
  }
  const state=exerciseStates[index];
  html+=exerciseCard(definition,visibleIndex,state,{showPrevious:true,expanded:index===expandedIndex});
  visibleIndex+=1;
 });
 if(openGroup)html+='</div></section>';
 return html;
}

function workoutFlowState(){
 const definitions=activeSessionDefinition?.exercises||[];
 const cards=[...document.querySelectorAll('.exercise-card')];
 const items=definitions.map((definition,index)=>({
  definition,
  card:cards[index],
  completed:Boolean(cards[index]?.querySelector('.exercise-complete')?.checked),
  optional:isOptionalExercise(definition),
  weeklyDisabled:cards[index]?.dataset.weeklyDisabled==='true'
 }));
 const activeItems=items.filter(item=>!item.weeklyDisabled);
 const required=activeItems.filter(item=>!item.optional);
 const optional=activeItems.filter(item=>item.optional);
 return {
  required,
  optional,
  completedRequired:required.filter(item=>item.completed).length,
  completedOptional:optional.filter(item=>item.completed).length,
  next:activeItems.find(item=>!item.optional&&!item.completed)||activeItems.find(item=>!item.completed)||null
 };
}

function updateWorkoutFlow(){
 const flow=workoutFlowState();
 const total=flow.required.length;
 const complete=flow.completedRequired;
 const allRequired=total>0&&complete===total;
 $('workoutFlowTitle').textContent=allRequired?'Required work complete':`${complete} / ${total} required done`;
 $('workoutFlowProgress').max=Math.max(1,total);
 $('workoutFlowProgress').value=complete;
 $('workoutFlowNext').textContent=flow.next
  ?`Next: ${flow.next.definition.name}`
  :(total?'Everything on this workout is marked done.':'No exercises in this session.');
 $('workoutFlowOptional').textContent=flow.optional.length
  ?`${flow.completedOptional} of ${flow.optional.length} optional exercises complete`
  :'';
 $('nextExerciseButton').disabled=!flow.next?.card;
 $('nextExerciseButton').textContent=flow.next?.card?(complete?'Continue workout':'Begin workout'):'All done';
 $('stickyNextExerciseButton').disabled=!flow.next?.card;
 $('stickyNextExerciseButton').textContent=flow.next?.card?'Next exercise':'Required work done';
 document.querySelectorAll('.exercise-card').forEach((card,index)=>{
  const completed=Boolean(card.querySelector('.exercise-complete')?.checked);
  const status=card.querySelector('[data-exercise-status]');
  if(status){
   status.textContent=completed?'Done':card===flow.next?.card?'Up next':'To do';
   status.classList.toggle('is-complete',completed);
  }
  const completionLabel=card.querySelector('[data-completion-label]');
  if(completionLabel)completionLabel.textContent=completed?'Completed':'Mark done';
  card.classList.toggle('is-next',card===flow.next?.card);
  updateExerciseCardSummary(card,index);
 });
}

function scrollToNextExercise(){
 const next=workoutFlowState().next?.card;
 if(!next)return;
 if(!expandAllExercises)document.querySelectorAll('.exercise-card').forEach(card=>{card.open=card===next});
 next.open=true;
 next.scrollIntoView({behavior:'smooth',block:'start'});
}

function toggleAllExercises(){
 expandAllExercises=!expandAllExercises;
 document.querySelectorAll('.exercise-card').forEach(card=>{card.open=expandAllExercises});
 const button=$('expandAllExercisesButton');
 button.textContent=expandAllExercises?'Collapse all':'Expand all';
 button.setAttribute('aria-pressed',String(expandAllExercises));
 if(!expandAllExercises)scrollToNextExercise();
}

function findSavedExercise(definition,savedExercises,index){
 const definitionId=canonicalExerciseId(definition.id);
 const byId=savedExercises.find(exercise=>exerciseIdentity(exercise)===definitionId);
 if(byId)return byId;
 const byName=savedExercises.find(exercise=>exercise.name===definition.name);
 if(byName)return byName;
 const positional=savedExercises[index];
 return positional&&!exerciseIdentity(positional)?positional:null;
}

function canonicalExerciseId(value){
 const id=String(value||'');
 return EXERCISE_ID_ALIASES[id]||id;
}

function exerciseIdentity(exercise){
 const raw=exercise?.exerciseId||exercise?.templateId||exercise?.id||EXERCISE_NAME_IDS[exercise?.name]||exercise?.name||'';
 return canonicalExerciseId(raw);
}

function exerciseVariationLabel(exercise){
 if(exercise?.variation)return exercise.variation;
 if(exercise?.name==='Trap-bar deadlift')return 'Trap / hex bar';
 if(exerciseIdentity(exercise)==='lateralRaise')return 'Dumbbell lateral raise';
 return '';
}

function variationIdFor(value){
 const label=String(value||'').trim();
 if(!label)return '';
 return VARIATION_ID_BY_LABEL[label]||label.toLowerCase().replace(/[^a-z0-9]+(.)/g,(_,next)=>next.toUpperCase()).replace(/[^a-z0-9]/g,'');
}

function exerciseVariationId(exercise){
 return exercise?.variationId||variationIdFor(exerciseVariationLabel(exercise));
}

function coachDirectiveConsumed(directiveId){
 return entries.some(entry=>(entry.exercises||[]).some(exercise=>
  exercise.completed&&exercise.appliedCoachDirective?.id===directiveId
 ));
}

function activeCoachOverlay(programVersion,workoutDayId,exerciseId,date=''){
 return (PROGRAM.coachNoteOverlays||[]).find(overlay=>
  overlayVisibleAt(overlay,date)
  &&String(overlay.programVersion)===String(programVersion||'')
  &&overlay.workoutDayId===workoutDayId
  &&canonicalExerciseId(overlay.exerciseId)===canonicalExerciseId(exerciseId)
  &&(!date||!overlay.effectiveDate||overlay.effectiveDate<=date)
  &&(overlay.scope!=='next_occurrence'||!coachDirectiveConsumed(overlay.id))
 )||null;
}

function overlayVisibleAt(overlay,date=''){
 if(overlay?.status==='active')return !overlay.resolvedDate||!date||date<overlay.resolvedDate;
 return Boolean(overlay?.status==='resolved'&&date&&overlay.resolvedDate&&date<overlay.resolvedDate);
}

function applicableCoachOverlay(definition,state={}){
 if(state?.appliedCoachDirective?.id)return state.appliedCoachDirective;
 return activeCoachOverlay(
  activeProgramContext?.version||PROGRAM.version,
  activeSessionDefinition?.key,
  definition.id,
  activeWorkoutDate
 );
}

function coachOverlayMarkup(definition,state={}){
 const overlay=applicableCoachOverlay(definition,state);
 if(!overlay)return '';
 return `<aside class="coach-overlay" data-coach-overlay="${attr(overlay.id)}">
  <p class="eyebrow">${overlay.scope==='next_occurrence'?'NEXT-OCCURRENCE COACH DIRECTIVE':'ACTIVE COACH NOTE'}</p>
  <p>${esc(overlay.text)}</p>
  ${overlay.circuitDirective?.overallTargetRpe?`<p class="coach-overlay-target">Circuit target RPE ${esc(overlay.circuitDirective.overallTargetRpe)}</p>`:''}
 </aside>`;
}

const ADHERENCE_LABELS={
 met:'Met',below_target:'Below target',modified:'Modified',partial:'Partial',not_assessable:'Not assessable',not_applicable:'Not applicable'
};

const ADHERENCE_REASON_LABELS={
 load_above_target:'Load above target',load_below_target:'Load below target',reps_below_minimum:'Repetitions below minimum',
 reps_above_target:'Repetitions above target',
 sets_below_target:'Sets below target',sets_above_target:'Sets above target',duration_below_minimum:'Duration below target',duration_above_target:'Duration above target',
 trips_below_target:'Trips below target',trips_above_target:'Trips above target',distance_below_target:'Distance below target',distance_above_target:'Distance above target',
 unplanned_component_added:'Unplanned component added',exercise_substituted:'Exercise substituted',coach_directed_change:'Coach-directed change',
 component_not_recorded:'Component not recorded',other:'Other modification'
};

function adherenceReason(code,details={}){
 return {code,...details};
}

function normalizeAdherenceReasons(value){
 const reasons=Array.isArray(value)?value:value?[value]:[];
 return reasons.map(reason=>{
  if(typeof reason==='string')return adherenceReason('other',{message:reason});
  if(!reason||typeof reason!=='object')return null;
  return {code:reason.code||'other',...reason};
 }).filter(Boolean);
}

function formatAdherenceReason(reason){
 if(!reason)return '';
 if(reason.message)return reason.message;
 if(reason.code==='load_above_target'||reason.code==='load_below_target'){
  const assistance=/assistance/i.test(String(reason.loadUnit||''));
  const unit=reason.plateOnly?'lb plates total':assistance?'lb assistance':reason.loadUnit||'lb';
  const label=assistance?`Assistance ${reason.code==='load_above_target'?'above':'below'} target`:ADHERENCE_REASON_LABELS[reason.code];
  const assistanceNote=assistance?` (${reason.code==='load_above_target'?'more':'less'} assistance makes the exercise ${reason.code==='load_above_target'?'easier':'harder'})`:'';
  return `${label}: ${formatLoad(reason.actual)} ${unit} completed vs ${formatLoad(reason.expected)} ${unit} prescribed${reason.plateOnly?' (carriage excluded)':''}${assistanceNote}`;
 }
 if(reason.code==='reps_below_minimum')return `${reason.componentName?`${reason.componentName}: `:''}${reason.actual} reps${reason.exact?' completed':''} vs ${reason.expected} ${reason.exact?'prescribed':'minimum'}`;
 if(reason.code==='reps_above_target')return `${reason.componentName?`${reason.componentName}: `:''}${reason.actual} reps completed vs ${reason.expected} prescribed`;
 if(reason.code==='sets_below_target')return `${reason.actual} sets recorded vs ${reason.expected} prescribed`;
 if(reason.code==='sets_above_target')return `${reason.actual} sets recorded vs ${reason.expected} prescribed`;
 if(reason.code==='trips_below_target')return `${reason.actual} trips recorded vs ${reason.expected} prescribed`;
 if(reason.code==='trips_above_target')return `${reason.actual} trips recorded vs ${reason.expected} prescribed`;
 if(reason.code==='distance_below_target'||reason.code==='distance_above_target'){
  const expected=reason.expectedMax!=null&&reason.expectedMax!==reason.expectedMin
   ?`${formatLoad(reason.expectedMin)}–${formatLoad(reason.expectedMax)}`
   :formatLoad(reason.expectedMin);
  return `${formatLoad(reason.actual)} yd/trip completed vs ${expected} yd/trip prescribed`;
 }
 if(reason.code==='duration_below_minimum'||reason.code==='duration_above_target'){
  return `${reason.componentName?`${reason.componentName}: `:''}${reason.actual} sec completed vs ${reason.expected} sec prescribed`;
 }
 if(reason.code==='unplanned_component_added')return `${reason.componentName||'Circuit component'} was added outside the versioned prescription`;
 if(reason.code==='exercise_substituted')return `${reason.actual||'A different exercise variation'} was used instead of ${reason.expected||'the targeted variation'}`;
 if(reason.code==='coach_directed_change')return reason.componentName?`${reason.componentName}: coach-directed change from the versioned prescription`:'Coach-directed change from the versioned prescription';
 if(reason.code==='component_not_recorded')return `${reason.componentName||'Circuit component'} was not recorded`;
 return ADHERENCE_REASON_LABELS[reason.code]||ADHERENCE_REASON_LABELS.other;
}

function adherenceTarget(definition){
 if(['weighted','body'].includes(definition?.type)&&Array.isArray(definition.prescribedReps)&&definition.prescribedReps.length){
  const diagnosticRepSets=normalizeDiagnosticRepSets(definition.diagnosticRepSets,definition.prescribedReps.length);
  const diagnosticSetNumbers=new Set(diagnosticRepSets.map(diagnostic=>diagnostic.setNumber));
  const exactRepsBySet=definition.prescribedReps.map((value,index)=>{
   if(value==null)return diagnosticSetNumbers.has(index+1)?null:NaN;
   return Number(value);
  });
  if(exactRepsBySet.every(value=>value===null||(Number.isFinite(value)&&value>=0))){
   return {
    kind:'reps',sets:exactRepsBySet.length,exactRepsBySet,
    ...(diagnosticRepSets.length?{diagnosticRepSets}:{})
   };
  }
 }
 if(definition?.adherenceTarget)return clone(definition.adherenceTarget);
 const prescription=String(definition?.prescription||'');
 if(definition?.type==='carry'){
  const prescribedTrips=prescription.match(/(\d+)\s*trips?\b/i);
  const distanceRange=prescription.match(/(\d+(?:\.\d+)?)\s*[–—-]\s*(\d+(?:\.\d+)?)\s*(?:yd|yards?)\b/i);
  const fixedDistance=!distanceRange&&prescription.match(/(\d+(?:\.\d+)?)\s*(?:yd|yards?)\b/i);
  const duration=prescription.match(/(\d+(?:\.\d+)?)\s*(?:sec|seconds?)\b/i);
  const load=prescription.match(/(\d+(?:\.\d+)?)\s*lb(?:s)?(?:\s*(?:per|\/)\s*(hand|side))?\b/i);
  const trips=prescribedTrips?Number(prescribedTrips[1]):numberOrNull(definition.sets);
  const target={kind:'carry'};
  if(trips!=null)target.trips=trips;
  if(numberOrNull(definition.maxTrips)!=null)target.maxTrips=Number(definition.maxTrips);
  if(distanceRange){
   target.minDistance=Number(distanceRange[1]);
   target.maxDistance=Number(distanceRange[2]);
  }else if(fixedDistance){
   target.minDistance=Number(fixedDistance[1]);
   target.maxDistance=Number(fixedDistance[1]);
  }
  if(duration){
   target.durationSeconds=Number(duration[1]);
   target.durationApproximate=/\b(?:approximately|about|approx\.?)/i.test(prescription);
  }
  if(load){
   target.load=Number(load[1]);
   target.loadUnit=load[2]?`lb per ${load[2].toLowerCase()}`:'lb';
  }
  return Object.keys(target).length>1?target:null;
 }
 if(definition?.type==='cardio'){
  const duration=prescription.match(/(\d+(?:\.\d+)?)\s*[–—-]\s*(\d+(?:\.\d+)?)\s*(?:min|minutes?)/i)
   ||prescription.match(/(\d+(?:\.\d+)?)\s*(?:min|minutes?)/i);
  return duration?{kind:'cardio',minMinutes:Number(duration[1])}:null;
 }
 if(definition?.type==='timed'){
  if(Array.isArray(definition.prescribedTimes)&&definition.prescribedTimes.length){
   return {kind:'timed',sets:definition.prescribedTimes.length,minSecondsBySet:definition.prescribedTimes.map(parseTime)};
  }
  const sets=prescription.match(/(\d+)\s*×\s*(\d+(?:\.\d+)?)(?:\s*[–—-]\s*(\d+(?:\.\d+)?))?\s*(?:sec|seconds?)/i);
  if(sets)return {kind:'timed',sets:Number(sets[1]),minSeconds:Number(sets[2])};
  const duration=prescription.match(/(\d+(?:\.\d+)?)\s*[–—-]\s*(\d+(?:\.\d+)?)\s*(?:min|minutes?)/i)
   ||prescription.match(/(\d+(?:\.\d+)?)\s*(?:min|minutes?)/i);
  return duration?{kind:'duration',minSeconds:Number(duration[1])*60}:null;
 }
 if(['weighted','body'].includes(definition?.type)){
  const range=prescription.match(/(\d+)\s*×\s*(\d+)\s*[–—-]\s*(\d+)/);
  if(range)return {kind:'reps',sets:Number(range[1]),minReps:Number(range[2])};
  const fixed=prescription.match(/(\d+)\s*×\s*(\d+)/);
  if(fixed)return {kind:'reps',sets:Number(fixed[1]),minReps:Number(fixed[2])};
 }
 return null;
}

function normalizeDiagnosticRepSets(value,setCount=Infinity){
 if(!Array.isArray(value))return [];
 const seen=new Set();
 return value.flatMap(item=>{
  const setNumber=Number(item?.setNumber);
  const durationSeconds=Number(item?.durationSeconds);
  if(!Number.isInteger(setNumber)||setNumber<1||setNumber>setCount||!Number.isFinite(durationSeconds)||durationSeconds<=0||seen.has(setNumber))return [];
  seen.add(setNumber);
  return [{setNumber,durationSeconds}];
 });
}

function carryAdherenceDetail(target,result){
 const reasons=[];
 let partial=false,below=false,modified=false;
 const trips=numberOrNull(result?.sets);
 if(target.trips!=null){
  if(trips==null){
   reasons.push(adherenceReason('component_not_recorded',{componentName:'Completed trips'}));
   partial=true;
  }else if(trips<target.trips){
   reasons.push(adherenceReason('trips_below_target',{actual:trips,expected:target.trips}));
   partial=true;
  }else if(target.maxTrips!=null&&trips>target.maxTrips){
   reasons.push(adherenceReason('trips_above_target',{actual:trips,expected:target.maxTrips}));
   modified=true;
  }
 }
 const distance=numberOrNull(result?.distance);
 if(target.minDistance!=null){
  if(distance==null){
   reasons.push(adherenceReason('component_not_recorded',{componentName:'Distance per trip'}));
   partial=true;
  }else if(distance<target.minDistance){
   reasons.push(adherenceReason('distance_below_target',{actual:distance,expectedMin:target.minDistance,expectedMax:target.maxDistance}));
   below=true;
  }else if(target.maxDistance!=null&&distance>target.maxDistance){
   reasons.push(adherenceReason('distance_above_target',{actual:distance,expectedMin:target.minDistance,expectedMax:target.maxDistance}));
   modified=true;
  }
 }
 if(target.durationSeconds!=null){
  const duration=numberOrNull(result?.carrySeconds);
  if(duration==null){
   reasons.push(adherenceReason('component_not_recorded',{componentName:'Duration per trip'}));
   partial=true;
  }else{
   const tolerance=target.durationApproximate?5:2;
   if(duration<target.durationSeconds-tolerance){
    reasons.push(adherenceReason('duration_below_minimum',{actual:duration,expected:target.durationSeconds}));
    below=true;
   }else if(duration>target.durationSeconds+tolerance){
    reasons.push(adherenceReason('duration_above_target',{actual:duration,expected:target.durationSeconds}));
    modified=true;
   }
  }
 }
 if(target.load!=null){
  const load=numberOrNull(result?.load);
  if(load==null){
   reasons.push(adherenceReason('component_not_recorded',{componentName:'Load'}));
   partial=true;
  }else if(load<target.load-.5){
   reasons.push(adherenceReason('load_below_target',{actual:load,expected:target.load,loadUnit:target.loadUnit}));
   modified=true;
  }else if(load>target.load+.5){
   reasons.push(adherenceReason('load_above_target',{actual:load,expected:target.load,loadUnit:target.loadUnit}));
   modified=true;
  }
 }
 if(modified)return {value:'modified',reasons};
 if(below)return {value:'below_target',reasons};
 if(partial)return {value:'partial',reasons};
 return {value:'met',reasons:[]};
}

function isOptionalExercise(definition){
 return Boolean(definition?.optional||PROGRAM.groups?.[definition?.group]?.optional);
}

function runAdherenceDetail(definition,result){
 const prescribedStage=numberOrNull(definition?.runStage);
 const actualStage=numberOrNull(result?.runStage);
 const stage=prescribedStage==null?null:getRunStage(prescribedStage);
 const prescribedWalk=numberOrNull(stage?.walkMinutes);
 const prescribedRun=numberOrNull(stage?.runMinutes);
 const prescribedRounds=numberOrNull(stage?.rounds);
 const actualWalk=numberOrNull(result?.walkMinutes);
 const actualRun=numberOrNull(result?.runMinutes);
 const actualRounds=numberOrNull(result?.rounds);
 const completedRounds=numberOrNull(result?.completedRounds);
 const missing=[];
 if(prescribedStage==null)missing.push('Prescribed run stage');
 if(actualStage==null)missing.push('Completed run stage');
 if(prescribedWalk==null)missing.push('Prescribed walk duration');
 if(actualWalk==null)missing.push('Completed walk duration');
 if(prescribedRun==null)missing.push('Prescribed run duration');
 if(actualRun==null)missing.push('Completed run duration');
 if(prescribedRounds==null)missing.push('Prescribed rounds');
 if(actualRounds==null)missing.push('Completed interval plan');
 if(completedRounds==null)missing.push('Completed rounds');
 if(missing.length)return {
  value:'not_assessable',
  reasons:missing.map(componentName=>adherenceReason('component_not_recorded',{componentName}))
 };
 const reasons=[];
 let modified=false,below=false;
 if(actualStage!==prescribedStage){
  reasons.push(adherenceReason('other',{message:`Stage ${formatLoad(actualStage)} completed vs Stage ${formatLoad(prescribedStage)} prescribed`}));
  modified=true;
 }
 if(Math.abs(actualWalk-prescribedWalk)>.001){
  reasons.push(adherenceReason('other',{message:`${formatRunDurationValue(actualWalk)} walk intervals completed vs ${formatRunDurationValue(prescribedWalk)} prescribed`}));
  modified=true;
 }
 if(Math.abs(actualRun-prescribedRun)>.001){
  reasons.push(adherenceReason('other',{message:`${formatRunDurationValue(actualRun)} run intervals completed vs ${formatRunDurationValue(prescribedRun)} prescribed`}));
  modified=true;
 }
 if(actualRounds!==prescribedRounds){
  reasons.push(adherenceReason('other',{message:`${formatLoad(actualRounds)} rounds in the completed interval plan vs ${formatLoad(prescribedRounds)} prescribed`}));
  modified=true;
 }
 if(completedRounds<prescribedRounds){
  reasons.push(adherenceReason('other',{message:`${formatLoad(completedRounds)} rounds completed vs ${formatLoad(prescribedRounds)} prescribed`}));
  below=true;
 }else if(completedRounds>prescribedRounds){
  reasons.push(adherenceReason('other',{message:`${formatLoad(completedRounds)} rounds completed vs ${formatLoad(prescribedRounds)} prescribed`}));
  modified=true;
 }
 if(modified)return {value:'modified',reasons};
 if(below)return {value:'below_target',reasons};
 return {value:'met',reasons:[]};
}

function prescriptionAdherenceDetail(definition,result){
 const override=result?.adherenceOverride?.value;
 if(Object.prototype.hasOwnProperty.call(ADHERENCE_LABELS,override)){
  const reasons=normalizeAdherenceReasons(result.adherenceOverride.reasons||result.adherenceOverride.reason);
  return {value:override,reasons};
 }
 const hasResult=Boolean(result&&(result.completed||hasMeaningfulResultData(result)));
 if(definition?.adherenceNotApplicable)return {value:'not_applicable',reasons:[]};
 if(definition?.skippedSessionNotApplicable&&!hasResult)return {value:'not_applicable',reasons:[]};
 if(isOptionalExercise(definition)&&!hasResult)return {value:'not_applicable',reasons:[]};
 if(!hasResult)return {value:'not_assessable',reasons:[]};
 if(definition?.type==='circuit')return circuitAdherenceDetail(definition,result);
 if(['interval','run'].includes(definition?.type))return runAdherenceDetail(definition,result);
 const target=adherenceTarget(definition);
 if(!target)return {value:'not_assessable',reasons:[]};
 if(target.kind==='carry')return carryAdherenceDetail(target,result);
 if(target.kind==='reps'){
  const reasons=[];
  if(Array.isArray(target.exactRepsBySet)){
   const rawReps=parseSetValues(result.reps);
   const prescribedReps=rawReps.slice(0,target.sets);
   const recordedReps=prescribedReps.filter(value=>value!=='');
   const extraReps=rawReps.slice(target.sets).filter(value=>value!=='');
   if(recordedReps.some(value=>!Number.isFinite(Number(value))))return {value:'not_assessable',reasons:[]};
   if(extraReps.some(value=>!Number.isFinite(Number(value))))return {value:'not_assessable',reasons:[]};
   const diagnosticSetNumbers=new Set((target.diagnosticRepSets||[]).map(diagnostic=>diagnostic.setNumber));
   const invalidDiagnostic=rawReps.some((value,index)=>
    value!==''&&diagnosticSetNumbers.has(index+1)&&(!Number.isInteger(Number(value))||Number(value)<0)
   );
   if(invalidDiagnostic)return {value:'not_assessable',reasons:[]};
   if(recordedReps.length<target.sets)reasons.push(adherenceReason('sets_below_target',{actual:recordedReps.length,expected:target.sets}));
   if(extraReps.length)reasons.push(adherenceReason('sets_above_target',{actual:target.sets+extraReps.length,expected:target.sets}));
   rawReps.slice(0,target.exactRepsBySet.length).forEach((rawValue,index)=>{
    const expected=target.exactRepsBySet[index];
    if(rawValue===''||expected==null)return;
    const value=Number(rawValue);
    if(value<expected)reasons.push(adherenceReason('reps_below_minimum',{componentName:`Set ${index+1}`,actual:value,expected,exact:true}));
    if(value>expected)reasons.push(adherenceReason('reps_above_target',{componentName:`Set ${index+1}`,actual:value,expected}));
   });
  }else{
   const reps=parseSetValues(result.reps).filter(value=>value!=='').map(Number);
   if(reps.some(value=>!Number.isFinite(value)))return {value:'not_assessable',reasons:[]};
   if(reps.length<target.sets)reasons.push(adherenceReason('sets_below_target',{actual:reps.length,expected:target.sets}));
   const lowest=reps.length?Math.min(...reps):0;
   if(reps.some(value=>value<target.minReps))reasons.push(adherenceReason('reps_below_minimum',{actual:lowest,expected:target.minReps}));
   if(Number.isFinite(Number(target.maxReps))){
    reps.forEach((value,index)=>{
     if(value>Number(target.maxReps))reasons.push(adherenceReason('reps_above_target',{componentName:`Set ${index+1}`,actual:value,expected:Number(target.maxReps)}));
    });
   }
  }
  if(definition.targetLoad!=null){
   const targetVariation=variationIdFor(definition.targetLoadVariation||'');
   const resultVariation=exerciseVariationId(result);
   if(targetVariation&&resultVariation&&targetVariation!==resultVariation){
    reasons.push(adherenceReason('exercise_substituted',{expected:definition.targetLoadVariation,actual:exerciseVariationLabel(result)}));
   }else{
    const total=totalLoadValue(result);
    if(total==null)reasons.push(adherenceReason('component_not_recorded',{componentName:'Load'}));
    else{
     const expected=Number(definition.targetLoad);
     const tolerance=Number(definition.loadTolerance??.5);
     const plateOnly=isPlateOnlyLegPressResult(definition,result);
     const loadUnit=definition.unit||result.unit||'lb';
     if(total>expected+tolerance)reasons.push(adherenceReason('load_above_target',{actual:total,expected,plateOnly,loadUnit}));
     if(total<expected-tolerance)reasons.push(adherenceReason('load_below_target',{actual:total,expected,plateOnly,loadUnit}));
    }
   }
  }
  if(reasons.some(reason=>['load_above_target','load_below_target','exercise_substituted','reps_above_target','sets_above_target'].includes(reason.code)))return {value:'modified',reasons};
  if(reasons.some(reason=>reason.code==='reps_below_minimum'))return {value:'below_target',reasons};
  if(reasons.length)return {value:'partial',reasons};
  return {value:'met',reasons:[]};
 }
 if(target.kind==='timed'){
  const times=parseSetValues(result.times).filter(value=>value!=='').map(parseTime);
  if(times.length<target.sets)return {value:'partial',reasons:[adherenceReason('sets_below_target',{actual:times.length,expected:target.sets})]};
  const below=times.findIndex((value,index)=>value<(target.minSecondsBySet?.[index]??target.minSeconds));
  if(below>=0)return {value:'below_target',reasons:[adherenceReason('duration_below_minimum',{actual:times[below],expected:target.minSecondsBySet?.[below]??target.minSeconds})]};
  return {value:'met',reasons:[]};
 }
 if(target.kind==='cardio'){
  if(result.minutes===''||result.minutes==null)return {value:'partial',reasons:[adherenceReason('component_not_recorded',{componentName:'Duration'})]};
  return Number(result.minutes)>=target.minMinutes
   ?{value:'met',reasons:[]}
   :{value:'below_target',reasons:[adherenceReason('duration_below_minimum',{actual:Number(result.minutes)*60,expected:target.minMinutes*60})]};
 }
 if(target.kind==='duration'){
  const seconds=timedResultSeconds(definition,result.times);
  if(!seconds)return {value:'partial',reasons:[adherenceReason('component_not_recorded',{componentName:'Duration'})]};
  return seconds>=target.minSeconds
   ?{value:'met',reasons:[]}
   :{value:'below_target',reasons:[adherenceReason('duration_below_minimum',{actual:seconds,expected:target.minSeconds})]};
 }
 return {value:'not_assessable',reasons:[]};
}

function prescriptionAdherence(definition,result){
 return prescriptionAdherenceDetail(definition,result).value;
}

function adherenceResultMarkup(definition,state){
 const hasResult=Boolean(state&&(state.completed||hasMeaningfulResultData(state)));
 const detail=prescriptionAdherenceDetail(definition,state);
 const title=detail.reasons.map(formatAdherenceReason).join('; ');
 return `<span class="adherence-result adherence-${attr(detail.value)} ${hasResult?'':'hidden'}" data-adherence-result title="${attr(title)}">
  <span>Prescription</span><strong>${esc(ADHERENCE_LABELS[detail.value])}</strong>
 </span>`;
}

function adherenceDetailMarkup(definition,state){
 const hasResult=Boolean(state&&(state.completed||hasMeaningfulResultData(state)));
 const detail=prescriptionAdherenceDetail(definition,state);
 if(!hasResult||!detail.reasons.length)return '<details class="adherence-detail hidden" data-adherence-detail></details>';
 return `<details class="adherence-detail" data-adherence-detail>
  <summary>Why this result is ${esc(ADHERENCE_LABELS[detail.value].toLowerCase())}</summary>
  <ul>${detail.reasons.map(reason=>`<li>${esc(formatAdherenceReason(reason))}</li>`).join('')}</ul>
 </details>`;
}

function exercisePainFields(state){
 const pain=state?.exercisePain||{};
 return `<section class="exercise-pain" aria-label="Exercise-specific pain">
  <p class="exercise-extra-title">Pain during this exercise</p>
  <div class="form-grid">
   <label>Severity (0–10)<input data-pain-field="severity" type="number" min="0" max="10" step="1" inputmode="numeric" value="${attr(pain.severity)}"></label>
   <label>Laterality<select data-pain-field="laterality">
    <option value="">Not recorded</option>
    ${['left','right','bilateral','central'].map(value=>`<option value="${value}" ${pain.laterality===value?'selected':''}>${esc(value[0].toUpperCase()+value.slice(1))}</option>`).join('')}
   </select></label>
   <label>Location<input data-pain-field="location" value="${attr(pain.location)}" placeholder="e.g. medial elbow"></label>
   <label>Stopped the exercise?<select data-pain-field="causedExerciseToStop">
    <option value="">Not recorded</option><option value="false" ${pain.causedExerciseToStop===false?'selected':''}>No</option><option value="true" ${pain.causedExerciseToStop===true?'selected':''}>Yes</option>
   </select></label>
  </div>
  <label>Pain note<textarea data-pain-field="note" rows="2" placeholder="What did it feel like and when?">${esc(pain.note)}</textarea></label>
 </section>`;
}

function hasExercisePainData(pain){
 if(!pain||typeof pain!=='object')return false;
 return Object.entries(pain).some(([field,value])=>
  field==='causedExerciseToStop'?typeof value==='boolean':value!==''&&value!=null
 );
}

function defaultExerciseState(definition){
 const state={};
 if(definition.defaultVariation)state.variation=definition.defaultVariation;
 if(definition.prescribedLoad!=null)state.load=String(definition.prescribedLoad);
 if(definition.defaults&&definition.type!=='circuit')Object.assign(state,clone(definition.defaults));
 if(definition.type==='interval'||definition.type==='run'){
  const stageId=definition.runStage??PROGRAM.currentRunStage;
  if(stageId!=null&&stageId!=='')Object.assign(state,runDefaults(stageId),{runStage:String(stageId)});
  else state.runStage='manual';
 }
 return state;
}

function exerciseExtraSummary(state){
 const details=[];
 if(String(state?.notes||'').trim())details.push('Notes added');
 const pain=state?.exercisePain||{};
 if(hasExercisePainData(pain))details.push(pain.severity!==''&&pain.severity!=null?`Pain ${pain.severity}/10`:'Pain added');
 return details.join(' · ')||'Optional';
}

function exerciseCard(definition,index,state,{showPrevious=false,expanded=false}={}){
 const setPlan=getSetPlan(definition);
 const currentVariation=state.variation||exerciseVariationLabel(state)||definition.defaultVariation||'';
 const renderState=definition.variations?{...state,variation:currentVariation}:state;
 const variation=definition.variations
  ?grid(select('variation','Variation / equipment',currentVariation,definition.variations))
  :'';
 const previous=showPrevious?previousResultReference(definition,currentVariation):'';
 const optional=isOptionalExercise(definition);
 const hasExtras=Boolean(String(state.notes||'').trim()||hasExercisePainData(state.exercisePain));
 const notesPrompt=String(definition.notesPrompt||'').trim();
 const notesPromptId=notesPrompt?`exercise-notes-prompt-${index}`:'';
 const directive=definition.type==='circuit'?applicableCoachOverlay(definition,renderState):null;
 const resultState={...renderState,type:definition.type,unit:definition.unit||renderState.unit||''};
 const hasResult=Boolean(state.completed||hasMeaningfulResultData(resultState));
 const resultSummary=hasResult?compactResultSummary(definition,resultState):'Tap to log result';
 return `<details class="card exercise-card ${state.completed?'completed':''}" data-i="${index}" data-exercise-id="${attr(definition.id)}" data-optional="${optional}" ${expanded?'open':''}>
  <summary class="exercise-heading" id="exercise-title-${index}">
   <div>
    <p class="exercise-order">Exercise ${index+1}${optional?' · Optional':''}</p>
    <h2>${esc(definition.name)}</h2>
    <p>${esc(definition.prescription)}</p>
    <p class="exercise-result-summary ${hasResult?'has-result':''}" data-card-result-summary>${esc(resultSummary)}</p>
   </div>
   <span class="exercise-summary-meta"><span class="exercise-status" data-exercise-status>${state.completed?'Done':'To do'}</span><span class="exercise-chevron" aria-hidden="true">⌄</span></span>
  </summary>
  <div class="exercise-card-body" role="group" aria-labelledby="exercise-title-${index}">
  <div class="exercise-guidance">
  ${definition.targetRpe?`<p class="target-rpe">Target RPE ${esc(definition.targetRpe)}</p>`:''}
  ${definition.coachingNotes?`<details class="coach-guidance"><summary>Coach guidance</summary><p class="coaching-note">${esc(definition.coachingNotes)}</p></details>`:''}
  </div>
  ${coachOverlayMarkup(definition,renderState)}
  <div data-result-reference>${previous}</div>
  <div class="today-result-heading"><p class="today-result-label">Today's result</p>${canFillPrescribedResult(definition)?'<button class="secondary subtle fill-prescribed" type="button" data-fill-prescribed>Fill prescribed result</button>':''}</div>
  ${variation}${fields(definition,renderState,setPlan,directive)}
  ${adherenceDetailMarkup(definition,renderState)}
  ${notesPrompt?`<p class="exercise-notes-prompt" id="${attr(notesPromptId)}"><strong>Log in Exercise notes</strong><span>${esc(notesPrompt)}</span></p>`:''}
  <details class="exercise-extras" ${hasExtras?'open':''}>
   <summary><span>Notes &amp; pain</span><span data-exercise-extra-status>${esc(exerciseExtraSummary(renderState))}</span></summary>
   <div class="exercise-extras-body">
    <label>Exercise notes<textarea data-field="notes" rows="3" placeholder="${attr(notesPrompt||'Technique, pain, substitutions...')}"${notesPromptId?` aria-describedby="${attr(notesPromptId)}"`:''}>${esc(state.notes)}</textarea></label>
    ${exercisePainFields(renderState)}
   </div>
  </details>
  <div class="exercise-card-footer">
   ${adherenceResultMarkup(definition,renderState)}
   <label class="check-label"><input class="exercise-complete" type="checkbox" ${state.completed?'checked':''}><span data-completion-label>${state.completed?'Completed':'Mark done'}</span></label>
  </div>
  </div>
 </details>`;
}

function canFillPrescribedResult(definition){
 const target=adherenceTarget(definition);
 return Boolean(target&&['reps','timed'].includes(target.kind));
}

function fields(definition,state,setPlan,directive=null){
 const {type,unit}=definition;
 if(type==='weighted')return weightedFields(definition,state,setPlan);
 if(type==='body')return grid(setCountSelect(state.sets,setPlan),num('rpe','Exercise RPE',state.rpe,1,10))+setRepLogger(state,setPlan,type,definition);
 if(type==='timed')return setPlan
  ?grid(setCountSelect(state.sets,setPlan),num('rpe','Exercise RPE',state.rpe,1,10))+timedSetLogger(state,setPlan,definition)
  :grid(text('times','Duration',state.times,'8:00'),num('rpe','Exercise RPE',state.rpe,1,10));
 if(type==='carry')return grid(
  num('load',`Load (${unit})`,state.load),setCountSelect(state.sets,setPlan,'Trips / holds'),
  num('distance','Distance / trip (yd)',state.distance),num('carrySeconds','Hold duration (sec)',state.carrySeconds),
  num('rpe','Exercise RPE',state.rpe,1,10)
 );
 if(type==='interval'||type==='run')return runFields(type,state);
 if(type==='cardio')return grid(
  select('modality','Modality',state.modality,definition.modalities||['Incline walk','Bike','Elliptical','Rower','Other']),
  num('minutes','Minutes',state.minutes),num('distance','Distance / output',state.distance,0,null,.01),
  select('outputUnit','Distance / output unit',state.outputUnit,['mi','km','m','calories']),
  num('avgHr','Average HR',state.avgHr),num('rpe','Exercise RPE',state.rpe,1,10)
 );
 if(type==='circuit')return circuitFields(definition,state,directive);
 return '';
}

function circuitTemplate(definition){
 const template=clone(CIRCUIT_TEMPLATES[definition?.circuitVersion]||{plannedRounds:2,components:[]});
 const explicitRounds=numberOrNull(definition?.plannedRounds);
 const savedPrescriptionRounds=String(definition?.prescription||'').match(/\bExactly\s+(\d+)\s+(?:controlled\s+)?rounds?\b/i);
 const prescribedRounds=explicitRounds??numberOrNull(savedPrescriptionRounds?.[1]);
 if(prescribedRounds!=null)template.plannedRounds=Math.max(1,Math.floor(prescribedRounds));
 return template;
}

function normalizeCircuitPerformance(performance){
 if(!performance||typeof performance!=='object')return {};
 const normalized={...performance,performed:Boolean(performance.performed)};
 const trips=numberOrNull(normalized.trips);
 const distance=numberOrNull(normalized.distancePerTrip);
 if(normalized.distanceMode==='known'&&trips!=null&&distance!=null)normalized.totalDistance=String(trips*distance);
 return normalized;
}

function normalizeCircuitComponent(component,index=0){
 if(!component||typeof component!=='object')return null;
 const normalized={
  ...component,
  id:String(component.id||component.exerciseId||`component-${index+1}`),
  order:Number(component.order)||index+1,
  exerciseId:String(component.exerciseId||component.id||`component-${index+1}`),
  resultMode:component.resultMode==='per_round'?'per_round':'shared',
  planned:component.planned&&typeof component.planned==='object'?{...component.planned}:null,
  directivePlanned:component.directivePlanned&&typeof component.directivePlanned==='object'?{...component.directivePlanned}:null,
  sharedResult:normalizeCircuitPerformance(component.sharedResult),
  roundResults:Array.isArray(component.roundResults)
   ?component.roundResults.map((result,roundIndex)=>({round:Number(result?.round)||roundIndex+1,...normalizeCircuitPerformance(result)}))
   :[]
 };
 return normalized;
}

function circuitComponentPerformance(component){
 if(!component)return [];
 if(component.resultMode==='per_round')return (component.roundResults||[]).map(result=>normalizeCircuitPerformance(result));
 return [normalizeCircuitPerformance(component.sharedResult)];
}

function hasCircuitPerformance(performance){
 if(!performance||typeof performance!=='object')return false;
 if(performance.performed)return true;
 return Object.entries(performance).some(([field,value])=>
  !['performed','round','direction','durationApproximate'].includes(field)&&value!==''&&value!=null&&value!==false
 );
}

function hasCircuitComponentResult(component){
 return circuitComponentPerformance(component).some(hasCircuitPerformance);
}

function legacyCircuitComponents(definition,result={}){
 const template=circuitTemplate(definition);
 return template.components.map((planned,index)=>{
  const performance={};
  if(planned.id==='farmerCarry')Object.assign(performance,{load:result.carryLoad||'',durationSeconds:result.carrySeconds||'',durationApproximate:true});
  if(planned.id==='lateralStepUps')performance.repsPerSide=result.stepReps||'';
  if(planned.id==='hardCardio')Object.assign(performance,{modality:result.modality||'',durationSeconds:result.intervalSeconds||''});
  if(planned.id==='rest')performance.durationSeconds=result.restSeconds||'';
  performance.performed=Object.entries(performance).some(([field,value])=>field!=='durationApproximate'&&value!==''&&value!=null)
   ||Boolean(result.completed&&['farmerCarry','lateralStepUps','hardCardio','rest'].includes(planned.id));
  return normalizeCircuitComponent({
   id:planned.id,order:planned.order||index+1,exerciseId:planned.exerciseId,name:planned.name,type:planned.type,
   prescription:planned.prescription,planned:clone(planned.planned||{}),resultMode:'shared',sharedResult:performance
  },index);
 });
}

function circuitResultComponents(definition,result={}){
 const components=Array.isArray(result.components)&&result.components.length
  ?result.components.map(normalizeCircuitComponent).filter(Boolean)
  :legacyCircuitComponents(definition,result);
 return components.sort((a,b)=>a.order-b.order);
}

function circuitComponentsForRender(definition,state,directive){
 const template=circuitTemplate(definition);
 const baselineById=new Map(template.components.map(component=>[component.id,component]));
 const directiveComponents=directive?.circuitDirective?.components||[];
 const displayPlan=directiveComponents.length?directiveComponents:template.components;
 const saved=circuitResultComponents(definition,state);
 const savedById=new Map(saved.filter(hasCircuitComponentResult).map(component=>[component.id,component]));
 const rendered=displayPlan.map((component,index)=>{
  const prior=savedById.get(component.id);
  savedById.delete(component.id);
  const baseline=baselineById.get(component.id);
  return normalizeCircuitComponent({
   ...component,
   ...(prior||{}),
   id:component.id,
   order:component.order||index+1,
   exerciseId:component.exerciseId,
   name:component.name,
   type:component.type,
   prescription:component.prescription,
   planned:baseline?clone(baseline.planned||{}):prior?.planned||null,
   directivePlanned:directiveComponents.length?clone(component.planned||{}):prior?.directivePlanned||null
  },index);
 });
 savedById.forEach(component=>rendered.push(normalizeCircuitComponent(component,rendered.length)));
 return rendered.sort((a,b)=>a.order-b.order);
}

function circuitInput(field,label,value,{type='number',min=0,max=null,step='.5',placeholder='',className=''}={}){
 return `<label class="${attr(className)}">${label}<input data-circuit-field="${attr(field)}" type="${attr(type)}" value="${attr(value)}" ${type==='number'&&min!=null?`min="${min}"`:''} ${type==='number'&&max!=null?`max="${max}"`:''} ${type==='number'?`step="${step}" inputmode="decimal"`:''} placeholder="${attr(placeholder)}"></label>`;
}

function circuitSelect(field,label,value,options,{className=''}={}){
 const normalized=options.map(option=>typeof option==='object'?option:{value:String(option),label:String(option)});
 return `<label class="${attr(className)}">${label}<select data-circuit-field="${attr(field)}"><option value="">Select…</option>${normalized.map(option=>
  `<option value="${attr(option.value)}" ${String(option.value)===String(value??'')?'selected':''}>${esc(option.label)}</option>`
 ).join('')}</select></label>`;
}

function circuitCheckbox(field,label,checked){
 return `<label class="circuit-checkbox"><input data-circuit-field="${attr(field)}" type="checkbox" ${checked?'checked':''}><span>${esc(label)}</span></label>`;
}

function isTankM4Component(component,performance={}){
 const equipment=performance.equipmentLabel||component?.directivePlanned?.equipmentLabel||component?.planned?.equipmentLabel||'';
 return /\bTANK M4\b/i.test(equipment);
}

function circuitPerformanceFields(component,performance={}){
 const type=component.type;
 const commonNotes=type==='sled'?circuitInput('notes','Component notes',performance.notes,{type:'text',min:null,placeholder:'Technique, setup, or anything unusual'}):'';
 if(type==='carry')return grid(
  circuitInput('load','Load per hand (lb)',performance.load),
  circuitInput('durationSeconds','Duration (sec)',performance.durationSeconds,{step:'1'}),
  circuitCheckbox('durationApproximate','Approximate duration',Boolean(performance.durationApproximate)),
  circuitInput('rpe','Component RPE',performance.rpe,{min:1,max:10,step:'.5'})
 );
 if(type==='reps')return grid(
  circuitInput('repsPerSide','Repetitions per side',performance.repsPerSide,{step:'1'}),
  circuitInput('rpe','Component RPE',performance.rpe,{min:1,max:10,step:'.5'})
 );
 if(type==='cardio')return grid(
  circuitSelect('modality','Modality',performance.modality,component.modalities||['Bike','Rower','Elliptical','Short safe sprint']),
  circuitInput('durationSeconds','Hard interval (sec)',performance.durationSeconds,{step:'1'}),
  circuitCheckbox('durationApproximate','Approximate duration',Boolean(performance.durationApproximate)),
  circuitInput('rpe','Component RPE',performance.rpe,{min:1,max:10,step:'.5'})
 );
 if(type==='rest')return grid(
  circuitInput('durationSeconds','Rest duration (sec)',performance.durationSeconds,{step:'1'})
 );
 if(type==='sled'){
  const loadMode=performance.loadMode||'';
  const distanceMode=performance.distanceMode||'';
  const direction=performance.direction||component.directivePlanned?.direction||component.planned?.direction||'';
  const tankNoPlateLoading=isTankM4Component(component,performance);
  const loadFields=tankNoPlateLoading
   ?['loadMode','addedPlateWeight','emptySledWeight','totalSystemWeight'].map(field=>{
    const value=performance[field];
    return value===''||value==null?'':`<input data-circuit-field="${field}" type="hidden" value="${attr(value)}">`;
   }).join('')
   :[
    circuitSelect('loadMode','Weight recorded as',loadMode,[
     {value:'added_only',label:'Added plates only · sled weight unknown'},
     {value:'added_plus_sled',label:'Added plates + known sled weight'},
     {value:'total',label:'Known total system weight'},
     {value:'unknown',label:'Weight unknown'}
    ]),
    circuitInput('addedPlateWeight','Added plate weight (lb)',performance.addedPlateWeight,{className:['added_only','added_plus_sled'].includes(loadMode)?'':'hidden'}),
    circuitInput('emptySledWeight','Empty sled weight (lb)',performance.emptySledWeight,{className:loadMode==='added_plus_sled'?'':'hidden'}),
    circuitInput('totalSystemWeight','Total system weight (lb)',performance.totalSystemWeight,{className:loadMode==='total'?'':'hidden'})
   ].join('');
  return `<input data-circuit-field="direction" type="hidden" value="${attr(direction)}">${grid(
   circuitInput('trips','Trips',performance.trips,{step:'1'}),
   circuitSelect('distanceMode','Distance recorded as',distanceMode,[
    {value:'known',label:'Known distance per trip'},{value:'lane_unknown',label:'Gym lane · length unknown'},{value:'unknown',label:'Unknown distance'}
   ]),
   circuitInput('distancePerTrip','Distance per trip',performance.distancePerTrip,{className:distanceMode==='known'?'':'hidden'}),
   circuitSelect('distanceUnit','Distance unit',performance.distanceUnit,['yd','m'],{className:distanceMode==='known'?'':'hidden'}),
   circuitInput('distanceLabel','Lane / distance label',performance.distanceLabel,{type:'text',min:null,placeholder:'One gym lane',className:distanceMode==='lane_unknown'?'':'hidden'}),
   loadFields,
   circuitInput('durationSeconds','Duration (sec)',performance.durationSeconds,{step:'1'}),
   circuitInput('equipmentLabel','Sled / equipment label',performance.equipmentLabel,{type:'text',min:null,placeholder:'Same sled as Aug 5'}),
   circuitInput('surface','Surface',performance.surface,{type:'text',min:null,placeholder:'Turf, rubber floor, etc.'}),
   circuitInput('rpe','Component RPE',performance.rpe,{min:1,max:10,step:'.5'})
  )}${tankNoPlateLoading?'<p class="tank-load-note" data-tank-no-plates>TANK M4 Level 3 is the resistance setting; no plate load is recorded.</p>':''}<p class="calculated-sled" data-sled-calculation><span data-sled-total-distance>Total distance: —</span><span data-sled-total-load>${tankNoPlateLoading?'Resistance: Level 3 · no plate load':'Total system weight: —'}</span></p>${commonNotes}`;
 }
 return commonNotes;
}

function effectiveComponentPlan(component){
 return component.directivePlanned||component.planned||null;
}

function circuitPerformanceSummary(component,performance={}){
 if(!hasCircuitPerformance(performance))return 'Not logged';
 const parts=[];
 if(component.type==='carry'){
  if(performance.load)parts.push(`${performance.load} lb/hand`);
  if(performance.durationSeconds)parts.push(`${performance.durationApproximate?'~':''}${performance.durationSeconds} sec`);
 }else if(component.type==='reps'){
  if(performance.repsPerSide)parts.push(`${performance.repsPerSide}/side`);
 }else if(['cardio','rest'].includes(component.type)){
  if(performance.modality)parts.push(performance.modality);
  if(performance.durationSeconds)parts.push(`${performance.durationApproximate?'~':''}${performance.durationSeconds} sec`);
 }else if(component.type==='sled'){
  const tankNoPlateLoading=isTankM4Component(component,performance);
  if(performance.trips)parts.push(`${performance.trips} trip${Number(performance.trips)===1?'':'s'}`);
  if(performance.distanceMode==='known'&&performance.distancePerTrip){
   parts.push(`${performance.distancePerTrip} ${performance.distanceUnit||''}/trip`.trim());
   const totalDistance=sledTotalDistance(performance);
   if(totalDistance!=null&&Number(performance.trips)>1)parts.push(`${formatLoad(totalDistance)} ${performance.distanceUnit||''} total`.trim());
  }
  else if(performance.distanceMode==='lane_unknown')parts.push(performance.distanceLabel||'gym lane');
  else parts.push('distance unknown');
  if(tankNoPlateLoading&&!['added_only','added_plus_sled','total'].includes(performance.loadMode))parts.push('TANK M4 Level 3 · no plate load');
  else if(performance.loadMode==='added_only'&&performance.addedPlateWeight)parts.push(`${performance.addedPlateWeight} lb added · total unknown`);
  else if(performance.loadMode==='added_plus_sled')parts.push(`${sledTotalSystemWeight(performance)??'unknown'} lb total`);
  else if(performance.loadMode==='total'&&performance.totalSystemWeight)parts.push(`${performance.totalSystemWeight} lb total`);
  else parts.push('weight unknown');
  if(performance.durationSeconds)parts.push(`${performance.durationSeconds} sec`);
  if(performance.equipmentLabel)parts.push(performance.equipmentLabel);
  if(performance.surface)parts.push(performance.surface);
 }
 if(performance.rpe)parts.push(`RPE ${performance.rpe}`);
 return parts.join(' · ')||'Performed · details not recorded';
}

function circuitComponentSummary(component){
 const performances=circuitComponentPerformance(component).filter(hasCircuitPerformance);
 if(!performances.length)return 'Not logged';
 if(component.resultMode==='per_round')return performances.map(performance=>`R${performance.round}: ${circuitPerformanceSummary(component,performance)}`).join(' · ');
 return circuitPerformanceSummary(component,performances[0]);
}

function componentAdherenceValue(detail){
 return ADHERENCE_LABELS[detail?.value]||ADHERENCE_LABELS.not_assessable;
}

function circuitComponentMarkup(component,rounds){
 const shared=normalizeCircuitPerformance(component.sharedResult);
 const roundResults=Array.from({length:Math.max(1,Number(rounds)||2)},(_,index)=>{
  const prior=(component.roundResults||[]).find(result=>Number(result.round)===index+1)||{round:index+1};
  return {round:index+1,...normalizeCircuitPerformance(prior)};
 });
 const plan=effectiveComponentPlan(component);
 const effectivePlan=effectiveComponentPlan(component);
 const adherence=hasCircuitComponentResult(component)
  ?circuitComponentAdherence(effectivePlan?{...component,planned:effectivePlan}:null,component)
  :{value:'not_assessable',reasons:[]};
 return `<details class="circuit-component" data-component-id="${attr(component.id)}" data-component-config="${attr(JSON.stringify({
  id:component.id,order:component.order,exerciseId:component.exerciseId,name:component.name,type:component.type,prescription:component.prescription,
  modalities:component.modalities||[],planned:component.planned,directivePlanned:component.directivePlanned
 }))}">
  <summary>
   <span class="circuit-component-order">${component.order}</span>
   <span><strong>${esc(component.name)}</strong><small>${esc(component.prescription||'Record the completed component')}</small></span>
   <span class="circuit-component-status" data-component-status>${esc(circuitComponentSummary(component))}</span>
  </summary>
  <div class="circuit-component-body">
   <div class="circuit-component-controls">
    <label class="check-label" data-component-performed-wrap><input data-component-performed type="checkbox" ${circuitComponentPerformance(component).some(performance=>performance.performed)?'checked':''}><span>Performed</span></label>
    <label>Result applies to<select data-component-mode><option value="shared" ${component.resultMode!=='per_round'?'selected':''}>All completed rounds</option><option value="per_round" ${component.resultMode==='per_round'?'selected':''}>Different by round</option></select></label>
   </div>
   <div data-component-shared class="${component.resultMode==='per_round'?'hidden':''}">${circuitPerformanceFields(component,shared)}</div>
   <div data-component-rounds class="circuit-round-results ${component.resultMode==='per_round'?'':'hidden'}">
    ${roundResults.map(result=>`<fieldset data-component-round="${result.round}"><legend>Round ${result.round}</legend>${circuitCheckbox('performed','Performed this round',Boolean(result.performed))}${circuitPerformanceFields(component,result)}</fieldset>`).join('')}
   </div>
   ${plan?.targetRpe?`<p class="muted circuit-component-target">Target component RPE ${esc(plan.targetRpe)}</p>`:''}
   <p class="circuit-component-adherence adherence-${attr(adherence.value)}" data-component-adherence>${esc(componentAdherenceValue(adherence))}</p>
  </div>
 </details>`;
}

function circuitFields(definition,state,directive){
 const template=circuitTemplate(definition);
 const applied=directive?.circuitDirective?directive:null;
 const plannedRounds=applied?.circuitDirective?.plannedRounds||template.plannedRounds||2;
 const rounds=state.rounds||plannedRounds;
 const components=circuitComponentsForRender(definition,state,applied);
 const directiveSnapshot=applied?{
  id:applied.id,scope:applied.scope||'next_occurrence',effectiveDate:applied.effectiveDate||'',text:applied.text||'',reason:applied.reason||'',
  circuitDirective:clone(applied.circuitDirective)
 }:null;
 return `<section class="circuit-logger" data-circuit-version="${attr(definition.circuitVersion||'')}" data-planned-rounds="${attr(plannedRounds)}" ${directiveSnapshot?`data-circuit-directive="${attr(JSON.stringify(directiveSnapshot))}"`:''}>
  <div class="circuit-overall">
   ${grid(
    select('rounds','Rounds completed',state.rounds,circuitRoundOptions(state.rounds)),
    text('totalTime','Total circuit time',state.totalTime,'8:30'),
    num('rpe','Overall circuit RPE',state.rpe,1,10,1)
   )}
   <button class="secondary subtle" type="button" data-fill-circuit-plan>${applied?'Performed as directed':'Performed as planned'}</button>
   <p class="muted">This applies the known targets to all completed rounds. Sled setup, timing, surface, and RPE remain blank until you record them.</p>
  </div>
  <div class="circuit-component-list">
   ${components.map(component=>circuitComponentMarkup(component,rounds)).join('')}
  </div>
  ${applied?'<div class="directive-adherence" data-directive-adherence>Directive result: not assessed yet</div>':''}
 </section>`;
}

function sledTotalSystemWeight(performance){
 if(performance?.loadMode==='total')return numberOrNull(performance.totalSystemWeight);
 if(performance?.loadMode!=='added_plus_sled')return null;
 const added=numberOrNull(performance.addedPlateWeight);
 const sled=numberOrNull(performance.emptySledWeight);
 return added==null||sled==null?null:added+sled;
}

function sledTotalDistance(performance){
 if(performance?.distanceMode!=='known')return null;
 const trips=numberOrNull(performance.trips);
 const perTrip=numberOrNull(performance.distancePerTrip);
 return trips==null||perTrip==null?null:trips*perTrip;
}

function plannedValueMatches(actual,expected,tolerance=0){
 if(actual===''||actual==null)return false;
 return Math.abs(Number(actual)-Number(expected))<=tolerance;
}

function circuitPerformanceAdherence(plannedComponent,component,performance){
 if(!hasCircuitPerformance(performance))return {value:'partial',reasons:[adherenceReason('component_not_recorded',{componentName:component.name})]};
 if(!plannedComponent)return {value:'modified',reasons:[adherenceReason('unplanned_component_added',{componentName:component.name})]};
 const planned=plannedComponent.planned||plannedComponent;
 const reasons=[];
 let partial=false,below=false,modified=false;
 const name=component.name;
 if(planned.load!==''&&planned.load!=null){
  if(performance.load===''||performance.load==null)partial=true;
  else if(!plannedValueMatches(performance.load,planned.load,.5)){
   const code=Number(performance.load)>Number(planned.load)?'load_above_target':'load_below_target';
   reasons.push(adherenceReason(code,{componentName:name,actual:Number(performance.load),expected:Number(planned.load)}));
   modified=true;
  }
 }
 if(planned.repsPerSide!==''&&planned.repsPerSide!=null){
  if(performance.repsPerSide===''||performance.repsPerSide==null)partial=true;
  else if(Number(performance.repsPerSide)<Number(planned.repsPerSide)){
   reasons.push(adherenceReason('reps_below_minimum',{componentName:name,actual:Number(performance.repsPerSide),expected:Number(planned.repsPerSide)}));
   below=true;
  }
 }
 if(planned.durationSeconds!==''&&planned.durationSeconds!=null){
  if(performance.durationSeconds===''||performance.durationSeconds==null)partial=true;
  else{
   const tolerance=planned.durationApproximate?5:2;
   const actual=Number(performance.durationSeconds),expected=Number(planned.durationSeconds);
   if(actual<expected-tolerance){
    reasons.push(adherenceReason('duration_below_minimum',{componentName:name,actual,expected}));
    below=true;
   }else if(actual>expected+tolerance){
    reasons.push(adherenceReason('duration_above_target',{componentName:name,actual,expected}));
    modified=true;
   }
  }
 }
 if(planned.trips!==''&&planned.trips!=null){
  if(performance.trips===''||performance.trips==null)partial=true;
  else if(Number(performance.trips)<Number(planned.trips)){
   reasons.push(adherenceReason('reps_below_minimum',{componentName:name,actual:Number(performance.trips),expected:Number(planned.trips)}));
   below=true;
  }
 }
 if(planned.targetRpe){
  if(performance.rpe===''||performance.rpe==null)partial=true;
  else{
   const range=String(planned.targetRpe).match(/(\d+(?:\.\d+)?)\s*[–—-]\s*(\d+(?:\.\d+)?)/);
   if(range&&(Number(performance.rpe)<Number(range[1])||Number(performance.rpe)>Number(range[2]))){
    reasons.push(adherenceReason('other',{componentName:name,message:`${name}: RPE ${performance.rpe} was outside the ${planned.targetRpe} directive target`}));
    modified=true;
   }
  }
 }
 if(partial)reasons.push(adherenceReason('component_not_recorded',{componentName:name}));
 if(modified)return {value:'modified',reasons};
 if(below)return {value:'below_target',reasons};
 if(partial)return {value:'partial',reasons};
 return {value:'met',reasons:[]};
}

function combineComponentAdherence(details,{coachDirected=false}={}){
 const reasons=details.flatMap(detail=>detail.reasons||[]);
 if(coachDirected)reasons.push(adherenceReason('coach_directed_change'));
 const unique=[];
 const seen=new Set();
 reasons.forEach(reason=>{
  const key=JSON.stringify([reason.code,reason.componentName,reason.round,reason.actual,reason.expected,reason.message]);
  if(!seen.has(key)){seen.add(key);unique.push(reason)}
 });
 if(coachDirected||details.some(detail=>detail.value==='modified'))return {value:'modified',reasons:unique};
 if(details.some(detail=>detail.value==='below_target'))return {value:'below_target',reasons:unique};
 if(details.some(detail=>detail.value==='partial'))return {value:'partial',reasons:unique};
 if(details.length&&details.every(detail=>detail.value==='met'))return {value:'met',reasons:[]};
 return {value:'not_assessable',reasons:unique};
}

function circuitComponentAdherence(plannedComponent,component){
 const performances=circuitComponentPerformance(component);
 const details=performances.map(performance=>circuitPerformanceAdherence(plannedComponent,component,performance));
 return combineComponentAdherence(details);
}

function circuitRoundAdherence(result,plannedRounds){
 if(plannedRounds==null)return {value:'not_assessable',reasons:[]};
 const actual=numberOrNull(result?.rounds);
 if(actual==null)return {value:'partial',reasons:[adherenceReason('component_not_recorded',{componentName:'Completed circuit rounds'})]};
 if(actual<Number(plannedRounds))return {value:'below_target',reasons:[adherenceReason('other',{message:`${formatLoad(actual)} rounds completed vs exactly ${formatLoad(plannedRounds)} prescribed`})]};
 if(actual>Number(plannedRounds))return {value:'modified',reasons:[adherenceReason('other',{message:`${formatLoad(actual)} rounds completed vs exactly ${formatLoad(plannedRounds)} prescribed`})]};
 return {value:'met',reasons:[]};
}

function circuitAdherenceAgainstComponents(definition,result,plannedComponents,{coachDirected=false,plannedRounds=null}={}){
 const actual=circuitResultComponents(definition,result);
 const actualById=new Map(actual.map(component=>[component.id,component]));
 const details=[];
 plannedComponents.forEach(planned=>{
  const component=actualById.get(planned.id)||normalizeCircuitComponent({...planned,planned:planned.planned,sharedResult:{}},details.length);
  actualById.delete(planned.id);
  details.push(circuitComponentAdherence(planned,component));
 });
 actualById.forEach(component=>{
  if(hasCircuitComponentResult(component))details.push(circuitComponentAdherence(null,component));
 });
 if(plannedRounds!=null)details.push(circuitRoundAdherence(result,plannedRounds));
 return combineComponentAdherence(details,{coachDirected});
}

function circuitAdherenceDetail(definition,result){
 const template=circuitTemplate(definition);
 if(!template.components.length)return {value:'not_assessable',reasons:[]};
 return circuitAdherenceAgainstComponents(definition,result,template.components,{coachDirected:Boolean(result?.appliedCoachDirective?.id),plannedRounds:template.plannedRounds});
}

function circuitDirectiveAdherenceDetail(definition,result){
 const directive=result?.appliedCoachDirective?.circuitDirective;
 if(!directive?.components?.length)return {value:'not_assessable',reasons:[]};
 return circuitAdherenceAgainstComponents(definition,result,directive.components,{plannedRounds:directive.plannedRounds});
}

function circuitRoundOptions(savedRounds){
 const options=['0','1','2'];
 const saved=String(savedRounds||'');
 if(saved&&!options.includes(saved))options.push({value:saved,label:`${saved} (legacy saved value)`});
 return options;
}

function weightedFields(definition,state,setPlan){
 const variation=state.variation||definition.defaultVariation||'';
 const variationUnits=definition.variationUnits||{};
 const activeUnit=variationUnits[variation]||definition.unit;
 const barWeights=definition.barWeights||{};
 const perSideVariations=definition.perSideVariations||[];
 const usesBar=Object.prototype.hasOwnProperty.call(barWeights,variation);
 const perSide=usesBar&&perSideVariations.includes(variation);
 const validMode=['platesPerSide','plates','total'].includes(state.loadMode);
 const mode=usesBar
  ?(validMode?state.loadMode:(state.load!==''&&state.load!=null?'total':perSide?'platesPerSide':'plates'))
  :'';
 const barWeight=usesBar
  ?(state.barWeight!==''&&state.barWeight!=null?state.barWeight:(mode==='total'?'':barWeights[variation]))
  :'';
 const presetOptions=definition.barWeightOptions||[];
 const matchesPreset=presetOptions.some(value=>Number(value)===Number(barWeight));
 const preset=matchesPreset?String(barWeight):'custom';
 const loadLabel=mode==='platesPerSide'?'Plate weight per side (lb)':mode==='plates'?'Plate load, both sides combined (lb)':usesBar?'Total load (lb)':`Load (${activeUnit})`;
 const plateControlId=`plate-${String(definition.id||'exercise').replace(/[^a-zA-Z0-9_-]/g,'-')}`;
 return `<div class="weighted-load" data-unit="${attr(activeUnit)}"
   data-bar-weights="${attr(JSON.stringify(barWeights))}"
   data-per-side-variations="${attr(JSON.stringify(perSideVariations))}"
   data-bar-options="${attr(JSON.stringify(presetOptions))}"
   data-variation-units="${attr(JSON.stringify(variationUnits))}"
   data-target-load="${attr(definition.targetLoad??'')}"
   data-target-load-variation="${attr(definition.targetLoadVariation||'')}"
   data-active-variation="${attr(variation)}"
   data-active-bar-variation="${attr(usesBar?variation:'')}">
  <div class="form-grid">
   <label><span data-load-label>${esc(loadLabel)}</span><input data-field="load" type="number" value="${attr(state.load)}" min="0" step=".5" inputmode="decimal"></label>
   <label data-load-mode-wrap class="${usesBar?'':'hidden'}">Weight entered as
    <select data-field="loadMode">
     <option value="platesPerSide" ${mode==='platesPerSide'?'selected':''}>Plates per side + bar</option>
     <option value="plates" ${mode==='plates'?'selected':''}>Combined plates + bar</option>
     <option value="total" ${mode==='total'?'selected':''}>Total weight</option>
    </select>
   </label>
   <label data-bar-preset-wrap class="${usesBar&&mode!=='total'&&presetOptions.length?'':'hidden'}">Bar weight
    <select data-bar-preset>
     ${presetOptions.map(value=>`<option value="${value}" ${preset===String(value)?'selected':''}>${value} lb</option>`).join('')}
     <option value="custom" ${preset==='custom'?'selected':''}>Custom</option>
    </select>
   </label>
   <label data-bar-weight-wrap class="${usesBar&&mode!=='total'&&(!presetOptions.length||preset==='custom')?'':'hidden'}">Custom bar / starting resistance (lb)
    <input data-field="barWeight" type="number" value="${attr(barWeight)}" min="0" step=".5" inputmode="decimal">
   </label>
   ${setCountSelect(state.sets,setPlan)}
   ${num('rpe','Exercise RPE',state.rpe,1,10)}
  </div>
  <div class="calculated-load ${usesBar?'':'hidden'}" data-calculated-load>
   <span data-calculated-load-label>Total training load</span>
   <strong data-total-load>—</strong>
   <small data-load-breakdown></small>
  </div>
  <details class="plate-calculator hidden" data-plate-calculator>
   <summary><span>Plate calculator</span><small data-plate-summary>Plan plates</small></summary>
   <div class="plate-calculator-body">
    <label><span data-plate-target-label>Planned total weight (lb)</span>
     <input id="${plateControlId}-target" data-plate-target type="text" inputmode="decimal" autocomplete="off" aria-describedby="${plateControlId}-result ${plateControlId}-note">
    </label>
    <div class="plate-adjustments" role="group" aria-label="Adjust planned total weight">
     <button class="secondary subtle" type="button" data-plate-adjust="-10">−10 lb</button>
     <button class="secondary subtle" type="button" data-plate-adjust="-5">−5 lb</button>
     <button class="secondary subtle" type="button" data-plate-adjust="5">+5 lb</button>
     <button class="secondary subtle" type="button" data-plate-adjust="10">+10 lb</button>
    </div>
    <div id="${plateControlId}-result" class="plate-result" data-plate-result role="status" aria-live="polite" aria-atomic="true"></div>
    <div class="plate-alternatives" data-plate-alternatives role="group" aria-label="Loadable alternatives"></div>
    <button class="primary" type="button" data-plate-apply disabled>Apply load</button>
    <small id="${plateControlId}-note" class="plate-calculator-note" data-plate-note>Loading helper only. It does not change the coach prescription.</small>
   </div>
  </details>
 </div>${setRepLogger(state,setPlan,'weighted',definition)}`;
}

function bindExerciseControls(){
 document.querySelectorAll('.exercise-complete').forEach(input=>input.onchange=()=>{
  const card=input.closest('.exercise-card');
  card.classList.toggle('completed',input.checked);
  updateWorkoutFlow();
  scheduleDraft();
  if(input.checked){
   const next=workoutFlowState().next?.card;
   if(next&&next!==card){
    if(!expandAllExercises)card.open=false;
    next.open=true;
    setTimeout(()=>next.scrollIntoView({behavior:'smooth',block:'start'}),120);
   }
  }else card.open=true;
 });
 document.querySelectorAll('[data-fill-prescribed]').forEach(button=>button.onclick=()=>fillPrescribedResult(button.closest('.exercise-card')));
 bindSetControls();
 bindWeightedLoadControls();
 bindCircuitControls();
 bindPreviousResultControls();
 document.querySelectorAll('[data-field="runStage"]').forEach(selectInput=>selectInput.onchange=()=>{
 const card=selectInput.closest('.exercise-card');
 const stage=Number(selectInput.value);
 if(stage)applyRunStageDefaults(card,stage);
  prepareRunTimer(card,{clearCompletedRounds:true});
  updateRunCalculations(card);
  scheduleDraft();
 });
 bindRunTimers();
 bindRunCalculations();
}

function fillPrescribedResult(card){
 const index=[...document.querySelectorAll('.exercise-card')].indexOf(card);
 const definition=activeSessionDefinition?.exercises?.[index];
 const target=adherenceTarget(definition);
 if(!definition||!target)return;
 const sets=Number(target.sets)||getSetPlan(definition)?.default||0;
 const setCount=card.querySelector('.set-count-select');
 if(setCount&&sets){
  setCount.value=String(sets);
  setCount.dispatchEvent(new Event('change',{bubbles:true}));
 }
 if(target.kind==='reps'){
  const targets=repetitionTargetsForFill(target,sets);
  card.querySelectorAll('.set-rep-select').forEach((selectInput,inputIndex)=>{
   const prescribedValue=targets[inputIndex]??target.minReps;
   const custom=selectInput.closest('label').querySelector('.custom-reps');
   if(prescribedValue==null){
    selectInput.value='';
    if(custom){
     custom.value='';
     custom.classList.add('hidden');
    }
    return;
   }
   const value=String(prescribedValue);
   if([...selectInput.options].some(option=>option.value===value))selectInput.value=value;
   else{
    selectInput.value='custom';
    custom.value=value;
    custom.classList.remove('hidden');
   }
  });
  if(definition.targetLoad!=null){
   const variation=card.querySelector('[data-field="variation"]');
   if(variation&&definition.targetLoadVariation&&[...variation.options].some(option=>option.value===definition.targetLoadVariation)){
    variation.value=definition.targetLoadVariation;
    variation.dispatchEvent(new Event('change',{bubbles:true}));
   }
   const mode=card.querySelector('[data-field="loadMode"]');
   const load=card.querySelector('[data-field="load"]');
   const enteredLoad=prescribedEnteredLoad(definition.targetLoad,mode?.value,card.querySelector('[data-field="barWeight"]')?.value);
   if(load)load.value=formatLoad(enteredLoad);
   const panel=card.querySelector('.weighted-load');
   if(panel){
    resetPlateCalculatorPlan(panel);
    updateWeightedLoad(panel,variation?.value||definition.defaultVariation||'',false);
   }
  }
 }else if(target.kind==='timed'){
  const targets=target.minSecondsBySet||Array.from({length:sets},()=>target.minSeconds);
  card.querySelectorAll('[data-time-index]').forEach((input,inputIndex)=>{
   const seconds=targets[inputIndex]??target.minSeconds;
   if(seconds!=null)input.value=fmtSec(seconds);
  });
 }
 updateCardAdherence(card);
 updateExerciseCardSummary(card,index);
 scheduleDraft();
 toast(`${definition.name}: prescribed reps/time filled in`);
}

function repetitionTargetsForFill(target,sets){
 if(Array.isArray(target?.exactRepsBySet))return target.exactRepsBySet.slice(0,sets);
 return Array.from({length:sets},()=>target?.minReps);
}

function prescribedEnteredLoad(targetLoad,loadMode,barWeight){
 const target=Number(targetLoad);
 const bar=numberOrNull(barWeight)||0;
 if(loadMode==='platesPerSide')return Math.max(0,(target-bar)/2);
 if(loadMode==='plates')return Math.max(0,target-bar);
 return target;
}

function updateExerciseCardSummary(card,index=[...document.querySelectorAll('.exercise-card')].indexOf(card)){
 const definition=activeSessionDefinition?.exercises?.[index];
 const display=card?.querySelector('[data-card-result-summary]');
 if(!definition||!display)return;
 const prior=findSavedExercise(definition,activeSavedExercises,index)||{};
 const result=collectExerciseCard(card,definition,index,prior);
 const hasResult=Boolean(result.completed||hasMeaningfulResultData(result));
 display.textContent=hasResult?compactResultSummary(definition,result):'Tap to log result';
 display.classList.toggle('has-result',hasResult);
 const volumeSummary=card.querySelector('[data-rep-volume-summary]');
 if(volumeSummary){
  const prescribedSets=Number(volumeSummary.dataset.prescribedSets)||4;
  volumeSummary.textContent=repVolumeSummary(result.reps,prescribedSets).text;
 }
}

function refreshExerciseCardSummaryForEvent(target){
 const card=target?.closest?.('.exercise-card');
 if(card)updateExerciseCardSummary(card);
}

function scopeExerciseControlLabels(){
 document.querySelectorAll('.exercise-card').forEach((card,index)=>{
  const name=activeSessionDefinition?.exercises?.[index]?.name||`Exercise ${index+1}`;
  card.querySelectorAll('input, select, textarea, button').forEach(control=>{
   if(control.type==='hidden')return;
   let label='';
   if(control.classList.contains('exercise-complete'))label='Mark done';
   else if(control.matches('[data-fill-prescribed]'))label='Fill prescribed result';
   else{
    const wrappingLabel=control.closest('label');
    if(wrappingLabel){
     label=[...wrappingLabel.childNodes]
      .filter(node=>node.nodeType===3||node.nodeType===1&&node.tagName==='SPAN')
      .map(node=>node.textContent.trim()).filter(Boolean).join(' ');
    }
    if(!label)label=control.textContent.trim()||control.getAttribute('aria-label')||control.dataset.field||control.dataset.painField||'Control';
   }
   control.setAttribute('aria-label',`${name}: ${label}`);
  });
 });
}

function readCircuitPerformance(container){
 const performance={};
 container?.querySelectorAll('[data-circuit-field]').forEach(input=>{
  const field=input.dataset.circuitField;
  if(input.type==='checkbox'){
   performance[field]=input.checked;
   return;
  }
  const value=String(input.value??'').trim();
  if(value!=='')performance[field]=value;
 });
 return normalizeCircuitPerformance(performance);
}

function readCircuitComponents(card,definition){
 const logger=card.querySelector('.circuit-logger');
 if(!logger)return circuitResultComponents(definition,{});
 const rounds=Math.max(1,Number(card.querySelector('[data-field="rounds"]')?.value)||Number(logger.dataset.plannedRounds)||2);
 return [...logger.querySelectorAll('.circuit-component')].map((article,index)=>{
  let config={};
  try{config=JSON.parse(article.dataset.componentConfig||'{}')}catch{}
  const resultMode=article.querySelector('[data-component-mode]')?.value==='per_round'?'per_round':'shared';
  const sharedResult=readCircuitPerformance(article.querySelector('[data-component-shared]'));
  sharedResult.performed=Boolean(article.querySelector('[data-component-performed]')?.checked);
  const roundResults=[...article.querySelectorAll('[data-component-round]')]
   .filter(fieldset=>Number(fieldset.dataset.componentRound)<=rounds)
   .map(fieldset=>({round:Number(fieldset.dataset.componentRound),...readCircuitPerformance(fieldset)}));
  return normalizeCircuitComponent({...config,index,resultMode,sharedResult,roundResults},index);
 }).filter(Boolean);
}

function readCircuitDirective(card){
 const raw=card.querySelector('.circuit-logger')?.dataset.circuitDirective;
 if(!raw)return null;
 try{return JSON.parse(raw)}catch{return null}
}

function updateCircuitSledVisibility(container){
 const loadMode=container.querySelector('[data-circuit-field="loadMode"]')?.value||'';
 const distanceMode=container.querySelector('[data-circuit-field="distanceMode"]')?.value||'';
 const tankNoPlateLoading=Boolean(container.querySelector('[data-tank-no-plates]'));
 const toggle=(field,show)=>container.querySelector(`[data-circuit-field="${field}"]`)?.closest('label')?.classList.toggle('hidden',!show);
 toggle('distancePerTrip',distanceMode==='known');
 toggle('distanceUnit',distanceMode==='known');
 toggle('distanceLabel',distanceMode==='lane_unknown');
 toggle('addedPlateWeight',['added_only','added_plus_sled'].includes(loadMode));
 toggle('emptySledWeight',loadMode==='added_plus_sled');
 toggle('totalSystemWeight',loadMode==='total');
 const performance=readCircuitPerformance(container);
 const totalDistance=sledTotalDistance(performance);
 const totalLoad=sledTotalSystemWeight(performance);
 const distanceDisplay=container.querySelector('[data-sled-total-distance]');
 const loadDisplay=container.querySelector('[data-sled-total-load]');
 if(distanceDisplay)distanceDisplay.textContent=totalDistance==null?'Total distance: —':`Total distance: ${formatLoad(totalDistance)} ${performance.distanceUnit||''}`.trim();
 if(loadDisplay){
  loadDisplay.textContent=tankNoPlateLoading
   ?'Resistance: Level 3 · no plate load'
   :performance.loadMode==='added_only'
   ?'Total system weight: unknown'
   :totalLoad==null?'Total system weight: —':`Total system weight: ${formatLoad(totalLoad)} lb`;
 }
}

function copyCircuitPerformance(source,target){
 source.querySelectorAll('[data-circuit-field]').forEach(input=>{
  const match=target.querySelector(`[data-circuit-field="${input.dataset.circuitField}"]`);
  if(!match)return;
  if(input.type==='checkbox')match.checked=input.checked;
  else match.value=input.value;
 });
 updateCircuitSledVisibility(target);
}

function updateCircuitRoundVisibility(logger){
 const card=logger.closest('.exercise-card');
 const rounds=Math.max(1,Number(card.querySelector('[data-field="rounds"]')?.value)||Number(logger.dataset.plannedRounds)||2);
 logger.querySelectorAll('[data-component-round]').forEach(fieldset=>{
  fieldset.classList.toggle('hidden',Number(fieldset.dataset.componentRound)>rounds);
 });
}

function fillCircuitPlan(logger){
 const card=logger.closest('.exercise-card');
 const rounds=String(logger.dataset.plannedRounds||'2');
 const roundSelect=card.querySelector('[data-field="rounds"]');
 if(roundSelect)roundSelect.value=rounds;
 logger.querySelectorAll('.circuit-component').forEach(article=>{
  let config={};
  try{config=JSON.parse(article.dataset.componentConfig||'{}')}catch{}
  const planned=config.directivePlanned||config.planned||{};
  const mode=article.querySelector('[data-component-mode]');
  if(mode)mode.value='shared';
  article.querySelector('[data-component-shared]')?.classList.remove('hidden');
  article.querySelector('[data-component-rounds]')?.classList.add('hidden');
  article.querySelector('[data-component-performed-wrap]')?.classList.remove('hidden');
  const performed=article.querySelector('[data-component-performed]');
  if(performed)performed.checked=true;
  const shared=article.querySelector('[data-component-shared]');
  Object.entries(planned).forEach(([field,value])=>{
   const input=shared?.querySelector(`[data-circuit-field="${field}"]`);
   if(!input||['targetRpe','loadUnit','direction'].includes(field))return;
   if(input.type==='checkbox')input.checked=Boolean(value);
   else input.value=String(value??'');
  });
  updateCircuitSledVisibility(shared);
 });
 updateCircuitRoundVisibility(logger);
 updateCardAdherence(card);
 scheduleDraft();
 toast('Known circuit targets applied to all completed rounds. Add the actual effort and sled details.');
}

function bindCircuitControls(){
 document.querySelectorAll('.circuit-logger').forEach(logger=>{
  const card=logger.closest('.exercise-card');
  logger.querySelector('[data-fill-circuit-plan]')?.addEventListener('click',()=>fillCircuitPlan(logger));
  logger.querySelectorAll('.circuit-component').forEach(article=>{
   const mode=article.querySelector('[data-component-mode]');
   const shared=article.querySelector('[data-component-shared]');
   const rounds=article.querySelector('[data-component-rounds]');
   const performedWrap=article.querySelector('[data-component-performed-wrap]');
   mode?.addEventListener('change',()=>{
    const perRound=mode.value==='per_round';
    shared.classList.toggle('hidden',perRound);
    rounds.classList.toggle('hidden',!perRound);
    performedWrap?.classList.toggle('hidden',perRound);
    if(perRound){
     const performed=article.querySelector('[data-component-performed]')?.checked;
     article.querySelectorAll('[data-component-round]').forEach(fieldset=>{
      if(!hasCircuitPerformance(readCircuitPerformance(fieldset)))copyCircuitPerformance(shared,fieldset);
      const roundPerformed=fieldset.querySelector('[data-circuit-field="performed"]');
      if(roundPerformed)roundPerformed.checked=performed;
     });
    }
    updateCardAdherence(card);
    scheduleDraft();
   });
   article.querySelectorAll('[data-component-shared],[data-component-round]').forEach(updateCircuitSledVisibility);
   article.querySelectorAll('[data-component-shared],[data-component-round]').forEach(container=>{
    container.querySelectorAll('[data-circuit-field]').forEach(input=>{
     input.addEventListener('input',()=>updateCircuitSledVisibility(container));
     input.addEventListener('change',()=>updateCircuitSledVisibility(container));
    });
   });
  });
  card.querySelector('[data-field="rounds"]')?.addEventListener('change',()=>updateCircuitRoundVisibility(logger));
  updateCircuitRoundVisibility(logger);
  updateCardAdherence(card);
 });
}

function bindPreviousResultControls(){
 document.querySelectorAll('.exercise-card').forEach((card,index)=>{
  const definition=activeSessionDefinition?.exercises?.[index];
  const reference=card.querySelector('[data-result-reference]');
  if(!definition||!reference)return;
  const currentVariation=()=>card.querySelector('[data-field="variation"]')?.value||definition.defaultVariation||'';
  const render=()=>{reference.innerHTML=previousResultReference(definition,currentVariation())};
  card.querySelector('[data-field="variation"]')?.addEventListener('change',render);
  reference.onclick=event=>{
   if(!event.target.closest('[data-use-last-load]'))return;
   const templateId=isSkillMicrodoseEntry(activeSessionDefinition)?microdoseTemplateIdentity(activeSessionDefinition):'';
   const previous=previousResultData(definition,currentVariation(),{templateId}).selected;
   if(!previous?.comparable)return;
   applyPreviousLoad(card,definition,previous.exercise,currentVariation());
  };
 });
}

function applyPreviousLoad(card,definition,exercise,variation){
 const fields=reusableLoadFields(exercise);
 const load=card.querySelector('[data-field="load"]');
 if(!load||fields.load==='')return;
 load.value=fields.load;
 if(definition.type==='weighted'){
  const panel=card.querySelector('.weighted-load');
  const mode=panel?.querySelector('[data-field="loadMode"]');
  const barWeight=panel?.querySelector('[data-field="barWeight"]');
  if(mode)mode.value=fields.loadMode||'total';
  if(barWeight)barWeight.value=fields.barWeight||'';
  const preset=panel?.querySelector('[data-bar-preset]');
  if(preset&&fields.barWeight){
   preset.value=[...preset.options].some(option=>option.value===fields.barWeight)?fields.barWeight:'custom';
  }
  if(panel){
   resetPlateCalculatorPlan(panel);
   updateWeightedLoad(panel,variation,false);
  }
 }
 updateCardAdherence(card);
 updateExerciseCardSummary(card);
 scheduleDraft();
 toast('Last load applied. Other results unchanged.');
}

function plateCalculatorKind(barWeights,variation){
 if(Object.prototype.hasOwnProperty.call(barWeights||{},variation))return 'bar';
 if(PLATE_ONLY_VARIATIONS.has(variation))return 'platesOnly';
 return '';
}

function resetPlateCalculatorPlan(panel){
 const calculator=panel?.querySelector?.('[data-plate-calculator]');
 if(calculator)delete calculator.dataset.targetDirty;
}

function shouldSyncPlateCalculatorTarget(syncTarget,targetDirty){
 return Boolean(syncTarget)&&targetDirty!=='true';
}

function plateCalculatorPlanSurvivesVariation(previousVariation,nextVariation,barWeights={}){
 return plateCalculatorKind(barWeights,previousVariation)==='bar'
  &&plateCalculatorKind(barWeights,nextVariation)==='bar';
}

function weightedVariationTransition(previousVariation,nextVariation,state,barWeights={},perSideVariations=[]){
 if(!previousVariation||previousVariation===nextVariation)return null;
 const previousKind=plateCalculatorKind(barWeights,previousVariation);
 const nextKind=plateCalculatorKind(barWeights,nextVariation);
 const previousVariationId=variationIdFor(previousVariation);
 const nextVariationId=variationIdFor(nextVariation);
 const switchesPulldownSetup=previousVariationId!==nextVariationId
  &&PULLDOWN_VARIATION_IDS.has(previousVariationId)
  &&PULLDOWN_VARIATION_IDS.has(nextVariationId);
 const switchesLegPressSetup=previousVariationId!==nextVariationId
  &&LEG_PRESS_VARIATION_IDS.has(previousVariationId)
  &&LEG_PRESS_VARIATION_IDS.has(nextVariationId);
 const switchesLegCurlSetup=previousVariationId!==nextVariationId
  &&LEG_CURL_VARIATION_IDS.has(previousVariationId)
  &&LEG_CURL_VARIATION_IDS.has(nextVariationId);
 const switchesAssistedDipSetup=previousVariationId!==nextVariationId
  &&ASSISTED_DIP_VARIATION_IDS.has(previousVariationId)
  &&ASSISTED_DIP_VARIATION_IDS.has(nextVariationId);
 const hasLoad=numberOrNull(state?.load)!=null;
 if(previousKind==='bar'&&nextKind==='bar'){
  const total=totalLoadValue(state);
  const nextBar=numberOrNull(barWeights[nextVariation]);
  const nextMode=perSideVariations.includes(nextVariation)?'platesPerSide':'plates';
  if(total==null){
   return {load:'',loadMode:nextMode,barWeight:nextBar==null?'':formatLoad(nextBar),cleared:false,preservedTotal:null};
  }
  if(nextBar==null||total<nextBar){
   return {load:formatLoad(total),loadMode:'total',barWeight:'',cleared:false,preservedTotal:total};
  }
  return {
   load:formatLoad(prescribedEnteredLoad(total,nextMode,nextBar)),
   loadMode:nextMode,
   barWeight:formatLoad(nextBar),
   cleared:false,
   preservedTotal:total
  };
 }
 if(previousKind||nextKind||switchesPulldownSetup||switchesLegPressSetup||switchesLegCurlSetup||switchesAssistedDipSetup){
  return {load:'',loadMode:'',barWeight:'',cleared:hasLoad,preservedTotal:null};
 }
 return null;
}

function plateStackOptions(perSideTarget,denominations=PLATE_CALCULATOR_DENOMINATIONS){
 const requested=Number(perSideTarget);
 if(!Number.isFinite(requested)||requested<0||requested>5000)return null;
 const scale=100;
 const target=Math.round(requested*scale);
 const coins=[...new Set(denominations
  .map(value=>Math.round(Number(value)*scale))
  .filter(value=>Number.isFinite(value)&&value>0))]
  .sort((left,right)=>right-left);
 if(!coins.length)return null;
 const limit=target+Math.min(...coins);
 const unreachable=1_000_000;
 const counts=new Int32Array(limit+1);
 const picks=new Int16Array(limit+1);
 counts.fill(unreachable);
 picks.fill(-1);
 counts[0]=0;
 for(let weight=1;weight<=limit;weight+=1){
  coins.forEach((coin,index)=>{
   if(coin>weight||counts[weight-coin]===unreachable)return;
   const candidate=counts[weight-coin]+1;
   if(candidate<counts[weight]){
    counts[weight]=candidate;
    picks[weight]=index;
   }
  });
 }
 const build=weight=>{
  if(weight<0||weight>limit||counts[weight]===unreachable)return null;
  const plateCounts=Array(coins.length).fill(0);
  for(let remaining=weight;remaining>0;remaining-=coins[picks[remaining]]){
   if(picks[remaining]<0)return null;
   plateCounts[picks[remaining]]+=1;
  }
  return {
   perSide:weight/scale,
   plates:coins.map((coin,index)=>({weight:coin/scale,count:plateCounts[index]})).filter(plate=>plate.count)
  };
 };
 let lower=target;
 let higher=target;
 while(lower>=0&&counts[lower]===unreachable)lower-=1;
 while(higher<=limit&&counts[higher]===unreachable)higher+=1;
 return {
  exact:counts[target]!==unreachable,
  requested:target/scale,
  lower:build(lower),
  higher:build(higher)
 };
}

function plateCalculatorOptions(desiredTotal,baseWeight=0,denominations=PLATE_CALCULATOR_DENOMINATIONS){
 const desired=Number(desiredTotal);
 const base=Number(baseWeight);
 if(!Number.isFinite(desired)||!Number.isFinite(base)||base<0||desired<base)return null;
 const stackOptions=plateStackOptions((desired-base)/2,denominations);
 if(!stackOptions)return null;
 const expand=stack=>stack?{
  ...stack,
  combinedPlateWeight:stack.perSide*2,
  total:base+(stack.perSide*2)
 }:null;
 return {
  exact:stackOptions.exact,
  requestedTotal:desired,
  baseWeight:base,
  lower:expand(stackOptions.lower),
  higher:expand(stackOptions.higher)
 };
}

function plateCalculatorLoadFields(kind,option,loadMode='',baseWeight=0){
 if(!option)return null;
 if(kind==='platesOnly')return {load:formatLoad(option.total),loadMode:'',barWeight:''};
 if(kind!=='bar')return null;
 const mode=['platesPerSide','plates','total'].includes(loadMode)?loadMode:'total';
 return {
  load:formatLoad(mode==='platesPerSide'?option.perSide:mode==='plates'?option.combinedPlateWeight:option.total),
  loadMode:mode,
  barWeight:formatLoad(baseWeight)
 };
}

function formatPlateStack(plates){
 if(!plates?.length)return 'no plates';
 return plates.map(plate=>`${plate.count>1?`${plate.count} × `:''}${formatLoad(plate.weight)}`).join(' + ');
}

function panelBarWeights(panel){
 try{return JSON.parse(panel.dataset.barWeights||'{}')}catch{return {}}
}

function plateCalculatorBase(panel,variation,barWeights=panelBarWeights(panel)){
 if(plateCalculatorKind(barWeights,variation)==='platesOnly')return 0;
 const explicit=numberOrNull(panel.querySelector('[data-field="barWeight"]')?.value);
 if(explicit!=null)return explicit;
 if(panel.querySelector('[data-field="loadMode"]')?.value==='total')return null;
 return numberOrNull(barWeights[variation]);
}

function plateCalculatorCurrentTotal(panel,kind,baseWeight){
 const entered=numberOrNull(panel.querySelector('[data-field="load"]')?.value);
 if(entered==null)return null;
 if(kind==='platesOnly')return entered;
 const mode=panel.querySelector('[data-field="loadMode"]')?.value;
 if(mode==='platesPerSide')return baseWeight+(entered*2);
 if(mode==='plates')return baseWeight+entered;
 return entered;
}

function describePlateOption(kind,option,baseWeight){
 const stack=formatPlateStack(option.plates);
 if(kind==='platesOnly')return `Each side: ${stack} = ${formatLoad(option.perSide)} lb. ${formatLoad(option.total)} lb combined plates; carriage not included.`;
 return `Each side: ${stack} = ${formatLoad(option.perSide)} lb. ${formatLoad(baseWeight)} lb bar + two sides = ${formatLoad(option.total)} lb total.`;
}

function updatePlateCalculator(panel,variation,{syncTarget=false}={}){
 const calculator=panel.querySelector('[data-plate-calculator]');
 if(!calculator)return;
 const barWeights=panelBarWeights(panel);
 const kind=plateCalculatorKind(barWeights,variation);
 calculator.classList.toggle('hidden',!kind);
 if(!kind){
  calculator.dataset.kind='';
  return;
 }
 const baseWeight=plateCalculatorBase(panel,variation,barWeights);
 const target=calculator.querySelector('[data-plate-target]');
 const summary=calculator.querySelector('[data-plate-summary]');
 const result=calculator.querySelector('[data-plate-result]');
 const alternatives=calculator.querySelector('[data-plate-alternatives]');
 const apply=calculator.querySelector('[data-plate-apply]');
 const adjustButtons=[...calculator.querySelectorAll('[data-plate-adjust]')];
 const exerciseName=panel.closest('.exercise-card')?.querySelector('h2')?.textContent.trim()||'Exercise';
 const setApplyLabel=label=>{
  apply.textContent=label;
  apply.setAttribute('aria-label',`${exerciseName}: ${label}`);
 };
 const currentTotal=plateCalculatorCurrentTotal(panel,kind,baseWeight);
 const prescribed=numberOrNull(panel.dataset.targetLoad);
 const matchesPrescription=prescribed!=null&&panel.dataset.targetLoadVariation===variation;
 if(shouldSyncPlateCalculatorTarget(syncTarget,calculator.dataset.targetDirty)){
  target.value=currentTotal!=null?formatLoad(currentTotal):matchesPrescription?formatLoad(prescribed):'';
 }
 calculator.querySelector('[data-plate-target-label]').textContent=kind==='platesOnly'
  ?'Planned combined plate weight (lb)'
  :'Planned total weight (lb)';
 calculator.querySelector('[data-plate-note]').textContent=kind==='platesOnly'
  ?'Combined plate weight only; carriage weight is not included. Loading helper only—it does not change the coach prescription.'
  :'Loading helper only. It does not change the coach prescription.';
 calculator.dataset.kind=kind;
 calculator.dataset.baseWeight=baseWeight==null?'':String(baseWeight);
 delete calculator.dataset.achievedTotal;
 delete calculator.dataset.perSide;
 delete calculator.dataset.combinedPlateWeight;
 alternatives.innerHTML='';
 apply.disabled=true;
 setApplyLabel('Apply load');
 target.removeAttribute('aria-invalid');
 const unavailable=kind==='bar'&&baseWeight==null;
 target.disabled=unavailable;
 adjustButtons.forEach(button=>button.disabled=unavailable);
 if(unavailable){
  summary.textContent='Unavailable for legacy total';
  result.textContent='This direct-total record has no saved bar weight, so the calculator will not infer one. Leave its saved weight mode unchanged.';
  return;
 }
 const desired=numberOrNull(target.value);
 if(desired==null){
  if(String(target.value).trim())target.setAttribute('aria-invalid','true');
  summary.textContent='Plan plates';
  result.textContent='Enter a planned weight to see the plates for each side.';
  return;
 }
 const options=plateCalculatorOptions(desired,baseWeight);
 if(!options){
  target.setAttribute('aria-invalid','true');
  summary.textContent='Check planned weight';
  result.textContent=kind==='bar'&&desired<baseWeight
   ?`Planned total must be at least the ${formatLoad(baseWeight)} lb bar weight.`
   :'Enter a valid planned weight.';
  return;
 }
 const exact=options.exact?options.lower:null;
 if(exact){
  calculator.dataset.achievedTotal=String(exact.total);
  calculator.dataset.perSide=String(exact.perSide);
  calculator.dataset.combinedPlateWeight=String(exact.combinedPlateWeight);
  summary.textContent=kind==='platesOnly'
   ?`${formatLoad(exact.total)} lb plates · ${formatPlateStack(exact.plates)} / side`
   :`${formatLoad(exact.total)} lb · ${formatPlateStack(exact.plates)} / side`;
  result.textContent=describePlateOption(kind,exact,baseWeight);
  apply.disabled=false;
  setApplyLabel(`Apply ${formatLoad(exact.total)} lb${kind==='platesOnly'?' plates':''} to today’s result`);
  return;
 }
 summary.textContent='Choose a loadable total';
 result.textContent=`${formatLoad(desired)} lb cannot be loaded exactly with the available plate sizes.`;
 [options.lower,options.higher].filter(Boolean).forEach(option=>{
  const button=document.createElement('button');
  const difference=option.total-desired;
  button.type='button';
  button.className='secondary subtle';
  button.dataset.plateChoice=String(option.total);
  button.textContent=`Choose ${formatLoad(option.total)} lb · ${formatPlateStack(option.plates)} / side (${difference>0?'+':''}${formatLoad(difference)} lb)`;
  alternatives.append(button);
 });
}

function bindWeightedLoadControls(){
 document.querySelectorAll('.weighted-load').forEach(panel=>{
  const card=panel.closest('.exercise-card');
  const variation=card.querySelector('[data-field="variation"]');
  const refresh=variationChanged=>updateWeightedLoad(panel,variation?.value||'',variationChanged);
  panel.querySelector('[data-field="load"]').addEventListener('input',()=>{
   resetPlateCalculatorPlan(panel);
   refresh(false);
  });
  panel.querySelector('[data-field="barWeight"]').addEventListener('input',()=>refresh(false));
  panel.querySelector('[data-field="loadMode"]').addEventListener('change',()=>refresh(false));
  panel.querySelector('[data-bar-preset]').addEventListener('change',event=>{
   const barInput=panel.querySelector('[data-field="barWeight"]');
   if(event.target.value!=='custom')barInput.value=event.target.value;
   refresh(false);
  });
  const calculator=panel.querySelector('[data-plate-calculator]');
  const plateTarget=calculator.querySelector('[data-plate-target]');
  const applyButton=calculator.querySelector('[data-plate-apply]');
  plateTarget.addEventListener('input',()=>{
   calculator.dataset.targetDirty='true';
   updatePlateCalculator(panel,variation?.value||'');
  });
  calculator.querySelectorAll('[data-plate-adjust]').forEach(button=>button.addEventListener('click',()=>{
   const barWeights=panelBarWeights(panel);
   const baseWeight=plateCalculatorBase(panel,variation?.value||'',barWeights);
   const current=numberOrNull(plateTarget.value)
    ??plateCalculatorCurrentTotal(panel,plateCalculatorKind(barWeights,variation?.value||''),baseWeight)
    ??baseWeight;
   plateTarget.value=formatLoad(Math.max(baseWeight,current+Number(button.dataset.plateAdjust)));
   calculator.dataset.targetDirty='true';
   updatePlateCalculator(panel,variation?.value||'');
  }));
  calculator.querySelector('[data-plate-alternatives]').addEventListener('click',event=>{
   const button=event.target.closest('[data-plate-choice]');
   if(!button)return;
   plateTarget.value=button.dataset.plateChoice;
   calculator.dataset.targetDirty='true';
   updatePlateCalculator(panel,variation?.value||'');
   applyButton.focus({preventScroll:true});
  });
  applyButton.addEventListener('click',()=>{
   const kind=calculator.dataset.kind;
   const option={
    total:numberOrNull(calculator.dataset.achievedTotal),
    perSide:numberOrNull(calculator.dataset.perSide),
    combinedPlateWeight:numberOrNull(calculator.dataset.combinedPlateWeight)
   };
   if(option.total==null||option.perSide==null||option.combinedPlateWeight==null)return;
   const mode=panel.querySelector('[data-field="loadMode"]');
   const barWeight=panel.querySelector('[data-field="barWeight"]');
   const fields=plateCalculatorLoadFields(kind,option,mode.value,numberOrNull(calculator.dataset.baseWeight)||0);
   if(!fields)return;
   panel.querySelector('[data-field="load"]').value=fields.load;
   mode.value=fields.loadMode;
   barWeight.value=fields.barWeight;
   const preset=panel.querySelector('[data-bar-preset]');
   if(fields.barWeight&&preset)preset.value=[...preset.options].some(optionElement=>optionElement.value===fields.barWeight)?fields.barWeight:'custom';
   resetPlateCalculatorPlan(panel);
   updateWeightedLoad(panel,variation?.value||'',false);
   updateCardAdherence(card);
   updateExerciseCardSummary(card);
   scheduleDraft();
   calculator.open=false;
   calculator.querySelector('summary').focus({preventScroll:true});
   toast(`${formatLoad(option.total)} lb${kind==='platesOnly'?' plates total':' load'} applied. Completion and prescription are unchanged.`);
  });
  variation?.addEventListener('change',()=>{
   const previousVariation=panel.dataset.activeVariation||'';
   const nextVariation=variation.value||'';
   if(!plateCalculatorPlanSurvivesVariation(previousVariation,nextVariation,panelBarWeights(panel))){
    resetPlateCalculatorPlan(panel);
   }
   refresh(true);
  });
  refresh(false);
 });
}

function updateWeightedLoad(panel,variation,variationChanged){
 let barWeights={},perSideVariations=[],barOptions=[],variationUnits={};
 try{barWeights=JSON.parse(panel.dataset.barWeights||'{}')}catch{}
 try{perSideVariations=JSON.parse(panel.dataset.perSideVariations||'[]')}catch{}
 try{barOptions=JSON.parse(panel.dataset.barOptions||'[]')}catch{}
 try{variationUnits=JSON.parse(panel.dataset.variationUnits||'{}')}catch{}
 panel.dataset.unit=variationUnits[variation]||panel.dataset.unit;
 const usesBar=Object.prototype.hasOwnProperty.call(barWeights,variation);
 const plateOnly=PLATE_ONLY_VARIATIONS.has(variation);
 const perSide=perSideVariations.includes(variation);
 const load=panel.querySelector('[data-field="load"]');
 const mode=panel.querySelector('[data-field="loadMode"]');
 const barWeight=panel.querySelector('[data-field="barWeight"]');
 const preset=panel.querySelector('[data-bar-preset]');
 const modeWrap=panel.querySelector('[data-load-mode-wrap]');
 const presetWrap=panel.querySelector('[data-bar-preset-wrap]');
 const barWrap=panel.querySelector('[data-bar-weight-wrap]');
 const calculated=panel.querySelector('[data-calculated-load]');
 const calculatedLabel=panel.querySelector('[data-calculated-load-label]');
 const label=panel.querySelector('[data-load-label]');
 const previousVariation=panel.dataset.activeVariation||variation;
 const newlySelected=Boolean(variationChanged&&previousVariation!==variation);
 const transition=newlySelected?weightedVariationTransition(previousVariation,variation,{
  load:load.value,loadMode:mode.value,barWeight:barWeight.value
 },barWeights,perSideVariations):null;
 if(transition)load.value=transition.load;
 const announceTransition=()=>{
  if(transition?.cleared)toast(`Equipment changed to ${variation}. Previous load cleared; enter the load for this setup.`);
  else if(transition?.preservedTotal!=null)toast(`Equipment changed to ${variation}. ${formatLoad(transition.preservedTotal)} lb total preserved; confirm the bar setup.`);
 };
 if(!usesBar){
  mode.value='';
  barWeight.value='';
  modeWrap.classList.add('hidden');
  presetWrap.classList.add('hidden');
  barWrap.classList.add('hidden');
  calculated.classList.toggle('hidden',!plateOnly);
  calculatedLabel.textContent=plateOnly?'Combined plate weight':'Total training load';
  label.textContent=plateOnly?'Combined plate weight (lb)':`Load (${panel.dataset.unit})`;
  if(plateOnly){
   const entered=numberOrNull(load.value);
   panel.querySelector('[data-total-load]').textContent=entered==null?'—':`${formatLoad(entered)} lb`;
   panel.querySelector('[data-load-breakdown]').textContent=entered==null
    ?'Enter the combined plate weight across both sides.'
    :`${formatLoad(entered/2)} lb plates per side · carriage not included`;
  }
  panel.dataset.activeVariation=variation;
  panel.dataset.activeBarVariation='';
  updatePlateCalculator(panel,variation,{syncTarget:true});
  announceTransition();
  return;
 }
 if(transition?.loadMode){
  mode.value=transition.loadMode;
  barWeight.value=transition.barWeight;
 }else if(!['platesPerSide','plates','total'].includes(mode.value)||newlySelected){
  mode.value=perSide?'platesPerSide':'plates';
 }
 const enteredAsTotal=mode.value==='total';
 if(!enteredAsTotal&&(!transition?.loadMode&&(newlySelected||barWeight.value==='')||barWeight.value===''))barWeight.value=String(barWeights[variation]??'');
 if(newlySelected&&barOptions.length){
  preset.value=barOptions.some(value=>Number(value)===Number(barWeight.value))?barWeight.value:'custom';
 }
 const hasPresets=barOptions.length>0;
 modeWrap.classList.remove('hidden');
 presetWrap.classList.toggle('hidden',enteredAsTotal||!hasPresets);
 barWrap.classList.toggle('hidden',enteredAsTotal||(hasPresets&&preset.value!=='custom'));
 calculated.classList.remove('hidden');
 calculatedLabel.textContent='Total training load';
 label.textContent=mode.value==='platesPerSide'
  ?'Plate weight per side (lb)'
  :mode.value==='plates'?'Plate load, both sides combined (lb)':'Total load (lb)';
 const entered=numberOrNull(load.value);
 const bar=numberOrNull(barWeight.value)||0;
 const total=entered==null?null:mode.value==='platesPerSide'?bar+(entered*2):mode.value==='plates'?bar+entered:entered;
 panel.querySelector('[data-total-load]').textContent=total==null?'—':`${formatLoad(total)} lb`;
 panel.querySelector('[data-load-breakdown]').textContent=entered==null
  ?(mode.value==='platesPerSide'?'Enter the plate weight on one side.':'Enter the training load.')
  :mode.value==='platesPerSide'
   ?`${formatLoad(bar)} lb bar + ${formatLoad(entered)} lb × 2 sides`
   :mode.value==='plates'
    ?`${formatLoad(entered)} lb combined plates + ${formatLoad(bar)} lb bar`
    :'Entered as total weight';
 panel.dataset.activeVariation=variation;
 panel.dataset.activeBarVariation=variation;
 updatePlateCalculator(panel,variation,{syncTarget:true});
 announceTransition();
}

function numberOrNull(value){
 if(value===''||value==null)return null;
 const number=Number(value);
 return Number.isFinite(number)?number:null;
}

function formatLoad(value){
 const number=Number(value);
 return Number.isFinite(number)?number.toFixed(2).replace(/\.?0+$/,''):String(value??'—');
}

function totalLoadValue(exercise){
 const entered=numberOrNull(exercise?.load);
 if(entered==null)return null;
 if(exercise.loadMode==='platesPerSide')return entered*2+(numberOrNull(exercise.barWeight)||0);
 if(exercise.loadMode==='plates')return entered+(numberOrNull(exercise.barWeight)||0);
 return entered;
}

function getSetPlan(definition){
 const configured=definition.sets;
 if(configured){
  const values=typeof configured==='number'?{default:configured,max:configured}:configured;
  const configuredDefault=Number(values.default||values.min||values.max);
  const configuredMax=Number(values.max||configuredDefault);
  if(configuredDefault>0&&configuredMax>=configuredDefault)return {default:configuredDefault,max:configuredMax};
 }
 const range=String(definition.prescription).match(/^\s*(\d+)\s*[–—-]\s*(\d+)\s+(?:[\w-]+\s+){0,3}sets?\b/i);
 if(range)return {default:Number(range[1]),max:Number(range[2])};
 const fixed=String(definition.prescription).match(/^\s*(\d+)(?:\s*×|\s+(?:[\w-]+\s+){0,3}sets?\b)/i);
 if(fixed)return {default:Number(fixed[1]),max:Number(fixed[1])};
 return null;
}

function setCountSelect(value,plan,label='Number of sets'){
 if(!plan)return num('sets',label,value);
 const savedCount=Number(value)||0;
 const max=Math.max(plan.max,savedCount);
 const selected=Math.max(1,Math.min(max,savedCount||plan.default));
 return `<label>${label}<select class="set-count-select" data-field="sets">${Array.from({length:max},(_,index)=>{
  const count=index+1;
  return `<option value="${count}" ${count===selected?'selected':''}>${count}</option>`;
 }).join('')}</select></label>`;
}

function setRepLogger(state,plan,type,definition={}){
 if(!plan)return grid(text('reps','Reps by set',state.reps,'5, 5, 5'));
 const values=parseSetValues(state.reps);
 const count=Math.max(1,Number(state.sets)||values.length||plan.default);
 const targets=Array.isArray(definition.prescribedReps)?definition.prescribedReps:[];
 const diagnosticRepSets=normalizeDiagnosticRepSets(definition.diagnosticRepSets,plan.max);
 const prescribedSets=targets.length||plan.default;
 const volumeSummary=microdoseTemplateIdentity(activeSessionDefinition)===HRPU_VOLUME_TEMPLATE_ID
  &&canonicalExerciseId(definition.id)==='handReleasePushups'
   ?`<p class="rep-volume-summary" data-rep-volume-summary data-prescribed-sets="${prescribedSets}" aria-live="polite">${esc(repVolumeSummary(values,prescribedSets).text)}</p>`:'';
 return `<div class="set-log" data-rep-type="${type}">
  <p class="set-log-title">Reps completed</p>
  <div class="set-rep-grid" data-rep-targets="${attr(JSON.stringify(targets))}" data-diagnostic-rep-sets="${attr(JSON.stringify(diagnosticRepSets))}">${setRepRows(count,values,type,targets,diagnosticRepSets)}</div>
  ${volumeSummary}
 </div>`;
}

function timedSetLogger(state,plan,definition){
 const values=parseSetValues(state.times);
 const count=Math.max(1,Number(state.sets)||values.length||plan.default);
 const targets=Array.isArray(definition.prescribedTimes)?definition.prescribedTimes:[];
 return `<div class="time-log" data-time-targets="${attr(JSON.stringify(targets))}">
  <p class="set-log-title">Times completed</p>
  <div class="set-time-grid">${setTimeRows(count,values,targets)}</div>
 </div>`;
}

function setTimeRows(count,values,targets){
 return Array.from({length:count},(_,index)=>{
  const target=targets[index]||'';
  return `<label>Set ${index+1} time${target?` <span class="set-target">Target ${esc(target)}</span>`:''}
   <input data-time-index="${index}" value="${attr(values[index]||'')}" placeholder="${attr(target||'0:30')}" inputmode="numeric">
  </label>`;
 }).join('');
}

function setRepRows(count,values,type,targets=[],diagnosticRepSets=[]){
 return Array.from({length:count},(_,index)=>
  repSelect(index,values[index]||'',type,targets[index],diagnosticRepSets.find(diagnostic=>diagnostic.setNumber===index+1))
 ).join('');
}

function repSelect(index,value,type,target,diagnostic=null){
 const choices=type==='body'
  ?[...Array.from({length:30},(_,i)=>i+1),35,40,45,50,60,75,100]
  :Array.from({length:20},(_,i)=>i+1);
 const normalized=String(value||'').trim();
 const custom=normalized&&!choices.some(choice=>String(choice)===normalized);
 const helper=target!==''&&target!=null
  ?`Target ${target}`
  :diagnostic?`${fmtSec(diagnostic.durationSeconds)} diagnostic · record total reps`:'';
 return `<label>Set ${index+1} reps${helper?` <span class="set-target">${esc(helper)}</span>`:''}
  <select class="set-rep-select" data-rep-index="${index}">
   <option value="">—</option>
   ${choices.map(choice=>`<option value="${choice}" ${String(choice)===normalized?'selected':''}>${choice}</option>`).join('')}
   <option value="custom" ${custom?'selected':''}>Other…</option>
  </select>
  <input class="custom-reps ${custom?'':'hidden'}" data-custom-rep="${index}" type="number" min="0" step="1" inputmode="numeric" value="${custom?attr(normalized):''}" aria-label="Set ${index+1} custom reps" placeholder="Reps">
 </label>`;
}

function parseSetValues(value){
 return String(value||'').split(',').map(item=>item.trim()).filter((item,index,items)=>item||index<items.length-1);
}

function validRepValues(value){
 const values=Array.isArray(value)?value:parseSetValues(value);
 return values.map(item=>String(item??'').trim()).filter(Boolean).map(Number)
  .filter(number=>Number.isInteger(number)&&number>=0);
}

function repVolumeSummary(value,prescribedSets=4){
 const reps=validRepValues(value);
 const totalReps=reps.reduce((sum,number)=>sum+number,0);
 return {
  setsLogged:reps.length,
  totalReps,
  text:`Sets logged: ${reps.length} of ${prescribedSets} · Total reps: ${totalReps}`
 };
}

function readRepValues(card){
 return [...card.querySelectorAll('.set-rep-select')].map(selectInput=>{
  if(selectInput.value!=='custom')return selectInput.value;
  return card.querySelector(`[data-custom-rep="${selectInput.dataset.repIndex}"]`)?.value.trim()||'';
 });
}

function readTimeValues(card){
 return [...card.querySelectorAll('[data-time-index]')].map(input=>input.value.trim());
}

function bindSetControls(){
 document.querySelectorAll('.set-count-select').forEach(selectInput=>selectInput.onchange=()=>{
  const card=selectInput.closest('.exercise-card');
  const repLogger=card.querySelector('.set-log');
  if(repLogger){
   const values=readRepValues(card);
   const grid=repLogger.querySelector('.set-rep-grid');
   let targets=[],diagnosticRepSets=[];
   try{targets=JSON.parse(grid.dataset.repTargets||'[]')}catch{}
   try{diagnosticRepSets=JSON.parse(grid.dataset.diagnosticRepSets||'[]')}catch{}
   grid.innerHTML=setRepRows(Number(selectInput.value),values,repLogger.dataset.repType,targets,diagnosticRepSets);
   bindCustomRepControls(repLogger);
  }
  const timeLogger=card.querySelector('.time-log');
  if(timeLogger){
   let targets=[];
   try{targets=JSON.parse(timeLogger.dataset.timeTargets||'[]')}catch{}
   timeLogger.querySelector('.set-time-grid').innerHTML=setTimeRows(Number(selectInput.value),readTimeValues(card),targets);
  }
  scheduleDraft();
 });
 bindCustomRepControls(document);
}

function bindCustomRepControls(root){
 root.querySelectorAll('.set-rep-select').forEach(selectInput=>selectInput.onchange=()=>{
  const customInput=selectInput.closest('label').querySelector('.custom-reps');
  customInput.classList.toggle('hidden',selectInput.value!=='custom');
  if(selectInput.value==='custom')customInput.focus();
  scheduleDraft();
 });
}

function runFields(type,state){
 const hasAdvanced=['deviceReportedPace','warmupMinutes','cooldownMinutes','walkSpeed','runSpeed','runEnvironment','treadmillIncline','avgHr','maxHr']
  .some(field=>state[field]!==''&&state[field]!=null)
  ||(String(state.runStage)==='manual'&&String(state.structure||'').trim()!=='');
 const customPlan=String(state.runStage)==='manual';
 return `<section class="run-log-section run-plan-section">
  <p class="today-result-label">Interval plan</p>
  <p class="run-plan-summary" data-run-plan-summary></p>
  <details class="exercise-inline-details run-plan-details" ${customPlan?'open':''}>
   <summary><span>Modify interval plan</span><span>${customPlan?'Custom plan':'Coach plan prefilled'}</span></summary>
   <div class="exercise-inline-details-body">
    ${grid(
     runStageSelect(state.runStage),
     num('walkMinutes','Walk / easy interval (min)',state.walkMinutes,0,null,.25),
     num('runMinutes','Run interval (min)',state.runMinutes,0,null,.25),
     num('rounds','Planned walk/run rounds',state.rounds),
     num('continuousMinutes','Continuous run (min)',state.continuousMinutes)
    )}
   </div>
  </details>
  <input data-field="programmedIntervalTime" type="hidden" value="${attr(state.programmedIntervalTime)}">
 </section>
 <section class="run-log-section">
  <div class="logging-section-heading"><span>1</span><div><strong>Run the workout</strong><small>The timer begins with the walk segment.</small></div></div>
  ${runTimerMarkup()}
 </section>
 <section class="run-log-section">
  <div class="logging-section-heading"><span>2</span><div><strong>Record the result</strong><small>Rounds, time, distance, effort, and discomfort.</small></div></div>
  ${grid(
   num('completedRounds','Walk/run rounds completed',state.completedRounds),
   text('totalTime','Total elapsed time',state.totalTime,'24:00'),
   num('distance','Total distance (mi)',state.distance,0,null,.01),
   num('rpe','Run effort (RPE)',state.rpe,1,10),
   num('runPain','Run discomfort (0–10)',state.runPain,0,10)
  )}
 </section>
 <section class="pace-calculation" aria-live="polite">
  <div><span>Calculated average pace</span><strong data-calculated-pace>—</strong></div>
  <small data-pace-basis>Enter elapsed time and distance to calculate pace.</small>
  <input data-field="calculatedPace" type="hidden" value="${attr(state.calculatedPace)}">
  <input data-field="paceBasis" type="hidden" value="${attr(state.paceBasis)}">
  <p class="pace-warning hidden" data-pace-warning>Device-reported pace differs from pace calculated from total time and distance. Both values will be saved.</p>
 </section>
 <details class="exercise-inline-details" ${hasAdvanced?'open':''}>
  <summary><span>More run details</span><span>${hasAdvanced?'Data added':'Device, speeds &amp; splits'}</span></summary>
  <div class="exercise-inline-details-body">
   ${grid(
    select('runEnvironment','Run setting',state.runEnvironment,['Indoor treadmill','Outdoor']),
    `<label data-incline-wrap class="${state.runEnvironment==='Indoor treadmill'?'':'hidden'}">Treadmill incline (%)<input data-field="treadmillIncline" type="number" value="${attr(state.treadmillIncline)}" min="0" step=".1" inputmode="decimal"></label>`,
    text('deviceReportedPace','Device-reported average pace',state.deviceReportedPace,'14:16'),
    num('warmupMinutes','Warm-up duration (min)',state.warmupMinutes,0,null,.25),
    num('cooldownMinutes','Cooldown duration (min)',state.cooldownMinutes,0,null,.25),
    num('walkSpeed','Walking speed (mph)',state.walkSpeed,0,null,.1),
    num('runSpeed','Running speed (mph)',state.runSpeed,0,null,.1),
    num('avgHr','Average HR',state.avgHr),
    num('maxHr','Maximum HR',state.maxHr)
   )}
   <label>Run/walk structure or splits<input data-field="structure" value="${attr(state.structure)}" placeholder="Use the prescribed stage or record a manual structure"></label>
  </div>
 </details>`;
}

function runStageSelect(value){
 const selected=value||(PROGRAM.currentRunStage==null?'manual':String(PROGRAM.currentRunStage));
 return select('runStage','Stage completed',selected,[
  ...RUN_STAGES.map(stage=>({value:String(stage.id),label:`Stage ${stage.id} — ${stage.label}`})),
  {value:'manual',label:'Manual / modified session'}
 ]);
}

function bindRunCalculations(){
 document.querySelectorAll('.exercise-card').forEach(card=>{
  if(!card.querySelector('.pace-calculation'))return;
  ['walkMinutes','runMinutes','rounds','continuousMinutes','totalTime','distance','deviceReportedPace'].forEach(field=>{
   card.querySelector(`[data-field="${field}"]`)?.addEventListener('input',()=>{
    updateRunCalculations(card);
    scheduleDraft();
   });
  });
  card.querySelector('[data-field="runEnvironment"]')?.addEventListener('change',()=>{
   updateRunCalculations(card);
   scheduleDraft();
  });
  updateRunCalculations(card);
 });
}

function updateRunCalculations(card){
 const value=field=>card.querySelector(`[data-field="${field}"]`)?.value||'';
 const exercise={
  walkMinutes:value('walkMinutes'),
  runMinutes:value('runMinutes'),
  rounds:value('rounds'),
  continuousMinutes:value('continuousMinutes'),
  totalTime:value('totalTime'),
  distance:value('distance'),
  deviceReportedPace:value('deviceReportedPace')
 };
 const programmedSeconds=programmedRunSeconds(exercise);
 const programmedInput=card.querySelector('[data-field="programmedIntervalTime"]');
 if(programmedInput)programmedInput.value=programmedSeconds?formatTimerSeconds(programmedSeconds):'';
 const plannedRounds=Math.max(0,Math.floor(Number(exercise.rounds)||0));
 const walkTotal=(Number(exercise.walkMinutes)||0)*plannedRounds;
 const runTotal=(Number(exercise.runMinutes)||0)*plannedRounds;
 const planSummary=card.querySelector('[data-run-plan-summary]');
 if(planSummary){
  planSummary.textContent=plannedRounds&&runTotal
   ?`${formatMinutes(walkTotal)} walking · ${formatMinutes(runTotal)} running · ${formatTimerSeconds(programmedSeconds)} programmed`
   :programmedSeconds?`${formatTimerSeconds(programmedSeconds)} programmed`:'Enter the interval structure to calculate programmed time.';
 }
 exercise.programmedIntervalTime=programmedInput?.value||'';
 const pace=calculatedPaceDetails(exercise);
 const calculatedInput=card.querySelector('[data-field="calculatedPace"]');
 const basisInput=card.querySelector('[data-field="paceBasis"]');
 if(calculatedInput)calculatedInput.value=pace.value;
 if(basisInput)basisInput.value=pace.basis;
 card.querySelector('[data-calculated-pace]').textContent=pace.value?`${pace.value}/mi`:'—';
 card.querySelector('[data-pace-basis]').textContent=pace.basis==='totalElapsedTime'
  ?'Calculated from total elapsed time and distance.'
  :pace.basis==='programmedIntervalTime'
   ?'Total elapsed time is blank; calculated from programmed interval time and distance.'
   :'Enter elapsed time and distance to calculate pace.';
 const deviceSeconds=parsePace(exercise.deviceReportedPace);
 const calculatedSeconds=parsePace(pace.value);
 const differs=paceDifferenceIsMaterial(calculatedSeconds,deviceSeconds);
 const warning=card.querySelector('[data-pace-warning]');
 warning.classList.toggle('hidden',!differs);
 if(differs){
  warning.textContent=pace.basis==='totalElapsedTime'
   ?'Device-reported pace differs from pace calculated from total time and distance. Both values will be saved.'
   :'Device-reported pace differs from pace calculated from programmed interval time and distance. Both values will be saved.';
 }
 const environment=value('runEnvironment');
 card.querySelector('[data-incline-wrap]')?.classList.toggle('hidden',environment!=='Indoor treadmill');
}

function programmedRunSeconds(exercise){
 const runSeconds=Math.round((Number(exercise?.runMinutes)||0)*60);
 const walkSeconds=Math.round((Number(exercise?.walkMinutes)||0)*60);
 const rounds=Math.max(0,Math.floor(Number(exercise?.rounds)||0));
 if(runSeconds>0&&rounds>0)return (runSeconds+walkSeconds)*rounds;
 return Math.round((Number(exercise?.continuousMinutes)||0)*60);
}

function formatMinutes(value){
 return `${Number(value).toFixed(2).replace(/\.?0+$/,'')} min`;
}

function calculatedPaceDetails(exercise){
 const distance=Number(exercise?.distance)||0;
 if(distance<=0)return {value:'',basis:''};
 const elapsedSeconds=parseRunDuration(exercise?.totalTime||'');
 const programmedSeconds=parseRunDuration(exercise?.programmedIntervalTime||'')||programmedRunSeconds(exercise);
 const seconds=elapsedSeconds>0?elapsedSeconds:programmedSeconds;
 if(seconds<=0)return {value:'',basis:''};
 return {
  value:formatPace(seconds/distance),
  basis:elapsedSeconds>0?'totalElapsedTime':'programmedIntervalTime'
 };
}

function formatPace(secondsPerMile){
 if(!Number.isFinite(secondsPerMile)||secondsPerMile<=0)return '';
 return fmtSec(Math.round(secondsPerMile));
}

function parsePace(value){
 const cleaned=String(value||'').toLowerCase().replace(/\s*(?:\/\s*mi|per\s*mile)\s*$/,'').trim();
 return parseRunDuration(cleaned);
}

function paceDifferenceIsMaterial(calculatedSeconds,deviceSeconds){
 return calculatedSeconds>0&&deviceSeconds>0&&Math.abs(calculatedSeconds-deviceSeconds)>15;
}

function runTimerMarkup(){
 return `<section class="run-timer" data-phase="ready" aria-label="Walk and run interval timer">
  <div class="run-timer-alert" data-timer-alert role="alert" aria-live="assertive" aria-atomic="true"></div>
  <div class="run-timer-heading">
   <div><p class="eyebrow">WALK / RUN TIMER</p><h3 data-timer-current>Ready</h3></div>
   <span class="run-timer-phase" data-timer-phase>READY</span>
  </div>
  <div class="run-timer-clock" data-timer-clock aria-label="Time remaining">0:00</div>
  <p class="run-timer-next" data-timer-next></p>
  <progress data-timer-progress value="0" max="1" aria-label="Interval segments completed"></progress>
  <p class="run-timer-segments muted" data-timer-segments></p>
  <div class="run-timer-actions">
   <button class="primary" data-timer-action="start" type="button">Start timer</button>
   <button class="secondary" data-timer-action="pause" type="button" disabled>Pause</button>
   <button class="secondary" data-timer-action="next" type="button" disabled>Next segment</button>
   <button class="secondary" data-timer-action="reset" type="button">Reset</button>
  </div>
  <div class="run-timer-cue-controls">
   <label>Interval alerts<select data-timer-cue-mode>
    <option value="voice">Voice + tones</option>
    <option value="tones">Strong tones only</option>
    <option value="visual">Visual only</option>
   </select></label>
   <button class="secondary" data-timer-action="test-cue" type="button">Test RUN alert</button>
  </div>
  <p class="run-timer-cue-note muted">Distinct WALK and RUN cues · vibration also plays when supported</p>
 </section>`;
}

function bindRunTimers(){
 document.querySelectorAll('.run-timer').forEach(timer=>{
  const card=timer.closest('.exercise-card');
  timer.querySelector('[data-timer-action="start"]').onclick=()=>startRunTimer(card);
  timer.querySelector('[data-timer-action="pause"]').onclick=pauseRunTimer;
  timer.querySelector('[data-timer-action="next"]').onclick=()=>nextRunTimerSegment(true);
  timer.querySelector('[data-timer-action="reset"]').onclick=()=>prepareRunTimer(card,{clearCompletedRounds:true});
  const cueMode=timer.querySelector('[data-timer-cue-mode]');
  cueMode.value=runTimerCueMode();
  cueMode.onchange=()=>{
   saveRunTimerCueMode(cueMode.value);
   document.querySelectorAll('[data-timer-cue-mode]').forEach(select=>select.value=cueMode.value);
  };
  timer.querySelector('[data-timer-action="test-cue"]').onclick=()=>signalRunTimer('run',timer);
  ['runMinutes','walkMinutes','rounds','continuousMinutes'].forEach(field=>{
   card.querySelector(`[data-field="${field}"]`)?.addEventListener('change',()=>{
    const wasRunning=Boolean(runTimerState?.running);
    prepareRunTimer(card,{clearCompletedRounds:false});
    if(wasRunning)toast('Timer reset after the interval plan changed');
   });
  });
  prepareRunTimer(card);
 });
}

function buildRunTimerPlan(card){
 const value=field=>Number(card.querySelector(`[data-field="${field}"]`)?.value||0);
 const runSeconds=Math.round(value('runMinutes')*60);
 const walkSeconds=Math.round(value('walkMinutes')*60);
 const rounds=Math.max(0,Math.floor(value('rounds')));
 const continuousSeconds=Math.round(value('continuousMinutes')*60);
 const plan=[];
 if(runSeconds>0&&rounds>0){
  for(let round=1;round<=rounds;round++){
   if(walkSeconds>0)plan.push({kind:'walk',label:'Walk',round,seconds:walkSeconds});
   plan.push({kind:'run',label:'Run',round,seconds:runSeconds});
  }
 }else if(continuousSeconds>0){
  plan.push({kind:'run',label:'Continuous run',round:null,seconds:continuousSeconds});
 }
 return plan;
}

function prepareRunTimer(card,{clearCompletedRounds=false}={}){
 clearRunTimer();
 const plan=buildRunTimerPlan(card);
 runTimerState={
  card,plan,index:0,remainingMs:(plan[0]?.seconds||0)*1000,
  running:false,started:false,complete:false,completedSegments:0,deadline:0
 };
 if(clearCompletedRounds){
  const completedRounds=card.querySelector('[data-field="completedRounds"]');
  if(completedRounds)completedRounds.value='';
  const checkbox=card.querySelector('.exercise-complete');
  if(checkbox)checkbox.checked=false;
  card.classList.remove('completed');
 }
 updateRunTimer();
 scheduleDraft();
}

function startRunTimer(card){
 if(runTimerState?.card!==card||!runTimerState?.started)prepareRunTimer(card);
 const state=runTimerState;
 if(!state?.plan.length){
  toast('Enter a run duration and rounds before starting the timer');
  return;
 }
 if(state.complete||state.running)return;
 if(!state.started){
  const completedRounds=card.querySelector('[data-field="completedRounds"]');
  if(completedRounds)completedRounds.value='';
  state.started=true;
 }
 state.running=true;
 state.deadline=Date.now()+state.remainingMs;
 clearInterval(runTimerTick);
 runTimerTick=setInterval(tickRunTimer,250);
 requestRunTimerWakeLock();
 signalRunTimer(state.plan[state.index].kind);
 updateRunTimer();
 saveDraftNow();
}

function pauseRunTimer(){
 if(!runTimerState?.running)return;
 runTimerState.remainingMs=Math.max(0,runTimerState.deadline-Date.now());
 runTimerState.running=false;
 clearInterval(runTimerTick);
 runTimerTick=null;
 releaseRunTimerWakeLock();
 updateRunTimer();
 saveDraftNow();
}

function nextRunTimerSegment(manual=false){
 const state=runTimerState;
 if(!state?.started||state.complete)return;
 completeRunTimerSegment();
 if(!state.complete){
  state.remainingMs=state.plan[state.index].seconds*1000;
  if(state.running)state.deadline=Date.now()+state.remainingMs;
  signalRunTimer(state.plan[state.index].kind);
  updateRunTimer();
 }else if(manual){
  finishRunTimer();
 }
 saveDraftNow();
}

function tickRunTimer(){
 const state=runTimerState;
 if(!state?.running)return;
 let remaining=state.deadline-Date.now();
 if(remaining>0){
  state.remainingMs=remaining;
  updateRunTimer();
  return;
 }
 let overshoot=Math.abs(remaining);
 do{
  completeRunTimerSegment();
  if(state.complete){
   finishRunTimer();
   return;
  }
  const duration=state.plan[state.index].seconds*1000;
  if(overshoot<duration){
   state.remainingMs=duration-overshoot;
   state.deadline=Date.now()+state.remainingMs;
   signalRunTimer(state.plan[state.index].kind);
   updateRunTimer();
   return;
  }
  overshoot-=duration;
 }while(!state.complete);
 finishRunTimer();
}

function completeRunTimerSegment(){
 const state=runTimerState;
 if(!state||state.complete)return;
 const segment=state.plan[state.index];
 state.completedSegments=Math.min(state.plan.length,state.completedSegments+1);
 const next=state.plan[state.index+1];
 const completedRound=segment.round&&(!next||next.round!==segment.round);
 if(completedRound){
  const input=state.card.querySelector('[data-field="completedRounds"]');
  if(input)input.value=String(segment.round);
 }
 if(state.index>=state.plan.length-1){
  state.complete=true;
  state.remainingMs=0;
 }else{
  state.index+=1;
 }
}

function finishRunTimer(){
 const state=runTimerState;
 if(!state)return;
 state.complete=true;
 state.running=false;
 state.remainingMs=0;
 state.completedSegments=state.plan.length;
 clearInterval(runTimerTick);
 runTimerTick=null;
 releaseRunTimerWakeLock();
 const checkbox=state.card.querySelector('.exercise-complete');
 if(checkbox)checkbox.checked=true;
 state.card.classList.add('completed');
 const programmedTime=state.card.querySelector('[data-field="programmedIntervalTime"]');
 if(programmedTime)programmedTime.value=formatTimerSeconds(state.plan.reduce((sum,segment)=>sum+segment.seconds,0));
 updateRunCalculations(state.card);
 signalRunTimer('complete');
 updateRunTimer();
 updateCardAdherence(state.card);
 updateWorkoutFlow();
 saveDraftNow();
 toast('Walk/run timer complete · exercise marked done');
}

function clearRunTimer(){
 clearInterval(runTimerTick);
 runTimerTick=null;
 clearTimeout(runTimerAlertTimeout);
 clearTimeout(runTimerSpeechTimeout);
 window.speechSynthesis?.cancel?.();
 if(runTimerState?.running)releaseRunTimerWakeLock();
 runTimerState=null;
}

function updateRunTimer(){
 const state=runTimerState;
 const timer=state?.card?.querySelector('.run-timer');
 if(!timer)return;
 const current=state.plan[state.index];
 const clock=timer.querySelector('[data-timer-clock]');
 const title=timer.querySelector('[data-timer-current]');
 const phase=timer.querySelector('[data-timer-phase]');
 const next=timer.querySelector('[data-timer-next]');
 const progress=timer.querySelector('[data-timer-progress]');
 const segments=timer.querySelector('[data-timer-segments]');
 const start=timer.querySelector('[data-timer-action="start"]');
 const pause=timer.querySelector('[data-timer-action="pause"]');
 const advance=timer.querySelector('[data-timer-action="next"]');
 const phaseName=state.complete?'complete':state.running?current?.kind||'run':state.started?'paused':'ready';
 timer.dataset.phase=phaseName;
 phase.textContent=phaseName.toUpperCase();
 title.textContent=state.complete?'Session complete':current?(current.round?`${current.label} · round ${current.round}`:current.label):'Enter a run plan';
 clock.textContent=formatTimerMilliseconds(state.remainingMs);
 const nextSegment=state.plan[state.index+1];
 next.textContent=state.complete?'All planned segments completed.':nextSegment?`Next: ${nextSegment.label}${nextSegment.round?` · round ${nextSegment.round}`:''}`:'';
 progress.max=Math.max(1,state.plan.length);
 progress.value=state.completedSegments;
 const completedRounds=state.card.querySelector('[data-field="completedRounds"]')?.value||0;
 const plannedRounds=state.card.querySelector('[data-field="rounds"]')?.value||0;
 segments.textContent=plannedRounds
  ?`${completedRounds}/${plannedRounds} rounds · ${state.completedSegments}/${state.plan.length} segments`
  :`${state.completedSegments}/${state.plan.length} segments`;
 start.textContent=state.started?'Resume':'Start timer';
 start.disabled=state.running||state.complete||!state.plan.length;
 pause.disabled=!state.running;
 advance.disabled=!state.started||state.complete;
}

function formatTimerMilliseconds(milliseconds){
 return formatTimerSeconds(Math.ceil(Math.max(0,milliseconds)/1000));
}

function formatTimerSeconds(seconds){
 const minutes=Math.floor(seconds/60);
 return `${minutes}:${String(Math.floor(seconds%60)).padStart(2,'0')}`;
}

function runTimerCueMode(timer=null){
 const selected=timer?.querySelector?.('[data-timer-cue-mode]')?.value;
 if(['voice','tones','visual'].includes(selected))return selected;
 try{
  const stored=localStorage.getItem(RUN_TIMER_CUE_KEY);
  if(['voice','tones','visual'].includes(stored))return stored;
 }catch{}
 return 'voice';
}

function saveRunTimerCueMode(mode){
 if(!['voice','tones','visual'].includes(mode))return;
 try{localStorage.setItem(RUN_TIMER_CUE_KEY,mode)}catch{}
}

function runTimerCueProfile(kind){
 if(kind==='walk')return {
  kind:'walk',visual:'WALK · RECOVER',speech:'Walk',vibration:[280,100,280],
  tones:[{frequency:523,offset:0,duration:.24},{frequency:392,offset:.34,duration:.3}]
 };
 if(kind==='complete')return {
  kind:'complete',visual:'INTERVALS COMPLETE',speech:'Intervals complete',vibration:[220,80,220,80,500],
  tones:[{frequency:659,offset:0,duration:.2},{frequency:880,offset:.25,duration:.2},{frequency:1047,offset:.5,duration:.42}]
 };
 return {
  kind:'run',visual:'RUN NOW',speech:'Run',vibration:[160,70,160,70,280],
  tones:[{frequency:880,offset:0,duration:.16},{frequency:1109,offset:.22,duration:.16},{frequency:1319,offset:.44,duration:.3}]
 };
}

function showRunTimerAlert(timer,profile,{announce=true}={}){
 const alert=timer?.querySelector?.('[data-timer-alert]');
 if(!alert)return;
 clearTimeout(runTimerAlertTimeout);
 if(announce){
  alert.setAttribute('role','alert');
  alert.setAttribute('aria-live','assertive');
  alert.removeAttribute('aria-hidden');
 }else{
  alert.removeAttribute('role');
  alert.setAttribute('aria-live','off');
  alert.setAttribute('aria-hidden','true');
 }
 alert.textContent=profile.visual;
 alert.dataset.kind=profile.kind;
 alert.classList.remove('is-visible');
 void alert.offsetWidth;
 alert.classList.add('is-visible');
 runTimerAlertTimeout=setTimeout(()=>{
  alert.classList.remove('is-visible');
  alert.textContent='';
 },1400);
}

function playRunTimerTones(profile){
 try{
  const AudioContext=window.AudioContext||window.webkitAudioContext;
  if(!AudioContext)return;
  if(runTimerAudioContext?.state==='closed')runTimerAudioContext=null;
  runTimerAudioContext=runTimerAudioContext||new AudioContext();
  const play=()=>{
   const start=runTimerAudioContext.currentTime+.02;
   profile.tones.forEach(tone=>{
    const oscillator=runTimerAudioContext.createOscillator();
    const gain=runTimerAudioContext.createGain();
    const toneStart=start+tone.offset;
    const toneEnd=toneStart+tone.duration;
    oscillator.type='triangle';
    oscillator.frequency.setValueAtTime(tone.frequency,toneStart);
    gain.gain.setValueAtTime(.0001,toneStart);
    gain.gain.exponentialRampToValueAtTime(.24,toneStart+.018);
    gain.gain.setValueAtTime(.24,Math.max(toneStart+.018,toneEnd-.04));
    gain.gain.exponentialRampToValueAtTime(.0001,toneEnd);
    oscillator.connect(gain).connect(runTimerAudioContext.destination);
    oscillator.start(toneStart);
    oscillator.stop(toneEnd+.02);
   });
  };
  if(runTimerAudioContext.state!=='running')runTimerAudioContext.resume().then(play).catch(()=>{});
  else play();
 }catch{}
}

function speakRunTimerCue(profile){
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
 clearTimeout(runTimerSpeechTimeout);
 runTimerSpeechTimeout=setTimeout(()=>{
  try{
   window.speechSynthesis.cancel();
   const utterance=new window.SpeechSynthesisUtterance(profile.speech);
   utterance.rate=1.05;
   utterance.volume=1;
   window.speechSynthesis.speak(utterance);
  }catch{}
 },180);
}

function signalRunTimer(kind='run',timer=runTimerState?.card?.querySelector('.run-timer')){
 const profile=runTimerCueProfile(kind);
 const mode=runTimerCueMode(timer);
 const willSpeak=mode==='voice'&&Boolean(window.speechSynthesis&&window.SpeechSynthesisUtterance);
 showRunTimerAlert(timer,profile,{announce:!willSpeak});
 if(mode==='visual')return profile;
 try{navigator.vibrate?.(profile.vibration)}catch{}
 playRunTimerTones(profile);
 if(willSpeak)speakRunTimerCue(profile);
 return profile;
}

async function requestRunTimerWakeLock(){
 try{
  if('wakeLock' in navigator&&!runTimerWakeLock)runTimerWakeLock=await navigator.wakeLock.request('screen');
 }catch{}
}

function releaseRunTimerWakeLock(){
 if(!runTimerWakeLock)return;
 runTimerWakeLock.release().catch(()=>{});
 runTimerWakeLock=null;
}

function applyRunStageDefaults(card,stageId){
 const defaults=runDefaults(stageId);
 Object.entries(defaults).forEach(([field,value])=>{
  const input=card.querySelector(`[data-field="${field}"]`);
  if(input)input.value=value;
 });
}

function runDefaults(stageId){
 const stage=getRunStage(stageId);
 if(!stage)return {runMinutes:'',walkMinutes:'',rounds:'',continuousMinutes:'',structure:''};
 if(stage.performance)return {
  runMinutes:'',walkMinutes:'',rounds:'',continuousMinutes:'',structure:stage.label
 };
 return {
  runMinutes:stage.runMinutes||'',
  walkMinutes:stage.walkMinutes||'',
  rounds:stage.rounds||'',
  continuousMinutes:stage.continuousMinutes||'',
  structure:stage.label
 };
}

function getRunStage(stageId){
 if(stageId==null||stageId==='')return null;
 return RUN_STAGES.find(stage=>stage.id===Number(stageId))||RUN_STAGES[0];
}

function renderRunProgress(key){
 const hasRun=(ALL_SESSIONS[key]?.exercises||[]).some(exercise=>['interval','run'].includes(exercise.type));
 const hasCurrentStage=PROGRAM.currentRunStage!=null&&PROGRAM.currentRunStage!=='';
 $('runProgressCard').classList.toggle('hidden',!hasRun||!hasCurrentStage);
 if(!hasRun||!hasCurrentStage)return;
 const stage=getRunStage(PROGRAM.currentRunStage);
 const completions=runStageCompletionCount(stage.id);
 $('runStageBadge').textContent=`COACH-PRESCRIBED STAGE ${stage.id}`;
 $('runStageTitle').textContent=stage.label;
 $('runStageTarget').textContent='The timer starts with the walk segment. Log the stage actually completed inside the run exercise.';
 $('runStageStatus').textContent=`Coach-directed stage · ${completions} completed session${completions===1?'':'s'} logged at this stage. Stage changes come from the next coach update.`;
}

function startSessionTimer(){
 if(sessionTimerState.running)return;
 sessionTimerState={
  elapsedMs:Number(sessionTimerState.elapsedMs)||0,
  running:true,
  startedAt:Date.now()
 };
 startSessionTimerTick();
 persistSessionTimer();
 saveDraftNow();
 updateSessionTimer();
}

function pauseSessionTimer(){
 if(!sessionTimerState.running)return;
 sessionTimerState.elapsedMs=sessionTimerElapsed();
 sessionTimerState.running=false;
 sessionTimerState.startedAt=null;
 stopSessionTimerTick();
 persistSessionTimer();
 saveDraftNow();
 updateSessionTimer();
}

function finishAndSaveSession(){
 if(sessionTimerState.running)pauseSessionTimer();
 const elapsed=sessionTimerElapsed();
 if(elapsed>0&&!$('duration').value)$('duration').value=String(Math.max(1,Math.round(elapsed/60000)));
 $('workoutForm').requestSubmit();
}

function sessionTimerElapsed(){
 return (Number(sessionTimerState.elapsedMs)||0)+(sessionTimerState.running&&sessionTimerState.startedAt?Date.now()-sessionTimerState.startedAt:0);
}

function startSessionTimerTick(){
 stopSessionTimerTick();
 sessionTimerTick=setInterval(()=>{
  updateSessionTimer();
  if(Math.floor(sessionTimerElapsed()/1000)%15===0)persistSessionTimer();
 },1000);
}

function stopSessionTimerTick(){
 clearInterval(sessionTimerTick);
 sessionTimerTick=null;
}

function updateSessionTimer(){
 if(!$('sessionTimerClock'))return;
 const elapsed=sessionTimerElapsed();
 $('sessionTimerClock').textContent=formatElapsed(elapsed);
 $('sessionTimerClock').closest('.session-timer-card')?.setAttribute('data-running',String(sessionTimerState.running));
 $('sessionTimerClock').setAttribute('aria-label',`${sessionTimerState.running?'Running':elapsed>0?'Paused':'Not started'} · ${formatElapsed(elapsed)} elapsed`);
 $('sessionTimerStatus').textContent=sessionTimerState.running
  ?'Timer running. Pausing or reloading will preserve the elapsed time.'
  :elapsed>0?'Paused. Resume when ready, or finish and save.':'Not started. Manual duration entry is always available.';
 $('startSessionTimerButton').textContent=elapsed>0?'Resume session':'Start session';
 $('startSessionTimerButton').disabled=sessionTimerState.running;
 $('pauseSessionTimerButton').disabled=!sessionTimerState.running;
 $('finishSessionTimerButton').disabled=elapsed<=0;
}

function formatElapsed(milliseconds){
 const total=Math.floor(Math.max(0,milliseconds)/1000);
 const hours=Math.floor(total/3600);
 const minutes=Math.floor((total%3600)/60);
 const seconds=total%60;
 return hours?`${hours}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`:`${minutes}:${String(seconds).padStart(2,'0')}`;
}

function persistSessionTimer(){
 try{
  const state={...sessionTimerState};
  if(state.running){
   state.elapsedMs=sessionTimerElapsed();
   state.startedAt=Date.now();
  }
  localStorage.setItem(TIMER_KEY,JSON.stringify(state));
 }catch{}
}

function restoreSessionTimer(){
 try{
  const parsed=JSON.parse(localStorage.getItem(TIMER_KEY)||'null');
  if(!parsed||typeof parsed!=='object')return resetSessionTimer(false);
  sessionTimerState={
   elapsedMs:Number(parsed.elapsedMs)||0,
   running:Boolean(parsed.running),
   startedAt:parsed.running?Number(parsed.startedAt)||Date.now():null
  };
  if(sessionTimerState.running)startSessionTimerTick();
  updateSessionTimer();
 }catch{
  resetSessionTimer(false);
 }
}

function resetSessionTimer(remove=true){
 stopSessionTimerTick();
 sessionTimerState={elapsedMs:0,running:false,startedAt:null};
 if(remove){
  try{localStorage.removeItem(TIMER_KEY)}catch{}
 }
 updateSessionTimer();
}

function collectExerciseCard(card,definition,index,prior={}){
 if(['interval','run'].includes(definition.type))updateRunCalculations(card);
 const exercise={
  ...prior,
  exerciseId:definition.id||card.dataset.exerciseId,
  name:definition.name||`Exercise ${index+1}`,
  prescription:definition.prescription||'',
  type:definition.type||'body',
  unit:definition.unit||'',
  targetRpe:definition.targetRpe||'',
  completed:card.querySelector('.exercise-complete').checked
 };
 card.querySelectorAll('[data-field]').forEach(input=>{
  exercise[input.dataset.field]=String(input.value??'').trim();
 });
 const pain={};
 card.querySelectorAll('[data-pain-field]').forEach(input=>{
  const field=input.dataset.painField;
  const value=String(input.value??'').trim();
  if(value==='')return;
  pain[field]=field==='severity'?Number(value):field==='causedExerciseToStop'?value==='true':value;
 });
 if(Object.keys(pain).length)exercise.exercisePain=pain;
 else delete exercise.exercisePain;
 if(exercise.variation)exercise.variationId=variationIdFor(exercise.variation);
 else if(definition.variations)exercise.variationId='';
 exercise.unit=definition.variationUnits?.[exercise.variation]||definition.unit||exercise.unit||'';
 if(card.querySelector('.set-rep-grid')){
  const reps=readRepValues(card);
  while(reps.at(-1)==='')reps.pop();
  exercise.reps=reps.join(', ');
 }
 if(card.querySelector('.set-time-grid')){
  const times=readTimeValues(card);
  while(times.at(-1)==='')times.pop();
  exercise.times=times.join(', ');
 }
 if(['interval','run'].includes(exercise.type)&&exercise.runEnvironment!=='Indoor treadmill')exercise.treadmillIncline='';
 if(exercise.type==='weighted'){
  const total=totalLoadValue(exercise);
  exercise.totalLoad=total==null?'':String(total);
 }
 if(['interval','run'].includes(exercise.type)&&Number(exercise.runStage)){
  exercise.runTarget=getRunStage(exercise.runStage).label;
 }
 if(exercise.type==='circuit'){
  exercise.circuitVersion=definition.circuitVersion||exercise.circuitVersion||'';
  exercise.components=readCircuitComponents(card,definition);
  const directive=readCircuitDirective(card);
  if(directive)exercise.appliedCoachDirective=directive;
  else delete exercise.appliedCoachDirective;
 }
 return exercise;
}

function refreshAdherenceForEvent(target){
 const card=target?.closest?.('.exercise-card');
 if(card)updateCardAdherence(card);
}

function refreshExerciseExtraForEvent(target){
 const card=target?.closest?.('.exercise-card');
 if(!card)return;
 const notes=String(card.querySelector('[data-field="notes"]')?.value||'').trim();
 const painFields=[...card.querySelectorAll('[data-pain-field]')];
 const hasPain=painFields.some(input=>String(input.value||'').trim()!=='');
 const severity=String(card.querySelector('[data-pain-field="severity"]')?.value||'').trim();
 const summary=card.querySelector('[data-exercise-extra-status]');
 const details=[];
 if(notes)details.push('Notes added');
 if(hasPain)details.push(severity?`Pain ${severity}/10`:'Pain added');
 if(summary)summary.textContent=details.join(' · ')||'Optional';
 card.querySelector('.exercise-extras')?.classList.toggle('has-data',Boolean(details.length));
}

function updateCardAdherence(card){
 const cards=[...document.querySelectorAll('.exercise-card')];
 const index=cards.indexOf(card);
 const definition=activeSessionDefinition?.exercises?.[index];
 const display=card.querySelector('[data-adherence-result]');
 if(index<0||!definition||!display)return;
 const prior=findSavedExercise(definition,activeSavedExercises,index)||{};
 const result=collectExerciseCard(card,definition,index,prior);
 const detail=prescriptionAdherenceDetail(definition,result);
 const hasResult=result.completed||hasMeaningfulResultData(result);
 display.className=`adherence-result adherence-${detail.value}${hasResult?'':' hidden'}`;
 display.querySelector('strong').textContent=ADHERENCE_LABELS[detail.value];
 display.title=detail.reasons.map(formatAdherenceReason).join('; ');
 const reasonPanel=card.querySelector('[data-adherence-detail]');
 if(reasonPanel){
  reasonPanel.classList.toggle('hidden',!hasResult||!detail.reasons.length);
  if(hasResult&&detail.reasons.length){
   reasonPanel.innerHTML=`<summary>Why this result is ${esc(ADHERENCE_LABELS[detail.value].toLowerCase())}</summary><ul>${detail.reasons.map(reason=>`<li>${esc(formatAdherenceReason(reason))}</li>`).join('')}</ul>`;
  }else reasonPanel.innerHTML='';
 }
 if(definition.type==='circuit')updateCircuitAdherenceUi(card,definition,result);
}

function updateCircuitAdherenceUi(card,definition,result){
 const actual=circuitResultComponents(definition,result);
 const actualById=new Map(actual.map(component=>[component.id,component]));
 const directiveComponents=result.appliedCoachDirective?.circuitDirective?.components||[];
 const baseline=circuitTemplate(definition).components;
 const effective=directiveComponents.length?directiveComponents:baseline;
 const plannedById=new Map(effective.map(component=>[component.id,component]));
 card.querySelectorAll('.circuit-component').forEach(article=>{
  const component=actualById.get(article.dataset.componentId);
  const planned=plannedById.get(article.dataset.componentId)||null;
  const detail=component&&hasCircuitComponentResult(component)?circuitComponentAdherence(planned,component):{value:'not_assessable',reasons:[]};
  const status=article.querySelector('[data-component-status]');
  if(status&&component)status.textContent=circuitComponentSummary(component);
  const adherence=article.querySelector('[data-component-adherence]');
  if(adherence){
   adherence.className=`circuit-component-adherence adherence-${detail.value}`;
   adherence.textContent=componentAdherenceValue(detail);
   adherence.title=detail.reasons.map(formatAdherenceReason).join('; ');
  }
 });
 const directiveDisplay=card.querySelector('[data-directive-adherence]');
 if(directiveDisplay){
  const directiveDetail=circuitDirectiveAdherenceDetail(definition,result);
  directiveDisplay.className=`directive-adherence adherence-${directiveDetail.value}`;
  directiveDisplay.textContent=`Coach directive: ${ADHERENCE_LABELS[directiveDetail.value]}`;
  directiveDisplay.title=directiveDetail.reasons.map(formatAdherenceReason).join('; ');
 }
}

function collectWorkoutItem({draft=false}={}){
 const definitions=activeSessionDefinition?.exercises||[];
 const cards=[...document.querySelectorAll('.exercise-card')];
 const exercises=cards.map((card,index)=>{
  const definition=definitions[index]||{};
  const prior=findSavedExercise(definition,activeSavedExercises,index)||{};
  return collectExerciseCard(card,definition,index,prior);
 });
 const program=activeProgramContext||currentProgramMeta();
 const sessionDate=$('sessionDate').value||today();
 const skillMicrodose=activeSessionDefinition.sessionType==='skill_microdose';
 return {
  id:editing||(draft?'':id()),
  date:sessionDate,
  dayKey:activeSessionDefinition.key,
  dayLabel:activeSessionDefinition.label,
  sessionType:activeSessionDefinition.sessionType||'primary',
  ...(activeSessionDefinition.rotationDayKey?{rotationDayKey:activeSessionDefinition.rotationDayKey}:{}),
  ...(activeSessionDefinition.coachDirectedAlternative?{coachDirectedAlternative:true}:{}),
  targetSessionRpe:activeSessionDefinition.targetSessionRpe||'',
  hardCapRpe:activeSessionDefinition.hardCapRpe??'',
  programId:program.id,
  programName:program.name,
  programVersion:program.version,
  programEffectiveDate:program.effectiveDate,
  templateId:activeSessionDefinition.templateId||'',
  templateName:activeSessionDefinition.templateName||'',
  templateVersion:activeSessionDefinition.templateVersion||'',
  templateEffectiveDate:activeSessionDefinition.templateEffectiveDate||'',
  advancesPrimaryRotation:activeSessionDefinition.advancesPrimaryRotation!==false,
  weeklySkillDoseGroupId:activeSessionDefinition.weeklySkillDoseGroupId||'',
  frequency:activeSessionDefinition.frequency||'',
  weeklyFrequency:activeSessionDefinition.weeklyFrequency??'',
  requiredExerciseIds:Array.isArray(activeSessionDefinition.requiredExerciseIds)?clone(activeSessionDefinition.requiredExerciseIds):undefined,
  weeklySkillDoseWeek:activeSessionDefinition.weeklySkillDoseGroupId?weekStart(sessionDate):'',
  weeklyFrequencyOverride:skillMicrodose&&activeWeeklyOverride,
  weeklyFrequencyOverrideReason:skillMicrodose&&activeWeeklyOverride?'additional_coach_directed_skill_session':'',
  activeRunStage:program.runStage??'',
  prescriptionSnapshot:snapshotSession(activeSessionDefinition),
  duration:$('duration').value,
  sessionRpe:$('sessionRpe').value,
  bodyWeight:$('bodyWeight').value,
  preSoreness:$('preSoreness').value,
  readiness:$('readiness').value,
  sleepQuality:$('sleepQuality').value,
  painDuring:$('painDuring').value,
  painLocation:$('painLocation').value.trim(),
  postSoreness:activeSessionDefinition.sessionType==='recovery'?$('postSoreness').value:'',
  ...(editing&&$('legacyPainScore').value!==''?{painScore:$('legacyPainScore').value}:{}),
  notes:$('sessionNotes').value.trim(),
  exercises,
  updatedAt:new Date().toISOString()
 };
}

let invalidWorkoutFeedbackPending=false;

function revealInvalidWorkoutControl(event){
 event.preventDefault();
 if(invalidWorkoutFeedbackPending)return;
 invalidWorkoutFeedbackPending=true;
 setTimeout(()=>{invalidWorkoutFeedbackPending=false},0);
 const control=event.target;
 let details=control.closest?.('details');
 while(details){
  details.open=true;
  details=details.parentElement?.closest?.('details');
 }
 const label=control.getAttribute?.('aria-label')||control.closest?.('label')?.textContent.trim()||'Workout field';
 const message=control.validationMessage||'Enter a valid value.';
 setTimeout(()=>{
  control.scrollIntoView?.({behavior:'smooth',block:'center'});
  control.focus?.();
 },0);
 toast(`${label}: ${message}`);
}

async function saveWorkout(event){
 event.preventDefault();
 pauseRunTimer();
 if(activeSessionDefinition?.sessionType==='skill_microdose'&&!editing&&!activeWeeklyOverride){
  const weeklyState=weeklySkillDoseState($('sessionDate').value||today());
  if(weeklyState.status!=='available'){
   refreshWeeklySkillDoseUi();
   toast('This week’s normal skill dose is already partly or fully used');
   return;
  }
 }
 const item=collectWorkoutItem();
 let issues=workoutReviewIssues(item);
 while(issues.length){
  const decision=await showSaveReview(issues);
  if(decision==='return'){
   returnToReviewIssue(issues[0]);
   return;
  }
  if(decision==='mark'){
   markReviewExercisesCompleted(item,issues);
   issues=workoutReviewIssues(item);
   continue;
  }
  if(decision!=='save')return;
  break;
 }
 const entriesBeforeSave=entries.slice();
 const index=entries.findIndex(entry=>entry.id===item.id);
 const wasEditing=index>=0;
 index>=0?entries[index]=item:entries.push(item);
 entries.sort(compareEntries);
 if(!persistEntries(wasEditing?'Before workout update':'Before workout save')){
  entries=entriesBeforeSave;
  toast('Could not save. Export a backup and check device storage.');
  return;
 }
 editing=null;
 clearDraft();
 resetSessionTimer();
 newWorkout(false);
 renderHistory();
 renderProgress();
 updatePreview();
 renderStorageStatus();
 toast(`${wasEditing?'Workout updated':'Workout saved'} · next workout ready`);
}

function workoutReviewIssues(item){
 const issues=[];
 (item.exercises||[]).forEach((exercise,index)=>{
  const hasResult=hasMeaningfulResultData(exercise);
  if(hasResult&&!exercise.completed){
   issues.push({type:'completion',index,name:exercise.name,message:`${exercise.name}: result data is entered, but Done is unchecked.`});
  }
  const setCount=Math.max(0,Number(exercise.sets)||0);
  const reps=parseSetValues(exercise.reps).filter(value=>value!=='');
  if(setCount&&hasResult&&['weighted','body'].includes(exercise.type)&&reps.length!==setCount){
   issues.push({type:'reps',index,name:exercise.name,message:`${exercise.name}: ${reps.length} rep ${reps.length===1?'entry':'entries'} for ${setCount} selected sets.`});
  }
  const times=parseSetValues(exercise.times).filter(value=>value!=='');
  if(setCount&&hasResult&&exercise.type==='timed'&&times.length!==setCount){
   issues.push({type:'times',index,name:exercise.name,message:`${exercise.name}: ${times.length} time ${times.length===1?'entry':'entries'} for ${setCount} selected sets.`});
  }
 });
 return issues;
}

function showSaveReview(issues){
 const dialog=$('saveReviewDialog');
 if(!dialog?.showModal){
  const message=issues.map(issue=>`• ${issue.message}`).join('\n');
  return Promise.resolve(confirm(`Review these entries before saving:\n\n${message}\n\nSave anyway?`)?'save':'return');
 }
 $('saveReviewIssues').innerHTML=issues.map(issue=>`<li>${esc(issue.message)}</li>`).join('');
 $('markReviewCompletedButton').classList.toggle('hidden',!issues.some(issue=>issue.type==='completion'));
 dialog.returnValue='';
 return new Promise(resolve=>{
  dialog.addEventListener('close',()=>resolve(dialog.returnValue||'return'),{once:true});
  dialog.showModal();
 });
}

function markReviewExercisesCompleted(item,issues){
 const indices=[...new Set(issues.filter(issue=>issue.type==='completion').map(issue=>issue.index))];
 indices.forEach(index=>{
  if(item.exercises[index])item.exercises[index].completed=true;
  const card=document.querySelector(`.exercise-card[data-i="${index}"]`);
  const checkbox=card?.querySelector('.exercise-complete');
  if(checkbox)checkbox.checked=true;
  card?.classList.add('completed');
 });
 scheduleDraft();
}

function returnToReviewIssue(issue){
 const card=document.querySelector(`.exercise-card[data-i="${issue.index}"]`);
 if(card)card.open=true;
 card?.scrollIntoView({behavior:'smooth',block:'center'});
 const target=issue.type==='completion'
  ?card?.querySelector('.exercise-complete')
  :issue.type==='times'?card?.querySelector('.set-time-grid input'):card?.querySelector('.set-rep-grid select, .set-rep-grid input');
 setTimeout(()=>target?.focus(),250);
}

function newWorkout(notify=true){
 if(notify&&!confirmDiscardCurrentWorkout('start a different workout'))return;
 editing=null;
 clearDraft();
 resetSessionTimer();
 $('daySelect').value=nextWorkoutDay();
 $('sessionDate').value=today();
 renderWorkout();
 tab('workout');
 if(notify)toast('New workout ready');
}

function currentWorkoutHasMeaningfulProgress(){
 if(!activeSessionDefinition||!$('workoutForm'))return false;
 try{return draftHasMeaningfulProgress(collectWorkoutItem({draft:true}),sessionTimerElapsed())}catch{return false}
}

function confirmDiscardCurrentWorkout(action){
 if(!currentWorkoutHasMeaningfulProgress())return true;
 return confirm(`This workout has unsaved entries. Discard them and ${action}?`);
}

function nextWorkoutDay(source=entries){
 const recent=source.filter(isPrimaryEntry).slice().sort(compareEntries)[0];
 const recentRotationKey=rotationKeyForEntry(recent);
 if(!recent||!ROTATION.includes(recentRotationKey))return ROTATION[0];
 return ROTATION[(ROTATION.indexOf(recentRotationKey)+1)%ROTATION.length];
}

function rotationKeyForEntry(entry){
 const key=entry?.rotationDayKey||entry?.dayKey||'';
 return RETIRED_ROTATION_ANCHORS[key]||key;
}

function isPrimaryEntry(entry){
 return (!entry?.sessionType||entry.sessionType==='primary')
  &&entry?.advancesPrimaryRotation!==false;
}

function compareEntries(a,b){
 return String(b.date||'').localeCompare(String(a.date||''))
  ||String(b.updatedAt||'').localeCompare(String(a.updatedAt||''));
}

function previousResultData(definition,variation,{source=entries,excludeEntryId=editing,limit=3,templateId=''}={}){
 const definitionId=canonicalExerciseId(definition.id);
 const candidates=source.slice().sort(compareEntries).flatMap(entry=>{
  if(excludeEntryId&&entry.id===excludeEntryId)return [];
  if(templateId&&microdoseTemplateIdentity(entry)!==templateId)return [];
  return (entry.exercises||[])
   .filter(exercise=>exerciseIdentity(exercise)===definitionId&&hasMeaningfulResultData(exercise))
   .map(exercise=>({entry,exercise,comparable:isComparableResult(definition,variation,exercise)}));
 });
 const selected=candidates.find(item=>item.comparable)||candidates[0]||null;
 const recent=selected?[selected,...candidates.filter(item=>item!==selected)].slice(0,limit):[];
 return {selected,recent,candidates};
}

function isComparableResult(definition,variation,exercise){
 if(['interval','run'].includes(definition.type)){
  const currentStage=Number(definition.runStage||PROGRAM.currentRunStage);
  return Boolean(currentStage)&&Number(exercise.runStage)===currentStage;
 }
 if(definition.variations){
  const currentVariationId=variationIdFor(variation);
  return Boolean(currentVariationId)&&exerciseVariationId(exercise)===currentVariationId;
 }
 return true;
}

function previousResultReference(definition,variation){
 const templateId=isSkillMicrodoseEntry(activeSessionDefinition)?microdoseTemplateIdentity(activeSessionDefinition):'';
 const data=previousResultData(definition,variation,{templateId});
 if(!data.selected)return `<p class="previous-result previous-empty"><strong>Previous:</strong> none logged</p>`;
 const {entry,exercise,comparable}=data.selected;
 const variationLabel=exerciseVariationLabel(exercise);
 const isRun=['interval','run'].includes(definition.type);
 const label=isRun&&exercise.runStage
  ?`Last Stage ${exercise.runStage}`
  :variationLabel&&comparable?`Last on ${variationLabel.toLowerCase()}`:'Last result';
 const fallback=variationLabel&&!comparable
  ?`<p class="comparison-warning">Most recent ${esc(definition.name.toLowerCase())} was ${esc(variationLabel)}. Its load is not directly comparable.</p>`
  :!comparable&&isRun?`<p class="comparison-warning">Most recent run used Stage ${esc(exercise.runStage||'unknown')}. Pace is not directly comparable with today's stage.</p>`:'';
 const canReuseLoad=comparable&&['weighted','carry'].includes(definition.type)&&exercise.load!==''&&exercise.load!=null;
 const recent=data.recent.map(item=>`<li>${esc(shortDateFmt(item.entry.date))} · ${esc(resultSessionSource(item.entry,item.exercise))} · ${esc(resultContext(item.exercise))}${resultContext(item.exercise)?' · ':''}${esc(compactResultSummary(definition,item.exercise))}${item.comparable?'':' · not directly comparable'}</li>`).join('');
 return `<div class="previous-reference"><details class="previous-result">
  <summary>
   <span class="previous-result-heading"><strong>${esc(label)}</strong><small>${esc(shortDateFmt(entry.date))} · ${esc(resultSessionSource(entry,exercise))}</small></span>
   <span class="previous-result-summary">${esc(compactResultSummary(definition,exercise))}</span>
   ${!comparable?`<span class="previous-comparison">${isRun?'Different run stage':'Different equipment'} · not directly comparable</span>`:''}
  </summary>
  <div class="previous-result-body">
   ${fallback}
   <details class="recent-results"><summary>Recent results</summary><ul>${recent}</ul></details>
  </div>
 </details>${canReuseLoad?'<button class="secondary subtle use-last-load" type="button" data-use-last-load>Use last load</button>':''}</div>`;
}

function resultContext(exercise){
 if(['interval','run'].includes(exercise.type)&&exercise.runStage)return `Stage ${exercise.runStage}`;
 return exerciseVariationLabel(exercise);
}

function compactResultSummary(definition,exercise){
 if(exercise.type==='carry')return carryResultParts(definition,exercise).join(' · ')||'Result logged';
 const parts=[];
 if(['interval','run'].includes(exercise.type)){
  if(exercise.distance)parts.push(`${exercise.distance} mi`);
  const duration=runDurationSeconds(exercise);
  if(duration)parts.push(fmtSec(duration));
  const pace=calculatedPaceDetails(exercise);
  if(pace.value)parts.push(`${pace.value}/mi${pace.basis==='programmedIntervalTime'?' (interval-time basis)':''}`);
  if(exercise.completedRounds)parts.push(`${exercise.completedRounds}/${exercise.rounds||'?'} rounds`);
 }else if(exercise.type==='timed'&&exercise.times){
  parts.push(parseSetValues(exercise.times).filter(Boolean).map(value=>formatCompletedTime(value,definition)).join(', '));
 }else{
  const load=compactLoadResult(definition,exercise);
  if(load)parts.push(load);
  const sets=compactSetsAndReps(exercise);
  if(sets)parts.push(sets);
  if(exercise.minutes)parts.push(`${exercise.minutes} min`);
 }
 if(exercise.rpe)parts.push(`RPE ${exercise.rpe}`);
 return parts.join(' · ')||'Result logged';
}

function carryWorkUnit(definition,exercise={}){
 const configured=String(definition?.workUnit||definition?.setUnit||exercise.workUnit||exercise.setUnit||'').toLowerCase();
 if(configured.startsWith('trip'))return 'trip';
 if(configured.startsWith('set'))return 'set';
 return /\btrips?\b/i.test(definition?.prescription||exercise.prescription||'')?'trip':'set';
}

function carryResultParts(definition,exercise,{includeVariation=false}={}){
 const parts=[];
 const workUnit=carryWorkUnit(definition,exercise);
 const trips=numberOrNull(exercise.sets);
 const distance=numberOrNull(exercise.distance);
 if(trips!=null){
  const label=trips===1?workUnit:`${workUnit}s`;
  parts.push(distance!=null
   ?`${formatLoad(trips)} ${label} × ${formatLoad(distance)} yd`
   :`${formatLoad(trips)} ${label}`);
 }else if(distance!=null){
  parts.push(`${formatLoad(distance)} yd/${workUnit}`);
 }
 if(exercise.carrySeconds!==''&&exercise.carrySeconds!=null){
  parts.push(`approximately ${formatLoad(exercise.carrySeconds)} sec/${workUnit}`);
 }
 const load=compactLoadResult(definition||exercise,exercise);
 if(load)parts.push(load);
 if(includeVariation&&exercise.variation&&String(exercise.variation).toLowerCase()!==String(definition?.name||exercise.name||'').toLowerCase()){
  parts.push(exercise.variation);
 }
 if(exercise.rpe)parts.push(`RPE ${exercise.rpe}`);
 return parts;
}

function isPlateOnlyLegPressResult(definition,exercise={}){
 const savedVariationId=exerciseVariationId(exercise);
 if(savedVariationId)return PLATE_ONLY_VARIATION_IDS.has(savedVariationId);
 const fallbackVariation=definition?.defaultVariation||definition?.name||exercise?.name||'';
 return PLATE_ONLY_VARIATION_IDS.has(variationIdFor(fallbackVariation));
}

function plateOnlyLegPressLoadSummary(definition,exercise={}){
 const load=numberOrNull(exercise.load);
 if(load==null||!isPlateOnlyLegPressResult(definition,exercise))return '';
 return `${formatLoad(load)} lb plates total (${formatLoad(load/2)} lb/side; carriage excluded)`;
}

function compactLoadResult(definition,exercise){
 const load=numberOrNull(exercise.load);
 if(load==null)return '';
 const plateOnlySummary=plateOnlyLegPressLoadSummary(definition,exercise);
 if(plateOnlySummary)return plateOnlySummary;
 const usesBar=['platesPerSide','plates','total'].includes(exercise.loadMode)||exercise.barWeight!==''&&exercise.barWeight!=null;
 if(usesBar)return `${formatLoad(totalLoadValue(exercise))} lb total`;
 const unit=exercise.unit||definition.unit||'lb';
 if(/assistance/i.test(unit))return `${formatLoad(load)} lb assistance`;
 if(/per hand/i.test(unit))return `${formatLoad(load)} lb/hand`;
 if(/per side/i.test(unit))return `${formatLoad(load)} lb/side`;
 if(/total/i.test(unit))return `${formatLoad(load)} lb total`;
 return `${formatLoad(load)} lb`;
}

function compactSetsAndReps(exercise){
 const reps=parseSetValues(exercise.reps).filter(Boolean);
 const sets=Number(exercise.sets)||reps.length;
 if(reps.length&&reps.every(value=>value===reps[0])&&sets===reps.length)return `${sets} × ${reps[0]}`;
 if(reps.length)return `${sets||reps.length} sets · reps ${reps.join(', ')}`;
 return sets?`${sets} sets`:'';
}

function timedDefinitionUsesMinutes(definition){
 return definition?.type==='timed'&&/\b(?:min|minutes?)\b/i.test(String(definition?.prescription||''));
}

function timedResultSeconds(definition,value){
 const cleaned=String(value??'').trim();
 if(!cleaned)return 0;
 const explicit=cleaned.match(/^(\d+(?:\.\d+)?)\s*(seconds?|secs?|s|minutes?|mins?|m)$/i);
 if(explicit)return Number(explicit[1])*(/^m/i.test(explicit[2])?60:1);
 if(/^\d+(?:\.\d+)?$/.test(cleaned)&&timedDefinitionUsesMinutes(definition))return Number(cleaned)*60;
 return parseTime(cleaned);
}

function formatCompletedTime(value,definition=null){
 const seconds=timedResultSeconds(definition,value);
 if(!seconds)return value;
 return seconds<60?`${seconds} sec`:fmtSec(seconds);
}

function reusableLoadFields(exercise){
 const fields={load:String(exercise?.load??'')};
 if(['platesPerSide','plates','total'].includes(exercise?.loadMode))fields.loadMode=exercise.loadMode;
 if(exercise?.barWeight!==''&&exercise?.barWeight!=null)fields.barWeight=String(exercise.barWeight);
 return fields;
}

function shortDateFmt(value){
 return new Date(`${value}T12:00:00`).toLocaleDateString(undefined,{month:'short',day:'numeric'});
}

function renderHistory(){
 const container=$('historyList');
 if(!entries.length){
  container.innerHTML='<div class="empty-state">No workouts saved yet.</div>';
  return;
 }
 const filter=$('historyFilter')?.value||'all';
 const visible=entries.filter(entry=>filter==='all'||filter==='primary'&&isPrimaryEntry(entry)||entry.sessionType===filter);
 if(!visible.length){
  container.innerHTML='<div class="empty-state">No workouts match this filter.</div>';
  return;
 }
 container.innerHTML=visible.map(entry=>{
  const definition=definitionForSavedEntry(entry);
  const done=(entry.exercises||[]).filter(exercise=>exercise.completed||hasData(exercise)).map(exercise=>{
   const planned=definition.exercises.find(item=>canonicalExerciseId(item.id)===exerciseIdentity(exercise))
    ||definition.exercises.find(item=>item.name===exercise.name);
   const adherence=planned?prescriptionAdherenceDetail(planned,exercise):{value:'not_assessable',reasons:[]};
   const reasons=adherence.reasons.length
    ?`<span class="history-adherence-reasons">${adherence.reasons.map(formatAdherenceReason).map(esc).join(' · ')}</span>`:'';
   return `<li><strong>${esc(exercise.name)}:</strong> ${esc(summary(exercise,planned))}<span class="history-adherence adherence-${attr(adherence.value)}">Prescription: ${esc(ADHERENCE_LABELS[adherence.value])}</span>${reasons}${exercise.notes?`<span class="history-exercise-note"><strong>Exercise notes:</strong> ${esc(exercise.notes).replaceAll('\n','<br>')}</span>`:''}</li>`;
  }).join('');
  const contextName=isSkillMicrodoseEntry(entry)?microdoseTemplateName(entry):entry.templateName||entry.programName;
  const contextVersion=entry.prescriptionSnapshot?.templateVersion||entry.templateVersion||entry.programVersion;
  const program=contextVersion
   ?`${contextName||'AFT program'} · v${contextVersion}`
   :'Legacy workout';
  const sessionDetails=[];
  if(entry.preSoreness!=='')sessionDetails.push(`pre-soreness ${entry.preSoreness}/10`);
  if(entry.readiness)sessionDetails.push(`readiness ${readinessLabel(entry.readiness)}`);
  if(entry.sleepQuality)sessionDetails.push(`sleep ${sleepQualityLabel(entry.sleepQuality)}`);
  if(entry.painDuring!=='')sessionDetails.push(`pain ${entry.painDuring}/10${entry.painLocation?` — ${entry.painLocation}`:''}`);
  else if(entry.painScore!==''&&entry.painScore!=null)sessionDetails.push(`legacy pain/discomfort ${entry.painScore}/10`);
  if(entry.postSoreness!=='')sessionDetails.push(`post-soreness ${entry.postSoreness}/10`);
  const category=sessionCategoryLabel(entry);
  const categoryClass=isSkillMicrodoseEntry(entry)?'skill-history':entry.sessionType==='recovery'?'recovery-history':'';
  return `<details class="history-item ${categoryClass}">
   <summary class="history-summary">
    <div>
     <p class="eyebrow">${esc(category.toUpperCase())}</p>
     <h3>${esc(entry.dayLabel)}</h3>
     <p>${dateFmt(entry.date)}${entry.duration?` · ${esc(entry.duration)} min`:''}${entry.sessionRpe?` · RPE ${esc(entry.sessionRpe)}`:''}</p>
     <p class="program-badge">${esc(program)}</p>
     ${entry.weeklyFrequencyOverride?'<p class="frequency-override-badge">Additional weekly session · coach-directed override</p>':''}
    </div>
    <span class="history-chevron" aria-hidden="true">⌄</span>
   </summary>
   <div class="history-body">
    ${sessionDetails.length?`<p>${esc(sessionDetails.join(' · '))}</p>`:''}
    ${done?`<ul class="history-exercises">${done}</ul>`:'<p>No completed exercises marked.</p>'}
    ${entry.notes?`<p><strong>Post-session notes:</strong> ${esc(entry.notes).replaceAll('\n','<br>')}</p>`:''}
    <div class="history-actions"><button class="secondary" data-history-action="edit" data-entry-id="${attr(entry.id)}">Edit workout</button><button class="danger" data-history-action="delete" data-entry-id="${attr(entry.id)}">Delete workout</button></div>
   </div>
  </details>`;
 }).join('');
 container.querySelectorAll('[data-history-action="edit"]').forEach(button=>button.onclick=()=>editEntry(button.dataset.entryId));
 container.querySelectorAll('[data-history-action="delete"]').forEach(button=>button.onclick=()=>deleteEntry(button.dataset.entryId));
}

function editEntry(entryId){
 const entry=entries.find(item=>item.id===entryId);
 if(!entry)return;
 if(!confirmDiscardCurrentWorkout('open a saved workout'))return;
 editing=entryId;
 clearDraft();
 resetSessionTimer();
 renderWorkout(entry);
 tab('workout');
 toast('Editing saved workout and its original prescription');
}

function deleteEntry(entryId){
 if(!confirm('Delete this workout? A local restore point will be kept.'))return;
 entries=entries.filter(entry=>entry.id!==entryId);
 persistEntries('Before deleting one workout');
 renderHistory();
 renderProgress();
 renderRunProgress($('daySelect').value);
 refreshWeeklySkillDoseUi();
 updatePreview();
 renderStorageStatus();
 toast('Workout deleted · local restore point available');
}

function deleteAll(){
 if(!entries.length||!confirm('Delete every saved workout? A local restore point will be kept, but a downloaded backup is safer.'))return;
 entries=[];
 persistEntries('Before deleting all workouts');
 renderHistory();
 renderProgress();
 renderRunProgress($('daySelect').value);
 refreshWeeklySkillDoseUi();
 updatePreview();
 renderStorageStatus();
 toast('All workouts deleted · local restore point available');
}

function renderProgress(){
 const primaryEntries=entries.filter(isPrimaryEntry);
 const recoveryEntries=entries.filter(entry=>entry.sessionType==='recovery');
 const skillMicrodoseEntries=entries.filter(isSkillMicrodoseEntry);
 const currentProgramEntries=primaryEntries.filter(entry=>entry.programId===PROGRAM.id&&String(entry.programVersion)===String(PROGRAM.version));
 const minutes=entries.reduce((total,entry)=>total+Number(entry.duration||0),0);
 const allRpes=entries.map(entry=>Number(entry.sessionRpe)).filter(Boolean);
 const allAverageRpe=allRpes.length?(allRpes.reduce((a,b)=>a+b,0)/allRpes.length).toFixed(1):'—';
 const currentRpes=currentProgramEntries.map(entry=>Number(entry.sessionRpe)).filter(Boolean);
 const averageRpe=currentRpes.length?(currentRpes.reduce((a,b)=>a+b,0)/currentRpes.length).toFixed(1):'—';
 const weight=entries.find(entry=>Number(entry.bodyWeight))?.bodyWeight||'—';
 const hasCurrentRunStage=PROGRAM.currentRunStage!=null&&PROGRAM.currentRunStage!=='';
 const stage=hasCurrentRunStage?getRunStage(PROGRAM.currentRunStage):null;
 const weeks=weeklyMetrics(entries);
 const currentWeek=weeks.find(week=>week.week===weekStart(today()))||{
  pushups:0,primaryPushups:0,volumeMicrodoseSets:0,volumeMicrodosePushups:0,otherSkillMicrodosePushups:0,plankSeconds:0
 };
 const runs=runRecords(entries);
 const recentRun=runs[0]||null;
 const currentRunWeek=weeklyRunMetrics(runs,weekStart(today()));
 const runMetricCards=[
  ['Most recent run/walk distance',recentRun?.exercise.distance?`${formatDistance(recentRun.exercise.distance)} mi`:'—'],
  ['Most recent calculated pace',recentRun?formatRunPaceMetric(recentRun.exercise):'—'],
  ['Longest run/walk distance',longestRunDistance(runs)],
  ['This week running distance',currentRunWeek.distance?`${formatDistance(currentRunWeek.distance)} mi`:'—'],
  ['This week running time',currentRunWeek.seconds?`${Math.round(currentRunWeek.seconds/60)} min`:'—'],
  ['Pain-free running sessions',painFreeRunCount(runs)||'—']
 ];
 if(recentRun?.exercise.deviceReportedPace)runMetricCards.splice(2,0,['Most recent device pace',`${recentRun.exercise.deviceReportedPace}/mi`]);
 runMetricCards.push(...bestPaceByStage(runs).map(item=>[`Stage ${item.stage} best calculated pace`,`${item.pace}/mi`]));
 const currentStageCompletions=stage?runStageCompletionCount(stage.id):null;
 const headlineCards=[
  ['Primary workouts',primaryEntries.length],
  ['Training time',minutes?`${minutes} min`:'—'],
  ['Latest AFT-tracker run/walk',recentRun?.exercise.distance?`${formatDistance(recentRun.exercise.distance)} mi`:'—'],
  ['Avg. session RPE',allAverageRpe]
 ];
 if(stage)headlineCards.splice(2,0,['Current run stage',`Stage ${stage.id}`],['Stage completions',currentStageCompletions||'—']);
 const progressGroups=[
  ['AFT Tracker run history',stage?[...runMetricCards,['Current-stage completions',currentStageCompletions||'—']]:runMetricCards],
  ['AFT practice & strength',[
   ['This week push-ups (combined)',currentWeek.pushups||'—'],
   ['This week primary push-ups',currentWeek.primaryPushups||'—'],
   ['This week volume microdose',currentWeek.volumeMicrodoseSets?`${currentWeek.volumeMicrodoseSets} sets · ${currentWeek.volumeMicrodosePushups} reps`:'—'],
   ['This week other microdose push-ups',currentWeek.otherSkillMicrodosePushups||'—'],
   ['This week front plank',currentWeek.plankSeconds?fmtSec(currentWeek.plankSeconds):'—'],
   ['Best push-up set',bestRep('handReleasePushups')],
   ['Longest continuous front plank',bestTime('plank')],
   ['Best hex-bar deadlift',bestDeadlift(['Trap / hex bar'])],
   ['Best straight-bar deadlift',bestDeadlift(['Conventional barbell','Sumo barbell'])]
  ]],
  ['Accessories',[
   ['Highest dumbbell-curl weight',bestExerciseLoad('dumbbellCurl')],
   ['Highest pressdown weight',bestExerciseLoad('tricepsPressdown')],
   ['Highest lateral-raise weight',bestExerciseLoad('lateralRaise')],
   ['Arm-superset sessions',armSupersetSessionCount()||'—']
  ]],
  ['Workload & recovery',[
   ['All sessions',entries.length],
   ['Recovery sessions',recoveryEntries.length||'—'],
   ['Skill microdose sessions',skillMicrodoseEntries.length||'—'],
   ['Current-version workouts',currentProgramEntries.length],
   ['Avg. current-version RPE',averageRpe],
   ['Latest weight',weight==='—'?'—':`${weight} lb`]
  ]]
 ];
 const metric=([label,value])=>`<article class="metric"><div class="label">${esc(label)}</div><div class="value">${esc(value??'—')}</div></article>`;
 $('progressCards').innerHTML=headlineCards.map(metric).join('');
 $('progressGroups').innerHTML=progressGroups.map(([label,groupCards])=>{
  const available=groupCards.filter(([,value])=>value!==''&&value!==null&&value!==undefined&&value!=='—');
  return `<details class="card progress-group"><summary><span>${esc(label)}</span><span class="summary-status">${available.length} tracked</span></summary><div class="metric-grid">${available.length?available.map(metric).join(''):'<p class="muted">No results tracked yet.</p>'}</div></details>`;
 }).join('');
 $('weeklyTestProgress').innerHTML=weeks.length
  ?`<div class="weekly-table"><div class="weekly-row weekly-head"><span>Week of</span><span>HRPU breakdown</span><span>Front plank</span></div>${weeks.slice(0,10).map(week=>`<div class="weekly-row"><strong>${dateFmt(week.week)}</strong><span class="weekly-breakdown"><span>Primary: ${week.primaryPushups} reps</span><span>Volume: ${week.volumeMicrodoseSets} sets · ${week.volumeMicrodosePushups} reps</span><span>Other microdose: ${week.otherSkillMicrodosePushups} reps</span><strong>Combined: ${week.pushups} reps</strong></span><span>${week.plankSeconds?fmtSec(week.plankSeconds):'—'}</span></div>`).join('')}</div>`
  :'<div class="empty-state">Weekly push-up and front-plank totals will appear after completed sets are logged.</div>';
 const recent=entries.slice(0,8);
 $('recentProgress').innerHTML=recent.length?recent.map(entry=>{
  const pain=entry.painDuring!==''&&entry.painDuring!=null
   ?`, pain ${esc(entry.painDuring)}/10`
   :entry.painScore!==''&&entry.painScore!=null?`, legacy pain ${esc(entry.painScore)}/10`:'';
  return `<p><strong>${dateFmt(entry.date)}</strong> — ${esc(entry.dayLabel)} <span class="session-source">${esc(sessionCategoryLabel(entry))}</span>${entry.sessionRpe?`, RPE ${esc(entry.sessionRpe)}`:''}${pain}</p>`;
 }).join(''):'<div class="empty-state">Progress will appear after the first saved workout.</div>';
}

function weeklyMetrics(source){
 const groups=new Map();
 source.forEach(entry=>{
  const key=weekStart(entry.date);
  if(!groups.has(key))groups.set(key,{
   week:key,pushups:0,primaryPushups:0,volumeMicrodoseSets:0,volumeMicrodosePushups:0,otherSkillMicrodosePushups:0,plankSeconds:0
  });
  const group=groups.get(key);
  (entry.exercises||[]).forEach(exercise=>{
   const identity=exerciseIdentity(exercise);
   if(identity==='handReleasePushups'){
    const reps=validRepValues(exercise.reps);
    const total=reps.reduce((sum,value)=>sum+value,0);
    group.pushups+=total;
    if(microdoseTemplateIdentity(entry)===HRPU_VOLUME_TEMPLATE_ID){
     group.volumeMicrodoseSets+=reps.length;
     group.volumeMicrodosePushups+=total;
    }else if(isSkillMicrodoseEntry(entry)||legacyDay3SkillDoseEntry(entry)){
     group.otherSkillMicrodosePushups+=total;
    }else group.primaryPushups+=total;
   }
   if(identity==='plank'&&exercise.completed){
    group.plankSeconds+=String(exercise.times||'').split(',').reduce((sum,value)=>sum+Math.max(0,parseTime(value.trim())||0),0);
   }
  });
 });
 return [...groups.values()].filter(group=>group.pushups||group.volumeMicrodoseSets||group.plankSeconds).sort((a,b)=>b.week.localeCompare(a.week));
}

function weeklyMetricsForSelection(selected,source=entries){
 const representedWeeks=new Set(selected.map(entry=>weekStart(entry.date)));
 return weeklyMetrics(source).filter(group=>representedWeeks.has(group.week));
}

function weekStart(value){
 const date=new Date(`${value}T12:00:00`);
 const day=(date.getDay()+6)%7;
 date.setDate(date.getDate()-day);
 return iso(date);
}

function runStageCompletionCount(stageId){
 return entries.filter(entry=>(entry.exercises||[]).some(exercise=>
  exercise.completed&&Number(exercise.runStage)===Number(stageId)&&['interval','run'].includes(exercise.type)
 )).length;
}

function runRecords(source){
 return source.slice().sort(compareEntries).flatMap(entry=>(entry.exercises||[])
  .filter(exercise=>['interval','run'].includes(exercise.type)&&(exercise.completed||hasData(exercise)))
  .map(exercise=>({entry,exercise}))
 );
}

function runDurationSeconds(exercise){
 return parseRunDuration(exercise?.totalTime||'')
  ||parseRunDuration(exercise?.programmedIntervalTime||'')
  ||programmedRunSeconds(exercise);
}

function weeklyRunMetrics(runs,week){
 return runs.filter(item=>item.entry.date>=week&&item.entry.date<=weekEnd(week)&&item.exercise.completed)
  .reduce((totals,item)=>({
   distance:totals.distance+(Number(item.exercise.distance)||0),
   seconds:totals.seconds+runDurationSeconds(item.exercise)
  }),{distance:0,seconds:0});
}

function weekEnd(week){
 const date=new Date(`${week}T12:00:00`);
 date.setDate(date.getDate()+6);
 return iso(date);
}

function longestRunDistance(runs){
 const values=runs.map(item=>Number(item.exercise.distance)).filter(value=>Number.isFinite(value)&&value>0);
 return values.length?`${formatDistance(Math.max(...values))} mi`:'—';
}

function formatDistance(value){
 return Number(value).toFixed(2).replace(/\.?0+$/,'');
}

function formatRunPaceMetric(exercise){
 const pace=calculatedPaceDetails(exercise);
 return pace.value?`${pace.value}/mi${pace.basis==='programmedIntervalTime'?' (interval-time basis)':''}`:'—';
}

function painFreeRunCount(runs){
 return runs.filter(item=>item.exercise.completed&&item.exercise.runPain!==''&&item.exercise.runPain!=null&&Number(item.exercise.runPain)===0).length;
}

function bestPaceByStage(runs){
 const stages=new Map();
 runs.forEach(({exercise})=>{
  const stage=Number(exercise.runStage);
  const pace=calculatedPaceDetails(exercise);
  const seconds=parsePace(pace.value);
  if(!stage||!seconds)return;
  if(!stages.has(stage)||seconds<stages.get(stage))stages.set(stage,seconds);
 });
 return [...stages.entries()].sort((a,b)=>a[0]-b[0]).map(([stage,seconds])=>({stage,pace:formatPace(seconds)}));
}

function bestDeadlift(variations){
 const values=entries.flatMap(entry=>entry.exercises||[])
  .filter(exercise=>exerciseIdentity(exercise)==='deadlift'&&variations.includes(exercise.variation))
  .map(totalLoadValue).filter(value=>Number.isFinite(value)&&value>0);
 return values.length?`${formatLoad(Math.max(...values))} lb`:'—';
}

function bestExerciseLoad(exerciseId){
 const values=entries.flatMap(entry=>entry.exercises||[])
  .filter(exercise=>exerciseIdentity(exercise)===exerciseId)
  .map(exercise=>Number(exercise.load))
  .filter(value=>Number.isFinite(value)&&value>0);
 return values.length?`${formatLoad(Math.max(...values))} lb`:'—';
}

function armSupersetSessionCount(){
 const validPairs=[
  ['dumbbellCurl','tricepsPressdown'],
  ['preacherCurl','tricepsPressdown'],
  ['hammerCurl','overheadTricepsExtension'],
  ['hammerCurl','assistedDip']
 ];
 return entries.filter(entry=>{
  const completed=new Set((entry.exercises||[]).filter(exercise=>exercise.completed).map(exerciseIdentity));
  return validPairs.some(pair=>pair.every(id=>completed.has(id)));
 }).length;
}

function bestNum(ids,field,suffix){
 const accepted=Array.isArray(ids)?ids:[ids];
 const values=entries.flatMap(entry=>entry.exercises||[])
  .filter(exercise=>accepted.includes(exerciseIdentity(exercise)))
  .map(exercise=>Number(exercise[field]))
  .filter(value=>Number.isFinite(value)&&value>0);
 return values.length?`${Math.max(...values)}${suffix}`:'—';
}

function bestRep(exerciseId){
 const values=entries.flatMap(entry=>entry.exercises||[])
  .filter(exercise=>exerciseIdentity(exercise)===exerciseId&&exercise.reps)
  .flatMap(exercise=>String(exercise.reps).split(',').map(Number))
  .filter(Number.isFinite);
 return values.length?Math.max(...values):'—';
}

function bestTime(exerciseId){
 const values=entries.flatMap(entry=>entry.exercises||[])
  .filter(exercise=>exerciseIdentity(exercise)===exerciseId&&exercise.times)
  .flatMap(exercise=>String(exercise.times).split(',').map(value=>parseTime(value.trim())))
  .filter(value=>value>0);
 return values.length?fmtSec(Math.max(...values)):'—';
}

function summary(exercise,definition=null){
 if(exercise?.type==='circuit')return circuitSummary(exercise);
 if(exercise?.type==='carry'){
  const parts=carryResultParts(definition||exercise,exercise,{includeVariation:true});
  appendExercisePainSummary(parts,exercise);
  return parts.join(' · ')||(exercise.completed?'completed':exercise.prescription);
 }
 const parts=[];
 const pace=['run','interval'].includes(exercise.type)?calculatedPaceDetails(exercise):{value:'',basis:''};
 if(exercise.variation)parts.push(exercise.variation);
 if(exercise.runStage&&exercise.runStage!=='manual')parts.push(`run stage ${exercise.runStage}`);
 if(exercise.load){
  const total=totalLoadValue(exercise);
  const plateOnlySummary=plateOnlyLegPressLoadSummary(definition||exercise,exercise);
  if(plateOnlySummary){
   parts.push(plateOnlySummary);
  }else if(exercise.type==='weighted'&&exercise.loadMode==='platesPerSide'){
   parts.push(`${formatLoad(total)} lb total (${formatLoad(exercise.barWeight||0)} lb bar + ${formatLoad(exercise.load)} lb/side × 2)`);
  }else if(exercise.type==='weighted'&&exercise.loadMode==='plates'){
   parts.push(`${formatLoad(total)} lb total (${formatLoad(exercise.load)} lb combined plates + ${formatLoad(exercise.barWeight||0)} lb bar)`);
  }else if(exercise.type==='weighted'&&exercise.loadMode==='total'){
   parts.push(`${formatLoad(total)} lb total`);
  }else{
   parts.push(`${exercise.load}${exercise.unit?` ${exercise.unit}`:' lb'}`);
  }
 }
 if(exercise.sets)parts.push(`${exercise.sets} sets`);
 if(exercise.reps)parts.push(`reps ${exercise.reps}`);
 if(exercise.times)parts.push(`times ${parseSetValues(exercise.times).filter(Boolean).map(value=>formatCompletedTime(value,definition||exercise)).join(', ')}`);
 if(exercise.runMinutes||exercise.walkMinutes)parts.push(`${exercise.walkMinutes||0} min walk / ${exercise.runMinutes||0} min run`);
 if(exercise.continuousMinutes)parts.push(`${exercise.continuousMinutes} min continuous`);
 if(exercise.programmedIntervalTime)parts.push(`programmed ${['run','interval'].includes(exercise.type)?formatRunDurationValue(exercise.programmedIntervalTime):exercise.programmedIntervalTime}`);
 if(exercise.totalTime)parts.push(`elapsed ${['run','interval'].includes(exercise.type)?formatRunDurationValue(exercise.totalTime):exercise.totalTime}`);
 if(exercise.completedRounds)parts.push(`${exercise.completedRounds}${exercise.rounds?`/${exercise.rounds}`:''} rounds completed`);
 else if(exercise.rounds&&['run','interval'].includes(exercise.type))parts.push(`${exercise.rounds} rounds planned`);
 if(exercise.type==='circuit'&&exercise.rounds)parts.push(`${exercise.rounds} rounds completed`);
 if(exercise.distance){
  const unit=['run','interval'].includes(exercise.type)?'mi':exercise.type==='carry'?'yd':exercise.outputUnit||'';
  parts.push(`${exercise.distance}${unit?` ${unit}`:''}`);
 }
 if(pace.value)parts.push(`calculated pace ${pace.value}/mi${pace.basis==='programmedIntervalTime'?' (interval-time basis)':''}`);
 if(exercise.deviceReportedPace)parts.push(`device pace ${exercise.deviceReportedPace}/mi`);
 if(exercise.warmupMinutes)parts.push(`${exercise.warmupMinutes} min warm-up`);
 if(exercise.cooldownMinutes)parts.push(`${exercise.cooldownMinutes} min cooldown`);
 if(exercise.walkSpeed)parts.push(`walk ${exercise.walkSpeed} mph`);
 if(exercise.runSpeed)parts.push(`run ${exercise.runSpeed} mph`);
 if(exercise.runEnvironment)parts.push(exercise.runEnvironment);
 if(exercise.treadmillIncline)parts.push(`${exercise.treadmillIncline}% incline`);
 if(exercise.minutes)parts.push(`${exercise.minutes} min`);
 if(exercise.carryLoad)parts.push(`carry ${exercise.carryLoad} lb/hand`);
 if(exercise.carrySeconds)parts.push(`${exercise.carrySeconds} sec carry`);
 if(exercise.stepReps)parts.push(`${exercise.stepReps} step-ups/side`);
 if(exercise.restSeconds)parts.push(`${exercise.restSeconds} sec rest`);
 if(exercise.modality)parts.push(exercise.modality);
 if(exercise.intervalSeconds)parts.push(`${exercise.intervalSeconds} sec hard interval`);
 if(exercise.avgHr)parts.push(`avg HR ${exercise.avgHr}`);
 if(exercise.maxHr)parts.push(`max HR ${exercise.maxHr}`);
 if(exercise.runPain!==''&&exercise.runPain!=null)parts.push(`run discomfort ${exercise.runPain}/10`);
 if(exercise.sledLoad)parts.push(`legacy sled ${exercise.sledLoad} lb`);
 if(exercise.structure)parts.push(exercise.structure);
 if(exercise.rpe)parts.push(`RPE ${exercise.rpe}`);
 appendExercisePainSummary(parts,exercise);
 return parts.join(' · ')||(exercise.completed?'completed':exercise.prescription);
}

function appendExercisePainSummary(parts,exercise){
 const pain=exercise?.exercisePain;
 if(hasExercisePainData(pain)){
  const painParts=[];
  if(pain.severity!==''&&pain.severity!=null)painParts.push(`${pain.severity}/10`);
  if(pain.laterality)painParts.push(pain.laterality);
  if(pain.location)painParts.push(pain.location);
  if(pain.causedExerciseToStop===true)painParts.push('stopped exercise');
  parts.push(`exercise pain ${painParts.join(' ')||'recorded'}`);
 }
}

function circuitDefinitionForResult(exercise){
 return Object.values(ALL_SESSIONS).flatMap(session=>session.exercises||[]).find(definition=>
  definition.type==='circuit'&&canonicalExerciseId(definition.id)===exerciseIdentity(exercise)
 )||{...exercise,circuitVersion:exercise.circuitVersion};
}

function circuitSummary(exercise){
 const definition=circuitDefinitionForResult(exercise);
 const components=circuitResultComponents(definition,exercise).filter(hasCircuitComponentResult);
 const parts=[];
 if(exercise.rounds)parts.push(`${exercise.rounds} rounds completed`);
 components.forEach(component=>parts.push(`${component.order}. ${component.name}: ${circuitComponentSummary(component)}`));
 if(exercise.totalTime)parts.push(`elapsed ${exercise.totalTime}`);
 if(exercise.rpe)parts.push(`overall RPE ${exercise.rpe}`);
 return parts.join(' · ')||(exercise.completed?'completed':exercise.prescription);
}

function filtered(){
 const from=$('exportFrom').value,through=$('exportTo').value;
 return entries.filter(entry=>(!from||entry.date>=from)&&(!through||entry.date<=through)).sort((a,b)=>a.date.localeCompare(b.date));
}

function buildMd(){
 const selected=filtered();
 const from=$('exportFrom').value,through=$('exportTo').value;
 const primary=selected.filter(isPrimaryEntry);
 const recovery=selected.filter(entry=>entry.sessionType==='recovery');
 const skillMicrodoses=selected.filter(isSkillMicrodoseEntry);
 const minutes=selected.reduce((total,entry)=>total+Number(entry.duration||0),0);
 const rpes=selected.map(entry=>Number(entry.sessionRpe)).filter(Boolean);
 const averageRpe=rpes.length?(rpes.reduce((a,b)=>a+b,0)/rpes.length).toFixed(1):'not recorded';
 const hasCurrentRunStage=PROGRAM.currentRunStage!=null&&PROGRAM.currentRunStage!=='';
 const stage=hasCurrentRunStage?getRunStage(PROGRAM.currentRunStage):null;
 const weeks=weeklyMetricsForSelection(selected,entries);
 let output=`# AFT Training Update\n\n`;
 output+=`**Program:** ${PROGRAM.name} · version ${PROGRAM.version}  \n`;
 output+=`**Program effective date:** ${dateFmt(PROGRAM.effectiveDate)}  \n`;
 output+=`**Period:** ${from?dateFmt(from):'Beginning'} through ${through?dateFmt(through):'Latest'}  \n`;
 output+=`**Primary sessions:** ${primary.length}  \n`;
 output+=`**Recovery sessions:** ${recovery.length}  \n`;
 output+=`**Skill microdose sessions:** ${skillMicrodoses.length}  \n`;
 output+=`**Logged training time:** ${minutes?`${minutes} minutes`:'not recorded'}  \n`;
 output+=`**Average session RPE:** ${averageRpe}`;
 output+=stage?`  \n**Current coach-directed run stage:** Stage ${stage.id} — ${stage.label}\n\n`:'\n\n';
 if(weeks.length){
  output+='## AFT-event practice volume\n\nPractice volume reflects accumulated training work and is not a benchmark or official AFT event result.\n\n| Week of | Primary HRPU reps | Volume-microdose sets | Volume-microdose reps | Other skill-microdose HRPU reps | Combined HRPU reps | Front-plank time |\n|---|---:|---:|---:|---:|---:|---:|\n';
  weeks.slice().reverse().forEach(week=>{
   output+=`| ${dateFmt(week.week)} | ${week.primaryPushups} | ${week.volumeMicrodoseSets} | ${week.volumeMicrodosePushups} | ${week.otherSkillMicrodosePushups} | ${week.pushups} | ${fmtSec(week.plankSeconds)} |\n`;
  });
  output+='\n';
 }
 if(!selected.length){
  output+='No workouts were logged during this period.\n\n';
 }else{
  output+='## Sessions\n\n';
  selected.forEach(entry=>{
   const definition=definitionForSavedEntry(entry);
   output+=`### ${dateFmt(entry.date)} — ${entry.dayLabel}\n\n`;
   if(isSkillMicrodoseEntry(entry)){
    const savedTemplateName=microdoseTemplateName(entry);
    const savedTemplateVersion=entry.prescriptionSnapshot?.templateVersion||entry.templateVersion||entry.programVersion||'';
    output+=`Session category: ${microdoseTemplateName(entry)}  \n`;
    output+=`Template: ${savedTemplateName}${savedTemplateVersion?` · version ${savedTemplateVersion}`:''}  \n`;
    output+=`Does not advance the primary workout rotation  \n`;
    if(entry.weeklyFrequencyOverride)output+=`Weekly frequency: Additional coach-directed session; standard weekly frequency exceeded  \n`;
   }else{
    output+=`Session category: ${sessionCategoryLabel(entry)}  \n`;
    output+=`Program: ${entry.programName||'Legacy program'}${entry.programVersion?` · version ${entry.programVersion}`:''}  \n`;
    if(entry.rotationDayKey&&entry.rotationDayKey!==entry.dayKey)output+=`Rotation equivalent: ${ALL_SESSIONS[entry.rotationDayKey]?.label||entry.rotationDayKey}  \n`;
   }
   const metadata=[];
   if(entry.duration)metadata.push(`${entry.duration} min`);
   if(definition.targetDuration)metadata.push(`target duration ${definition.targetDuration.toLowerCase()}`);
   if(entry.targetSessionRpe)metadata.push(`target session RPE ${entry.targetSessionRpe}`);
   if(definition.hardCapRpe!=null&&definition.hardCapRpe!=='')metadata.push(`hard cap RPE ${definition.hardCapRpe}`);
   if(entry.sessionRpe)metadata.push(`session RPE ${entry.sessionRpe}/10`);
   if(entry.activeRunStage)metadata.push(`active run stage ${entry.activeRunStage}`);
   if(entry.bodyWeight)metadata.push(`${entry.bodyWeight} lb body weight`);
   if(entry.preSoreness!=='')metadata.push(`pre-session soreness ${entry.preSoreness}/10`);
   if(entry.readiness)metadata.push(`readiness ${readinessLabel(entry.readiness)}`);
   if(entry.sleepQuality)metadata.push(`sleep quality ${sleepQualityLabel(entry.sleepQuality)}`);
   if(entry.painDuring!=='')metadata.push(`pain during session ${entry.painDuring}/10${entry.painLocation?` (${entry.painLocation})`:''}`);
   else if(entry.painScore!==''&&entry.painScore!=null)metadata.push(`legacy pain/discomfort ${entry.painScore}/10`);
   if(entry.postSoreness!=='')metadata.push(`post-session soreness ${entry.postSoreness}/10`);
   if(metadata.length)output+=metadata.join(' · ')+'\n\n';
   if(definition.coachInstructions)output+=`Coach instructions: ${definition.coachInstructions}\n\n`;
   definition.exercises.forEach((planned,index)=>{
    const completed=findSavedExercise(planned,entry.exercises||[],index);
    output+=markdownExercise(planned,completed,entry);
   });
   if(entry.notes)output+=`\n${markdownTextBlock('Post-session notes',entry.notes)}`;
   output+='\n';
  });
 }
 return output+'## Coaching request\n\nReview this training block, compare the completed results with the prescribed targets, identify recovery or injury concerns, and provide the next coach-directed program update while keeping the November Army Fitness Test goal in mind.\n';
}

function markdownExercise(planned,completed,entry){
 const target=planned.targetRpe?` · target RPE ${planned.targetRpe}`:'';
 const coaching=planned.coachingNotes?` · ${planned.coachingNotes}`:'';
 const overlay=activeCoachOverlay(entry?.programVersion,entry?.dayKey,planned.id,entry?.date);
 const adherence=prescriptionAdherenceDetail(planned,completed);
 let output=`- **${planned.name}**\n`;
 output+=`  - Planned: ${planned.prescription}${target}${coaching}\n`;
 if(overlay){
  output+=`  - Active coach note: ${overlay.text}\n`;
  if(overlay.reason)output+=`  - Coach-note reason: ${overlay.reason}\n`;
 }
 output+=`  - Status: ${completed?.completed?'Completed':'Not marked complete'}\n`;
 output+=`  - Prescription adherence: ${ADHERENCE_LABELS[adherence.value]}\n`;
 if(adherence.reasons.length)output+=`  - Adherence details: ${adherence.reasons.map(formatAdherenceReason).join('; ')}\n`;
 if(completed&&['interval','run'].includes(completed.type)){
  output+=markdownRunResult(completed);
 }else if(completed?.type==='circuit'){
  output+=markdownCircuitResult(planned,completed);
 }else{
  output+=`  - Completed result: ${completed&&(completed.completed||hasData(completed))?summary(completed,planned):'No result recorded'}\n`;
 }
 if(completed?.appliedCoachDirective?.id)output+=markdownAppliedCircuitDirective(planned,completed);
 if(hasExercisePainData(completed?.exercisePain))output+=markdownExercisePain(completed.exercisePain);
 if(completed?.completed){
  const previous=previousComparableForExport(entry,planned,completed);
  if(previous)output+=markdownPreviousComparable(planned,previous);
 }
 if(completed?.notes)output+=markdownTextBlock('Exercise notes',completed.notes,'  ');
 return output;
}

function markdownCircuitResult(definition,result){
 const components=circuitResultComponents(definition,result).filter(hasCircuitComponentResult);
 const baselineById=new Map(circuitTemplate(definition).components.map(component=>[component.id,component]));
 let output='  - Completed circuit:\n';
 output+=`    - Rounds completed: ${result.rounds||'Not recorded'}\n`;
 output+=`    - Total circuit time: ${result.totalTime||'Not recorded'}\n`;
 output+=`    - Overall circuit RPE: ${result.rpe?`${result.rpe}/10`:'Not recorded'}\n`;
 output+='    - Ordered components:\n';
 if(!components.length)return output+'      - No component results recorded\n';
 components.forEach(component=>{
  const baseline=baselineById.get(component.id)||null;
  const detail=circuitComponentAdherence(baseline,component);
  output+=`      ${component.order}. **${component.name}**\n`;
  output+=`         - Versioned prescription: ${baseline?.prescription||'Not part of the versioned circuit'}\n`;
  output+=`         - Result format: ${component.resultMode==='per_round'?'Recorded separately by round':'Shared across completed rounds'}\n`;
  const performances=circuitComponentPerformance(component).filter(hasCircuitPerformance);
  if(!performances.length){
   output+='         - Result: Not recorded\n';
  }else{
   performances.forEach(performance=>{
    const prefix=component.resultMode==='per_round'?`Round ${performance.round}`:'Result';
    output+=`         - ${prefix}: ${circuitPerformanceSummary(component,performance)}\n`;
    if(component.type==='sled')output+=markdownSledPerformance(performance,'           ');
   });
  }
  output+=`         - Component prescription adherence: ${ADHERENCE_LABELS[detail.value]}\n`;
  if(detail.reasons.length)output+=`         - Adherence details: ${detail.reasons.map(formatAdherenceReason).join('; ')}\n`;
 });
 return output;
}

function markdownSledPerformance(performance,indent=''){
 const distance=performance.distanceMode==='known'&&performance.distancePerTrip
  ?`${performance.distancePerTrip} ${performance.distanceUnit||'unit'} per trip`
  :performance.distanceMode==='lane_unknown'?`${performance.distanceLabel||'Gym lane'} (length unknown)`:'Unknown / not recorded';
 let load='Unknown / not recorded';
 if(/\bTANK M4\b/i.test(performance.equipmentLabel||'')&&!['added_only','added_plus_sled','total'].includes(performance.loadMode))load='Not applicable · TANK M4 Level 3 resistance; no plate load';
 if(performance.loadMode==='added_only')load=performance.addedPlateWeight?`${performance.addedPlateWeight} lb added; empty sled and total system weight unknown`:'Added-plate mode selected; weight not recorded';
 if(performance.loadMode==='added_plus_sled')load=sledTotalSystemWeight(performance)!=null
  ?`${performance.addedPlateWeight} lb added + ${performance.emptySledWeight} lb sled = ${sledTotalSystemWeight(performance)} lb total`
  :'Added plates + sled mode selected; complete weights not recorded';
 if(performance.loadMode==='total')load=performance.totalSystemWeight?`${performance.totalSystemWeight} lb total system weight`:'Total-weight mode selected; weight not recorded';
 let output='';
 output+=`${indent}- Direction: ${formatSledDirection(performance.direction)}\n`;
 output+=`${indent}- Trips: ${performance.trips||'Unknown / not recorded'}\n`;
 output+=`${indent}- Distance: ${distance}\n`;
 output+=`${indent}- Load: ${load}\n`;
 output+=`${indent}- Duration: ${performance.durationSeconds?`${performance.durationSeconds} sec`:'Unknown / not recorded'}\n`;
 output+=`${indent}- Equipment: ${performance.equipmentLabel||'Not recorded'}\n`;
 output+=`${indent}- Surface: ${performance.surface||'Not recorded'}\n`;
 output+=`${indent}- Component RPE: ${performance.rpe?`${performance.rpe}/10`:'Not recorded'}\n`;
 if(performance.notes)output+=`${indent}- Component notes: ${performance.notes}\n`;
 return output;
}

function formatSledDirection(direction){
 return ({backward_drag:'Backward drag',forward_push:'Forward push'})[direction]||direction||'Not recorded';
}

function markdownAppliedCircuitDirective(definition,result){
 const directive=result.appliedCoachDirective;
 const detail=circuitDirectiveAdherenceDetail(definition,result);
 let output=`  - Applied coach directive: ${directive.text||directive.id}\n`;
 if(directive.reason)output+=`  - Coach-directive reason: ${directive.reason}\n`;
 output+=`  - Coach-directive adherence: ${ADHERENCE_LABELS[detail.value]}\n`;
 if(detail.reasons.length)output+=`  - Coach-directive adherence details: ${detail.reasons.map(formatAdherenceReason).join('; ')}\n`;
 return output;
}

function previousComparableForExport(entry,planned,completed){
 if(!entry||!completed)return null;
 const priorEntries=entries.filter(candidate=>candidate.id!==entry.id&&compareEntries(candidate,entry)>0);
 const templateId=isSkillMicrodoseEntry(entry)?microdoseTemplateIdentity(entry):'';
 const selected=previousResultData(planned,exerciseVariationLabel(completed),{
  source:priorEntries,excludeEntryId:entry.id,limit:1,templateId
 }).selected;
 return selected?.comparable?selected:null;
}

function markdownPreviousComparable(planned,item){
 const exercise=item.exercise;
 const isRun=['run','interval'].includes(exercise.type);
 const variation=exerciseVariationLabel(exercise);
 const load=compactLoadResult(planned,exercise);
 const reps=parseSetValues(exercise.reps).filter(Boolean);
 const times=parseSetValues(exercise.times).filter(Boolean);
 let output='  - Previous comparable result:\n';
 output+=`    - Date: ${dateFmt(item.entry.date)}\n`;
 output+=`    - Session source: ${resultSessionSource(item.entry,exercise)}\n`;
 if(variation)output+=`    - Variation: ${variation}\n`;
 if(load)output+=`    - Load: ${load}\n`;
 if(exercise.sets)output+=`    - Sets: ${exercise.sets}\n`;
 if(reps.length){
  output+=`    - Repetitions: ${reps.join(', ')}\n`;
  output+=`    - Total repetitions: ${reps.reduce((sum,value)=>sum+(Number(value)||0),0)}\n`;
 }
 if(times.length)output+=`    - Timed results: ${times.map(value=>formatCompletedTime(value,planned)).join(', ')}\n`;
 if(exercise.minutes)output+=`    - Duration: ${exercise.minutes} minutes\n`;
 if(isRun){
  if(exercise.completedRounds)output+=`    - Completed rounds: ${exercise.completedRounds}${exercise.rounds?`/${exercise.rounds}`:''}\n`;
  if(exercise.programmedIntervalTime)output+=`    - Programmed interval time: ${formatRunDurationValue(exercise.programmedIntervalTime)}\n`;
  if(exercise.totalTime)output+=`    - Total elapsed time: ${formatRunDurationValue(exercise.totalTime)}\n`;
  if(exercise.distance)output+=`    - Distance: ${exercise.distance} miles\n`;
  const pace=calculatedPaceDetails(exercise);
  if(pace.value)output+=`    - Calculated pace: ${pace.value}/mi${pace.basis==='programmedIntervalTime'?' (interval-time basis)':''}\n`;
 }else if(exercise.distance){
  output+=`    - Distance / output: ${exercise.distance}${exercise.outputUnit?` ${exercise.outputUnit}`:''}\n`;
 }
 if(exercise.rpe)output+=`    - Exercise RPE: ${exercise.rpe}/10\n`;
 return output;
}

function markdownExercisePain(pain){
 const parts=[];
 if(pain.severity!==''&&pain.severity!=null)parts.push(`${pain.severity}/10`);
 if(pain.laterality)parts.push(pain.laterality[0].toUpperCase()+pain.laterality.slice(1));
 if(pain.location)parts.push(pain.location);
 if(pain.causedExerciseToStop===true)parts.push('stopped the exercise');
 else if(pain.causedExerciseToStop===false)parts.push('did not stop the exercise');
 let output=`  - Exercise-specific pain: ${parts.join(' · ')||'Recorded'}\n`;
 if(pain.note)output+=markdownTextBlock('Exercise-pain note',pain.note,'  ');
 return output;
}

function markdownRunResult(exercise){
 const programmedSeconds=programmedRunSeconds(exercise);
 const programmed=exercise.programmedIntervalTime||(programmedSeconds?formatTimerSeconds(programmedSeconds):'');
 const pace=calculatedPaceDetails({...exercise,programmedIntervalTime:programmed});
 const completedRounds=exercise.completedRounds
  ?`${exercise.completedRounds}${exercise.rounds?`/${exercise.rounds}`:''} rounds`
  :'Not recorded';
 const stage=exercise.runStage&&exercise.runStage!=='manual'?`Stage ${exercise.runStage}`:'Manual / modified session';
 let output='';
 output+=`  - Stage completed: ${stage}\n`;
 output+=`  - Completed rounds: ${completedRounds}\n`;
 output+=`  - Programmed interval time: ${programmed||'Not recorded'}\n`;
 output+=`  - Total elapsed time: ${exercise.totalTime?formatRunDurationValue(exercise.totalTime):'Not recorded'}\n`;
 output+=`  - Distance: ${exercise.distance?`${exercise.distance} miles`:'Not recorded'}\n`;
 const paceBasis=pace.basis==='totalElapsedTime'
  ?'based on total elapsed time'
  :pace.basis==='programmedIntervalTime'?'based on programmed interval time':'';
 output+=`  - Calculated average pace: ${pace.value?`${pace.value}/mi${paceBasis?` (${paceBasis})`:''}`:'Not available'}\n`;
 output+=`  - Device-reported pace: ${exercise.deviceReportedPace?`${exercise.deviceReportedPace}/mi`:'Not recorded'}\n`;
 output+=`  - Run/walk structure: ${exercise.structure||exercise.runTarget||'Not recorded'}\n`;
 output+=`  - Run discomfort: ${exercise.runPain!==''&&exercise.runPain!=null?`${exercise.runPain}/10`:'Not recorded'}\n`;
 output+=`  - Exercise RPE: ${exercise.rpe?`${exercise.rpe}/10`:'Not recorded'}\n`;
 if(exercise.warmupMinutes)output+=`  - Warm-up duration: ${exercise.warmupMinutes} minutes\n`;
 if(exercise.cooldownMinutes)output+=`  - Cooldown duration: ${exercise.cooldownMinutes} minutes\n`;
 if(exercise.walkSpeed)output+=`  - Walking speed: ${exercise.walkSpeed} mph\n`;
 if(exercise.runSpeed)output+=`  - Running speed: ${exercise.runSpeed} mph\n`;
 if(exercise.runEnvironment)output+=`  - Run setting: ${exercise.runEnvironment}\n`;
 if(exercise.treadmillIncline)output+=`  - Treadmill incline: ${exercise.treadmillIncline}%\n`;
 if(exercise.avgHr)output+=`  - Average heart rate: ${exercise.avgHr} bpm\n`;
 if(exercise.maxHr)output+=`  - Maximum heart rate: ${exercise.maxHr} bpm\n`;
 return output;
}

function markdownTextBlock(label,value,indent=''){
 const lines=String(value||'').replace(/\r/g,'').split('\n');
 return `${indent}- ${label}:\n${lines.map(line=>`${indent}  > ${line||' '}`).join('\n')}\n`;
}

// Short reports read saved results. No prescribed reps, equipment defaults or suggested loads
// are filled into missing results. WHOOP uses the actual-work fields only.
function reportExerciseName(planned,result){
 const variation=result.variation;
 if(!variation)return planned.name;
 if(planned.id==='deadlift')return variation==='Trap / hex bar'?'Trap-bar deadlift':`${variation} deadlift`;
 if(planned.id==='romanianDeadlift')return `Romanian deadlift (${variation})`;
 if(planned.id==='overheadPress'&&variation==='Seated dumbbell press')return 'Seated dumbbell overhead press';
 if(variation==='Chest-press machine')return 'Machine chest press';
 return variation;
}

function reportSetText(planned,result){
 const timed=planned.type==='timed';
 const values=parseSetValues(timed?result.times:result.reps);
 if(!values.some(Boolean))return '';
 const formatted=values.map(value=>!value?'?':timed?formatCompletedTime(value,planned):value);
 const sets=Number(result.sets)||formatted.length;
 const even=sets===formatted.length&&formatted.every(value=>value===formatted[0]);
 let work=even?`${sets} × ${formatted[0]}`:`${sets} sets (${formatted.join(', ')}${timed?'':' reps'})`;
 if(sets!==formatted.length||values.includes(''))work+=' · incomplete log';
 if(/\beach (leg|side)\b/i.test(planned.prescription||'')&&!/bilateral/i.test(result.variation||'')){
  work+=/each leg/i.test(planned.prescription)?' per leg':' per side';
 }
 return work;
}

function reportWork(planned,result){
 const parts=[];
 if(planned.type==='carry'){
  if(result.distance||result.carrySeconds)parts.push(...carryResultParts(planned,{...result,rpe:''}));
  else if(numberOrNull(result.load)!=null)parts.push(compactLoadResult(planned,result));
 }else if(['weighted','body','timed'].includes(planned.type)){
  const work=reportSetText(planned,result);
  let load=compactLoadResult(planned,result);
  if(load&&/displayed/i.test(result.unit||planned.unit||'')&&load.endsWith(' lb'))load+=' displayed';
  if(!isPlateOnlyLegPressResult(planned,result)&&['plates','platesPerSide'].includes(result.loadMode)&&numberOrNull(result.barWeight)==null&&numberOrNull(result.load)!=null){
   load=`${result.load} lb plates ${result.loadMode==='platesPerSide'?'per side':'total'} (bar unknown)`;
  }
  if(load)parts.push(load);
  if(work)parts.push(work);
 }else if(planned.type==='circuit'){
  if(result.rounds)parts.push(`${result.rounds} rounds`);
  if(result.totalTime)parts.push(`elapsed ${result.totalTime}`);
 }else{
  if(result.modality)parts.push(result.modality);
  if(result.minutes)parts.push(`${result.minutes} min`);
  if(result.distance)parts.push(`${result.distance} ${['interval','run'].includes(planned.type)?'mi':result.outputUnit||''}`.trim());
  if(result.completedRounds)parts.push(`${result.completedRounds} rounds`);
  if(result.programmedIntervalTime)parts.push(`intervals ${formatRunDurationValue(result.programmedIntervalTime)}`);
  if(result.totalTime)parts.push(`elapsed ${formatRunDurationValue(result.totalTime)}`);
 }
 if(result.rpe)parts.push(`RPE ${result.rpe}`);
 return parts;
}

function reportExercises(entry){
 const definition=definitionForSavedEntry(entry);
 return definition.exercises.map((planned,index)=>({
  planned,result:findSavedExercise(planned,entry.exercises||[],index)
 }));
}

function reportException(planned,result){
 const detail=prescriptionAdherenceDetail(planned,result);
 if(!['modified','below_target','partial'].includes(detail.value))return '';
 const reasons=detail.reasons.map(reason=>{
  if(reason.message)return reason.message;
  if(['load_above_target','load_below_target'].includes(reason.code)){
   return `target ${reason.expected} ${reason.plateOnly?'lb plates total':reason.loadUnit||'lb'}`;
  }
  if(['reps_below_minimum','reps_above_target'].includes(reason.code)){
   return `${reason.componentName||'rep'} target ${reason.expected}`;
  }
  if(['sets_below_target','sets_above_target'].includes(reason.code))return `target ${reason.expected} sets`;
  return formatAdherenceReason(reason);
 });
 return [ADHERENCE_LABELS[detail.value],...new Set(reasons.filter(Boolean))].join(', ');
}

function reportComparison(planned,result,prior){
 // Keep the distinct push-up doses in Strength 1, 2, 3 and skill work separate.
 if(!result.completed||!['weighted','body','timed','carry'].includes(planned.type))return '';
 if(!(planned.type==='carry'?result.distance||result.carrySeconds:result.times||result.reps))return '';
 const variation=exerciseVariationId(result);
 if(planned.variations&&!result.variationId&&!result.variation)return '';
 for(const entry of prior){
  const previous=(entry.exercises||[]).find(item=>item.completed&&exerciseIdentity(item)===canonicalExerciseId(planned.id)
   &&(!planned.variations||item.variationId||item.variation)
   &&exerciseVariationId(item)===variation&&item.type===planned.type
   &&(item.type==='carry'?item.distance||item.carrySeconds:item.times||item.reps));
  if(!previous)continue;
  const previousPlan=definitionForSavedEntry(entry).exercises.find(item=>canonicalExerciseId(item.id)===canonicalExerciseId(planned.id));
  if(!previousPlan)continue;
  const before=reportWork(previousPlan,previous);
  const current=reportWork(planned,result);
  const changed=before.filter(value=>!current.includes(value));
  const date=shortDateFmt(entry.date);
  if(!changed.length&&before.length===current.length)return `same as ${date}`;
  return `prev ${date} · ${(changed.length?changed:before).join(' · ')}`;
 }
 return '';
}

function coachSessionSummary(entry,history){
 const label=isSkillMicrodoseEntry(entry)?microdoseTemplateName(entry):entry.dayLabel;
 const meta=[dateFmt(entry.date),label];
 if(entry.programVersion)meta.push(`v${entry.programVersion}`);
 const info=[];
 if(entry.duration)info.push(`${entry.duration} min`);
 info.push(entry.sessionRpe?`Session RPE ${entry.sessionRpe}/10`:'Session RPE unrecorded');
 if(numberOrNull(entry.painDuring)!=null)info.push(`Pain ${entry.painDuring}/10`);
 else if(numberOrNull(entry.painScore)!=null)info.push(`Legacy discomfort ${entry.painScore}/10`);
 if(entry.painLocation)info.push(entry.painLocation);
 if(entry.readiness)info.push(`Readiness ${readinessLabel(entry.readiness)}`);
 if(entry.sleepQuality)info.push(`Sleep ${sleepQualityLabel(entry.sleepQuality)}`);
 if(numberOrNull(entry.preSoreness)!=null)info.push(`Pre soreness ${entry.preSoreness}/10`);
 if(numberOrNull(entry.postSoreness)!=null)info.push(`Post soreness ${entry.postSoreness}/10`);
 const lines=[meta.join(' · '),info.join(' · ')];
 const prior=history.filter(other=>other.id!==entry.id&&other.dayKey===entry.dayKey&&compareEntries(other,entry)>0
  &&microdoseTemplateIdentity(other)===microdoseTemplateIdentity(entry));
 const skipped=[];
 for(const {planned,result} of reportExercises(entry)){
  if(!result?.completed&&!hasMeaningfulResultData(result)&&!result?.notes){
   if(!isOptionalExercise(planned))skipped.push(planned.name);
   continue;
  }
  const parts=reportWork(planned,result);
  if(!result.completed)parts.push('unconfirmed');
  else{
   if(!parts.length)parts.push('completed, details unrecorded');
   const comparison=reportComparison(planned,result,prior);
   if(comparison)parts.push(comparison);
   const exception=reportException(planned,result);
   if(exception)parts.push(exception);
  }
  appendExercisePainSummary(parts,result);
  if(result.exercisePain?.note)parts.push(result.exercisePain.note);
  if(result.notes)parts.push(result.notes);
  lines.push(`- ${reportExerciseName(planned,result)} — ${parts.join(' · ')}`);
 }
 if(skipped.length)lines.push(`Unlogged — ${skipped.join(', ')}`);
 if(entry.notes)lines.push(`Notes — ${entry.notes}`);
 return lines.join('\n');
}

function buildCoachSummary(selected){
 const history=entries.slice().sort(compareEntries);
 const blocks=selected.map(entry=>coachSessionSummary(entry,history));
 for(const week of weeklyMetricsForSelection(selected,entries).reverse()){
  blocks.push(`Week of ${shortDateFmt(week.week)} · ${week.pushups} HRPU${week.volumeMicrodosePushups||week.otherSkillMicrodosePushups?` (${week.primaryPushups} primary, ${week.pushups-week.primaryPushups} skill)`:''} · ${fmtSec(week.plankSeconds)} front plank`);
 }
 return blocks.join('\n\n');
}

function buildWhoopText(entry){
 const lines=[];
 for(const {planned,result} of reportExercises(entry)){
  if(!result?.completed||!['weighted','body','timed','carry'].includes(planned.type))continue;
  if(planned.type==='carry'){
   if(!(Number(result.distance)>0||Number(result.carrySeconds)>0))continue;
  }else{
   const timed=planned.type==='timed';
   const values=parseSetValues(timed?result.times:result.reps);
   if(!values.length||result.sets&&Number(result.sets)!==values.length)continue;
   if(!values.every(value=>timed?timedResultSeconds(planned,value)>0:Number.isInteger(Number(value))&&Number(value)>0))continue;
  }
  lines.push(`${reportExerciseName(planned,result)} — ${reportWork(planned,result).join(' · ')}`);
 }
 if(!lines.length)return '';
 const header=[dateFmt(entry.date),'Strength training'];
 if(entry.duration)header.push(`${entry.duration} min`);
 if(entry.sessionRpe)header.push(`Session RPE ${entry.sessionRpe}/10`);
 return [header.join(' · '),...lines].join('\n');
}

function whoopPreview(selected){
 const options=selected.slice().sort(compareEntries).map(entry=>({entry,text:buildWhoopText(entry)})).filter(option=>option.text);
 const picker=$('reportSession');
 const id=picker.value;
 picker.innerHTML=options.map(({entry},index)=>`<option value="${attr(entry.id)}">${index+1}. ${esc(dateFmt(entry.date))} · ${esc(entry.dayLabel)}</option>`).join('');
 const current=options.find(option=>option.entry.id===id)||options[0];
 picker.value=current?.entry.id||'';
 $('reportSessionWrap').classList.toggle('hidden',options.length<2);
 return current?.text||'';
}

function updatePreview(){
 if(!exportDatesEdited){
  const date=today();
  $('exportFrom').value=date;
  $('exportTo').value=date;
 }
 const full=reportFormat==='full',whoop=reportFormat==='whoop';
 document.querySelectorAll('[data-report-format]').forEach(button=>{
  button.setAttribute('aria-pressed',String(button.dataset.reportFormat===reportFormat));
 });
 if(!whoop)$('reportSessionWrap').classList.add('hidden');
 const report=full?buildMd():whoop?whoopPreview(filtered()):buildCoachSummary(filtered());
 $('reportHint').textContent=full?'All prescriptions, results and notes.':whoop
  ?'Completed strength sets only. Link to the existing activity in WHOOP.':'Includes notes and pain. Comparisons use the same session and variation.';
 $('copyMarkdownButton').textContent=full?'Copy full report':whoop?'Copy for WHOOP':'Copy summary';
 $('downloadMarkdownButton').textContent=full?'Save .md':'Save .txt';
 $('copyMarkdownButton').disabled=$('downloadMarkdownButton').disabled=!report;
 $('markdownPreview').value=report||(whoop?'No completed strength sets in this date range.':'No saved workouts in this date range.');
 return report;
}

async function copyMd(){
 const textValue=updatePreview();
 if(!textValue)return;
 try{
  await navigator.clipboard.writeText(textValue);
 }catch{
  $('markdownPreview').select();
  try{
   if(!document.execCommand('copy'))throw new Error('Copy unavailable');
  }catch{
   toast('Select and copy the preview manually');
   return;
  }
 }
 toast('Report copied');
}

function buildJsonBackup(){
 return {
  app:'AFT Workout Tracker',
  version:DATA_VERSION,
  exportedAt:new Date().toISOString(),
  currentProgram:currentProgramMeta(),
  entries
 };
}

function exportJson(){
 const payload=buildJsonBackup();
 download(JSON.stringify(payload,null,2),`aft-workout-backup-${today()}.json`,'application/json');
 try{
  localStorage.setItem(BACKUP_META_KEY,JSON.stringify({at:new Date().toISOString(),entryCount:entries.length}));
 }catch{}
 renderStorageStatus();
 toast('JSON backup downloaded');
}

function buildCsv(){
 const headers=[
  'date','session_type','session_key','day','rotation_day_key','advances_primary_rotation','coach_directed_alternative','program_id','program_name','program_version','program_effective_date',
  'template_id','template_name','template_version','template_effective_date','weekly_skill_dose_group_id','weekly_frequency','required_exercise_ids','weekly_skill_dose_week',
  'weekly_frequency_override','weekly_frequency_override_reason','active_run_stage',
  'target_session_rpe','session_hard_cap_rpe','duration_minutes','session_rpe','body_weight_lb','pre_session_soreness',
  'pre_session_readiness','sleep_quality','pain_during_session','pain_location','legacy_pain_discomfort',
  'post_session_soreness','exercise_id','exercise','planned_prescription','target_exercise_rpe',
  'variation','variation_id','entered_load','load_entry_mode','plate_weight_per_side','bar_weight','total_load',
  'sets','reps_by_set','times_by_set','run_stage','run_walk_structure','walk_interval_minutes','run_interval_minutes',
  'programmed_interval_time','total_elapsed_time','distance_miles','calculated_average_pace','pace_calculation_basis',
  'device_reported_pace','warmup_minutes','cooldown_minutes','walking_speed_mph','running_speed_mph',
  'run_environment','treadmill_incline_percent','average_hr','maximum_hr','run_rpe','run_discomfort','rounds_planned','rounds_completed',
  'completed','prescription_adherence','adherence_reasons','adherence_override','adherence_override_reason',
  'applied_coach_directive_id','coach_directive_adherence','coach_directive_adherence_reasons',
  'circuit_component_summary','circuit_components_json',
  'exercise_pain_severity','exercise_pain_location','exercise_pain_laterality','exercise_pain_note','exercise_pain_stopped_exercise',
  'completed_result','exercise_notes','session_notes'
 ];
 const rows=[headers];
 entries.slice().sort((a,b)=>a.date.localeCompare(b.date)).forEach(entry=>{
  const definition=definitionForSavedEntry(entry);
  (entry.exercises||[]).forEach(exercise=>{
   const isRun=['run','interval'].includes(exercise.type);
   const pace=isRun?calculatedPaceDetails(exercise):{value:'',basis:''};
   const planned=definition.exercises.find(item=>canonicalExerciseId(item.id)===exerciseIdentity(exercise))
    ||definition.exercises.find(item=>item.name===exercise.name)||{};
   const adherence=prescriptionAdherenceDetail(planned,exercise);
   const directiveAdherence=exercise.appliedCoachDirective?.id?circuitDirectiveAdherenceDetail(planned,exercise):{value:'',reasons:[]};
   const plannedRounds=exercise.type==='circuit'
    ?exercise.appliedCoachDirective?.circuitDirective?.plannedRounds||circuitTemplate(planned).plannedRounds||''
    :exercise.rounds||'';
   const completedRounds=exercise.type==='circuit'?exercise.rounds||'':exercise.completedRounds||'';
   const pain=exercise.exercisePain||{};
   rows.push([
    entry.date,entry.sessionType||'primary',entry.dayKey,entry.dayLabel,entry.rotationDayKey||'',entry.advancesPrimaryRotation===false?'no':'yes',entry.coachDirectedAlternative?'yes':'no',entry.programId||'',entry.programName||'',
    entry.programVersion||'',entry.programEffectiveDate||'',entry.prescriptionSnapshot?.templateId||entry.templateId||'',isSkillMicrodoseEntry(entry)?microdoseTemplateName(entry):entry.prescriptionSnapshot?.templateName||entry.templateName||'',entry.prescriptionSnapshot?.templateVersion||entry.templateVersion||'',
    entry.prescriptionSnapshot?.templateEffectiveDate||entry.templateEffectiveDate||'',entry.prescriptionSnapshot?.weeklySkillDoseGroupId||entry.weeklySkillDoseGroupId||'',entry.prescriptionSnapshot?.weeklyFrequency??entry.prescriptionSnapshot?.frequency??entry.weeklyFrequency??entry.frequency??'',
    (Array.isArray(entry.prescriptionSnapshot?.requiredExerciseIds)?entry.prescriptionSnapshot.requiredExerciseIds:Array.isArray(entry.requiredExerciseIds)?entry.requiredExerciseIds:[]).join('|'),entry.weeklySkillDoseWeek||'',entry.weeklyFrequencyOverride?'yes':'no',
    entry.weeklyFrequencyOverrideReason||'',entry.activeRunStage??'',entry.targetSessionRpe||'',entry.prescriptionSnapshot?.hardCapRpe??entry.hardCapRpe??'',entry.duration,
    entry.sessionRpe,entry.bodyWeight,entry.preSoreness,entry.readiness,entry.sleepQuality,entry.painDuring,entry.painLocation,
    entry.painScore,entry.postSoreness,exerciseIdentity(exercise),exercise.name,planned.prescription||exercise.prescription,
    exercise.targetRpe||'',exercise.variation||'',exerciseVariationId(exercise),exercise.load||'',exercise.loadMode||'',
    exercise.loadMode==='platesPerSide'?exercise.load||'':'',exercise.barWeight||'',totalLoadValue(exercise)??'',
    exercise.sets||'',exercise.reps||'',exercise.times||'',exercise.runStage||'',isRun?exercise.structure||exercise.runTarget||'':'',
    isRun?exercise.walkMinutes||'':'',isRun?exercise.runMinutes||'':'',isRun?formatRunDurationValue(exercise.programmedIntervalTime):'',
    isRun?formatRunDurationValue(exercise.totalTime):'',isRun?exercise.distance||'':'',pace.value,pace.basis,
    isRun?exercise.deviceReportedPace||'':'',isRun?exercise.warmupMinutes||'':'',isRun?exercise.cooldownMinutes||'':'',
    isRun?exercise.walkSpeed||'':'',isRun?exercise.runSpeed||'':'',isRun?exercise.runEnvironment||'':'',
    isRun?exercise.treadmillIncline||'':'',isRun?exercise.avgHr||'':'',isRun?exercise.maxHr||'':'',
    isRun?exercise.rpe||'':'',isRun?exercise.runPain||'':'',plannedRounds,completedRounds,
    exercise.completed?'yes':'no',adherence.value,adherence.reasons.map(formatAdherenceReason).join('; '),exercise.adherenceOverride?.value||'',exercise.adherenceOverride?.reason||'',
    exercise.appliedCoachDirective?.id||'',directiveAdherence.value||'',directiveAdherence.reasons.map(formatAdherenceReason).join('; '),
    exercise.type==='circuit'?circuitSummary(exercise):'',exercise.type==='circuit'?JSON.stringify(exercise.components||[]):'',
    pain.severity??'',pain.location||'',pain.laterality||'',pain.note||'',pain.causedExerciseToStop==null?'':pain.causedExerciseToStop?'yes':'no',
    summary(exercise,planned),exercise.notes||'',entry.notes||''
   ]);
  });
 });
 if(rows.some(row=>row.length!==headers.length))throw new Error('CSV export row shape mismatch');
 return rows.map(row=>row.map(value=>`"${String(value??'').replaceAll('"','""')}"`).join(',')).join('\n');
}

function exportCsv(){
 download(buildCsv(),`aft-workouts-${today()}.csv`,'text/csv');
}

async function importJson(event){
 const file=event.target.files?.[0];
 if(!file)return;
 try{
  const parsed=JSON.parse(await file.text());
  const incoming=Array.isArray(parsed)?parsed:parsed.entries;
  if(!Array.isArray(incoming))throw new Error('missing entries');
  const clean=incoming.map(normalizeEntry);
  if(clean.some(entry=>!entry))throw new Error('invalid entry');
  if(!confirm(`Import ${clean.length} workouts? Matching IDs will be replaced. A restore point will be kept first.`))return;
  createSnapshot('Before JSON import');
  const merged=new Map(entries.map(entry=>[entry.id,entry]));
  clean.forEach(entry=>merged.set(entry.id,entry));
  entries=[...merged.values()].sort(compareEntries);
  if(!persistEntries('Before writing imported workouts',{snapshot:false}))throw new Error('storage failed');
  renderHistory();
  renderProgress();
  renderRunProgress($('daySelect').value);
  refreshWeeklySkillDoseUi();
  updatePreview();
  renderStorageStatus();
  toast('Backup imported');
 }catch{
  alert('That file is not a valid AFT Workout Tracker backup.');
 }finally{
  event.target.value='';
 }
}

function normalizeExercise(exercise){
 if(!exercise||typeof exercise!=='object')return null;
 const normalized={...exercise};
 if(exercise.exercisePain&&typeof exercise.exercisePain==='object')normalized.exercisePain={...exercise.exercisePain};
 else delete normalized.exercisePain;
 if(Array.isArray(exercise.components))normalized.components=exercise.components.map(normalizeCircuitComponent).filter(Boolean);
 else delete normalized.components;
 if(exercise.appliedCoachDirective&&typeof exercise.appliedCoachDirective==='object')normalized.appliedCoachDirective=clone(exercise.appliedCoachDirective);
 else delete normalized.appliedCoachDirective;
 if(exercise.adherenceOverride&&typeof exercise.adherenceOverride==='object'){
  normalized.adherenceOverride={...exercise.adherenceOverride};
  if(Array.isArray(exercise.adherenceOverride.reasons))normalized.adherenceOverride.reasons=normalizeAdherenceReasons(exercise.adherenceOverride.reasons);
 }
 return normalized;
}

const AUGUST5_CIRCUIT_CORRECTION='august5-day3-sled-components-v1';
const AUGUST11_PULLDOWN_VARIATION_CORRECTION='august11-day2-standing-pulldown-variation-v1';
const AUGUST18_PULLDOWN_VARIATION_CORRECTION='august18-day2-seated-pulldown-variation-v1';
const KNOWN_HISTORICAL_CORRECTIONS=new Set([
 AUGUST5_CIRCUIT_CORRECTION,
 AUGUST11_PULLDOWN_VARIATION_CORRECTION,
 AUGUST18_PULLDOWN_VARIATION_CORRECTION
]);

function applyAugust5CircuitCorrection(entry){
 if(entry.date!=='2026-08-05'||entry.dayKey!=='day3'||String(entry.programVersion)!=='1.3')return entry;
 const circuit=(entry.exercises||[]).find(exercise=>exerciseIdentity(exercise)==='gymConditioningCircuit');
 if(!circuit)return entry;
 const savedDefinition=definitionForSavedEntry(entry);
 const definition=savedDefinition.exercises.find(exercise=>exercise.id==='gymConditioningCircuit')
  ||LEGACY_SESSIONS.day3.exercises.find(exercise=>exercise.id==='gymConditioningCircuit');
 const components=circuitResultComponents(definition,circuit);
 const byId=new Map(components.map(component=>[component.id,component]));
 const cardio=byId.get('hardCardio');
 if(cardio){
  cardio.order=3;
  cardio.sharedResult={...cardio.sharedResult,performed:true,durationSeconds:'30',durationApproximate:true,modality:cardio.sharedResult?.modality||circuit.modality||''};
 }
 const rest=byId.get('rest');
 if(rest)rest.order=6;
 const sledDefinitions=[
  {id:'backwardSledDrag',order:4,exerciseId:'backwardSledDrag',name:'Backward sled drag',direction:'backward_drag'},
  {id:'forwardSledPush',order:5,exerciseId:'forwardSledPush',name:'Forward sled push',direction:'forward_push'}
 ];
 sledDefinitions.forEach(sled=>{
  const existing=byId.get(sled.id);
  if(existing){
   existing.order=sled.order;
   existing.exerciseId=sled.exerciseId;
   existing.name=sled.name;
   existing.type='sled';
   existing.sharedResult={...existing.sharedResult,performed:true,direction:sled.direction,
    distanceMode:existing.sharedResult?.distanceMode||'unknown',loadMode:existing.sharedResult?.loadMode||'unknown'};
   return;
  }
  const component=normalizeCircuitComponent({
   ...sled,type:'sled',prescription:'Added during the historical circuit · measurements not recorded',planned:null,resultMode:'shared',
   sharedResult:{performed:true,direction:sled.direction,distanceMode:'unknown',loadMode:'unknown'}
  },sled.order-1);
  components.push(component);
  byId.set(sled.id,component);
 });
 circuit.components=components.sort((a,b)=>a.order-b.order);
 circuit.rounds='2';
 circuit.intervalSeconds='30';
 const correctionNote='Historical circuit used approximately 30 seconds of hard cardio, then a backward sled drag and forward sled push.';
 if(!String(circuit.notes||'').includes('backward sled drag'))circuit.notes=[circuit.notes,correctionNote].filter(Boolean).join('\n');
 const applied=Array.isArray(circuit.historicalCorrections)?circuit.historicalCorrections:[];
 circuit.historicalCorrections=[...new Set([...applied,AUGUST5_CIRCUIT_CORRECTION])];
 return entry;
}

function applyPulldownVariationCorrection(entry){
 if(entry.dayKey!=='day2')return entry;
 const correction=entry.date==='2026-08-11'
  ?{variation:'Modified standing lat pulldown',variationId:'modifiedStandingLatPulldown',marker:AUGUST11_PULLDOWN_VARIATION_CORRECTION}
  :entry.date==='2026-08-18'
   ?{variation:'Seated lat pulldown',variationId:'seatedLatPulldown',marker:AUGUST18_PULLDOWN_VARIATION_CORRECTION}
   :null;
 if(!correction)return entry;
 const pulldown=(entry.exercises||[]).find(exercise=>exerciseIdentity(exercise)==='verticalPull');
 if(!pulldown)return entry;
 const currentVariationId=exerciseVariationId(pulldown);
 if(currentVariationId&&!['latPulldown',correction.variationId].includes(currentVariationId))return entry;
 pulldown.variation=correction.variation;
 pulldown.variationId=correction.variationId;
 const applied=Array.isArray(pulldown.historicalCorrections)?pulldown.historicalCorrections:[];
 pulldown.historicalCorrections=[...new Set([...applied,correction.marker])];
 return entry;
}

function applyKnownHistoricalCorrections(entry){
 applyAugust5CircuitCorrection(entry);
 applyPulldownVariationCorrection(entry);
 return entry;
}

function normalizeEntry(entry){
 const snapshot=entry?.prescriptionSnapshot;
 const hasSavedDefinition=Boolean(snapshot&&typeof snapshot==='object'&&typeof snapshot.label==='string'&&snapshot.label&&Array.isArray(snapshot.exercises));
 if(!entry||typeof entry!=='object'||typeof entry.id!=='string'||!entry.id||typeof entry.date!=='string'||!entry.date||(!ALL_SESSIONS[entry.dayKey]&&!hasSavedDefinition))return null;
 const current=ALL_SESSIONS[entry.dayKey]||{};
 const rotationDayKey=typeof entry.rotationDayKey==='string'&&entry.rotationDayKey
  ?entry.rotationDayKey
  :snapshot?.rotationDayKey||current.rotationDayKey||'';
 const advancesPrimaryRotation=entry.advancesPrimaryRotation??snapshot?.advancesPrimaryRotation??current.advancesPrimaryRotation??true;
 const normalized={
  ...entry,
  ...(rotationDayKey?{rotationDayKey,advancesPrimaryRotation:Boolean(advancesPrimaryRotation)}:{}),
  dayLabel:typeof entry.dayLabel==='string'&&entry.dayLabel?entry.dayLabel:snapshot?.label||current.label||entry.dayKey,
  sessionType:entry.sessionType||snapshot?.sessionType||current.sessionType||'primary',
  duration:entry.duration??'',
  sessionRpe:entry.sessionRpe??'',
  bodyWeight:entry.bodyWeight??'',
  painScore:entry.painScore??'',
  preSoreness:entry.preSoreness??'',
  readiness:entry.readiness??'',
  sleepQuality:entry.sleepQuality??'',
  painDuring:entry.painDuring??'',
  painLocation:entry.painLocation??'',
  postSoreness:entry.postSoreness??'',
  notes:entry.notes??entry.postSessionNotes??'',
  updatedAt:typeof entry.updatedAt==='string'&&entry.updatedAt?entry.updatedAt:`${entry.date}T12:00:00.000Z`,
  exercises:Array.isArray(entry.exercises)?entry.exercises.map(normalizeExercise).filter(Boolean):[]
 };
 return applyKnownHistoricalCorrections(normalized);
}

function loadEntries(){
 try{
  const parsed=JSON.parse(localStorage.getItem(KEY)||'[]');
  return Array.isArray(parsed)?parsed.map(normalizeEntry).filter(Boolean).sort(compareEntries):[];
 }catch{
  return [];
 }
}

function persistKnownHistoricalCorrections(){
 const corrected=entries.filter(entry=>(entry.exercises||[]).some(exercise=>
  knownHistoricalCorrectionMarkers(exercise).length
 ));
 if(!corrected.length)return false;
 try{
  const stored=JSON.parse(localStorage.getItem(KEY)||'[]');
  const storedById=new Map((Array.isArray(stored)?stored:[]).map(entry=>[entry.id,entry]));
  const needsWrite=corrected.some(entry=>{
   const original=storedById.get(entry.id);
   const originalMarkers=new Set((original?.exercises||[]).flatMap(knownHistoricalCorrectionMarkers));
   return (entry.exercises||[]).flatMap(knownHistoricalCorrectionMarkers).some(marker=>!originalMarkers.has(marker));
  });
  if(!needsWrite)return false;
  const previous=Array.isArray(stored)?stored:[];
  localStorage.setItem(KEY,JSON.stringify(entries));
  recordCloudLocalChanges(previous,entries);
  return true;
 }catch(error){
  console.warn('Unable to persist known historical corrections',error);
  return false;
 }
}

function knownHistoricalCorrectionMarkers(exercise){
 return (Array.isArray(exercise?.historicalCorrections)?exercise.historicalCorrections:[])
  .filter(marker=>KNOWN_HISTORICAL_CORRECTIONS.has(marker));
}

function isQuotaExceededError(error){
 return error?.name==='QuotaExceededError'
  ||error?.name==='NS_ERROR_DOM_QUOTA_REACHED'
  ||error?.code===22
  ||error?.code===1014;
}

function writeEntriesWithSnapshotPruning(raw){
 try{
  localStorage.setItem(KEY,raw);
  return;
 }catch(error){
  if(!isQuotaExceededError(error))throw error;
  let lastError=error;
  let snapshots=loadSnapshots();
  let pruned=0;
  if(!snapshots.length){
   try{
    if(localStorage.getItem(SNAPSHOT_KEY)!=null){
     localStorage.removeItem(SNAPSHOT_KEY);
     pruned=1;
    }
   }catch{}
  }
  while(snapshots.length){
   snapshots.pop();
   pruned+=1;
   try{
    snapshots.length
     ?localStorage.setItem(SNAPSHOT_KEY,JSON.stringify(snapshots))
     :localStorage.removeItem(SNAPSHOT_KEY);
   }catch{
    pruned+=snapshots.length;
    try{localStorage.removeItem(SNAPSHOT_KEY)}catch{}
    snapshots=[];
   }
   try{
    localStorage.setItem(KEY,raw);
    console.warn(`Saved workout data after pruning ${pruned} local restore ${pruned===1?'point':'points'}.`);
    return;
   }catch(retryError){
    if(!isQuotaExceededError(retryError))throw retryError;
    lastError=retryError;
   }
  }
  if(pruned){
   try{
    localStorage.setItem(KEY,raw);
    console.warn(`Saved workout data after pruning ${pruned} local restore ${pruned===1?'point':'points'}.`);
    return;
   }catch(retryError){
    lastError=retryError;
   }
  }
  throw lastError;
 }
}

function persistEntries(reason,{snapshot=true,trackCloud=true}={}){
 let previousRaw=null;
 try{previousRaw=localStorage.getItem(KEY)}catch{}
 const previous=loadEntries();
 let raw;
 try{
  raw=JSON.stringify(entries);
  writeEntriesWithSnapshotPruning(raw);
 }catch(error){
  console.error('Unable to save workout data',error);
  return false;
 }
 if(snapshot)createSnapshot(reason,previousRaw);
 if(trackCloud){
  try{recordCloudLocalChanges(previous,entries)}catch(error){
   console.warn('Workout saved locally, but cloud bookkeeping could not be updated',error);
  }
 }
 return true;
}

function createSnapshot(reason,raw=localStorage.getItem(KEY)){
 if(raw==null)return;
 try{
  const snapshots=loadSnapshots();
  snapshots.unshift({id:id(),createdAt:new Date().toISOString(),reason,raw});
  localStorage.setItem(SNAPSHOT_KEY,JSON.stringify(snapshots.slice(0,MAX_SNAPSHOTS)));
 }catch(error){
  console.warn('Unable to create local restore point',error);
 }
}

function loadSnapshots(){
 try{
  const parsed=JSON.parse(localStorage.getItem(SNAPSHOT_KEY)||'[]');
  return Array.isArray(parsed)?parsed.filter(snapshot=>snapshot&&typeof snapshot.raw==='string'):[];
 }catch{
  return [];
 }
}

function ensureMigrationSnapshot(){
 try{
  const currentVersion=Number(localStorage.getItem(DATA_VERSION_KEY)||0);
  const raw=localStorage.getItem(KEY);
  if(currentVersion!==DATA_VERSION&&raw){
   createSnapshot(`Before app data migration to version ${DATA_VERSION}`,raw);
  }
  localStorage.setItem(DATA_VERSION_KEY,String(DATA_VERSION));
 }catch{}
}

function restoreLatestSnapshot(){
 const snapshot=loadSnapshots()[0];
 if(!snapshot){
  toast('No local restore point is available');
  return;
 }
 if(!confirm(`Restore workout data from ${dateTimeFmt(snapshot.createdAt)} (${snapshot.reason})? Your current data will also be saved as a restore point.`))return;
 try{
  const previous=entries.slice();
  createSnapshot('Before restoring previous data');
  localStorage.setItem(KEY,snapshot.raw);
  entries=loadEntries();
  persistKnownHistoricalCorrections();
  recordCloudLocalChanges(previous,entries);
  editing=null;
  clearDraft();
  resetSessionTimer();
  newWorkout(false);
  renderHistory();
  renderProgress();
  updatePreview();
  renderStorageStatus();
  toast('Previous workout data restored');
 }catch{
  alert('The local restore point could not be restored.');
 }
}

function scheduleDraft(){
 if(suppressDraft)return;
 clearTimeout(draftTimer);
 draftTimer=setTimeout(saveDraftNow,350);
}

function saveDraftNow(){
 if(suppressDraft||!activeSessionDefinition||!$('workoutForm'))return;
 clearTimeout(draftTimer);
 try{
  const item=collectWorkoutItem({draft:true});
  if(!editing&&!draftHasMeaningfulProgress(item,sessionTimerElapsed())){
   localStorage.removeItem(DRAFT_KEY);
   persistSessionTimer();
   return;
  }
  localStorage.setItem(DRAFT_KEY,JSON.stringify({
   savedAt:new Date().toISOString(),
   editingId:editing,
   item
  }));
  persistSessionTimer();
 }catch{}
}

function loadDraft(){
 try{
  const parsed=JSON.parse(localStorage.getItem(DRAFT_KEY)||'null');
  if(!parsed?.item||!ALL_SESSIONS[parsed.item.dayKey])return null;
  if(!parsed.editingId&&!draftHasMeaningfulProgress(parsed.item,storedSessionTimerElapsed())){
   localStorage.removeItem(DRAFT_KEY);
   return null;
  }
  return parsed;
 }catch{
  return null;
 }
}

function draftHasMeaningfulProgress(item,timerElapsedMs=0){
 if(!item||typeof item!=='object')return false;
 if(Number(timerElapsedMs)>0)return true;
 const sessionFields=[
  'duration','sessionRpe','bodyWeight','preSoreness','readiness','sleepQuality','painDuring','painLocation',
  'postSoreness','painScore','notes','postSessionNotes'
 ];
 if(sessionFields.some(field=>item[field]!==''&&item[field]!=null))return true;
 if(item.weeklyFrequencyOverride)return true;
 return (item.exercises||[]).some(exercise=>exercise.completed||hasData(exercise));
}

function storedSessionTimerElapsed(){
 try{
  const parsed=JSON.parse(localStorage.getItem(TIMER_KEY)||'null');
  if(!parsed||typeof parsed!=='object')return 0;
  const elapsed=Math.max(0,Number(parsed.elapsedMs)||0);
  if(!parsed.running)return elapsed;
  const startedAt=Number(parsed.startedAt)||Date.now();
  return elapsed+Math.max(0,Date.now()-startedAt);
 }catch{
  return 0;
 }
}

function clearDraft(){
 clearTimeout(draftTimer);
 try{localStorage.removeItem(DRAFT_KEY)}catch{}
}

async function requestStorageProtection(){
 if(!navigator.storage?.persist){
  $('storageStatus').textContent='This browser does not offer a persistent-storage control. Local autosave, restore points, and downloads still work.';
  return;
 }
 try{
  const already=await navigator.storage.persisted();
  const granted=already||await navigator.storage.persist();
  $('storageStatus').textContent=granted
   ?'Device storage protection is active. The browser should be less likely to evict this app’s data.'
   :'The browser did not grant protected storage. Keep periodic downloaded JSON backups.';
 }catch{
  $('storageStatus').textContent='Storage protection status could not be checked. Keep periodic downloaded JSON backups.';
 }
}

async function renderStorageStatus(){
 const snapshots=loadSnapshots();
 $('restoreSnapshotButton').disabled=!snapshots.length;
 const latest=snapshots[0];
 $('restoreSnapshotButton').textContent=latest?`Restore previous data (${snapshots.length})`:'Restore previous data';
 let storageText='Local autosave and rolling restore points are active.';
 try{
  if(navigator.storage?.persisted&&await navigator.storage.persisted()){
   storageText='Protected device storage is active. Local autosave and rolling restore points are also active.';
  }
 }catch{}
 $('storageStatus').textContent=storageText+(latest?` Latest restore point: ${dateTimeFmt(latest.createdAt)}.`:'');
 let meta=null;
 try{meta=JSON.parse(localStorage.getItem(BACKUP_META_KEY)||'null')}catch{}
 if(meta?.at){
  $('backupStatus').textContent=`Last downloaded JSON backup: ${dateTimeFmt(meta.at)} · ${meta.entryCount??0} workouts.`;
 }else{
  $('backupStatus').textContent='No downloaded JSON backup has been recorded on this device.';
 }
 const reminder=backupReminder(meta);
 $('backupReminder').classList.toggle('hidden',!reminder);
 $('backupReminder').textContent=reminder;
}

function cloudBackupConfigured(){
 return Boolean(window.AFTCloud?.isConfigured?.());
}

function loadCloudState(){
 try{
  return window.AFTCloud?.model?.normalizeState(JSON.parse(localStorage.getItem(CLOUD_STATE_KEY)||'null'))||null;
 }catch{
  return window.AFTCloud?.model?.normalizeState(null)||null;
 }
}

function saveCloudState(state){
 if(!state)return;
 try{localStorage.setItem(CLOUD_STATE_KEY,JSON.stringify(state))}catch(error){
  console.warn('Unable to save cloud sync state',error);
 }
}

function recordCloudLocalChanges(previous,next){
 if(!cloudBackupConfigured()||!window.AFTCloud?.model)return;
 const result=window.AFTCloud.model.recordLocalChanges(previous,next,loadCloudState());
 if(!result.changedIds.length)return;
 saveCloudState(result.state);
 renderCloudSyncUi('Changes are safely stored on this device and waiting to sync.','syncing');
 scheduleCloudBackup();
}

function scheduleCloudBackup(delay=900){
 if(!cloudUser||!cloudBackupConfigured())return;
 clearTimeout(cloudSyncTimer);
 cloudSyncTimer=setTimeout(()=>syncCloudBackup(),delay);
}

async function initCloudBackup(){
 if(!cloudBackupConfigured()){
  renderCloudSyncUi();
  return;
 }
 renderCloudSyncUi('Connecting to private cloud backup…','syncing');
 try{
  await window.AFTCloud.initialize(user=>{
   cloudUser=user;
   renderCloudSyncUi();
   if(user)scheduleCloudBackup(100);
  });
 }catch(error){
  cloudUser=null;
  recordCloudError(error);
 }
}

function renderCloudSyncUi(message='',stateClass=''){
 const status=$('cloudSyncStatus');
 if(!status)return;
 const summary=$('cloudSyncSummary');
 status.classList.remove('syncing','synced','error');
 if(stateClass)status.classList.add(stateClass);
 const configured=cloudBackupConfigured();
 const signIn=$('cloudSignInButton');
 const sync=$('cloudSyncButton');
 const signOut=$('cloudSignOutButton');
 if(!configured){
  if(summary)summary.textContent='Not connected';
  status.textContent='Cloud backup is built in but not connected yet.';
  $('cloudSyncDetail').textContent='Local autosave, restore points, and JSON export continue to work. Complete the one-time Firebase setup before enabling sign-in.';
  signIn.disabled=true;
  sync.disabled=true;
  signOut.disabled=true;
  return;
 }
 signIn.disabled=Boolean(cloudUser)||cloudSyncInFlight;
 sync.disabled=!cloudUser||cloudSyncInFlight;
 signOut.disabled=!cloudUser||cloudSyncInFlight;
 if(message){
  status.textContent=message;
 }else if(cloudUser){
  const saved=loadCloudState();
  status.textContent=saved?.lastError
   ?'Cloud backup needs attention. Device logging is unaffected.'
   :saved?.lastSyncAt?`Cloud backup is active · last synced ${dateTimeFmt(saved.lastSyncAt)}.`
   :'Cloud backup is active and ready for its first sync.';
  status.classList.add(saved?.lastError?'error':'synced');
 }else{
  status.textContent='Cloud backup is configured. Sign in to protect and recover completed workouts.';
 }
 const saved=loadCloudState();
 $('cloudSyncDetail').textContent=cloudUser
  ?saved?.lastError
   ?saved.lastError.includes('different Google account')
    ?'Sign out and choose the Google account originally linked to this device. No workout data was uploaded to the other account.'
    :'Check the connection and Firebase setup, then tap Sync now. Your local workouts, drafts, and timers remain available.'
   :`Signed in as ${cloudUser.email||'your private account'}. ${entries.length} saved ${entries.length===1?'workout':'workouts'} on this device. Active drafts and timers are not uploaded.`
  :'Your local workouts will not leave this device until you sign in.';
 if(summary)summary.textContent=cloudSyncInFlight||stateClass==='syncing'
  ?'Syncing…'
  :cloudUser?(loadCloudState()?.lastError?'Needs attention':'Active'):'Sign in available';
}

async function signInCloudBackup(){
 if(!cloudBackupConfigured())return;
 renderCloudSyncUi('Opening secure Google sign-in…','syncing');
 try{
  const user=await window.AFTCloud.signIn();
  if(user){
   cloudUser=user;
   await syncCloudBackup({notify:true});
  }
 }catch(error){
  recordCloudError(error);
 }
}

async function signOutCloudBackup(){
 if(!cloudUser)return;
 if(!confirm('Sign out of cloud backup? Saved workouts will remain on this device and in your private cloud account.'))return;
 try{
  await window.AFTCloud.signOut();
  cloudUser=null;
  renderCloudSyncUi();
  toast('Signed out · device workouts are unchanged');
 }catch(error){
  recordCloudError(error);
 }
}

function validRemoteCloudRecords(records){
 return (records||[]).flatMap(record=>{
  if(record?.deleted)return [record];
  const payload=normalizeEntry(record?.payload);
  return payload?[{...record,payload}]:[];
 });
}

async function syncCloudBackup({notify=false}={}){
 if(!cloudUser||!cloudBackupConfigured()){
  if(notify)toast('Sign in before syncing cloud backup');
  return false;
 }
 if(cloudSyncInFlight){
  cloudSyncPending=true;
  return false;
 }
 cloudSyncInFlight=true;
 clearTimeout(cloudSyncTimer);
 renderCloudSyncUi('Syncing completed workouts…','syncing');
 try{
  if(navigator.onLine===false)throw new Error('Waiting for an internet connection');
  const localState=loadCloudState();
  if(localState?.userId&&localState.userId!==cloudUser.uid){
   throw new Error('This device backup is linked to a different Google account');
  }
  localState.userId=cloudUser.uid;
  saveCloudState(localState);
  const remote=validRemoteCloudRecords(await cloudOperation(window.AFTCloud.readRecords(cloudUser)));
  const result=window.AFTCloud.model.mergeWorkoutRecords(entries,remote,localState);
  const merged=result.entries.map(normalizeEntry).filter(Boolean).sort(compareEntries);
  const changed=JSON.stringify(merged)!==JSON.stringify(entries);
  if(changed){
   const previous=entries;
   entries=merged;
   if(!persistEntries('Before cloud recovery',{trackCloud:false})){
    entries=previous;
    throw new Error('Cloud data was received, but device storage could not be updated');
   }
   editing=editing&&entries.some(entry=>entry.id===editing)?editing:null;
   renderHistory();
   renderProgress();
   renderRunProgress($('daySelect').value);
   refreshWeeklySkillDoseUi();
   updatePreview();
   renderStorageStatus();
  }
  saveCloudState(result.state);
  const uploaded=await cloudOperation(window.AFTCloud.writeRecords(cloudUser,result.uploads));
  const finalState=loadCloudState()||result.state;
  finalState.lastSyncAt=new Date().toISOString();
  finalState.lastError='';
  saveCloudState(finalState);
  renderCloudSyncUi();
  if(notify)toast(`Cloud backup synced · ${entries.length} workouts protected`);
  return {uploaded,pulled:result.pulledCount,deleted:result.deletedCount};
 }catch(error){
  recordCloudError(error);
  return false;
 }finally{
  cloudSyncInFlight=false;
  renderCloudSyncUi();
  if(cloudSyncPending){
   cloudSyncPending=false;
   scheduleCloudBackup(100);
  }
 }
}

function cloudOperation(promise,timeoutMs=20000){
 return Promise.race([
  promise,
  new Promise((_resolve,reject)=>setTimeout(()=>reject(new Error('Cloud sync timed out')),timeoutMs))
 ]);
}

function recordCloudError(error){
 const message=String(error?.code||error?.message||'Cloud sync failed').slice(0,180);
 const state=loadCloudState();
 if(state){
  state.lastError=message;
  saveCloudState(state);
 }
 console.error('Cloud backup error',error);
 renderCloudSyncUi('Cloud backup could not sync. Your workouts remain safely stored on this device.','error');
 $('cloudSyncDetail').textContent=message.includes('different Google account')
  ?'Sign out and choose the Google account originally linked to this device. No workout data was uploaded to the other account.'
  :'Check the connection and Firebase setup, then tap Sync now. Local logging is unaffected.';
}

function backupReminder(meta){
 if(!entries.length)return '';
 if(!meta?.at)return entries.length>=3?'Backup reminder: download a JSON copy now that you have several saved workouts.':'';
 const age=Date.now()-new Date(meta.at).getTime();
 const added=entries.length-Number(meta.entryCount||0);
 return age>7*24*60*60*1000||added>=4
  ?'Backup reminder: your downloaded JSON copy is over a week old or several workouts behind.'
  :'';
}

function hasData(exercise){
 if(!exercise)return false;
 if(exercise.type==='circuit'){
  return Boolean(exercise.completed||exercise.notes||exercise.totalTime||exercise.rpe||
   circuitResultComponents(circuitDefinitionForResult(exercise),exercise).some(hasCircuitComponentResult));
 }
 if(['run','interval'].includes(exercise.type)&&!exercise.completed){
  return ['completedRounds','distance','totalTime','deviceReportedPace','warmupMinutes','cooldownMinutes','walkSpeed','runSpeed','runEnvironment','treadmillIncline','avgHr','maxHr','rpe','runPain','notes'].some(field=>exercise[field]);
 }
 const ignored=[
  'exerciseId','templateId','id','name','prescription','type','unit','targetRpe','completed','variation','variationId',
  'loadMode','barWeight','totalLoad','runStage','runTarget','structure','rounds','carryLoad','carrySeconds',
  'stepReps','intervalSeconds','restSeconds','programmedIntervalTime','calculatedPace','paceBasis'
 ];
 if(['weighted','body','timed','carry'].includes(exercise.type))ignored.push('sets');
 return Object.entries(exercise).some(([key,value])=>!ignored.includes(key)&&value!==''&&value!=null);
}

function hasMeaningfulResultData(exercise){
 if(!exercise)return false;
 if(hasExercisePainData(exercise.exercisePain))return true;
 if(exercise.type==='circuit'){
  return ['totalTime','modality','rpe','carryLoad','carrySeconds','stepReps','intervalSeconds','restSeconds'].some(field=>exercise[field]!==''&&exercise[field]!=null)
   ||circuitResultComponents(circuitDefinitionForResult(exercise),exercise).some(hasCircuitComponentResult);
 }
 const fieldsByType={
  weighted:['load','reps','rpe'],body:['reps','rpe'],timed:['times','rpe'],
  carry:['load','distance','carrySeconds','rpe'],cardio:['minutes','distance','modality','avgHr','rpe'],
  interval:['completedRounds','totalTime','distance','deviceReportedPace','warmupMinutes','cooldownMinutes','walkSpeed','runSpeed','runEnvironment','treadmillIncline','avgHr','maxHr','rpe','runPain'],
  run:['completedRounds','totalTime','distance','deviceReportedPace','warmupMinutes','cooldownMinutes','walkSpeed','runSpeed','runEnvironment','treadmillIncline','avgHr','maxHr','rpe','runPain']
 };
 const fields=fieldsByType[exercise.type]||['load','reps','times','minutes','distance','totalTime','rpe'];
 return fields.some(field=>exercise[field]!==''&&exercise[field]!=null);
}

function readinessLabel(value){
 return ({1:'1 — Very poor',2:'2 — Below average',3:'3 — Normal',4:'4 — Good',5:'5 — Excellent'})[Number(value)]||String(value||'not recorded');
}

function sleepQualityLabel(value){
 return ({very_poor:'Very poor',poor:'Poor',fair:'Fair',good:'Good',very_good:'Very good'})[value]||String(value||'Not recorded');
}

function download(content,name,type){
 const blob=new Blob([content],{type});
 const url=URL.createObjectURL(blob);
 const anchor=document.createElement('a');
 anchor.href=url;
 anchor.download=name;
 document.body.appendChild(anchor);
 anchor.click();
 anchor.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function grid(...items){
 return `<div class="form-grid">${items.join('')}</div>`;
}

function num(field,label,value,min=0,max=null,step=.5){
 return `<label>${label}<input data-field="${field}" type="number" value="${attr(value)}" ${min!=null?`min="${min}"`:''} ${max!=null?`max="${max}"`:''} step="${step}" inputmode="decimal"></label>`;
}

function text(field,label,value,placeholder=''){
 return `<label>${label}<input data-field="${field}" value="${attr(value)}" placeholder="${attr(placeholder)}"></label>`;
}

function select(field,label,value,options){
 const normalized=options.map(option=>typeof option==='object'?option:{value:String(option),label:String(option)});
 return `<label>${label}<select data-field="${field}"><option value="">Select…</option>${normalized.map(option=>`<option value="${attr(option.value)}" ${String(option.value)===String(value??'')?'selected':''}>${esc(option.label)}</option>`).join('')}</select></label>`;
}

function today(){
 return iso(new Date());
}

function iso(date){
 const year=date.getFullYear();
 const month=String(date.getMonth()+1).padStart(2,'0');
 const day=String(date.getDate()).padStart(2,'0');
 return `${year}-${month}-${day}`;
}

function dateFmt(value){
 return new Date(`${value}T12:00:00`).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'});
}

function dateTimeFmt(value){
 const date=new Date(value);
 return Number.isNaN(date.getTime())?'Unknown time':date.toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
}

function timeFmt(value){
 const date=new Date(value);
 return Number.isNaN(date.getTime())?'an earlier session':date.toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'});
}

function parseTime(value){
 if(!value)return 0;
 const parts=String(value).split(':').map(Number);
 if(parts.some(part=>!Number.isFinite(part)))return 0;
 return parts.length===3?parts[0]*3600+parts[1]*60+parts[2]:parts.length===2?parts[0]*60+parts[1]:Number(value);
}

function parseRunDuration(value){
 const cleaned=String(value??'').trim();
 if(!cleaned)return 0;
 if(/^\d+(?:\.\d+)?$/.test(cleaned))return Number(cleaned)*60;
 return parseTime(cleaned);
}

function formatRunDurationValue(value){
 const seconds=parseRunDuration(value);
 return seconds?fmtSec(seconds):String(value||'');
}

function fmtSec(seconds){
 const rounded=Math.round(seconds);
 return `${Math.floor(rounded/60)}:${String(rounded%60).padStart(2,'0')}`;
}

function id(){
 return crypto.randomUUID?crypto.randomUUID():`${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

let toastTimer;
function toast(message){
 const element=$('toast');
 element.textContent=message;
 element.classList.add('show');
 clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>element.classList.remove('show'),2400);
}

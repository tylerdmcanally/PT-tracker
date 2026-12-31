window.AFT_PROGRAM_CONFIG={
 id:'aft-foundation-block-1',
 name:'AFT Foundation Block 1',
 version:'1.5.33',
 effectiveDate:'2026-12-30',
 currentRunStage:null,
 rotation:['strengthUpperAft','strengthHeavyCarry','strengthLowerSdc'],
 runStages:[
  {id:1,label:'1:00 walk / 1:00 run × 10',runMinutes:'1',walkMinutes:'1',rounds:'10'},
  {id:2,label:'1:00 walk / 1:30 run × 8',runMinutes:'1.5',walkMinutes:'1',rounds:'8'},
  {id:3,label:'1:00 walk / 2:00 run × 7',runMinutes:'2',walkMinutes:'1',rounds:'7'},
  {id:4,label:'1:00 walk / 2:30 run × 6',runMinutes:'2.5',walkMinutes:'1',rounds:'6'},
  {id:5,label:'1:00 walk / 4:00 run × 5',runMinutes:'4',walkMinutes:'1',rounds:'5'},
  {id:6,label:'1:00 walk / 5:00 run × 5',runMinutes:'5',walkMinutes:'1',rounds:'5'},
  {id:7,label:'1:00 walk / 8:00 run × 3',runMinutes:'8',walkMinutes:'1',rounds:'3'},
  {id:8,label:'1:00 walk / 10:00 run × 3',runMinutes:'10',walkMinutes:'1',rounds:'3'},
  {id:9,label:'Continuous easy run — 20 minutes',continuousMinutes:'20'},
  {id:10,label:'Continuous easy run — 25 minutes',continuousMinutes:'25'},
  {id:11,label:'Continuous easy run — 30 minutes',continuousMinutes:'30'},
  {id:12,label:'Two-mile development phase',performance:true}
 ],
 groups:{
  testSkillPractice:{
   optional:true,
   weeklySkillDoseGroupId:'aft_pushup_plank_microdose',
   frequency:'once_per_monday_sunday_week',
   eyebrow:'OPTIONAL LOW-FATIGUE WORK',
   label:'Test Skill Practice',
   instruction:'These sets should remain easy and technically clean. They are not maximal attempts.'
  },
  armSuperset:{
   optional:true,
   eyebrow:'OPTIONAL ACCESSORY',
   label:'Arm Superset',
   instruction:'Perform the paired curl and triceps exercise back-to-back, then rest 60–90 seconds.'
  }
 },
 circuitTemplates:{
  'foundation-1.2':{
   plannedRounds:2,
   components:[
    {id:'farmerCarry',order:1,exerciseId:'loadedCarry',name:'Farmer carry',type:'carry',prescription:'45 lb per hand for approximately 30 seconds',planned:{load:'45',loadUnit:'lb per hand',durationSeconds:'30',durationApproximate:true}},
    {id:'lateralStepUps',order:2,exerciseId:'lateralStepUps',name:'Lateral step-ups',type:'reps',prescription:'6 repetitions per side',planned:{repsPerSide:'6'}},
    {id:'hardCardio',order:3,exerciseId:'hardCardio',name:'Hard cardio',type:'cardio',prescription:'45 seconds hard',planned:{durationSeconds:'45'},modalities:['Bike','Rower','Elliptical','Short safe sprint']},
    {id:'rest',order:4,exerciseId:'circuitRest',name:'Rest',type:'rest',prescription:'2 minutes 30 seconds',planned:{durationSeconds:'150'}}
   ]
  },
  'foundation-1.4':{
   plannedRounds:2,
   components:[
    {id:'farmerCarry',order:1,exerciseId:'loadedCarry',name:'Farmer carry',type:'carry',prescription:'45 lb per hand for approximately 30 seconds',planned:{load:'45',loadUnit:'lb per hand',durationSeconds:'30',durationApproximate:true}},
    {id:'lateralStepUps',order:2,exerciseId:'lateralStepUps',name:'Lateral step-ups',type:'reps',prescription:'6 repetitions per side',planned:{repsPerSide:'6'}},
    {id:'hardCardio',order:3,exerciseId:'hardCardio',name:'Hard cardio',type:'cardio',prescription:'Approximately 30 seconds hard',planned:{durationSeconds:'30',durationApproximate:true},modalities:['Bike','Rower','Elliptical','Short safe sprint']},
    {id:'backwardSledDrag',order:4,exerciseId:'backwardSledDrag',name:'Backward sled drag',type:'sled',prescription:'One controlled gym-lane trip · record distance, load, duration, surface, and RPE when known',planned:{trips:'1',distanceMode:'lane_unknown',distanceLabel:'One gym lane',direction:'backward_drag'}},
    {id:'forwardSledPush',order:5,exerciseId:'forwardSledPush',name:'Forward sled push',type:'sled',prescription:'One controlled gym-lane trip · record distance, load, duration, surface, and RPE when known',planned:{trips:'1',distanceMode:'lane_unknown',distanceLabel:'One gym lane',direction:'forward_push'}},
    {id:'rest',order:6,exerciseId:'circuitRest',name:'Rest',type:'rest',prescription:'2 minutes 30 seconds',planned:{durationSeconds:'150'}}
   ]
  },
  'foundation-1.4.5':{
   plannedRounds:2,
   components:[
    {id:'farmerCarry',order:1,exerciseId:'loadedCarry',name:'Farmer carry',type:'carry',prescription:'45 lb per hand for approximately 30 seconds',planned:{load:'45',loadUnit:'lb per hand',durationSeconds:'30',durationApproximate:true}},
    {id:'lateralStepUps',order:2,exerciseId:'lateralStepUps',name:'Lateral step-ups',type:'reps',prescription:'6 repetitions per side',planned:{repsPerSide:'6'}},
    {id:'hardCardio',order:3,exerciseId:'hardCardio',name:'Hard cardio',type:'cardio',prescription:'Approximately 30 seconds hard',planned:{durationSeconds:'30',durationApproximate:true},modalities:['Bike','Rower','Elliptical','Short safe sprint']},
    {id:'backwardSledDrag',order:4,exerciseId:'backwardSledDrag',name:'Backward sled drag',type:'sled',prescription:'One controlled trip on the Torque Fitness TANK M4 at Level 3 over the approximately 20-yard gym lane',planned:{trips:'1',distanceMode:'lane_unknown',distanceLabel:'Approximately 20 yd gym lane',equipmentLabel:'Torque Fitness TANK M4 · Level 3',direction:'backward_drag'}},
    {id:'forwardSledPush',order:5,exerciseId:'forwardSledPush',name:'Forward sled push',type:'sled',prescription:'One controlled trip on the Torque Fitness TANK M4 at Level 3 over the approximately 20-yard gym lane',planned:{trips:'1',distanceMode:'lane_unknown',distanceLabel:'Approximately 20 yd gym lane',equipmentLabel:'Torque Fitness TANK M4 · Level 3',direction:'forward_push'}},
    {id:'rest',order:6,exerciseId:'circuitRest',name:'Rest',type:'rest',prescription:'2 minutes 30 seconds',planned:{durationSeconds:'150'}}
   ]
  }
 },
 coachNoteOverlays:[
  {
   id:'day2-lateral-raise-right-elbow-2026-08-03',programVersion:'1.3',workoutDayId:'day2',exerciseId:'lateralRaise',
   effectiveDate:'2026-08-03',status:'resolved',resolvedDate:'2026-08-12',
   text:'Use a pain-free machine or cuffed-cable variation, or omit this exercise. Stop if discomfort increases.',
   reason:'Temporary coach-directed substitution away from the dumbbell variation.'
  },
  {
   id:'day2-lateral-raise-right-elbow-v1.4',programVersion:'1.4',workoutDayId:'day2',exerciseId:'lateralRaise',
   effectiveDate:'2026-08-08',status:'resolved',resolvedDate:'2026-08-12',
   text:'Use a pain-free machine or cuffed-cable variation, or omit this exercise. Stop if discomfort increases.',
   reason:'Temporary coach-directed substitution away from the dumbbell variation.'
  },
  {
   id:'day3-sled-exposure-after-2026-08-05',programVersion:'1.3',workoutDayId:'day3',exerciseId:'gymConditioningCircuit',
   effectiveDate:'2026-08-06',status:'active',scope:'next_occurrence',
   text:'Next Day 3 only: keep exactly two rounds, use approximately 30 seconds of hard cardio, then complete one controlled backward sled drag and one controlled forward sled push per round. Use the same prior comparable sled setup when identifiable; do not race or intentionally increase the load.',
   reason:'Temporary coach-directed measurement exposure; progression remains manual.',
   circuitDirective:{
    plannedRounds:2,overallTargetRpe:'7–8',
    components:[
     {id:'farmerCarry',order:1,exerciseId:'loadedCarry',name:'Farmer carry',type:'carry',prescription:'45 lb per hand for approximately 30 seconds',planned:{load:'45',loadUnit:'lb per hand',durationSeconds:'30',durationApproximate:true}},
     {id:'lateralStepUps',order:2,exerciseId:'lateralStepUps',name:'Lateral step-ups',type:'reps',prescription:'6 repetitions per side',planned:{repsPerSide:'6'}},
     {id:'hardCardio',order:3,exerciseId:'hardCardio',name:'Hard cardio',type:'cardio',prescription:'Approximately 30 seconds hard',planned:{durationSeconds:'30',durationApproximate:true},modalities:['Bike','Rower','Elliptical','Short safe sprint']},
     {id:'backwardSledDrag',order:4,exerciseId:'backwardSledDrag',name:'Backward sled drag',type:'sled',prescription:'One controlled gym-lane trip · target component RPE 6–7',planned:{trips:'1',distanceMode:'lane_unknown',distanceLabel:'One gym lane',targetRpe:'6–7',direction:'backward_drag'}},
     {id:'forwardSledPush',order:5,exerciseId:'forwardSledPush',name:'Forward sled push',type:'sled',prescription:'One controlled gym-lane trip · target component RPE 6–7',planned:{trips:'1',distanceMode:'lane_unknown',distanceLabel:'One gym lane',targetRpe:'6–7',direction:'forward_push'}},
     {id:'rest',order:6,exerciseId:'circuitRest',name:'Rest',type:'rest',prescription:'2 minutes 30 seconds',planned:{durationSeconds:'150'}}
    ]
   }
  }
 ],
 legacySessions:{
  day1:{
   key:'day1',
   sessionType:'primary',
   label:'Day 1 — Deadlift and Intervals',
   focus:'Primary strength work followed by the current coach-prescribed walk/run stage.',
   targetSessionRpe:'6–8',
   warmup:'5–8 minutes of easy cardio, dynamic hip and ankle prep, then 2–4 progressive deadlift warm-up sets.',
   exercises:[
    {id:'deadlift',name:'Trap-bar deadlift',prescription:'175 lb total for 3 × 5',type:'weighted',unit:'lb',sets:3,targetLoad:175,targetLoadVariation:'Trap / hex bar',targetRpe:'6–8',variations:['Trap / hex bar','Conventional barbell','Sumo barbell','Dumbbells'],defaultVariation:'Trap / hex bar',barWeights:{'Trap / hex bar':45,'Conventional barbell':45,'Sumo barbell':45},perSideVariations:['Trap / hex bar'],barWeightOptions:[45,55,60],coachingNotes:'Use the trap/hex bar when available. Hold 175 lb for confirmation, maintain technically clean repetitions, and do not pursue grinders or another load jump next cycle. Record the actual bar weight and plate weight per side; use another listed variation when equipment requires it. Future progression remains coach-directed and performance-based.'},
    {id:'squatOrLegPress',name:'Leg press',prescription:'Next smallest comparable increment above 140 lb on the same machine/setup for 3 × 8–10',type:'weighted',unit:'lb',sets:3,variations:['Leg press','Lying leg press','Upright leg press','Plate-loaded leg press','Selectorized leg press','Other leg press'],defaultVariation:'Leg press',targetRpe:'7',coachingNotes:'Use the next smallest increment above 140 lb only on the same comparable leg-press machine and setup. Do not treat the displayed value as comparable on other equipment, and keep all three sets controlled at approximately RPE 7.'},
    {id:'horizontalPress',name:'Dumbbell bench press',prescription:'40 lb per hand for 3 × 8',type:'weighted',unit:'lb per hand',sets:3,targetLoad:40,targetLoadVariation:'Dumbbell bench press',targetRpe:'7–8',variations:['Dumbbell bench press','Chest-press machine','Barbell bench press'],defaultVariation:'Dumbbell bench press',barWeights:{'Barbell bench press':45},coachingNotes:'Use controlled repetitions and finish with approximately 2–3 technically good repetitions remaining.'},
    {id:'seatedRow',name:'Seated cable row',prescription:'132 lb displayed on the same cable setup for 3 × 10',type:'weighted',unit:'lb',sets:3,targetRpe:'6–8',variations:['Seated cable row','Chest-supported machine row'],defaultVariation:'Seated cable row',coachingNotes:'Hold 132 lb displayed for confirmation only on the same seated cable-row setup. Do not treat it as directly comparable on another cable, pulley, or machine setup.'},
    {id:'loadedCarry',name:'Farmer carry',prescription:'45 lb per hand for 4 trips of approximately 40 yd',type:'carry',unit:'lb per hand',sets:4,targetRpe:'6–8',variations:['Farmer carry','Heavy static hold','Suitcase carry'],defaultVariation:'Farmer carry',coachingNotes:'Aim for approximately 40 yd per trip. Keep the current load and do not progress it while the Day 3 sled work is in the program.'},
    {id:'plank',name:'Front plank',prescription:'3 × 45 sec',type:'timed',sets:3,targetRpe:'6–8',prescribedTimes:['0:45','0:45','0:45'],coachingNotes:'Maintain clean front-plank technique throughout each set.'},
    {id:'runWalkIntervals',name:'Walk / run intervals',prescription:'Stage 4 — 1:00 walk / 2:30 run × 6',type:'interval',runStage:4,targetRpe:'5–6',coachingNotes:'This run follows the primary strength work and is not a pace test. On a treadmill, start the running segments around 5.5–5.6 mph and stay controlled through at least the first three rounds. Move toward 5.7–5.8 mph only if RPE remains at or below 6 with relaxed stride and breathing. Reduce speed rather than forcing pace. Do not chase total distance or overall average pace; the purpose is extending continuous-running tolerance after lifting. Finish each 2:30 running segment with reserve and record actual walk and run speeds in the existing run details.'},
    {id:'preacherCurl',name:'Preacher curl',prescription:'30 lb total on the same EZ-bar setup, or the next smallest comparable load below 40 lb if 30 lb is unavailable, for 2 × 10–15',type:'weighted',unit:'lb total',sets:2,targetLoad:30,targetLoadVariation:'EZ-bar preacher curl',targetRpe:'7–9',variations:['Machine preacher curl','EZ-bar preacher curl','Dumbbell preacher curl','Cable preacher curl'],defaultVariation:'EZ-bar preacher curl',variationUnits:{'Machine preacher curl':'lb total','EZ-bar preacher curl':'lb total','Dumbbell preacher curl':'lb per hand','Cable preacher curl':'lb total'},group:'armSuperset',optional:true,coachingNotes:'Use 30 lb total on the same EZ-bar setup when available; otherwise use the next smallest comparable load below 40 lb. Other variations are not directly load-comparable. Use controlled full repetitions and return to 40 lb only after a future coach-directed progression.'},
    {id:'tricepsPressdown',name:'Cable triceps pressdown',prescription:'Next smallest comparable increment above 77 lb displayed on the same cable setup (approximately 88 lb displayed if it uses 11-lb increments) for 2 × 10–12',type:'weighted',unit:'lb total',sets:2,targetRpe:'7–9',group:'armSuperset',optional:true,coachingNotes:'Use the next smallest increment above 77 lb only on the same comparable machine and cable setup. Approximately 88 lb is guidance for the same 11-lb increment stack, not a universal cable load. Progression remains coach-directed.'}
   ]
  },
  day2:{
   key:'day2',
   sessionType:'primary',
   label:'Day 2 — Upper Body and Easy Cardio',
   focus:'Repeatable upper-body work followed by low-intensity aerobic training.',
   targetSessionRpe:'6–7',
   warmup:'5–8 minutes of easy cardio, shoulder and upper-back movement prep, then 1–2 easy push-up and pull ramp-up sets.',
   exercises:[
    {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'5 × 11',type:'body',sets:5,targetRpe:'6–8',coachingNotes:'Keep all five sets equal, technically clean, and submaximal. Maintain strong whole-body bracing, stop before failure, and do not turn any set into a maximal test.'},
    {id:'verticalPull',name:'Lat pulldown',prescription:'Next smallest increment above 176 lb on the same seated machine (approximately 187 lb displayed if it uses 11-lb increments) for 3 × 8–10',type:'weighted',unit:'lb',sets:3,targetRpe:'6–8',variations:['Seated lat pulldown','Modified standing lat pulldown','Assisted pull-up','Band-assisted pull-up'],defaultVariation:'Seated lat pulldown',coachingNotes:'Use the next smallest machine increment above 176 lb only on the same seated machine and setup. Approximately 187 lb is guidance for an 11-lb stack increment, not a universal target for a different cable or pulley setup. Cap every set at 10 repetitions.'},
    {id:'overheadPress',name:'Seated dumbbell overhead press',prescription:'30 lb per hand for 3 × 9',type:'weighted',unit:'lb per hand',sets:3,targetLoad:30,targetLoadVariation:'Seated dumbbell press',targetRpe:'7–9',variations:['Seated dumbbell press','Standing dumbbell press','Machine shoulder press'],defaultVariation:'Seated dumbbell press',coachingNotes:'Hold the current 30 lb-per-hand load until all three sets of 9 are completed cleanly. Do not increase the load, add make-up repetitions, or turn the target into a failure test.'},
    {id:'chestSupportedRow',name:'Machine row',prescription:'110 lb displayed on the same confirmed machine/setup for 3 × 9',type:'weighted',unit:'lb',sets:3,targetRpe:'7–8',variations:['Dumbbell row','Machine row','T-bar row'],defaultVariation:'Machine row',coachingNotes:'Progress repetitions at 110 lb displayed only on the same confirmed machine and setup. Do not treat 110 lb as comparable on another machine.'},
    {id:'lateralRaise',name:'Cable lateral raise',prescription:'Next smallest comparable increment above 33 lb displayed per side on the same pain-free cable setup (approximately 44 lb if applicable) for 2 × 12–15',type:'weighted',unit:'lb per side',sets:2,targetRpe:'7–8',variations:['Cable lateral raise','Cuffed-cable lateral raise','Machine lateral raise','Dumbbell lateral raise'],defaultVariation:'Cable lateral raise',variationUnits:{'Cable lateral raise':'lb per side','Cuffed-cable lateral raise':'lb per side','Machine lateral raise':'lb total','Dumbbell lateral raise':'lb per hand'},coachingNotes:'Use the next smallest comparable increment above 33 lb displayed per side only on the same pain-free cable setup. Approximately 44 lb is setup-specific guidance, not a universal target. Maintain pain-free technique.'},
    {id:'chestFly',name:'Cable fly / pec deck',prescription:'Next smallest comparable increment above 77 lb displayed on the same pec-deck machine/setup (approximately 88 lb if applicable) for 2 × 10–12',type:'weighted',unit:'lb per side',sets:2,targetRpe:'7–9',variations:['Pec deck / machine fly','Cable chest fly'],defaultVariation:'Pec deck / machine fly',variationUnits:{'Cable chest fly':'lb per side','Pec deck / machine fly':'lb total'},coachingNotes:'Use the next smallest comparable increment above 77 lb displayed only on the same pec-deck machine and setup. Approximately 88 lb is setup-specific guidance. Keep the stretch and contraction controlled and stop with approximately 1–3 good repetitions in reserve.'},
    {id:'trunkStability',name:'Dead bug or Pallof press',prescription:'3 × 10 each side',type:'body',sets:3,variations:['Dead bug','Pallof press'],defaultVariation:'Dead bug',coachingNotes:'Keep the movement slow and controlled. Use a full exhale and deliberate brace rather than increasing repetitions because the current variation feels easy.'},
    {id:'easyCardio',name:'Easy cardio',prescription:'25–30 minutes',type:'cardio',modalities:['Bike','Elliptical','Rower','Incline walk','Other'],targetRpe:'4–5',coachingNotes:'Use conversational effort throughout. Hold the 25–30 minute duration and restore the intended aerobic effort only if illness symptoms remain absent. Do not increase duration or add make-up work.'}
   ]
  },
  day3:{
   key:'day3',
   sessionType:'primary',
   label:'Day 3 — Lower Strength and Gym Conditioning',
   focus:'Reduced lower-body volume and a capped two-round conditioning circuit.',
   targetSessionRpe:'7–8',
   warmup:'Approximately 10 progressive minutes: easy cardio, dynamic hip and ankle prep, then 2–4 Romanian-deadlift warm-up sets.',
   exercises:[
    {id:'romanianDeadlift',name:'Romanian deadlift',prescription:'145 lb total for 2 × 8',type:'weighted',unit:'lb',sets:2,targetLoad:145,targetLoadVariation:'Barbell',targetRpe:'6–8',variations:['Barbell','Dumbbells','Smith machine'],defaultVariation:'Barbell',barWeights:{'Barbell':45,'Smith machine':20},coachingNotes:'Hold 145 lb for confirmation. Use chalk if available, do not let grip loss alter hinge technique, and do not progress again without a successful confirmation at this load. Maintain technically clean repetitions within the target effort range.'},
    {id:'squatPattern',name:'Goblet squat',prescription:'55 lb for 3 × 10',type:'weighted',unit:'lb',sets:3,targetLoad:55,targetLoadVariation:'Goblet squat',targetRpe:'7–8',variations:['Goblet squat','Front squat','Hack squat','Leg press'],defaultVariation:'Goblet squat',barWeights:{'Front squat':45},coachingNotes:'Keep the goblet-squat load fixed at 55 lb and complete three controlled sets of 10. Do not increase it while pre-circuit leg fatigue remains the constraint.'},
    {id:'inclinePress',name:'Incline dumbbell press',prescription:'35 lb per hand for 3 × 9',type:'weighted',unit:'lb per hand',sets:3,targetLoad:35,targetLoadVariation:'Incline dumbbell press',targetRpe:'7–8',variations:['Incline dumbbell press','Incline chest-press machine'],defaultVariation:'Incline dumbbell press',coachingNotes:'Use 35 lb per hand for three technically clean sets of 9 within the target effort range.'},
    {id:'oneArmRow',name:'One-arm dumbbell row',prescription:'50 lb for 3 × 8–10 each side',type:'weighted',unit:'lb',sets:3,targetLoad:50,targetLoadVariation:'One-arm dumbbell row',targetRpe:'6–8',variations:['One-arm dumbbell row','One-arm cable row'],defaultVariation:'One-arm dumbbell row',coachingNotes:'Use the next standard dumbbell increment and keep every repetition clean on both sides.'},
    {id:'singleLegStrength',name:'Split squat',prescription:'Body weight for 2 × 12 each leg',type:'weighted',unit:'lb total',sets:2,targetRpe:'5–7',variations:['Body-weight split squat','Light dumbbell split squat','Forward step-up','Lateral step-up'],defaultVariation:'Body-weight split squat',coachingNotes:'Use body weight and controlled repetitions for both sets. Do not add load before the conditioning circuit.'},
    {id:'sidePlank',name:'Side plank',prescription:'3 × 45 sec each side',type:'timed',sets:3,targetRpe:'6–8',prescribedTimes:['0:45','0:45','0:45']},
    {id:'gymConditioningCircuit',name:'Gym conditioning circuit',prescription:'Exactly 2 rounds: 30-sec farmer carry, 6 lateral step-ups each side, approximately 30-sec hard cardio, one backward sled drag, one forward sled push, then 2:30 rest',type:'circuit',circuitVersion:'foundation-1.4.5',targetRpe:'7–8',defaults:{carryLoad:'45',carrySeconds:'30',stepReps:'6',intervalSeconds:'30',restSeconds:'150'},modalities:['Bike','Rower','Elliptical','Short safe sprint'],coachingNotes:'Keep exactly two rounds. Use the Torque Fitness TANK M4 at Level 3 on the same approximately 20-yard gym lane when available, and record that equipment label in the existing sled fields. Level 3 is a resistance setting, not a weight. Do not automatically increase sled resistance, hard-cardio duration, or round count.'},
    {id:'hammerCurl',name:'Hammer curl',prescription:'25 lb per hand for 2 × 12',type:'weighted',unit:'lb per hand',sets:2,targetLoad:25,targetLoadVariation:'Dumbbell hammer curl',targetRpe:'7–9',variations:['Dumbbell hammer curl','Rope cable hammer curl'],defaultVariation:'Dumbbell hammer curl',variationUnits:{'Dumbbell hammer curl':'lb per hand','Rope cable hammer curl':'lb total'},group:'armSuperset',optional:true,coachingNotes:'Use 25 lb per hand for two controlled sets of 12 within the target effort range.'},
    {id:'overheadTricepsExtension',name:'Overhead cable triceps extension',prescription:'Next smallest comparable increment above 99 lb on the same rope/cable setup (approximately 110 lb displayed if applicable) for 2 × 10–12',type:'weighted',unit:'lb total',sets:2,targetRpe:'7–9',variations:['Rope overhead cable extension','Single-arm overhead cable extension','Other equivalent cable variation'],defaultVariation:'Rope overhead cable extension',variationUnits:{'Rope overhead cable extension':'lb total','Single-arm overhead cable extension':'lb per side','Other equivalent cable variation':'lb total'},group:'armSuperset',optional:true,coachingNotes:'Use the next smallest increment above 99 lb only on the same comparable rope and cable setup. Approximately 110 lb is setup-specific guidance rather than a universal cable-stack target. Keep a pain-free shoulder position and controlled stretch.'}
   ]
  },
  day4:{
   key:'day4',
   sessionType:'primary',
   label:'Day 4 — Run and Calisthenics',
   focus:'Complete the current coach-prescribed walk/run stage, then controlled test-relevant calisthenics.',
   targetSessionRpe:'6–7',
   warmup:'5–10 minutes of brisk walking plus marches and leg swings. The interval timer then begins with its walk segment.',
   exercises:[
    {id:'primaryRun',name:'Walk / run intervals',prescription:'Stage 4 — 1:00 walk / 2:30 run × 6',type:'run',runStage:4,targetRpe:'5–6',coachingNotes:'On a treadmill, start the running segments around 5.7–5.8 mph and hold that range through at least the first three rounds. Move toward 5.9–6.0 mph only if RPE is at or below 5 through round 3 and stride and breathing remain relaxed. Reduce toward 5.5 mph if RPE exceeds 6. Prioritize completion with reserve; duration progression takes priority over speed progression or calculated pace. Do not advance beyond Stage 4 until two pain-free Stage 4 completions under this guidance land at RPE 5–6, including one fresh Day 4 without a late forced slowdown. Record actual walk and run speeds in the existing run details.'},
    {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'4 × 9',type:'body',sets:4,targetRpe:'5–7',coachingNotes:'Use four equal, technically clean sets of 9 and stop before failure.'},
    {id:'plank',name:'Front plank',prescription:'3 × 50 sec',type:'timed',sets:3,targetRpe:'6–8',prescribedTimes:['0:50','0:50','0:50'],coachingNotes:'Maintain a clean position and stop a set rather than extending through lumbar compensation.'},
    {id:'mobility',name:'Mobility',prescription:'5–10 minutes',type:'timed'}
   ]
  },
  runStageA:{
   key:'runStageA',
   sessionType:'primary',
   advancesPrimaryRotation:true,
   optional:false,
   label:'Run 1 — Easy Aerobic Stage 4',
   focus:'Easy aerobic walk/run work using relaxed mechanics and a full-sentence talk test; this is not tempo, threshold, or HIIT.',
   targetSessionRpe:'4–5',
   warmup:'5–10 minutes of brisk walking plus dynamic hip and ankle preparation at RPE 2–3. The interval timer then begins with its walk segment.',
   exercises:[
    {id:'runWalkIntervals',name:'Walk / run intervals',prescription:'Stage 4 — 1:00 walk / 2:30 run × 6',type:'interval',runStage:4,targetRpe:'4–5',coachingNotes:'Use a full-sentence talk test and relaxed mechanics. On a treadmill, begin around 5.4–5.5 mph or slower as needed. Do not chase distance or calculated pace. Reduce running speed first rather than exceed RPE 5. If more than the programmed 1:00 walk is needed, take it as a safety modification and mark the exposure modified rather than completed-as-prescribed Stage 4; it does not satisfy a future progression gate. Use dedicated running shoes. Stop if pain exceeds 1/10, increases, or alters gait. Hold or regress the next run if focal knee or arch pain or stiffness remains the following morning or lasts longer than 24 hours.'}
   ]
  },
  aerobicBase:{
   key:'aerobicBase',
   sessionType:'primary',
   advancesPrimaryRotation:true,
   optional:false,
   label:'Aerobic Base — Low-Impact Cardio',
   focus:'Steady low-impact aerobic work with optional gentle mobility; this session does not automatically convert to a run.',
   targetDuration:'Approximately 25–40 minutes including optional mobility',
   targetSessionRpe:'4–5',
   warmup:'Begin at an easy pace and gradually settle into steady conversational effort.',
   exercises:[
    {id:'easyCardio',name:'Easy cardio',prescription:'25–30 minutes',type:'cardio',modalities:['Bike','Elliptical','Rower','Incline walk','Other'],targetRpe:'4–5',coachingNotes:'Use steady, conversational low-impact aerobic work throughout. Hold the 25–30 minute duration and do not add make-up volume. This session is not a run and does not automatically convert to Run 3.'},
    {id:'mobility',name:'Gentle mobility',prescription:'Optional · 5–10 minutes',type:'timed',targetRpe:'1–2',optional:true,coachingNotes:'Keep the mobility gentle and within a comfortable range of motion.'}
   ]
  },
  runStageB:{
   key:'runStageB',
   sessionType:'primary',
   advancesPrimaryRotation:true,
   optional:false,
   label:'Run 2 — Controlled Stage 4 and Mobility',
   focus:'Controlled Stage 4 interval running with post-run mobility; this is not all-out or threshold work.',
   targetSessionRpe:'5–6',
   warmup:'5–10 minutes of brisk walking plus dynamic hip and ankle preparation at RPE 2–3. The interval timer then begins with its walk segment.',
   exercises:[
    {id:'primaryRun',name:'Walk / run intervals',prescription:'Stage 4 — 1:00 walk / 2:30 run × 6',type:'run',runStage:4,targetRpe:'5–6',coachingNotes:'On a treadmill, start around 5.7–5.8 mph and hold through at least round 3. Move toward 5.9–6.0 mph only if RPE remains at or below 5 with relaxed stride and breathing. Reduce toward 5.5 mph or lower if RPE exceeds 6. Duration and reserve take priority over pace. Use dedicated running shoes. Stop if pain exceeds 1/10, increases, or alters gait. Hold or regress the next run if focal knee or arch pain or stiffness remains the following morning or lasts longer than 24 hours.'},
    {id:'mobility',name:'Mobility',prescription:'5–10 minutes',type:'timed',targetRpe:'1–2',coachingNotes:'Use gentle post-run mobility within a comfortable range of motion.'}
   ]
  },
 },
 sessions:{
  strengthUpperAft:{
   key:'strengthUpperAft',
   sessionType:'primary',
   advancesPrimaryRotation:true,
   optional:false,
   label:'Strength 1 — Upper Body and AFT Calisthenics',
   focus:'Upper-body strength and AFT calisthenics with optional arm accessories. No cardio or running follows this session.',
   targetDuration:'Approximately 60–75 minutes',
   targetSessionRpe:'6–7',
   warmup:'5–8 minutes of easy cardio, shoulder and upper-back movement preparation, then 1–2 easy push-up and pull ramp-up sets.',
   exercises:[
    {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'Set 1: 20 continuous reps; Sets 2–5: 10 reps',type:'body',sets:5,prescribedReps:[20,10,10,10,10],targetRpe:'Set 1 ≤8; sets 2–5 6–7',notesPrompt:'___ straight, set 1 RPE ___/10, stopped because ___',coachingNotes:'Count consecutive test-standard repetitions with full arm extension and a steady rhythm. Stop at 20, or sooner at RPE 8, the first need to rest, form loss, or pain. Do not rest at the top or on the floor to finish, grind, add repetitions, or perform routine max tests. Rest 3 minutes after set 1, then 90–120 seconds between the four exact 10-repetition sets. Only the coach may change the opener after normal recovery and clean sets: at set 1 RPE ≤7 the coach may consider +2; at 8 repeat; at 9+ or after an interrupted set, hold or reduce. Never exceed the current 20-repetition cap unless a later program version directs it. Future review steps 22, 24, 26, 28, and 30 are inactive. No diagnostic is active; a separately directed diagnostic may replace set 1 later.'},
    {id:'verticalPull',name:'Lat pulldown',prescription:'Machine lat pulldown: 110 lb displayed on the same machine for 3 × 8–10; seated lat pulldown: 198 lb displayed on its own prior setup for 3 × 8–10',type:'weighted',unit:'lb',sets:3,targetRpe:'6–8',variations:['Machine lat pulldown','Seated lat pulldown','Modified standing lat pulldown','Assisted pull-up','Band-assisted pull-up'],defaultVariation:'Machine lat pulldown',coachingNotes:'Use 110 lb displayed only on the same confirmed machine-lat-pulldown setup and hold it for confirmation. If using the prior seated-lat-pulldown setup, use 198 lb displayed only on that setup. Complete 3 sets of 8–10 at target RPE 6–8 and cap every set at 10. Never transfer displayed loads or previous-result history between the machine, seated, modified-standing, or assisted-pull-up variations.'},
    {id:'overheadPress',name:'Seated dumbbell overhead press',prescription:'30 lb per hand for 3 × 9',type:'weighted',unit:'lb per hand',sets:3,adherenceTarget:{kind:'reps',sets:3,minReps:9,maxReps:9},targetLoad:30,targetLoadVariation:'Seated dumbbell press',targetRpe:'7–8',variations:['Seated dumbbell press','Standing dumbbell press','Machine shoulder press'],defaultVariation:'Seated dumbbell press',coachingNotes:'Keep hand-release push-ups first. Use 30 lb per hand for three sets of 9 controlled repetitions with no grinding or back arch. Stop at 8 if needed to stay within the effort cap, record the actual repetitions, and do not add make-up repetitions or extra sets. Hold this dose for two completed exposures before a later coach-directed review.'},
    {id:'chestSupportedRow',name:'Machine row',prescription:'Next smallest comparable increment above 110 lb displayed on the same confirmed machine/setup (approximately 121 lb displayed if it uses 11-lb increments) for 3 × 8–10',type:'weighted',unit:'lb',sets:3,targetRpe:'7–8',variations:['Dumbbell row','Machine row','T-bar row'],defaultVariation:'Machine row',coachingNotes:'Use the next increment above 110 lb only on the same confirmed machine and setup. Approximately 121 lb is setup-specific guidance, not a transferable load. Hold the new increment for confirmation before any later progression.'},
    {id:'lateralRaise',name:'Cable lateral raise',prescription:'44 lb displayed per side on the same pain-free cable setup for 3 × 15–18',type:'weighted',unit:'lb per side',sets:3,adherenceTarget:{kind:'reps',sets:3,minReps:15,maxReps:18},targetLoad:44,targetLoadVariation:'Cable lateral raise',targetRpe:'Sets 1–2 7–8; set 3 8–9',variations:['Cable lateral raise','Cuffed-cable lateral raise','Machine lateral raise','Dumbbell lateral raise'],defaultVariation:'Cable lateral raise',variationUnits:{'Cable lateral raise':'lb per side','Cuffed-cable lateral raise':'lb per side','Machine lateral raise':'lb total','Dumbbell lateral raise':'lb per hand'},coachingNotes:'Skip set 3 if set 2 exceeds RPE 8 or technique deteriorates. Use 44 lb displayed per side only on the same pain-free cable setup for three sets of 15–18. Keep at least one clean repetition in reserve, cap each set at 18, and do not swing, shrug, or force repetitions. Stop for shoulder discomfort and do not transfer this load to another setup. Hold this dose for two completed exposures before a later coach-directed review.'},
    {id:'reversePecDeckRearDeltFly',name:'Reverse pec deck rear delt fly',prescription:'2 × 12–15 with a light load selected by effort',type:'weighted',unit:'lb displayed',sets:2,adherenceTarget:{kind:'reps',sets:2,minReps:12,maxReps:15},targetRpe:'6–7',variations:['Reverse pec deck'],defaultVariation:'Reverse pec deck',coachingNotes:'Choose a light load for RPE 6–7. Compare displayed loads only on the same machine and setup.'},
    {id:'machineChestPress',name:'Machine chest press',prescription:'132 lb displayed on the same chest-press machine and setup for 2 × 10–12',type:'weighted',unit:'lb displayed',sets:2,adherenceTarget:{kind:'reps',sets:2,minReps:10,maxReps:12},targetLoad:132,targetLoadVariation:'Chest-press machine',targetRpe:'6–7',variations:['Chest-press machine'],defaultVariation:'Chest-press machine',coachingNotes:'Use 132 lb displayed only on the exact chest-press machine, seat, and handle setup used to establish the working load for two controlled sets of 10–12 at RPE 6–7. Record the machine and settings in the existing notes. Use a controlled pain-free range and stop before grinding or technical failure. Hold 132 lb for two completed same-setup exposures with normal next-day and next-primary-push-up performance before any later coach-directed progression. On different equipment, choose a conservative setup-specific load guided by RPE; do not transfer 132 lb. This replaces pec deck; do not perform both.'},
    {id:'trunkStability',name:'Dead bug or Pallof press',prescription:'3 × 10 each side',type:'body',sets:3,variations:['Dead bug','Pallof press'],defaultVariation:'Dead bug',coachingNotes:'Keep the movement slow and controlled. Use a full exhale and deliberate brace rather than increasing repetitions because the current variation feels easy.'},
    {id:'preacherCurl',name:'Preacher curl',prescription:'30 lb total on the same EZ-bar setup for 3 × 12–15',type:'weighted',unit:'lb total',sets:3,adherenceTarget:{kind:'reps',sets:3,minReps:12,maxReps:15},targetLoad:30,targetLoadVariation:'EZ-bar preacher curl',targetRpe:'Sets 1–2 7–8; set 3 8–9',variations:['Machine preacher curl','EZ-bar preacher curl','Dumbbell preacher curl','Cable preacher curl'],defaultVariation:'EZ-bar preacher curl',variationUnits:{'Machine preacher curl':'lb total','EZ-bar preacher curl':'lb total','Dumbbell preacher curl':'lb per hand','Cable preacher curl':'lb total'},optional:true,coachingNotes:'Skip set 3 if set 2 exceeds RPE 8 or technique deteriorates. Use 30 lb total on the same EZ-bar setup for three sets of 12–15. If 30 lb is unavailable, use the next smallest comparable load below 40 lb; do not prescribe or jump to 40 lb. Keep at least one clean repetition in reserve, cap each set at 15, and stop for elbow pain or form loss. Other variations are not directly load-comparable. Hold this dose for two completed exposures before a later coach-directed review.'}
   ]
  },
  strengthHeavyCarry:{
   key:'strengthHeavyCarry',
   sessionType:'primary',
   advancesPrimaryRotation:true,
   optional:false,
   label:'Strength 2 — Heavy Strength and Carries',
   focus:'Heavy strength and loaded carries without a post-lift run or arm accessories.',
   targetDuration:'Approximately 60–70 minutes',
   targetSessionRpe:'6–8',
   warmup:'5–8 minutes of easy cardio, dynamic hip and ankle preparation, then 2–4 progressive deadlift warm-up sets.',
   exercises:[
    {id:'deadlift',name:'Trap-bar deadlift',prescription:'210 lb total for 3 × 5',type:'weighted',unit:'lb',sets:3,adherenceTarget:{kind:'reps',sets:3,minReps:5,maxReps:5},targetLoad:210,targetLoadVariation:'Trap / hex bar',targetRpe:'7–8',variations:['Trap / hex bar','Conventional barbell','Sumo barbell','Dumbbells'],defaultVariation:'Trap / hex bar',barWeights:{'Trap / hex bar':45,'Conventional barbell':45,'Sumo barbell':45},perSideVariations:['Trap / hex bar'],barWeightOptions:[45,55,60],coachingNotes:'Use 210 lb total only on the trap/hex bar for three clean sets of 5 at RPE 7–8. Record the actual bar weight and plates per side. Use 205 lb when 210 cannot be loaded exactly, warm-ups feel unusually heavy, the next run needs protection, or clean repetitions would exceed RPE 8. Never round up; log the actual fallback work rather than treating 205 as 210. Stop if grip, bracing, or technique deteriorates, and do not grind or add make-up sets. Hold this dose for two completed exposures before a later coach-directed review.'},
    {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'3 × 8',type:'body',sets:3,prescribedReps:[8,8,8],targetRpe:'5–6',coachingNotes:'Use three equal, test-standard, technically clean sets of 8 with 90–120 seconds rest. Stop rather than pause in-set, grind, or add repetitions. This is the smaller middle weekly exposure after Strength 1\'s continuous-set priority work.'},
    {id:'squatOrLegPress',name:'Leg press',prescription:'170.5 lb displayed on the same exact seated leg-press machine/setup for 3 × 8–10',type:'weighted',unit:'lb',sets:3,targetLoad:170.5,targetLoadVariation:'Seated leg press',adherenceTarget:{kind:'reps',sets:3,minReps:8,maxReps:10},variations:['Seated leg press','Leg press','Lying leg press','Upright leg press','Plate-loaded leg press','Selectorized leg press','Other leg press'],defaultVariation:'Seated leg press',targetRpe:'7',coachingNotes:'Use 170.5 lb displayed only on the same exact seated leg-press machine and setup for 3 sets of 8–10 at target RPE 7. Cap every set at 10 and hold 170.5 lb for confirmation. Do not increase again or transfer the displayed value to the unavailable prior leg press, Upright leg press, Plate-loaded leg press, Selectorized leg press, Other leg press, or any other machine or setup. Future progression remains coach-directed.'},
    {id:'seatedLegCurl',name:'Seated leg curl',prescription:'77 lb displayed on the same exact seated leg-curl machine for 2 × 8',type:'weighted',unit:'lb displayed',sets:2,prescribedReps:[8,8],targetLoad:77,targetLoadVariation:'Seated leg curl',targetRpe:'6–7',variations:['Seated leg curl','Other seated leg-curl machine','Lying leg curl','Standing leg curl'],defaultVariation:'Seated leg curl',variationUnits:{'Seated leg curl':'lb displayed','Other seated leg-curl machine':'lb displayed','Lying leg curl':'lb displayed','Standing leg curl':'lb displayed'},optional:true,coachingNotes:'Use 77 lb displayed only on the same exact seated leg-curl machine for two controlled sets of 8 at RPE 6–7. Keep hips against the pad and control both directions. Hold the exact dose for two completed exposures; do not use forced repetitions or transfer the load to a lying, standing, or different seated machine. Skip rather than make it up if the hamstrings remain sore, energy is below baseline, a hard or long run is next, or this work worsens the next run. Use only the existing notes and pain fields.'},
    {id:'horizontalPress',name:'Dumbbell bench press',prescription:'45 lb per hand for 3 × 8',type:'weighted',unit:'lb per hand',sets:3,targetLoad:45,targetLoadVariation:'Dumbbell bench press',targetRpe:'7–8',variations:['Dumbbell bench press','Chest-press machine','Barbell bench press'],defaultVariation:'Dumbbell bench press',barWeights:{'Barbell bench press':45},coachingNotes:'Use 45 lb per hand on the same dumbbell-bench variation for three controlled sets of 8 at RPE 7–8. Use adequate rest and do not grind, train to failure, or add make-up repetitions. Hold 45 lb per hand for confirmation before any later coach-directed progression. Other equipment has no equivalent transferable load.'},
    {id:'seatedRow',name:'Seated cable row',prescription:'Next smallest comparable increment above 154 lb displayed on the same cable setup (approximately 165 lb displayed if it uses 11-lb increments) for 3 × 8–10',type:'weighted',unit:'lb',sets:3,targetLoad:165,targetLoadVariation:'Seated cable row',targetRpe:'6–8',variations:['Seated cable row','Chest-supported machine row'],defaultVariation:'Seated cable row',coachingNotes:'Use the next smallest increment above 154 lb only on the same confirmed seated cable-row setup. Approximately 165 lb is setup-specific guidance, not a universal target for another cable, pulley, or machine. Hold the new increment for confirmation before any later progression.'},
    {id:'loadedCarry',name:'Farmer carry',prescription:'50 lb per hand for exactly 2 trips of approximately 40 yd',type:'carry',unit:'lb per hand',sets:2,maxTrips:2,targetRpe:'6–7',variations:['Farmer carry','Heavy static hold','Suitcase carry'],defaultVariation:'Farmer carry',coachingNotes:'Use 50 lb per hand for exactly two trips of approximately 40 yd at RPE 6–7. Rest approximately 90–120 seconds between trips, carry tall without rushing, and stop if grip or posture deteriorates. Hold this exact dose for two completed exposures with normal next-day grip, back, leg, and run responses before any later coach-directed change. Do not add trips, distance, or load automatically. Other carry and static-hold variations are not directly prescribed this farmer-carry load or distance.'},
    {id:'plank',name:'Front plank',prescription:'3 × 55 sec',type:'timed',sets:3,targetRpe:'6–8',prescribedTimes:['0:55','0:55','0:55'],coachingNotes:'Maintain a clean position throughout and stop a set rather than extending through lumbar compensation.'}
   ]
  },
  strengthLowerSdc:{
   key:'strengthLowerSdc',
   sessionType:'primary',
   advancesPrimaryRotation:true,
   optional:false,
   label:'Strength 3 — Lower / Full Body and Push Support',
   focus:'Lower and full-body strength with low-fatigue hand-release-push-up support and front-plank work; no routine SDC conditioning.',
   targetDuration:'Approximately 45–60 minutes',
   targetSessionRpe:'6–8',
   warmup:'Approximately 10 progressive minutes: easy cardio, dynamic hip and ankle preparation, then 2–4 Romanian-deadlift warm-up sets.',
   exercises:[
    {id:'romanianDeadlift',name:'Romanian deadlift',prescription:'155 lb total for 2 × 8',type:'weighted',unit:'lb',sets:2,targetLoad:155,targetLoadVariation:'Barbell',targetRpe:'6–8',variations:['Barbell','Dumbbells','Smith machine'],defaultVariation:'Barbell',barWeights:{'Barbell':45,'Smith machine':20},coachingNotes:'Hold 155 lb. Use chalk first and maintain clean hinge technique. If grip threatens hinge position or range of motion, complete set 1 strapless and straps may be used for set 2; record strap use in the exercise notes. Do not use mixed grip, grind, or progress the load yet.'},
    {id:'squatPattern',name:'Goblet squat',prescription:'55 lb for 3 × 10',type:'weighted',unit:'lb',sets:3,targetLoad:55,targetLoadVariation:'Goblet squat',targetRpe:'7–8',variations:['Goblet squat','Front squat','Hack squat','Leg press'],defaultVariation:'Goblet squat',barWeights:{'Front squat':45},coachingNotes:'Hold the goblet-squat load and repetitions rather than adding lower-body volume so running quality remains protected.'},
    {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'2 × 8',type:'body',sets:2,prescribedReps:[8,8],targetRpe:'5–6',coachingNotes:'Use two equal sets of 8 crisp, test-standard repetitions with 90–120 seconds rest. Stop rather than pause in-set, grind, or add repetitions. This is a low-fatigue technique and support exposure; only Strength 1\'s first set progresses continuous event-specific capacity.'},
    {id:'inclinePress',name:'Incline dumbbell press',prescription:'35 lb per hand for 3 × 10',type:'weighted',unit:'lb per hand',sets:3,targetLoad:35,targetLoadVariation:'Incline dumbbell press',targetRpe:'7–8',variations:['Incline dumbbell press','Incline chest-press machine'],defaultVariation:'Incline dumbbell press',coachingNotes:'Confirm all three technically clean sets of 10 at the current load before any later load increase. Use normal rest and stop before grinding or technical failure. Do not add make-up repetitions.'},
    {id:'oneArmRow',name:'One-arm dumbbell row',prescription:'50 lb for 3 × 10 each side',type:'weighted',unit:'lb',sets:3,targetLoad:50,targetLoadVariation:'One-arm dumbbell row',targetRpe:'6–8',variations:['One-arm dumbbell row','One-arm cable row'],defaultVariation:'One-arm dumbbell row',coachingNotes:'Progress repetitions at the confirmed 50 lb load. Keep both sides technically clean and do not increase load yet.'},
    {id:'singleLegStrength',name:'Split squat',prescription:'Body weight for 2 × 12 each leg with a 3-second descent and 1-second pause',type:'weighted',unit:'lb total',sets:2,targetRpe:'5–7',variations:['Body-weight split squat','Light dumbbell split squat','Forward step-up','Lateral step-up'],defaultVariation:'Body-weight split squat',coachingNotes:'Use body weight for two sets of 12 each leg with a deliberate 3-second descent and 1-second pause at the bottom of every repetition. This is a tempo and quality progression only; do not add external load or extra repetitions, and preserve running quality.'},
    {id:'standingCalfRaise',name:'Supported standing calf raise',prescription:'Body weight for 2 × 10 each side',type:'weighted',unit:'lb total',sets:2,prescribedReps:[10,10],targetRpe:'6',variations:['Supported single-leg calf raise','Supported bilateral calf raise','Standing calf-raise machine','Leg-press calf raise'],defaultVariation:'Supported single-leg calf raise',coachingNotes:'Use body weight for two sets of 10 each side at target RPE 6 and never above RPE 7. Use light support only for balance, move through a controlled pain-free range, lower slowly, and do not bounce. Hold this exact dose for two completed Strength 3 exposures before any later coach-directed progression. Skip rather than make it up if energy or illness symptoms are not back to baseline, the week is compressed, the next scheduled run is hard or long, the calves or Achilles are not at baseline, or the AFT is within 7–10 days. Stop for increasing pain above 1/10, focal Achilles or medial-tibial pain, swelling, altered gait, pain with ordinary walking or hopping, next-morning soreness above 2/10 or lasting beyond 24–48 hours, or a degraded next run. Do not add load, repetitions, sets, a second weekly exposure, seated calf raises, tibialis work, or plyometrics without a later coach-directed program version.'},
    {id:'plank',name:'Front plank',prescription:'3 × 55 sec',type:'timed',sets:3,targetRpe:'6–8',prescribedTimes:['0:55','0:55','0:55'],coachingNotes:'Maintain a clean position and stop a set rather than extending through lumbar compensation.'},
    {id:'hammerCurl',name:'Hammer curl',prescription:'30 lb per hand with dumbbells for 3 × 12–15',type:'weighted',unit:'lb per hand',sets:3,adherenceTarget:{kind:'reps',sets:3,minReps:12,maxReps:15},targetLoad:30,targetLoadVariation:'Dumbbell hammer curl',targetRpe:'Sets 1–2 7–8; set 3 8–9',variations:['Dumbbell hammer curl','Rope cable hammer curl'],defaultVariation:'Dumbbell hammer curl',variationUnits:{'Dumbbell hammer curl':'lb per hand','Rope cable hammer curl':'lb total'},group:'armSuperset',optional:true,coachingNotes:'Skip set 3 if set 2 exceeds RPE 8 or technique deteriorates. Use 30 lb per hand only for the dumbbell hammer-curl variation for three sets of 12–15. Keep at least one clean repetition in reserve, cap each set at 15, keep the elbows still, and stop for pain or swinging. Do not convert or transfer this load to the rope-cable variation. Hold this dose for two completed exposures before a later coach-directed review.'},
    {id:'assistedDip',name:'Assisted chest dip',prescription:'77 lb assistance on the same exact assisted-dip machine for 2 × 8',type:'weighted',unit:'lb assistance',sets:2,prescribedReps:[8,8],targetLoad:77,targetLoadVariation:'Assisted chest dip',targetRpe:'6–7',variations:['Assisted chest dip','Other assisted-dip machine'],defaultVariation:'Assisted chest dip',variationUnits:{'Assisted chest dip':'lb assistance','Other assisted-dip machine':'lb assistance'},group:'armSuperset',optional:true,coachingNotes:'Use positive 77 lb assistance only on the same exact assisted-dip machine for two controlled sets of 8 at RPE 6–7. Less assistance makes the exercise harder; this is never negative external weight, added resistance, or body-weight-minus-assistance tonnage. Use a controlled pain-free range with no forced depth, bouncing, grinding, or failure. Skip for shoulder, elbow, chest, or back pain or incomplete recovery from prior pressing. Hold this dose for two completed exposures with normal next-day and next-primary-HRPU performance before any later coach-directed reduction in assistance. Do not add overhead extensions, pressdowns, body-weight dips, weighted dips, or other triceps work.'}
   ]
  },
  recovery:{
   key:'recovery',
   sessionType:'recovery',
   optional:true,
   label:'Recovery Session',
   focus:'Optional low-intensity recovery work that does not advance the active primary rotation.',
   targetSessionRpe:'2–3',
   warmup:'Begin at a very easy pace and stay within a comfortable range of motion.',
   exercises:[
    {id:'recoveryCardio',name:'Easy stationary bike or walk',prescription:'15–20 minutes',type:'cardio',modalities:['Stationary bike','Walk'],targetRpe:'2–3'},
    {id:'recoveryMobility',name:'Gentle mobility',prescription:'Optional · 5–10 minutes',type:'timed',optional:true}
   ]
  },
  skillMicrodose:{
   key:'skillMicrodose',
   sessionType:'skill_microdose',
   optional:true,
   advancesPrimaryRotation:false,
   templateId:'aft-skill-microdose',
   templateName:'AFT Skill Microdose',
   templateVersion:'1.0',
   templateEffectiveDate:'2026-08-06',
   weeklySkillDoseGroupId:'aft_pushup_plank_microdose',
   requiredExerciseIds:['handReleasePushups','frontPlank'],
   frequency:'once_per_monday_sunday_week',
   label:'Optional AFT Skill Microdose',
   focus:'Low-fatigue hand-release push-up and front-plank technique practice that does not advance the primary rotation.',
   targetDuration:'Approximately 10–15 minutes',
   targetSessionRpe:'3–4',
   warmup:'No separate warm-up is required. Begin with comfortable movement and keep every repetition technically clean.',
   coachInstructions:'This is low-fatigue technique practice, not a hard workout. Keep the session at RPE 3–4, stop each push-up set with several good repetitions remaining, and end plank sets before severe shaking or form breakdown. Skip the session if pain is present or soreness is affecting normal movement.',
   exercises:[
    {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'3 × 4',type:'body',sets:3,skippedSessionNotApplicable:true,coachingNotes:'Rest 60–90 seconds. Use technically clean, repeatable repetitions; stop well before failure with approximately 3–4 repetitions in reserve. Do not intentionally exceed the prescription.'},
    {id:'plank',name:'Front plank',prescription:'3 × 20 sec',type:'timed',sets:3,skippedSessionNotApplicable:true,coachingNotes:'Rest 60–90 seconds. Use controlled bracing and stop before severe shaking or form breakdown. Do not intentionally exceed the prescription.'},
    {id:'mobility',name:'Optional gentle mobility',prescription:'Up to 5 minutes · gentle only',type:'timed',optional:true,adherenceNotApplicable:true,coachingNotes:'There is no required mobility prescription.'}
   ]
  },
  hrpuVolumeMicrodose:{
   key:'hrpuVolumeMicrodose',
   sessionType:'skill_microdose',
   optional:true,
   advancesPrimaryRotation:false,
   templateId:'aft-hrpu-volume-microdose',
   templateName:'Optional HRPU Volume Microdose',
   templateVersion:'1.0',
   templateEffectiveDate:'2026-10-28',
   weeklySkillDoseGroupId:'aft_pushup_plank_microdose',
   requiredExerciseIds:['handReleasePushups'],
   frequency:'once_per_monday_sunday_week',
   weeklyFrequency:1,
   label:'Optional HRPU Volume Microdose',
   focus:'Distributed, test-standard, submaximal hand-release-push-up volume across an off-strength day.',
   targetSessionRpe:'3–4',
   hardCapRpe:5,
   warmup:'No warm-up set is prescribed. Begin only when ready for a crisp, test-standard set.',
   coachInstructions:'The required two-minute Strength 1 diagnostic was completed Nov 2. Do not complete this session during the Nov 2–8 diagnostic week. First eligibility is no earlier than the week beginning Nov 9, only after a normal delayed upper-body and systemic response and when every placement and recovery gate below is met. This session remains optional and coach-directed; use it at most once in a Monday–Sunday week for the first two exposures. Enter each set when performed, leaving at least 90 minutes and preferably 2–3 hours between sets. Keep every set at RPE 3–4 and never above 5. Friday after an easy or moderate running assignment is preferred; skip rather than reschedule after a hard or long run, incomplete recovery from Thursday pressing or hand-release push-ups, a compressed week, illness, neurologic rundown, or questionable recovery. Stop if repetitions slow or lose test-standard form, an in-set pause is needed, or wrist, elbow, shoulder, chest, or back discomfort exceeds 1/10, increases, or changes technique. Do not add extra sets or repetitions. The app records evidence only and never unlocks progression. Start at 4 × 5 once weekly. After two separate clean exposures with exercise and session RPE no higher than 4–5, no symptoms or next-day soreness above 2/10 lasting beyond 24 hours, and no decline in the next primary hand-release-push-up or pressing session, a later coach-directed update may change the template to 5 × 5. After two further clean exposures, a later coaching update may change one variable only: 5 × 6 or a second weekly exposure, never both in the same step. A failed gate holds or regresses the coach-authored prescription. Progression is coach-directed only.',
   exercises:[
    {id:'handReleasePushups',name:'Hand-release push-ups',prescription:'4 × 5 across the day',type:'body',sets:4,prescribedReps:[5,5,5,5],targetRpe:'3–4',hardCapRpe:5,skippedSessionNotApplicable:true,coachingNotes:'Enter each set when performed, leaving at least 90 minutes and preferably 2–3 hours between sets. Keep every set test-standard, crisp, continuous, at RPE 3–4, never above RPE 5, and several repetitions from failure. Do not add a warm-up set, final maximal set, make-up repetitions, or other optional push-up work that day.'}
   ]
  }
 }
};

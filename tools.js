// Equipment database. Exercise = [name, muscles, level, sets/reps, "step|step|step", tip]. A number = animated exercise from the main library.
const _x=(...a)=>a;
window.TOOLDB=[
{k:'dumbbell',n:'Dumbbell',e:'🏋️',d:'Fixed or adjustable hand weights',x:[0,1,2,3,4,5,6,7,8,9,10,
_x('Hammer Curl','Biceps, forearms','Beginner','3 x 10-12','Hold the dumbbells at your sides, palms facing each other.|Curl up without moving your elbows.|Lower slowly over 3 seconds.','Keep your wrists straight.'),
_x('Arnold Press','Shoulders, triceps','Intermediate','3 x 8-12','Start with palms facing you at chin height.|Rotate your palms outward as you press overhead.|Reverse the motion to lower.','Use lighter weights than a normal press.'),
_x('Floor Chest Fly','Chest','Beginner','3 x 10-15','Lie on your back, arms straight above your chest with soft elbows.|Open your arms wide until your upper arms touch the floor.|Squeeze your chest to bring the weights together.','Never lock your elbows. Keep the weights light.'),
_x('Reverse Fly','Rear shoulders, upper back','Beginner','3 x 12-15','Hinge forward with a flat back, arms hanging.|Raise your arms out to the sides with soft elbows.|Lower slowly.','Imagine squeezing a pencil between your shoulder blades.'),
_x('Dumbbell Shrug','Upper traps','Beginner','3 x 12-15','Stand tall holding the dumbbells at your sides.|Lift your shoulders straight up toward your ears.|Pause for 1 second and lower.','Do not roll your shoulders.'),
_x('Standing Calf Raise','Calves','Beginner','3 x 15-20','Hold the dumbbells at your sides, feet hip-width apart.|Rise onto your toes as high as you can.|Lower slowly.','Hold a wall for balance.'),
_x('Russian Twist','Obliques, core','Intermediate','3 x 20 total','Sit leaning back slightly, knees bent, one dumbbell at your chest.|Rotate your torso to tap the weight beside each hip.|Keep your chest lifted.','Keep your heels on the floor to start.'),
_x('Step-Up','Quads, glutes','Beginner','3 x 10 / leg','Hold the dumbbells and face a sturdy bench or step.|Step up and drive through that heel to stand tall.|Step down slowly and repeat.','Use a step at knee height or lower.'),
_x('Bulgarian Split Squat','Quads, glutes','Advanced','3 x 8 / leg','Put your rear foot on a bench behind you, dumbbells at your sides.|Lower until the front thigh is parallel to the floor.|Drive up through the front heel.','Practise with bodyweight first to find your balance.')]},
{k:'kettlebell',n:'Kettlebell',e:'🔔',d:'Cast-iron weight with a handle',x:[
_x('Kettlebell Swing','Glutes, hamstrings, core','Intermediate','4 x 12-15','Stand wider than your shoulders, hinge and hike the bell back between your legs.|Snap your hips forward so the bell floats to chest height.|Let it fall back and hinge again.','Power comes from the hips, not the arms. Learn the hip hinge first.'),
_x('Goblet Squat','Quads, glutes','Beginner','3 x 10-12','Hold the bell by the horns at your chest.|Sit down between your knees, chest up.|Drive up through your heels.','Your elbows can touch inside your knees at the bottom.'),
_x('Single-Arm Row','Back, biceps','Beginner','3 x 10 / arm','Hinge forward with one hand on a bench or your knee, bell in the other hand.|Pull the bell to your hip.|Lower with control.','Keep your hips square to the floor.'),
_x('Suitcase Deadlift','Glutes, hamstrings, core','Beginner','3 x 8 / side','Stand with the bell beside one foot.|Hinge down, grab it and stand tall without leaning.|Lower it back down under control.','Keep your shoulders level.'),
_x('Halo','Shoulders, core','Beginner','3 x 8 each way','Hold the bell upside down at chest height.|Circle it around your head, close to your neck.|Switch direction.','Keep your ribs down and move slowly.'),
_x('Turkish Get-Up','Full body, shoulders','Advanced','3 x 3 / side','Lie down holding the bell straight up above your shoulder.|Rise to sitting, then kneeling, then standing, eyes on the bell.|Reverse the steps back to the floor.','Learn it first with no weight, or with a shoe on your fist.')]},
{k:'barbell',n:'Barbell',e:'🏗️',d:'Long bar with plates (use a rack or spotter)',x:[
_x('Back Squat','Quads, glutes','Intermediate','4 x 6-10','Set the bar on your upper back in a rack, feet shoulder-width apart.|Sit down and back until your thighs are parallel.|Stand by driving through your whole foot.','Use safety pins in the rack or a spotter.'),
_x('Deadlift','Back, glutes, hamstrings','Intermediate','3 x 5-8','Bar over mid-foot, hinge down and grip just outside your legs.|Brace your core and push the floor away.|Stand tall, then lower the bar along your legs.','Keep the bar touching your legs and your back flat.'),
_x('Bench Press','Chest, shoulders, triceps','Intermediate','4 x 6-10','Lie on a bench, grip slightly wider than your shoulders.|Lower the bar to mid-chest.|Press it back up in a straight line.','Always use safety arms or a spotter.'),
_x('Overhead Press','Shoulders, triceps','Intermediate','3 x 6-10','Hold the bar at collarbone height, grip just outside your shoulders.|Press straight up, moving your head through.|Lower to the collarbone.','Squeeze your glutes to protect your lower back.'),
_x('Bent-Over Row','Back, biceps','Intermediate','4 x 8-10','Hinge forward with a flat back, bar hanging at your knees.|Pull the bar to your lower ribs.|Lower slowly.','Keep your torso still.'),
_x('Hip Thrust','Glutes','Beginner','3 x 8-12','Rest your upper back on a bench, bar over your hips with padding.|Drive your hips up until your body is flat.|Squeeze, then lower.','Use a pad and keep your chin tucked.')]},
{k:'band',n:'Resistance Band',e:'🎗️',d:'Loop or handled elastic bands',x:[
_x('Banded Squat','Quads, glutes','Beginner','3 x 12-15','Stand on the band and hold the ends at your shoulders.|Squat down and back.|Stand up against the resistance.','Keep your knees in line with your toes.'),
_x('Band Pull-Apart','Rear shoulders, upper back','Beginner','3 x 15','Hold the band at chest height, arms straight.|Pull it apart until it touches your chest.|Return slowly.','Do not shrug your shoulders.'),
_x('Banded Row','Back, biceps','Beginner','3 x 12','Sit with the band looped around your feet.|Pull the handles to your ribs.|Return slowly.','Sit tall through the whole set.'),
_x('Band Chest Press','Chest, triceps','Beginner','3 x 12','Anchor the band behind you at chest height.|Press the handles forward until your arms are straight.|Return slowly.','Use a staggered stance for balance.'),
_x('Banded Biceps Curl','Biceps','Beginner','3 x 12-15','Stand on the band with the handles in your hands.|Curl up to your shoulders.|Lower slowly.','Keep your elbows still.'),
_x('Lateral Band Walk','Glutes, hips','Beginner','3 x 12 steps each way','Put a band around your thighs and sink into a slight squat.|Step sideways, keeping tension on the band.|Return the same way.','Do not let your knees cave in.'),
_x('Face Pull','Rear shoulders, upper back','Beginner','3 x 15','Anchor the band at face height.|Pull it toward your face with your elbows high.|Squeeze, then return slowly.','Keep your wrists straight.')]},
{k:'pullup',n:'Pull-Up Bar',e:'🪜',d:'Doorway or wall-mounted bar',x:[
_x('Pull-Up','Lats, biceps','Advanced','3 x 3-8','Hang with an overhand grip, wider than your shoulders.|Pull your chest toward the bar.|Lower fully under control.','Use a band for help or start with negatives.'),
_x('Chin-Up','Biceps, lats','Intermediate','3 x 3-8','Hang with an underhand grip, shoulder-width apart.|Pull until your chin passes the bar.|Lower slowly.','Start the pull by drawing your shoulders down.'),
_x('Negative Pull-Up','Lats, biceps','Beginner','3 x 4-6','Jump or step up to the top position.|Lower yourself over 5 seconds.|Step back up and repeat.','Builds the strength for a full pull-up.'),
_x('Dead Hang','Grip, shoulders','Beginner','3 x 20-40 sec','Hang with straight arms and active shoulders.|Breathe steadily.|Step down to rest.','Do not shrug up to your ears.'),
_x('Hanging Knee Raise','Abs, hip flexors','Intermediate','3 x 8-12','Hang from the bar.|Lift your knees toward your chest without swinging.|Lower slowly.','Tuck your pelvis to engage your abs.')]},
{k:'medball',n:'Medicine Ball',e:'⚽',d:'Weighted ball for throws and core work',x:[
_x('Ball Slam','Full body, core','Beginner','3 x 10','Raise the ball overhead.|Slam it hard to the floor in front of you.|Pick it up and repeat.','Use a non-bouncing slam ball.'),
_x('Wall Ball','Legs, shoulders','Intermediate','3 x 12','Hold the ball at your chest facing a wall.|Squat, then drive up and throw the ball at a target.|Catch it and go straight into the next squat.','Stand about an arm and a half from the wall.'),
_x('Ball Russian Twist','Obliques','Intermediate','3 x 20 total','Sit leaning back, holding the ball.|Twist the ball from side to side.|Keep your chest lifted.','Lift your feet off the floor to progress.'),
_x('Chest Pass','Chest, triceps','Beginner','3 x 10','Face a wall with the ball at your chest.|Push it forward hard.|Catch it and repeat.','Keep your core braced.'),
_x('Squat to Press','Legs, shoulders','Beginner','3 x 10','Hold the ball at your chest and squat.|Stand and press the ball overhead.|Lower it to your chest.','Move smoothly as one motion.')]},
{k:'rope',n:'Jump Rope',e:'➰',d:'Cardio and coordination',x:[
_x('Basic Bounce','Calves, cardio','Beginner','5 x 1 min','Hold the handles at hip height.|Turn the rope with your wrists and jump low.|Land softly on the balls of your feet.','Jump only 2-3 cm off the floor.'),
_x('Alternate Foot Step','Calves, cardio','Beginner','5 x 1 min','Step over the rope like jogging in place.|Alternate feet on each turn.|Keep a steady rhythm.','Easier on your joints than two-foot hops.'),
_x('High Knees Skip','Legs, cardio','Intermediate','4 x 45 sec','Skip while lifting your knees to hip height.|Keep your elbows by your ribs.|Stay light on your feet.','Slow the rope down if you trip.'),
_x('Boxer Skip','Calves, coordination','Intermediate','4 x 1 min','Shift your weight from foot to foot.|Keep the rope turning steadily.|Stay relaxed.','Good for long rounds.'),
_x('Double Under','Calves, cardio','Advanced','5 x 20 sec','Jump a little higher than normal.|Spin the rope twice per jump.|Land softly.','Master the basic bounce first.')]},
{k:'mat',n:'Exercise Mat (Bodyweight)',e:'🧘',d:'Floor work with no other equipment',x:[
_x('Plank','Core, shoulders','Beginner','3 x 20-45 sec','Put your elbows under your shoulders.|Make a straight line from head to heels.|Hold and breathe.','Squeeze your glutes.'),
_x('Push-Up','Chest, shoulders, triceps','Beginner','3 x 6-15','Place your hands slightly wider than your shoulders.|Lower your chest to the floor with a straight body.|Press back up.','Start from your knees or against a wall if needed.'),
_x('Glute Bridge','Glutes, hamstrings','Beginner','3 x 15','Lie on your back with knees bent.|Lift your hips until shoulders, hips and knees line up.|Lower slowly.','Push through your heels.'),
_x('Dead Bug','Deep core','Beginner','3 x 8 / side','Lie with your arms up and knees at 90 degrees.|Lower the opposite arm and leg slowly.|Return and switch sides.','Keep your lower back pressed down.'),
_x('Bird Dog','Core, glutes, back','Beginner','3 x 8 / side','Start on hands and knees.|Extend the opposite arm and leg.|Hold for 2 seconds.','Keep your hips level.'),
_x('Bicycle Crunch','Abs, obliques','Beginner','3 x 20 total','Lie with your hands behind your head.|Bring one elbow toward the opposite knee.|Pedal slowly.','Do not pull on your neck.'),
_x('Mountain Climber','Core, cardio','Intermediate','4 x 30 sec','Start in a high plank.|Drive your knees to your chest, alternating.|Keep your hips low.','Slow down to keep good form.')]},
{k:'bench',n:'Bench or Sturdy Chair',e:'🪑',d:'Anything stable at knee height',x:[
_x('Step-Up','Quads, glutes','Beginner','3 x 10 / leg','Face a sturdy bench.|Step up with one foot and stand tall.|Step down slowly.','Use something that will not slide or tip.'),
_x('Bench Dip','Triceps, shoulders','Intermediate','3 x 8-12','Place your hands on the edge behind you.|Lower until your elbows reach about 90 degrees.|Press back up.','Keep your back close to the bench and shoulders down.'),
_x('Incline Push-Up','Chest, triceps','Beginner','3 x 8-15','Put your hands on the bench.|Lower your chest toward it with a straight body.|Push away.','Lower the incline over time to make it harder.'),
_x('Bulgarian Split Squat','Quads, glutes','Advanced','3 x 8 / leg','Rest your rear foot on the bench.|Lower the back knee toward the floor.|Drive up through the front heel.','Start with bodyweight.'),
_x('Bench Hip Thrust','Glutes','Beginner','3 x 12','Rest your upper back on the bench, feet flat.|Lift your hips until your body is level.|Lower and repeat.','Keep your ribs down.')]},
{k:'roller',n:'Foam Roller',e:'🧻',d:'Recovery and mobility',x:[
_x('Quad Roll','Quads','Beginner','2 x 30-60 sec','Lie face down with the roller under your thighs.|Roll slowly from hip to just above the knee.|Pause on tender spots.','Breathe slowly and avoid rolling over joints.'),
_x('Upper Back Roll','Upper back','Beginner','2 x 30-60 sec','Lie with the roller under your upper back, arms crossed.|Roll between your shoulder blades and mid-back.|Keep your hips lifted.','Avoid rolling your lower back.'),
_x('Calf Roll','Calves','Beginner','2 x 30-60 sec','Sit with the roller under your calves.|Lift your hips and roll slowly.|Cross one leg over for extra pressure.','Use moderate pressure only.'),
_x('Glute Roll','Glutes','Beginner','2 x 30-60 sec','Sit on the roller and cross one ankle over the opposite knee.|Lean toward the crossed side and roll slowly.|Switch sides.','Stop if you feel sharp pain.')]},
{k:'trx',n:'Suspension Trainer',e:'⛓️',d:'Straps anchored to a door or beam',x:[
_x('Suspended Row','Back, biceps','Beginner','3 x 10-12','Hold the handles and lean back with a straight body.|Pull your chest to your hands.|Lower slowly.','Walk your feet forward to make it easier.'),
_x('Suspended Chest Press','Chest, triceps','Beginner','3 x 10-12','Face away from the anchor and lean forward.|Lower your chest between the handles.|Press up.','Keep your body in a plank line.'),
_x('Suspended Squat','Quads, glutes','Beginner','3 x 12','Hold the handles for support.|Sit back into a squat.|Use your arms for balance only.','Keep tension in the straps.'),
_x('Hamstring Curl','Hamstrings, glutes','Intermediate','3 x 10','Lie on your back with your heels in the straps.|Lift your hips and curl your heels toward you.|Extend slowly.','Keep your hips up.'),
_x('Y Fly','Shoulders, upper back','Intermediate','3 x 10','Lean back with straight arms.|Raise your arms into a Y shape.|Lower slowly.','Stand more upright to make it easier.')]},
{k:'abwheel',n:'Ab Wheel',e:'🛞',d:'Rolling wheel for core strength',x:[
_x('Short-Range Rollout','Core','Beginner','3 x 8','Kneel on a mat and hold the wheel under your shoulders.|Roll forward only halfway.|Return slowly.','The best starting version. Extend a little each week.'),
_x('Kneeling Rollout','Core, shoulders','Intermediate','3 x 6-10','Kneel on a mat with the wheel under your shoulders.|Roll forward as far as you can control.|Roll back using your abs.','Do not let your lower back sag.'),
_x('Side Rollout','Obliques','Advanced','3 x 6 / side','Kneel and roll forward at a slight angle.|Return to the start.|Alternate sides.','Only try this after strong standard rollouts.')]},
{k:'swissball',n:'Stability Ball',e:'🔵',d:'Large inflatable exercise ball',x:[
_x('Ball Crunch','Abs','Beginner','3 x 12-15','Sit on the ball and walk forward until your lower back is supported.|Curl your ribs toward your hips.|Lower slowly.','Avoid pulling on your neck.'),
_x('Ball Hamstring Curl','Hamstrings, glutes','Intermediate','3 x 10','Lie on your back with your heels on the ball and hips up.|Roll the ball toward you.|Extend slowly.','Keep your hips high.'),
_x('Ball Wall Squat','Quads, glutes','Beginner','3 x 12','Place the ball between your back and a wall.|Squat down.|Stand up.','Walk your feet slightly forward.'),
_x('Ball Plank','Core','Intermediate','3 x 20-30 sec','Place your forearms on the ball.|Hold a straight line from head to heels.|Breathe steadily.','Squeeze your glutes.')]},
{k:'household',n:'Household Items',e:'🎒',d:'Backpack, water bottles, towel, chair',x:[
_x('Backpack Squat','Quads, glutes','Beginner','3 x 12-15','Hold a loaded backpack at your chest.|Squat down and stand up.|Keep your chest up.','Pack books or bottles to add weight.'),
_x('Water Bottle Curl','Biceps','Beginner','3 x 15','Hold a full bottle in each hand.|Curl up to your shoulders.|Lower slowly.','Use 1.5 L bottles for more weight.'),
_x('Backpack Row','Back, biceps','Beginner','3 x 12','Hold the backpack by its handle and hinge forward.|Row it to your ribs.|Lower slowly.','Keep a flat back.'),
_x('Towel Slide Lunge','Quads, glutes','Intermediate','3 x 8 / leg','Put your back foot on a towel on a smooth floor.|Slide back into a lunge.|Pull back to standing.','Only use this on a smooth floor.'),
_x('Chair Triceps Dip','Triceps','Beginner','3 x 8-12','Place your hands on a sturdy chair behind you.|Lower, then press up.|Keep the chair steady.','Put the chair against a wall so it cannot slide.')]}
];

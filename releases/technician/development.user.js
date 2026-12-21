// ==UserScript==
// @name         Woody's Shop-Ware Tools — Technician
// @namespace    woodys-automotive.tools
// @version      1.0.4
// @description  Development build. Manage Woody’s Shop-Ware features, updates and workstation preferences.
// @updateURL    https://raw.githubusercontent.com/redman-racer/woodys-shopware-updates/main/releases/technician/development.meta.js
// @downloadURL  https://raw.githubusercontent.com/redman-racer/woodys-shopware-updates/main/releases/technician/development.user.js
// @run-at       document-start
// @match        https://woody-s-automotive.shop-ware.com/*
// @match        https://woody-s-automotive.shop-ware.com/work_orders/*
// @match        https://*.shop-ware.com/work_orders/*
// @match        https://app.shop-ware.com/*
// @match        https://dashboard.bgprod.com/bg/tool/serviceguides*
// @grant        unsafeWindow
// @grant        GM_info
// @grant        GM_getTab
// @grant        GM_saveTab
// @grant        GM_getTabs
// @grant        GM_unregisterMenuCommand
// @grant        GM_deleteValue
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @grant        GM_setClipboard
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_notification
// @grant        GM_registerMenuCommand
// @grant        GM_removeValueChangeListener
// @grant        GM_openInTab
// @connect      raw.githubusercontent.com
// @connect      script.google.com
// @connect      script.googleusercontent.com
// @connect      www.showmethepartsdb3.com
// ==/UserScript==

(()=>{
'use strict';
const BUILD={"channel":"development","version":"1.0.4","root":"https://raw.githubusercontent.com/redman-racer/woodys-shopware-updates/main/","edition":"tech"};
const features=[{"id":"inspection","label":"Inspection Quick Adds","matches":["https://woody-s-automotive.shop-ware.com/*"],"version":"1.1.0","early":false,"top":true},{"id":"due","label":"Due In confirmation","matches":["https://woody-s-automotive.shop-ware.com/*"],"version":"1.2.0","early":true,"top":true},{"id":"titles","label":"Quick insert and resizable titles","matches":["https://woody-s-automotive.shop-ware.com/work_orders/*"],"version":"1.5.0","early":false,"top":false},{"id":"notes","label":"Quick notes and RO note manager","matches":["https://woody-s-automotive.shop-ware.com/*"],"version":"1.9.1","early":false,"top":true},{"id":"colors","label":"Maintenance colors","matches":["https://woody-s-automotive.shop-ware.com/*"],"version":"1.1.1","early":false,"top":false},{"id":"oil","label":"VIN and oil filter lookup","matches":["https://woody-s-automotive.shop-ware.com/work_orders/*"],"version":"1.2.0","early":false,"top":true},{"id":"quick","label":"Recommendation Quick Add","matches":["https://woody-s-automotive.shop-ware.com/work_orders/*"],"version":"1.20.6","early":false,"top":true},{"id":"sections","label":"Expand and collapse RO sections","matches":["https://*.shop-ware.com/work_orders/*"],"version":"1.2.0","early":false,"top":true},{"id":"follow","label":"Front desk follow-ups","matches":["https://app.shop-ware.com/*","https://woody-s-automotive.shop-ware.com/*"],"version":"1.22.1","early":false,"top":true},{"id":"messenger","label":"Woody’s Messenger","matches":["https://app.shop-ware.com/*","https://woody-s-automotive.shop-ware.com/*"],"version":"1.1.1","early":false,"top":true},{"id":"today","label":"Today dashboard","parent":"follow"},{"id":"fluids","label":"BG fluid specifications","matches":["https://woody-s-automotive.shop-ware.com/work_orders/*","https://dashboard.bgprod.com/bg/tool/serviceguides*"],"version":"2.8.7","early":false,"top":true},{"id":"workflow","label":"Workflow and scheduling tools","matches":["https://woody-s-automotive.shop-ware.com/*"],"version":"2.2.0","early":false,"top":true},{"id":"boards","label":"Schedule boards","parent":"workflow"},{"id":"badges","label":"Advisor badges","parent":"workflow"},{"id":"hazard","label":"Road Hazard automation","matches":["https://woody-s-automotive.shop-ware.com/work_orders/*"],"version":"1.0.4","early":false,"top":true},{"id":"tabs","label":"Open repair orders in new tabs","matches":["https://woody-s-automotive.shop-ware.com/*"],"version":"1.0.0","early":false,"top":false},{"id":"counts","label":"RO recommendation counts","matches":["https://woody-s-automotive.shop-ware.com/work_orders/*"],"version":"1.1.0","early":false,"top":true}];
const modules={
inspection:function(WT){

(() => {
  const {cats,tread,pads}={"cats":[{"id":15,"name":"Front tires","heading":"Tires (Front)- Tread Depth, PSI, Size","items":[{"label":"Tread depth","tier":"Immediate","kind":"tread","msg":"","fields":[]},{"label":"Inner / outer wear","tier":"Immediate","kind":"","msg":"The [position] shows [edge] edge wear.","fields":[{"title":"Which tire?","options":["left front tire","right front tire","front pair"]},{"title":"Wear pattern","options":["inner","outer","inner and outer"]}]},{"label":"Due by age","tier":"More","kind":"","msg":"I recommend replacing the front tires based on their age.","fields":[]}]},{"id":21,"name":"Rear tires","heading":"Tires (Rear)- Tread Depth, PSI, Size","items":[{"label":"Tread depth","tier":"Immediate","kind":"tread","msg":"","fields":[]},{"label":"Inner / outer wear","tier":"Immediate","kind":"","msg":"The [position] shows [edge] edge wear.","fields":[{"title":"Which tire?","options":["left rear tire","right rear tire","rear pair"]},{"title":"Wear pattern","options":["inner","outer","inner and outer"]}]},{"label":"Due by age","tier":"More","kind":"","msg":"I recommend replacing the rear tires based on their age.","fields":[]}]},{"id":4,"name":"Tire pressures","heading":"Check Tire Pressures","items":[{"label":"Pressure adjusted","tier":"Immediate","kind":"psi","msg":"","fields":[]},{"label":"Low tire","tier":"More","kind":"","msg":"The [corner] tire is low on air.","fields":[{"title":"Wheel position","options":["left front","right front","left rear","right rear"]}]}]},{"id":17,"name":"Wheels & tires","heading":"Wheels & Tires- Balance Issues, Rim Bent, Wheel Bearing, Rotation Needed","items":[{"label":"Recommend rotation","tier":"Immediate","kind":"","msg":"I recommend rotating the tires.","fields":[]},{"label":"Bent wheel","tier":"Immediate","kind":"","msg":"The [corner] wheel is bent.","fields":[{"title":"Wheel position","options":["left front","right front","left rear","right rear"]}]},{"label":"Missing lug nut","tier":"More","kind":"","msg":"The [corner] wheel is missing [lug].","fields":[{"title":"Wheel position","options":["left front","right front","left rear","right rear"]},{"title":"Missing hardware","options":["a lug nut","multiple lug nuts"]}]},{"label":"Wheel bearing","tier":"More","kind":"","msg":"The [corner] wheel bearing [finding].","fields":[{"title":"Wheel position","options":["left front","right front","left rear","right rear"]},{"title":"Bearing finding","options":["is noisy","has excessive play","is noisy and has excessive play"]}]},{"label":"Balance issue","tier":"More","kind":"","msg":"A wheel balance issue was found.","fields":[]},{"label":"Missing hubcap","tier":"More","kind":"","msg":"The [corner] hubcap is missing.","fields":[{"title":"Wheel position","options":["left front","right front","left rear","right rear"]}]}]},{"id":6,"name":"Alignment","heading":"Alignment","items":[{"label":"Pulls left / right","tier":"Immediate","kind":"","msg":"The vehicle pulls to the [side].","fields":[{"title":"Side","options":["left","right"]}]},{"label":"Wheel off center","tier":"Immediate","kind":"","msg":"The steering wheel is off center when driving straight.","fields":[]},{"label":"Abnormal tire wear","tier":"More","kind":"","msg":"The tires show abnormal wear.","fields":[]}]},{"id":16,"name":"Brake system","heading":"Brake System- Lines, Master Cylinder, Brake Booster","items":[{"label":"Brake fluid leak","tier":"Immediate","kind":"","msg":"A brake fluid leak is present.","fields":[]},{"label":"Fails test strip","tier":"Immediate","kind":"","msg":"The brake fluid failed the test strip check.","fields":[]},{"label":"Pedal feel","tier":"More","kind":"","msg":"[pedal]","fields":[{"title":"What did you feel?","options":["The brake pedal feels abnormal.","The brake pedal pulsates when braking."]}]},{"label":"Brake noise","tier":"More","kind":"","msg":"I heard noise when braking.","fields":[]}]},{"id":18,"name":"Front brakes","heading":"Brake System (Front)- Pad Thickness, Rotors, Warped, Leaks","items":[{"label":"Pad thickness","tier":"Immediate","kind":"pads","msg":"","fields":[]},{"label":"Uneven pad wear","tier":"Immediate","kind":"padwear","msg":"The inner and outer brake pads show uneven wear on the [position].","fields":[{"title":"Which side?","options":["left front wheel","right front wheel","front axle"]}]},{"label":"Rusted rotors","tier":"More","kind":"padwear","msg":"Rust is visible on [rotors].","fields":[{"title":"Which rotor?","options":["the left front rotor","the right front rotor","both front rotors"]}]}]},{"id":19,"name":"Rear brakes","heading":"Brake System (Rear)- Pad Thickness, Shoes, Rotors, Drums, Warped, Leaks","items":[{"label":"Pad thickness","tier":"Immediate","kind":"pads","msg":"","fields":[]},{"label":"Drums not measured","tier":"Immediate","kind":"drums","msg":"Rear drum brakes. Shoe linings were not measured.","fields":[]},{"label":"Uneven pad wear","tier":"Immediate","kind":"padwear","msg":"The inner and outer brake pads show uneven wear on the [position].","fields":[{"title":"Which side?","options":["left rear wheel","right rear wheel","rear axle"]}]},{"label":"Rusted rotors","tier":"More","kind":"padwear","msg":"Rust is visible on [rotors].","fields":[{"title":"Which rotor?","options":["the left rear rotor","the right rear rotor","both rear rotors"]}]}]},{"id":3,"name":"General","heading":"General- Horn, Wipers, Windshield, Bulbs","items":[{"label":"Wipers streak","tier":"Immediate","kind":"","msg":"The windshield wipers leave streaks.","fields":[]},{"label":"Cracked windshield","tier":"Immediate","kind":"","msg":"The windshield is cracked.","fields":[]},{"label":"Light out","tier":"Immediate","kind":"","msg":"The [lamp] is out.","fields":[{"title":"Which light?","options":["left headlight","right headlight","left brake light","right brake light","center brake light","left front turn signal","right front turn signal","left rear turn signal","right rear turn signal","license plate light","left tail light","right tail light","left reverse light","right reverse light"]}]},{"label":"Rear wiper streaks","tier":"More","kind":"","msg":"The rear wiper leaves streaks.","fields":[]},{"label":"Horn inoperative","tier":"More","kind":"","msg":"The horn does not work.","fields":[]}]},{"id":7,"name":"Warning lights","heading":"General/Warning Lights- Check Engine, Brake, Airbag, TPMS, ABS, Oil, Other Lights On?","items":[{"label":"Check engine","tier":"Immediate","kind":"","msg":"The check engine light is on.","fields":[]},{"label":"TPMS","tier":"Immediate","kind":"","msg":"The tire pressure warning light is on.","fields":[]},{"label":"Brake warning","tier":"Immediate","kind":"","msg":"The brake warning light is on.","fields":[]},{"label":"ABS / traction","tier":"More","kind":"","msg":"[warning]","fields":[{"title":"Which lights?","options":["The ABS light is on.","The traction control light is on.","The ABS and traction control lights are on."]}]},{"label":"Airbag","tier":"More","kind":"","msg":"The airbag warning light is on.","fields":[]},{"label":"Oil pressure","tier":"More","kind":"","msg":"The oil pressure warning light is on.","fields":[]},{"label":"Low coolant message","tier":"More","kind":"","msg":"The dash displays a low coolant message.","fields":[]}]},{"id":0,"name":"Body & frame","heading":"Body & Frame- Damaged, Corroded","items":[{"label":"Dents / scratches","tier":"Immediate","kind":"","msg":"I found [damage] on the [place].","fields":[{"title":"Damage","options":["dents","scratches","dents and scratches"]},{"title":"Location","options":["left front","right front","left rear","right rear","front","rear","left side","right side","roof","hood","trunk lid","liftgate"]}]},{"label":"Body damage","tier":"Immediate","kind":"","msg":"There is body damage at the [place].","fields":[{"title":"Location","options":["left front","right front","left rear","right rear","front","rear","left side","right side","roof","hood","trunk lid","liftgate"]}]},{"label":"Hail damage","tier":"More","kind":"","msg":"The body shows hail damage.","fields":[]},{"label":"Chassis rust","tier":"More","kind":"","msg":"Rust is visible on the chassis.","fields":[]}]},{"id":1,"name":"Mileage","heading":"Mileage","items":[{"label":"Odometer inoperative","tier":"Immediate","kind":"","msg":"The odometer does not work.","fields":[]}]},{"id":2,"name":"VIN","heading":"VIN Number","items":[]},{"id":5,"name":"Fluid levels","heading":"Check Fluid Levels- Engine Oil, Coolant, Brake Fluid, Transmission, Power Steering, Washer Fluid","items":[{"label":"Dark brake fluid","tier":"Immediate","kind":"","msg":"The brake fluid looks dark.","fields":[]},{"label":"Fluid low","tier":"Immediate","kind":"","msg":"The [fluid] level is low.","fields":[{"title":"Which fluid?","options":["coolant","engine oil","brake fluid","power steering fluid","transmission fluid","washer fluid"]}]},{"label":"Oil dipstick","tier":"More","kind":"","msg":"The engine oil [oil].","fields":[{"title":"Level check","options":["is below the minimum mark","does not register on the dipstick"]}]}]},{"id":8,"name":"Maintenance due","heading":"Maintenance Due- Air Filter, Spark Plugs, Fuel Filter, Cabin Filter, Fuel Service, Timing Belt, Oil Change","items":[{"label":"Engine filter restricted","tier":"Immediate","kind":"","msg":"The engine air filter is restricted.","fields":[]},{"label":"Cabin filter restricted","tier":"Immediate","kind":"","msg":"The cabin air filter is restricted.","fields":[]},{"label":"Oil change due","tier":"Immediate","kind":"","msg":"An oil change is due.","fields":[]},{"label":"Oil change message","tier":"More","kind":"","msg":"The oil change reminder is on.","fields":[]},{"label":"Age / mileage","tier":"More","kind":"","msg":"I recommend replacing the [service] based on [basis].","fields":[{"title":"Which item?","options":["fuel filter","timing belt"]},{"title":"Reason","options":["age","mileage","age and mileage"]}]}]},{"id":12,"name":"Cooling system","heading":"Cooling System- Radiator, Water Pump, Fan Issue, Head Gasket, Thermostat, Hose, Other","items":[{"label":"Coolant low","tier":"Immediate","kind":"","msg":"The coolant level is low.","fields":[]},{"label":"Fails test strip","tier":"Immediate","kind":"","msg":"The coolant failed the test strip check.","fields":[]},{"label":"Coolant leak","tier":"Immediate","kind":"","msg":"A coolant leak is present.","fields":[]},{"label":"Hoses appear OEM","tier":"More","kind":"","msg":"The coolant hoses appear to be original equipment.","fields":[]},{"label":"Overheats","tier":"More","kind":"","msg":"The engine overheats.","fields":[]}]},{"id":9,"name":"Engine","heading":"Engine- Oil Leak, Misfire, Noise, Rough Running, Mount","items":[{"label":"Engine oil leak","tier":"Immediate","kind":"","msg":"[leak]","fields":[{"title":"Confirmed source","options":["Engine oil leak. Source not confirmed.","Engine oil is leaking from the valve cover.","Engine oil is leaking from the oil pan.","Engine oil is leaking from the timing cover."]}]},{"label":"Possible misfire","tier":"Immediate","kind":"","msg":"A possible engine misfire was noted.","fields":[]},{"label":"Runs rough","tier":"Immediate","kind":"","msg":"The engine runs rough.","fields":[]},{"label":"Engine noise","tier":"More","kind":"","msg":"I heard engine noise.","fields":[]},{"label":"Excessive vibration","tier":"More","kind":"","msg":"The engine vibrates excessively.","fields":[]},{"label":"Worn mounts","tier":"More","kind":"","msg":"The engine mounts show wear.","fields":[]}]},{"id":10,"name":"Charging & electrical","heading":"Charging & Electrical- Battery Condition, Alternator & Belt, Terminals, Starter","items":[{"label":"Battery tests poorly","tier":"Immediate","kind":"","msg":"The battery tested poorly.","fields":[]},{"label":"Low battery charge","tier":"Immediate","kind":"","msg":"The battery has a low state of charge.","fields":[]},{"label":"Drive belt","tier":"Immediate","kind":"","msg":"The drive belt is [belt].","fields":[{"title":"Belt condition","options":["worn","cracked","worn and cracked"]}]},{"label":"Terminal corrosion","tier":"More","kind":"","msg":"The battery terminals are corroded.","fields":[]},{"label":"Hold-down missing","tier":"More","kind":"","msg":"The battery hold-down is missing.","fields":[]}]},{"id":14,"name":"A/C & heat","heading":"A/C & Heat- Vent Temperature, Leaks, A/C Belt, Compressor Engaging, Blower Motor","items":[{"label":"A/C not cooling","tier":"Immediate","kind":"","msg":"The A/C is not cooling.","fields":[]},{"label":"No heat","tier":"Immediate","kind":"","msg":"No heat comes from the vents.","fields":[]},{"label":"Compressor","tier":"More","kind":"","msg":"The A/C compressor does not engage.","fields":[]},{"label":"Blower motor","tier":"More","kind":"","msg":"The blower motor [blower].","fields":[{"title":"Blower finding","options":["makes noise","does not operate"]}]},{"label":"A/C belt","tier":"More","kind":"","msg":"The A/C belt is [belt].","fields":[{"title":"Belt condition","options":["worn","cracked","worn and cracked"]}]}]},{"id":24,"name":"Exhaust","heading":"Exhaust","items":[{"label":"Exhaust leak","tier":"Immediate","kind":"","msg":"The exhaust system has a leak.","fields":[]},{"label":"Hanger","tier":"Immediate","kind":"","msg":"An exhaust hanger is [status].","fields":[{"title":"Hanger condition","options":["broken","missing"]}]},{"label":"Broken manifold bolts","tier":"More","kind":"","msg":"[bolts]","fields":[{"title":"How many?","options":["An exhaust manifold bolt is broken.","Multiple exhaust manifold bolts are broken."]}]},{"label":"Rust / rattle","tier":"More","kind":"","msg":"The exhaust system [finding].","fields":[{"title":"Exhaust finding","options":["shows rust","rattles","shows rust and rattles"]}]},{"label":"Aftermarket","tier":"More","kind":"","msg":"The vehicle has aftermarket exhaust components.","fields":[]}]},{"id":20,"name":"Suspension & steering","heading":"Suspension & Steering Components- Tie Rod Ends, Ball Joints, Control Arms, Bushings, Shocks or Struts, Other- *Notate Upper or Lower-Front or Rear-Driver or Passenger*","items":[{"label":"Ball joint play","tier":"Immediate","kind":"","msg":"There is play in the [corner] [height] ball joint.","fields":[{"title":"Wheel position","options":["left front","right front","left rear","right rear"]},{"title":"Position","options":["upper","lower"]}]},{"label":"Shock / strut leak","tier":"Immediate","kind":"","msg":"The [corner] [part] is leaking.","fields":[{"title":"Wheel position","options":["left front","right front","left rear","right rear"]},{"title":"Component","options":["shock absorber","strut"]}]},{"label":"Control arm bushings","tier":"Immediate","kind":"","msg":"The [corner] [height] control arm bushings [problem].","fields":[{"title":"Wheel position","options":["left front","right front","left rear","right rear"]},{"title":"Position","options":["upper","lower"]},{"title":"Bushing finding","options":["have play","are cracking","have play and are cracking"]}]},{"label":"Tie rod play","tier":"More","kind":"","msg":"There is play in the [corner] [joint] tie rod.","fields":[{"title":"Wheel position","options":["left front","right front","left rear","right rear"]},{"title":"Joint","options":["inner","outer"]}]},{"label":"Torn boots","tier":"More","kind":"","msg":"The [corner] [component] boot is torn.","fields":[{"title":"Wheel position","options":["left front","right front","left rear","right rear"]},{"title":"Which boot?","options":["upper ball joint","lower ball joint","inner tie rod","outer tie rod"]}]},{"label":"Sway bar link bushings","tier":"More","kind":"","msg":"The [corner] sway bar end link bushings are [state].","fields":[{"title":"Wheel position","options":["left front","right front","left rear","right rear"]},{"title":"Condition","options":["cracked","loose","worn","missing"]}]}]},{"id":11,"name":"Power steering","heading":"Power Steering System- Hose Leak, Pump Issue, Rack & Pinion, Other","items":[{"label":"Power steering leak","tier":"Immediate","kind":"","msg":"[source]","fields":[{"title":"Confirmed source","options":["Power steering fluid is leaking from the pump.","Power steering fluid is leaking from a hose.","Power steering fluid is leaking from the rack and pinion.","Power steering fluid is visible. Source not confirmed."]}]},{"label":"Steering noise","tier":"Immediate","kind":"","msg":"I heard noise while steering.","fields":[]},{"label":"Difficult to steer","tier":"More","kind":"","msg":"The vehicle is difficult to steer.","fields":[]}]},{"id":13,"name":"Transmission","heading":"Transmission- Slipping, Not Shifting, Leak, Noise","items":[{"label":"Fluid leak","tier":"Immediate","kind":"","msg":"A transmission fluid leak is present.","fields":[]},{"label":"Slipping","tier":"Immediate","kind":"","msg":"The transmission slips.","fields":[]},{"label":"Shift problem","tier":"More","kind":"","msg":"[shifts]","fields":[{"title":"Shift behavior","options":["Transmission shifts are delayed.","The transmission does not shift."]}]},{"label":"Transmission noise","tier":"More","kind":"","msg":"I heard noise from the transmission area.","fields":[]},{"label":"Poor fluid condition","tier":"More","kind":"","msg":"The transmission fluid appears to be in poor condition.","fields":[]},{"label":"No road test","tier":"More","kind":"","msg":"I could not check shifting on the road because [reason].","fields":[{"title":"Why was the test skipped?","options":["the vehicle would not start","the vehicle could not be driven","the test was limited to the lot","the inspection was limited to the shop"]}]}]},{"id":25,"name":"Driveline & axle","heading":"Driveline & Axle- CV Boot/Shaft, Differential, Transfer Case, U-Joint, Other","items":[{"label":"CV boot","tier":"Immediate","kind":"","msg":"The [corner] [joint] CV boot is [boot].","fields":[{"title":"Wheel position","options":["left front","right front","left rear","right rear"]},{"title":"Joint","options":["inner","outer"]},{"title":"Boot condition","options":["torn","leaking grease","torn and leaking grease"]}]},{"label":"Driveline leak","tier":"Immediate","kind":"","msg":"[source]","fields":[{"title":"Where is the leak?","options":["The left front axle seal is leaking.","The right front axle seal is leaking.","The left rear axle seal is leaking.","The right rear axle seal is leaking.","The front differential is leaking.","The rear differential is leaking.","The transfer case is leaking."]}]},{"label":"Loose U-joint","tier":"More","kind":"","msg":"A driveshaft U-joint has play.","fields":[]},{"label":"Driveline noise","tier":"More","kind":"","msg":"I heard driveline noise.","fields":[]}]},{"id":22,"name":"Ride quality","heading":"Overall Vehicle Ride Quality","items":[{"label":"Ride quality","tier":"Immediate","kind":"","msg":"[ride]","fields":[{"title":"Ride finding","options":["Ride quality is poor.","The ride is bouncy."]}]},{"label":"Strut noise","tier":"Immediate","kind":"","msg":"I heard noise from the [corner] strut.","fields":[{"title":"Wheel position","options":["left front","right front","left rear","right rear"]}]},{"label":"No road test","tier":"More","kind":"","msg":"I did not complete a road test because [reason].","fields":[{"title":"Why was the test skipped?","options":["the vehicle would not start","the vehicle could not be driven","the test was limited to the lot","the inspection was limited to the shop"]}]}]},{"id":23,"name":"Tech recommendations","heading":"Technician Recommendations: (In order of priority) Color Matches Top Priority","items":[{"label":"Priority list","tier":"Immediate","kind":"priority","msg":"[task]","fields":[{"title":"Add in priority order","options":["Front tires","Rear tires","All four tires","Alignment","Front brakes","Rear brakes","Brake diagnosis","Battery","Charging system test","Engine oil leak diagnosis","Cooling system test","Steering repair","Suspension repair","Transmission diagnosis","Check engine light diagnosis","Filter replacement","Fluid service","Oil change","Drive belt replacement","Wiper blades"]}]}]}],"tread":["0–1/32","2/32","3/32","4/32","5/32","6/32","7/32","8/32+"],"pads":["0–1 mm","2 mm","3 mm","4 mm","5 mm","6 mm+"]};
  const normalize=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const byHeading=new Map(cats.map(c=>[normalize(c.heading),c]));
  function describe(k,x){
    if(k==='psi')return x+' psi';
    if(k==='tread')return x==='0–1/32'?'0 to 1/32 in.':x==='8/32+'?'at least 8/32 in.':x+' in.';
    return x==='0–1 mm'?'0 to 1 mm':x==='6 mm+'?'at least 6 mm':x;
  }
  function reading(cat,k,mode,values){
    const [a,b]=values.map(x=>describe(k,x)),axle=[15,18].includes(cat.id)?'Front':'Rear';
    if(k==='psi')return mode?'I adjusted the front tires to '+a+' and the rear tires to '+b+'.':'I adjusted all four tires to '+a+'.';
    const what=k==='tread'?'tread depth':'pad thickness';
    if(mode===2)return axle+' inner pads measure '+a+'. '+axle+' outer pads measure '+b+'.';
    return axle+' '+what+' is '+a+(mode?' on the left and '+b+' on the right.':' on both sides.');
  }
  const images={"cargo-van":"data:image/webp;base64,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","convertible":"data:image/webp;base64,UklGRhJCAABXRUJQVlA4WAoAAAAwAAAADQEAlAEASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBILBwAAA0kBWkbMJ1/21dCREwAVjpZvGHbdkiStm3bHhGpYmt67Lk0um3btm3btm3btnXxvjiX0cMeN6q7qyorMyPO2H+kIjPOiPvhskTEBHi2bUuSJEmSzpG1/Ad85H/qf69ngIAAgIBIPI6ICeD/TysliYRdlvb/1JJur9vbOHHy+M7xE4NBmjgN5eTypb2nL+3v7Y9GeSj/ZyT1Btunbr75ut2tfl+HV/YP94ejcREIWdrb2dk9vr0xKEfDo8vnHnro/OFoFMr/uag7OH3X7TecPpZfOJgURQhlGcoyhNJmWmmadtK0v3vs+M7uiWuu7hzuPfnAmbP7w8L/48gGu9fffOvtV50f5kWYLrGMjDBoar4Raac32Dl9zU03XNd/5MEHH3jicBT+p5D2Nk5dd+OdzwgXh+O8CMEGAZjZAi8mAMtCycbmqTufff2pyRve8NCjl0cTtztl/Z1TN91z7/bh0STP8zwYA8hTK5YFYKF0sHvzW9x5uvfAq888eeFwFNzOst7WiTvf6c5kVBRFCMEAZqZZR2GmBcLqbJ9+i7e8Y2N833PfcHGUh5alTm/j1g9++2w0yYsQwIAAPGNdNQMwYlrdneve4d1OPfFPz98bjYPbkrLe9jt80HNGRVEUpTEz5akIqnPVXR/0lqNX/MXrjsahDaXd/rt99LPGeRGCAZmZMjUWeJbAUrJ9/dt9xLGX/OaZyaRsOUn3bT7zLcchFCVGgJkpU3OBEQYBSNkN7/rp6Qt+5YHcLUbp23/GqbwIAWEAMW1iK2Z27njnT/jvX3i4dFtJ3+srynFeGIQB4Rkx1QwDApPsfvynPe8nzrqVJLd8/fFxntuyjAAzX47F8kq2Pv7T//BXr7h1aOtjPn0UQomxzJLCRFkASne/9F2+97lHLSO55Yeu5KEELExjCnDSuf0bz/zUhVbRvec7hkWwAZkIWusyLUi2P/advvVs2R423+cTRyFgoimvEwg23uprfuClR23h+GfcNAlBprlF/4Zvf9mv7rUCnfy8/SKUmHrLlQi8FgKykx+vX7nSBo5/4YUiYOpuVWLEmgrY+Rj/wUHz7XzW+SKYaFtrAoiTn3L2r0dNt/HxSR4sR2utpas++8X/Pmm29F3fIg8lLVHJ9V/8m69xo930JZNQIjeHtYS1EEqu+9Lv3Wuy7e86DEGY5pSXkBeD7l33/F7eXOkHXSiCTHsUm5/7d28oG+v2z84DJp7C9RFmOjn5Q1/7dFN1vuYw2Ky5vAKZWsuAnN38jr8bGuodriqCtWayvJQ8x0KujUEAcv8z/vpsM3W/YRxM7YWZb1BtFk1OftzPuIn0oUdlCV4zaynLmhdH0fvEl77SDdT7kqKkjtYSWETG6n/aL9qNk77HMLgOFrGX0w984XncNNmnTwLtVNr90N8paNjkmdfkbimQfdYf75UN0/m0SbGEwDESrkNyzfv9VtEsGrxH4SUMipEl14D0g/5h3CzZe4wK5IXWVXjNMIlrwJ29VxWN0vvEIpiGtNZOVu/jfm/SJMmJW4PlGshVyauoo5y840tGTdJ5vzzIxFMmsvKNO28oGqT33oWppVWNjBwXyD70ryfNoe0bQ00wqgKwYqN3efHIjdF5x3GJ61GxRYSfmbypdFP0P7QoqbPAi2EUG7n3oX85piG1eVMoVSOZKBstAnr7+4ZNkZxIAnW2sCIkvMTNe/tlQ/TeJa9XM8rHnvWyvCG2369wvYziB8lH/c2wGXR8J9SsIfXmZ883Q/qcUaANnzp5JjTC9gfm7ajzUX990AjX31AYuf0k73D/k02Q3H5YINOCT548UzbA5ttNCuIucBx67/TCYQNcd29hxy2SMsn73Pdk/PSsS8Fy7Ox9CF99/I127LJbx4GoS4QfABrcdH9O7Ae35KVcDzsDSN5uTZHeeeZIjtzWLTk1NTsikLdbFmA9+7F9Yn+NC9cEsBO+0GK2TidPRO+6ywX1NMBWpC+aa7F5/NHY6fR+cD32GtInyUz3jz0dIpeeHgesOoSAzYV8scDM7Jw8F7vOiSJQ10CWA29sj3TeosnpC3nkeseCawOEK7NmW8jXyOKavVHkuruF6vRo4Jbk1ddcit6goE3vhMO4qZfWx35RNxvGjZ1RbcxmpN+QdWN36qA2oXT3M3s75yJ37DC4JhByH9oPULZzIXKbR0G1wSaA/AGkGweO28aopL7h1G9MukdEXbvDokY/VybpjRy3nXFoT0DSG5dRSwcTPEtuQ+pHLslyM1OmFXXzuKVZMccoftLLZGWFo6YkADJNKGHvArKyjBoyLdoiC44bVoMEvgtIHDu5MUI+UCbuFq3ZqAGwWpMMWLFboc1If4CZSRk3GasiY9422a8pk7iVJFRvU9vzNHuNQUCRRq7oyKoqJwI3nZ9vsZDB0Rv3JKwqQv6SMoAVksjlXdHs0hkWluU8i10PwKipjENlpstR5DzuJjS5kWcgMITDJG4M+ykWuKECOVguh5Hz/lZCKxWuQFbYV9y4spkig1G7WNoILIqDyPnSVodWarQYWAD5MHI66GUzhNtF5cUoclwZdGbUsIET4ZcJjMx4ErvLyXZdVkN+oMoDYnd0dFw1km6wXwCXBrEbH5ykvsa9Sd9nXdqMnPOL19TH+L3ntyNHcbhbG+Pd+Yorg9iVR4NkBeEDxsvtDeVRN3qXdrIVPBvgq94Z9rPY+WBQi0Ag/ClWfpjGjqNuouqkXa8OXEjyDByOkth51E2pcw4CjwFyzjjXeULsD3vZcgE+k2CX2fAQiRACZGgjeyqfxG+cpdYye7s4SgAD7JLM5q7wMk625iOWiyDFrlDKOuYlL8nQ2JxrIUle+ke80YKSxNEj1VICzYUMAxkHbpKmMoGQcYYXgQ6ysCgTIq9cKdYSD4eDA0PAjOlkmIzzkKY0wqLqAJdWE8g9EhuT1Qw8xgg5algW1kI5ClmWRjYiRAgInFoUkpL7EEgOlpGJvQzIi2QIydWmjNu8wQCMh5O9ybEyKFERPZNgKk3AAMxBYINJY2iXnMhLXoQwsKlADk9dRk8YeSHDSKZtcLWBNHjQLnaZzKnZPMBitiOXGLOkRAJIo3lJCNuSdxsDvLSBHIWVNWZGQcVCbDZ22uXInLMLIZCkquQpOXqpy+WCf8RySMh+IWxfjpKxhGSXWQuMlkPGiOhnZQVA/AvIGWOcIwObACT222goEBKzOZBZoVTGTmlZYi13azMYkNgIIQ6WbiR2WoIGkCuwUJLksSN1yfom7xZCiMnAm6EByFScppP4lV7OgNwB2FMBbtuZjCUQYq5BS8iQdEdNhAD/ucV4XloIJDfdStwbYQRYi00rDY5dN4QKhrbBcipwx3JCmI/MC1sgCy8hQxqI/WBcVrUasm4cmIxziwHS1HyZCpM0j5zoTUrkFQXIVtthC7O5A8NYllnQaBFlsYNuUcqsNgEMkOawNeNwiaetBdLOKG6yNkfBrKOxN1x5UBoEknebhefJstEs9SZl1EC9Sck6GtvDZxzEYuZd4NriMgsmvXHcLHUnXpmxP9meo6cDoYF3Bi2yuPqRg2QdsH2P5i6hifkcWSwtDFho8yhELu3na4C0KZ+wu0DI0dUIXBkGolojYGMcu2Qzp/YZTgQCxr2xnAC54/FuUcauU7g+OSCZNWNVWhnb38Npp6D+ZhP9i/WcCTSkwDXBgLWcPDUYR450Iwb9i0kjwLlhAiFPWwDWUshTkxC3pN9bryTzkhhgLCfzOQJCgJR25GVa2FoKWWxOJjHL+sfe+8n1IulfFwOEbOlqE3YTMjT22kVmprUUsq699Q0HY0eq07/1S589KtYMpMBASLYKsdMYGkCu3QpM1br222/73b86HJURygbv8jnbeVEU8ipsLUlIJm3F2JyjEJJn5WpQ/9bPeMcX/+zZSYhM0nu3Lx2FEAxmnY2Qod1gCycGMikNcgbhCgTQve7dP/f+n7pv7Jhkb/31kyKUYFbcvxbmM0ffmTPVC7T57l/w0I88FKKhk1/7ZnkRDGiqVHXkik2QPBmeE44O1saHf/7v/PooEp13/6ajosAys+UVbLQJkFYayDUnzJ4Au0inCHT8a5/1vS8rYnDsK+7MQ8Ay9RQaGcs5uM07zAAJkBYkgThYljrv8LV//tvD+p38xoNQloCpr3TBlg41DLCBxNAOQkbp5tdd/KXLddv+7CuhNLUXMsZ5J93ZDv9DDDDAwX+Al8Nl0ObnXviTg3ql975VHqhYXifAuLU78BKA0IoxadwahHPWGiCAjS/9+1cVtTr22ePCVVlLBT4QgIMTQySmpUEIEODdGuv45/3CxTrpWVtFiSuq1DYFeJkNH7m3idtkp7w2JG85eZVr1Hnzo4IoGgJNYBO575pTyenWEmzf8ZpJjXrPKeZ4SiuyLQGCxLwxaQ8Y7zbylBZI73nduEbd44UMGE0ZnKwAAwKnvjIEwil7zsLIyFMC5KsuT2oUJgOwLAMUo0tPXXWTMKroQTtNuhFiHDIUAuNEP3Z0YqtrCbAAjTNqPHrDXRmACeODp86+6DWdL3wXWVhr9pkSYGDGGf/wc6ff+dnXHeunEkb2mzbrNH7uvScTF/nR04+9+MXDfpJsXoUFWNXZgpfeJyEhEIBxaHj0lf/yQLj7PW49sdFLBAevSuvkV/ze53eHZ1/04kuZAKFewbRcHdjUr1dvUhb7T/3XP57beuf3ujZL/V+nqPXhX/+AEzHXJGZaZoXG39EM8gKguPzwP/zD4UbvaIOa+2jMwkpz0abVm5RT0+HS5SGxTZMJQm5HlrwxDvOinGYTkGnDRsCgyKOW9XNMK7aYHuRF1NJ+YVp1rwhRS5KC9cxnwjcEBh4krE5ZRC1zQF4H8onkrQnhGQID3WQUtb4LjNZAeuLQAAlwYhw+ZcTcbucwaht5LpoxgRDIgd1AErgPrDmddBS1fhG8ojwgV3LLzpww1uUZRlPylEXaG0atGwLIq7B8DDDIG3ssL9OJEc4saCEzbUEyOIxaFsyqM58ygMzRZpshCWe2WnMWlSEdHERtYxxWZjxvyd7wDpsh5Gh5ajoZHMZMG6PSq0J6LG0ThDdH2gZZZmENhjFj48jUPmScG8aBDyVC7JRZUEbdcdR6kwhM50LeAOGErRHIfqMZQNKJW39SItckEEggkI0GNho6ykFTQN4YLbNwkk2itnlUytTUuBqvtYVpawl5jpwMho6Yu6GkvhKAPWDPYNuWl2ch9UYxo1O4RkDysDSXC7uteQY0tXCniJm6k5oZYHM5Nc6bdZuyS4i5FksbpYGY9SdlvcY2Nc6Z5NZWdibLWguBOkUZs06OlwkH4SM5hQ0ksIvNPG8zY3lKZnkRuSRYy9wbB+fgrWZ3eZGZtgB5MZSFqKmkepsKcMqmkqvtky42F16McYIBMpXLpI5aWiwnjeYTyJlr3hxprBsIAQIRImBmy8sBaemYJWG5yQBv9mbOCD1ytQWMaWPaAmQwWiIry5iBqzMmbYfQyDAelECIx+1iATKADFgLWCR2zFSyQqEbvLQwb3yhAVgsKiw8zzIJUUvCKk42PrB/MbYWAJklFTUS4xh8o3Fm4qjJVJ8/5ti4SQFV1b9Oyo8IkeVVOCFmCSVWRcbOcE/mNwxlVmilLiOGzFonP91CTkvHLLHlNRL6NumRmSJmohRrmDf7zb7hRKmk+cNB7sJ4e+BzMpC6jJhkr4Mxtm3vDPMOyMdmJnbEkOU1QBp8a4JNnSoTcamksY3ZPEMWoowZthooZDbkWJnEjlhDJzlzukzEjeSF5EYwrtLIjgqK2dKy/AsAY9LAwM5w1IysGRbT1k+QWBbiTDlmWMy0rKkWHLm5FjIYtQuj5ewkYsKzZJmF809gYS1FqYhhNAOZxe235CZAbqimzz0yVZqoh7QVGJuFq1DMjOQWgG2qtoybE9p21MxKMl8TeFp4SogZXkUmb02OT46NGyFRZcar7bBzrZBETKHMAKMqAHvR8UJnYMcM512ql9gbftDJJuJ2yFTd9uR58z+fypeIoIhRhgytm9lKLmH2UPLakpi7yMTaG8u59HzyWhVJ1CbdGnyiPWZUFUGxs+R1yg3ScUiPGGE1EXkmLHl9Mte+10LgijzqRm2SJbRrF1nUDgdSu2ISt/2NzPI6CX2fwNU5JDHTuIOsdeLi14G1giJqLtKExg0fc+KqjMeKGVc20/UJ8xNOlKnYohwR9YN+tj6AAdLnrdTjuOUdmld6VRm3tZY+4u2OWylZ6/Ib8zET9zxJwag1WKBVmCJuZULV+Xm5JWS2VQ0mejLycv3rqcBXhQEuzcqLWXNiH5RQrfEbA3ctq1INQQpyBQcKfQGQRyDPKaKmQgnNLQGEC3Il803cy0SuJL8uJZAA8s6QWa3jJltyBfZ1VwOEmNdUbwFy5MCq4PslJqUJY8UibnZC4xvhzaMWFkkZMxdJitxQOYLkVJmSqAdn1DPflzlKzlUZ4lY6xVq7QCBXwlNCMMaJdIIMeBK5MkXUNHMB8owkQRogMW9UzUwXkSM1lrVeAmG81TAmjXkLrGpkkONGmQBOvF630oLZGUg8qFJgVTJtYm8BVi0I5zA+UWaVzuOW2AByPaSFxTwkJJyalqsbx00qZWSaOuSaCzLVypSOG8jIxNiOuCarwlRv4m4EVpSezomrTa22EbBikcdk3kgSZ1pWHreyzIhmYscYQzOm8xnAIXKhA8IxSF5pzNsDFiCXkcu7opltcLQFIEdtptVE51tYRD/NcpDjl0t2nMx00h3FrZtbVhTskU+UZUg39qOWZTnRtCfsA5Bl0u1LUdt2LmNF4SfK2c7FqF19UJjmDk9D6YlzjtmNFwtAXi7wB0jHOTu+FyKm2w6DadFWcvLKOGLZDXkAuQKhv4isqw6GEesdDwbTNq3KkE8WlyM26AVaqMUKtXHssYhtZAVqH8IroH/DmXjp2v2Clu3eM19bRsvPuRjcrqzOHWfyaHHjfpDblIU2inG8jg9L06ZlGITcsUpPjEtad7+cEGll2/lqAgn8WwwYxopOpzBGlQ2N/FP0Ny5Gq5vmkODKjMT4W2a7F2LlrnJWK8SfM92+FCs6rGosPRT+lOT4hWilyXr8MZ0c24uWVLYvSEvHalqun/RbOjmxTl3Sri1INg8cq25htytA2jgg1gmlXFngn4SkO4oWMivNP4myPF5Wdclf1UUSr1XbX8TOIyav5jenlcjIk0SOVJGqOvtVeiXTzhNinadJdQh9T/jc8+YwXoU7K/jkJN9lgUfxCmUN7E0f6Txeubvr927D3iWjchSv4Gz98k1IvN/DeJUk6/fjLfAoXoU77coCPJRiFSZ9tSoZKK/IsSqKHmpTyDA5ELEOeU9Wm0JmWERsNEho3RPi7fMnZxnUkuQjxYtzJ9IZrXq/F7HHT2cyIHBb8rATsSdOdWjb5SVFbG+rY7WssBezy/2urOawD3A4T8SPwrbl5sgPYPJIzMb5Fm179ETURjuymibfdTCJ2vCYMGoWe5N1uRez4vypDLAa5dUWcfNjV3eIqZfeYieAL3Zixpkbe1EZ2hGGLWBHhH1F7eypvhayViE914AzJZsyTpSL80T9vE4C8hyVegBslzQa5hmvHT8et8PL17G4/ES4C2zmxfacNTobt9Gla0BeYKXJk9IbbCbA5+DSKG75xZMZkZROsssrn9qMW/nADf1YHN/FCTvEj2/Eza+7eXOGQQ1iLOcRVv5YGjce7Z/ComGNt3r0iCI3PHeTsGoWeBaQb7C48kTsRo/dmgAIXB8gwJOSg605mKccu/GDt3ZF04acLM8wwvcfi135pus3hTVltB5CL3unBRRnerHj0e1dwGINbQT5g2aOzybEfu/CHcwVXonZIORXH5xT9I4euGveqpOfLgNP50R/cvbmVOtBeJK0JL0KGV6zE7/ysVMDImxIC19YvrEbPz++s+MIzQp9gEFy8YTip3O+iggnYGDc54sAS4d7xN/DR54jcP2kKULG4SB5/aX9BmD8prtZsdABlnMQCCFfaT2y0wSTh2/NVgR5QMiXy0D5qs0m8LmtAWgVIb9fhvK1WRNwrrvLWgv9oOnx02qES8NrJa/RDx8e0YhHD9xt1jnwR+0XzTB+2dtrrX63Hz7RDPmbbh00ifSaF200g/fSXasxjNcW92XNwOXxVaIxA19hMbqohhi++m0a5MU+CE0xft67J1br4cETTVG85ll91lGgnyX777aawoeTE+tggJ1n3wCTF2Q05fDi9VqDsR3Xv56Qzrk4VmOM/uN9kjVogMeBPRAe4/uPN0f+9+/fsVb23uQT/Zd9GjM8pWuxYkV+wvjfkuZg9Nq3EFasTg6XrFl+rE+Djv/6oyystQj8ilyDXEYGA9y31STF8+8+YbHikEC+03bYMvP9u1mTeHjmXlkr+t5kXaJCC/P0gzTq+F/fH2GtRBpIHxBCru21sPzcjWbJ//y9TrCOJvGDnf9G2izeu+89qskFjG8ND3lFqWZh8uuflVbRv/9c+E5DSvIpC8zvdGjY8LLybSUvZQb5Pf4ngGEzuWYE8MiL1TSMfuGLMhrULkhMJptd/npG09r/NHindKHMG/uaQE4u3/h8NQ4e/dSX9LVAZo6+NoTcYmsyMPk50cB+7qX3z9DNhyfbjb3h1Wdo5PxHP+NUwq0hfVCItGm393+Shn7NH3ztJo6Q+GYJIE/x6A86TeU/2HjfPp8c3kiM8whr8uq/p7HH3/q5N/3PJ+21IyjOfRsN/tSX//D//cPvM060wJe+UU3G63/l///3X/h1gD1mGR/9Wkaj+y//+6uOJVhVGVAk1tNHf3Sehi9/59JnbAqroqad/M3LafziJ8Ln7gqD5lgLyHWRlxFelRHjv36+mo/xzx9+7kkB1gzLmofAdZBZUyPwlPDh774moQV6/Gsv+urnJAJrqmEta8rlgz+6IVqhx8//yU98vx1E41rMP/yvn+mKtpg/9b1nvvfOgSxA4KaYtsD5A9+wndIiw/Ch73jfz0EWc636WOthYTHTPPJVXVpmfvncsyTmW57SLAujNTFiYaNFjPAcGTH/4IjW6XFPljVlZE1ZU5YRBjRlhEHVWCxqEDMNiAUNYuFRt32EV2/d2GW2xuO0mwhkgcV8Twkj8AwtYbGgEYCnBFiAZRmFySjb0pxw/rn9FvLAd9/9rrftdgT4se/fvPGWG05tdLsZkhEYRJVGcwwIwAKMWNqiLPN8fLT32MMPnnuPT8gEzvcf/q+XbKh9MHnVP758485bbrt2s6sXX3n84ScuZCdPnrrm+Nbm5qDb7aRpJgkwaAEjzxHzDQjPMg4hhHxyuL9/6crelQtPX0mPD9Ls6O02xgdPPvbwqy93RTudnH/VCx85l9563ck8JT8aPnn28SeeOhxNJsnW7vHjO1ubG4PNXtbpZkqyFNJEJCA0JWxDadulyzKEPM/z8XA8Hu5f3r9w6Ure6w26Yqbk+34jeerSYJDQaj268uirH9oTcz2Z5HlxeOHc0xf2Lh+NJ5PSdjfpDvpZ2t0adOl0szQBS4QQysnR0GE0noxGk1CaJO1kWSqxtNH+f12kJatcYHEXoZjkZciHxWj/IISjK8Pc+XgSAqg0yUzNTxLN93JgkJHbkKncgEFgDMgsaIwAMdfIIFO9wfxP0Mw1y5oKzf+1DFZQOCDwIwAAkLEAnQEqDgGVAT51NpZIpKKiISN0HECQDolnbr5vDgB1M7TBM6X6O/lPyM4WiYY5jf19AG2e8wH7H+kP6xvQN/r39r6z70DP2H9Nz2SP3W/Z32c///nV3+U9I3T7w184X0vQ2zP9ruIPnV/wPEHgOvx+XvoHe6P4DzTfw/Of7QewJ5kf9nybvrP/G9g3+Vf4//x/533j/9Hy2fXHsJfzf/B9ZH93PY1/Xf/7mZdnvczbIMPVVCBk0LHHjiViYGj9DMSxOSBulwuvWyDovWVW1pQO7PV5tnbcX0lHBRxEbu/pEisj4bMOicUIVEUZ+QX0UM3Rxt9goqgDoZUJ7WMamfvb4oM+Pn209BX3vJU0MlX/Q9gsNdTm6YDx2EGzZMEu0aWxm6zsEjj7a38fM21dHauixrF6vzG+RuGpLHqwKKzSihQ/uwy/k9Z3EkLU9NMrFj3tvecEgNWu7hc8+5ZqRVTPs14g7Z+uLrdPhDMqxRVoS1c3T1uELA79qu2pnDuz2hR1S5ystk96rlS1pvOtZzLzqLe2leTdj79YzrLB+FpKxAMa5AsxX/c0Z6/HoEKOB98ZpKwsAl0a92ZnP+DeFMBIj15yt2dZAKdC1I2zd7u4ZHfQWTdGA2xkt7+cZ9k8Yw3LXYUIU0tvbSgZ12dmq5BRvs5QAk9Caa3vNLVat7aj56f7DHUjOvPSdZUjLVwl/uEVYrRZ5AY+zliVwTDugT4hu4a5uS8h55GaHC1jSKU+zukSesMoeHRFHMH6w8rw+jbFYO7evC7BmP0KuKeE2WX/GAuTYd1aXYJyZSHh17dSzqWdpBCgSL9nYvYBSkAEYBZtFGnox4jY5bBF6Fp8zvKTRfG5dXIq/4jOwXRLFJ+4h+9iivpp8TQ4z66Nfb0+spZkqpJ41RKpdE81PXPNyGGP/TIH3EL7BuLOG9XT3KsTpmxXzlukYClTwQtyAiMprUlKdnr5mEGhqiwjpXvPybtYhsshXRgdjeKnO00hPTtXZpp+5Go1zhrvm53ZeXS4mwiQ2B99uaAyNmSD2HQLLaOlHXam9ga8R4TrAzUnu42Ac2PGixL0nmw2deEHTgi5Q1/FlL41JhOEAhMJpPC4cWXOHZE95xJ2/TRuJOANCy/mah6Mh0ammbfWXaEX86PD2M4BQM0M0pCNkg53ebEe6GZRIA9rANfbpjQnIoS2IPvizQVPL48LYGk9dpkGtC4vW+uq/LHLAej+SD3CfY5TE0ymKVkz5plm4qRFnkFzCmgQxFZu0rSviqBmppGcE8dMoViPKANXDOdiKjA+TBIlXOC+a2bohb+LHBabDrGqMM0pmw/tcdmlAvRrDwbOR/r+jUUflUs6cQUSs0n/+Q494LY++zhx7IL4ex0uCHUNeXDOESQIpL1qTqpakTFxDHcMtFvIFf282vFPi+6+h3tUe8Hj1/x9PH0ZSpidwQWEIqP3Gr4XQcocjGRCdEy3TRACDAzhcvFPZWsn+Z4AoIZ2s2CSxrqVdXQwSK6Fualjr3Eoxq3jDoCrgEnUKXjDYaW9Zz9dV/urZYZbDdC+IaUkXFDV8UenF763674n3RlmQlgAw115MNej6TlTLc7lZ/P4ly+ruEsBfu71SGxdm34jmA7Z5t/TzNd1g7wqXzDJiIDBf2lYM/lWZVmmzHY+tdClpqDLUqUa7XqxlnQ4gaqb7bNyCe7P1Lda42MouHRCOj25AP8Jq+61f2M0Ft0BXaD1gDOzSviLf0vl2CiZvkayHFq1hLAfWXC87K/vb8Zc4iL4KKXT3YJZRsTv4VT8QYYAO43+bQRTL8rqpjPd0QdfbtgZDFaDv4vnl4kGBPYI/XpZs0sTe1URml6tUgXiHE1HKnAw1BYY1IYA3cf1Rpq64ILx+TXn6IQUTQ6XA/OoOT6dHnW7WAD+9OBILlZZ89gIIv0pgblHot8kpWZUgGVcrW7CxuqQ2a8abpqYpSu6eS09V9dQqjZYqB733Z/46COHfIe4KkyVmLWvGBLQjui+JHtc0Pn0T44tCKrN/xHffyvzCPuA2UL2ItoLQTMwNrol7q6wgCx6/EjawG6zq9bq/44rfwpID5Vcx0bzHkxEl7eZff7h0Ux8UUjAC4cpuT+vwwU72xBvnY3f+mnTXzwFVLH5L++UBd397VT+044tfjpOZui7H5Ppi4OQLA8RifKhu+ndce+8PQEtt7+UvjI5xvx8awzlMkf78tlgP5iTXhad89eRsRIcAZnxDW6JqRD9OfHFwnvfK8k0/M1R5VXASjlBgPltwmYF8L+PPMFcGLo49mc6sEITsKv5/uxSXoZ1t7EXGtEBYnL7KMdXnxsiAHGsEXUCBcKK/2Pd7SAXxytzWeYUJI8+U72QS2hziJYP21BFP4Q4406g6tCD9+znuTXeebWaLSYsffalnbzZsmqfCxqz7M/yiT2DjCVtGPZdGInzUrdfwGW07r6C1P271+ib2I3olPOzueIcwsAsUYlsAmzZk9lsOf6PelwbD87/VGSufm3njPvEjgwAvRC7YiDAmgQArhLVzsNWGCW0DtAr/ltdJtCTm38dQOS4ug81WMGSbN4TVMyE2LWkTtgBXjO/aLkbc2Ellbt63YY26gzjVegu1bHp/x3Wd9GJlaT0SqCdaBfptVT3NGbT7iWsUSIg+OJf6cadvz+9mNHKGDLUBwoKAgnKa7sY642BMKybDVgsJfnHFwZ/rjfI1B1V5SvqwnMX7RKxeAVKPwtgW8aIrbTk3Gz6Lc/z/2+5ObXGBg4hwgdujodi5gzk1DAGf4u8nPX6NvuTj9NfOzYZ9WihcifkR6aQ9NiqKOm79WdiL2GDSkovufzwr1te3VLBvJqppYuzyFJNVdLED0rp9f5NWesI0A1eHWRuMIBCf16yW9rq3KxDC6v6DP7KMRj8fzAGYHZJm4O0XKmyRRXbS+CnNfeWhACaDlPnM493tTgZY38P4r0c3ach6uU4H9HVyt2lrLbFYDICRKhgEtDtRr41OrT+tPRRl1LcK/kvmYUbPswQ30fq5q2KKytQLh7nldyaaGrbf6etfv5QLvtSYxt+wiA9vFjm02hc9Ka3MnhJSZf1LUG8el9PIcAo6q5wifSFqYd6f9rXnGO9MAOJ5d4MgEvJs+2FGmAbscYm1x7nL6QFrMWLvx+MyneCSSS3k7Vx2Qjic2Lyowxb76Cw37Mjm9+yrgx6nRSKcmXFJwSxM9nN2uOUi19L6OkCwq4wtirpXFHTd62/RpE9v/dfvzwRpoLbbR/OGeccFuqPhabKnls8vBeI2iolRVJIPhhZH+w8GeA84oWbOUyITEDfM+sDTXhKEJjj4ENVhnrnmFxerxkM77JcPMWA3uS2i45GWbo25AkbxpnYlLaXyo+TLfckOtKHeLiHIJwkdBrKoZFEk6PETTUY692nxRY8jkmhX5cXAMCEYSRDcUX3XOnCWuaRpHuCeong6wGJIIxJqM85ifdyrgLBHcq2Q9xQnG+ug3Ham3FraVjh+h/95C+phd7eQV0EsjV4G3IFpP30NEr8HATJd/skp2LZC63pf3aYWYimErQLkqTHukjxsOO8/2pRcnyGzB8vox8IkRFw6PuPJqcLt4jWDYCi16lzpHTc0llAewKkhUxeaiOiu0ZgGJACfJHvvb5qrJIxDjMrAgcRB8kqKBsXQC4XmGbZ90PDqE6UQT/Dd5OxOfggZbqBTvu+uORPawvQrYX+c5mLMY4vHH1zMNFW5z1OwI5CW60+oztvilWa+tUkFgp3Xx/4yJibtKJryfqWT7P/HKfczGezmq46RG9q6Bz5GjhTYjohjpwMM5/JGOD0OKpkLc5w3XxZ7p0tFzFUpOC5FZRQEMhK/l6bvLQ386I9KzTnsgvarRTvbxzFUonyvYIi7cL8uwg/QtdEE0w2FXs1D3CRMKvB6C1OgHNmbnuTztQk11HfZcD752urBzNRXmumnKhwTJj8LfmybjlKjapuRvuCyFydpnFVOaSfkN3t8kYOYI4z/DLEhCzTt9m9gL3ulcw2SSoj7tGLwx0QmkxnNq5sdw9t3T6/hb4MygRSFaQxsOah8QpdndSB+M4jTJTKKP2zknti2LGy5Ugcw6C1LY5ONXGR3oWEsDyZRlSMi2RfQ6ieQwXS++S99owtwe4qpEHHvmp08tsivQuR+qr4xQNE0FznE4gcwvpgPTOZJOaPNurV/iCI2GpLZ4LnNrNwKUqHDy0sGmSDOpRLICXdxp/wqh1Hft5c9t+5ntFyBdj9TMoGwxeGXOZST6qowMT0XHcBDX+bVAVqU01jf6sHiQx5NmJ+189l634NdQNFiEepqT2TnPbfikGYTkS3Xs4In0ZMdZ211eYV4cM/yklsp1kqxIoZM2JRxu1vocEj4MW49nZ2Uvmx++tP4xNFB6zZT4mSdN6Uz1JdJnT8UGx4kyzT4KhFe+eMpdL/OjD3qPSsn8tH5ZlvSX1/oa+8JnY8UZ95DhUfwuBshqXoE6OG6vMbpq9b0gLkfBNDBkCcu4Bnq6anmy6ZHB2HUZxcUqSU2W1a25JoPP8bNXc1yBdmkeSRHwIjEanW8qLPYJ1x4AMAP7hxnmcNrDA9xmmZOr6E1xV8DWm2robR9djRo00n1vzVi9ZKfcEqVc2iAz4Lt4fD9wwg54ezHUWksoHXw4Nre8hxI7cccGNvQp2i7FH0jBWHuHen4jvylKHJTi4HjbQnUqr4CeiAgdBIUGG7xKlnf2egDM/0553KSktTm8nKNDWqI5T2+t9CXEMXxqKDpSgLfL+ImrBW735666/I/B+OWTW0QI9bmgd5HFF+O4eG1hRLr8sEpUrTVmjXvO0pWuODMf/Wo0x0sBFUIOLtPjT+klidOAE0q6RxnRUSzw3qRegnetfksENNkfHBc1zDgdrb/WX9ukaIdtFPic8MfAQ81eKAOqU2w2WL7ZUsPejWJEcfb5VnRFeANM7KmWoAiX1kAIhZlXecdPf/Fneko0mdWj2Bfdyq/6Y4v7Vbp5EkfJ+Hych6sfbNiJUBXL1HzPxtYPPrPwN+QSKe/4doEf80/FKSsmtzOTHgIoVmbOWfjeyA9qPCdL0aMDgycxTvnm5tN5fTjY85C/93sOzssO4xwxIX2UQYrrEbr0EHMCM1qGdvtApGeBXOeu07ejZ0aertBBJexdP36O14/u1+q500/prHV0g7xxFLnmYmQxAz6vL8ATNjzcMJzOgE7LInU+ihq271dyL9YSfG75Y/ILlZyXBkBZZpBcEws5aS5sfpRna0Gz8gqfKH6NJq6ViygoGSHxFpFKOJ8G7+rPNspjPr1Zerpi8Okt5qu7KH/lvfyrH7W2Mlz61BgC26uDHK+sLBJBdM6LVQ+NAlSByCK9e3QcPYTwKnnTffMcB6iJD2bH37AL6T7kn621SfUyyW/lpFnb8maRzEqK9LdtyeU59kILcSZy1JVZBl9DnfDKvXuChZeZKdN2SIOVR59R3dqGwvDMQz9GzC9+hJxHmUNvNzlHhrk1SqkOgs5StWG65vu+m0tPvc6SfeOOGHw1wq33Sfg6WZ+Yr1PO7kEMrGwEp6c8r9cnD2IvFyGhVZthVXFzdH6VT7XUuJDvm/A9QFfju9YF+A44pQKqWCyKPtqIHiwlcWxdPe2CX77EN1ZTDJ56zW3vwvZxFSqQHP/ZXdnjw0SwbSCrr0QeZe5HH5wcPDH8VkNts7sz8lnzgPBbYojMcwBk+BJ6jXU5bKj0b3DUnLmLalxs1aB+6rzjd2KVu8IlstY6TyDVG7YmTJ7QDBgYsG8kKs9jKeE3Fu5hrhmPFzKXAb1J1YbRFOwpGPCYbwDRwMZ2+7vcVp52eyctW0RxDnetQ8JrGFFFoNGI8anD7XO8v7APdqSOORPe55H02MZ3WN9GUscrK+4xrqJiIGNX0WjQr5zmKWR1OnmzVGSHkZXzWaa/YsndmE2uIxwP1/HvW62hOvhERKmrAEi7WVj0Q0CxBMuqIzBOw4SdlQNoEeHQAowKekiv/fnU6sPtvuTrN/AXr1l7fVMjiPvngtRGYwUGpQ/YsLykB/hXGMSzwP1TKnQahDVxTnTxRTW8FBncGMyASYbFqxIGqiHEndQWfbvLKd3Uv0gAD479zDdZKLmdBT5fXx4qRn+o1LU2uMwWBkdwgjATQiKEwkFUXOm2OGGullgtS9HwyNCCsN1SdEUsPVQf4cXCmvoZ0WVoNegrzX4bWomtWfBXkbSeRhhaq/ZyayAAY5d/03+zP36FuW781MVn+IEuBCT4Qr5RXj1Sh6/vpATIOzS4+sfv2pvuXWEsR1K6itBK9YkEJt2c87vJ15UZFGTI/YtKLQnGT4bmVvIc8hvdQ20eGtnWmYn99HRPfUFPa+WImO0bSVACPEsCoI5S45m7h2yBdIDBXiG9gTSi9mvjwHW28J1WzeyN8tj9dg5AIqClQPpCW12NdQJSP9hZHHFsXBhi4G5AP0NJrQZEDwd2pnRC0QE56i/6tA9KoWOJe74BNwTSEkGhJ+wFWM7c3XI5gTb7NDc7+aJhpKKC3zDxRcdyOwNuuEX5QWuxhKY2f9sxhOh8TyWJXNZYYmADpqMPhnNGF5vT7GxVExkeZ2MIsRIIoIxmyOWT8VwoAvH00Hh3Ov7s8rc297z3jcf8ZdRLWs2NkxP4jk2Pgg9GqvPLoD76zZEcqhgs+ca49ldXw+rJU4/KYfNGa2x0SOCleCwN0YpQsRwb1EqHyGE2l6C3cbDrd1ASK3I4EVW4k0kpC+9nSOH0qKrQ63E8o7xixE394whKpn+feGP/S7YbCGEQ9IupN8FUjXnMYVtUzeTD2cGYGlbrPtSQmpSDtEX2FawGiv6A0WWITKl4uw0ybTNgd3uX/ekbVep/WtAFdSzolrAFXu8iaJt2Q3KUcoaVhnCS6E1ty73PQq8xTJn9r2LrHzvX4i+fye0ynQT/0PcWDzXexDbXQ9pQXnTzCFjeRjxS+fY6odT7tDsCdWDlOr7e9QC6xi+ZFOtxEd9o5vBXBQQn+B++ivXk/9s/JGXyUTwc8aDyVvICUIxZ7201XIZIARVfJIUv5Hb1l2B8wvbU9Re/C01xTPDJUURToXP0Wu1b9EHiYJ5jQqNFs81/IAGXcThWA9gyOTsQmmMUBj8g+8zfMwwrg7IJzcGeHbR7Hucx9fsAwMzLUKKR6uxm7Xi8eb3unHLgq5Lz6p4OKDH5mu/06p+jpsvzxr+4UxFlauDxd6o2FwtDB8aTkSvF7CNMmdELQcfPepHeowMNJyeojLXpv97NEgEbNirHG8PFmFIAXCF53Bi3WNeqdUDACp65Gdv3Z8C6rV95L/Ue4hJkbxpi7T9khL/cSS4jKFjw1JfoWOQVWngR0UBLdbhHmUP3xKksyyAuFzHL51tPzHFckX/hZtW9VUG8cyT4IBAMoA4tiuNsPcZDAztegI08Xll3zW8sjAjXK9sjiFVN6VIJtePgTHNXj1Wqz6LPtmYRD5j99MQlM5ZLeVNI+GTIm11qkXVTLqQylfug1gUPMjFbr1jXKfFJ6AjbUIsgCJz3vecQKdPdEth2F4YKRNAgHNKHCXf/gbVrWalJVHNvsNzejnXaWXdgrMf10pMXZiX7NudbjhzK9Z++y6rUU8qlJybbEb7uLypmm4Kf2MjbyJrIPUkZ4lhgWKyf2Ws7EpFGv9Uc/DgLpXAquR/7k3WbS+RzjA5IygXfu1QAmB5j/oUTPEN9rVLyhKka8S1zRsbY1gvBS3VticVYUBIqn9NwjxfQ/vkb6POOOzBjPWviJT+SApV3vumw+9FTS+mEoBOjUTZPjY5vCvrwXgXZjPD1Ux0vT5YH6VTSd6DSyIr9iJ1mcUdPV5Zt375Qbcq7yl+gZNZQbJiRTxcHNlrl1l6X8lKkk3+jsDut/YMX/2crho2Y5KbNDV0S46RzbZmTNB0nE29rMH5hjG+xrLdissp72Rb9uCbDgu0wob6n0akhbV50MhSqmirkKgxxlkxUwpHFZ7nHgTwImC8YoKpLVbAq2VDNvGJKLbta0YOPlxCR40/2H7hN3sNH+sBXaE/3+CwPcHPJqkQEs93ltSDpA+psNd2bau3AbKmzN4CBN8xm0uxxbnTUQMLOEDsXifhR7xdmv+IiHbzlnoBnbrIaWJW3f/F8cLvGyF1JR0MAuQuiNUo/JtFK5rXL/6tvahXMuEgWUNtMptLh5uLGHyQA7cYcBvw6A10WbwNBkhCW4ilVU8el+HFo4rIgqxmUkARrv8QMDXsAxmkTRC3qgU806tigz61c8q0GwywX/HOAMiSQXezuS7nkQNmxztZyvHZEJziYEz1tPNRCQRWPY2eZKcQzFjLG5FRbnRiwSQhSH6pDlkd+c3dGFryjNaDSA4u3xpCkyUz9BooRhdxte0VjDJ8JNUQVjNIjP/Iu3XDUnUSxeOyUc2Zl0qD7bUTFq45uEi/UYL9JtZfjZbYnSGpuM/D0FLp8AZCAmhCF+cKr/vEvDz1D0r/vSnG++tmpzfHTZPjiYAek03lEgwhPCH1ck44uPGvJ521gsvOy61gzSf8lUgyemNcY3hY+m8zHnliDlYDhDxd6WvqpgDVa15+EXhuekoaOvv2e8GvO3eTRo3ikhgMrmo5nhxGaXOR6MsEQQNIn3U8/9deFmE36CiZPSmGkSRGc95nK/R9NCmho44RLF1Ok0JRUz6f4a5hGmSUqpQfpSRb3xP/P2AQ6wFRh8hwrrnBwR4wt1W2BLFpXP//u3+sVAnpEWmsz2lBZH8AYXeXuHTLEzftrfQNyCsepukJy3O0l2WMGO8B56Idi5gAk3zPS5TGG1ig1ABKpLPBQuAYgl2HXDDXkqFAmQH0JkehRiknGOldI4LR66/06z1FrMppDqEdzrPm+TPA0wxIlBQRMaPzsa9qI5ZpjaPGHgGnVBduLXH2m5Rmb4t9PEOwRRTTn+grdUqnz2BWpk60bWA1iCXWZbax9LFeqdN3M6xkBCVtwANSYSA+Gq5nFpNhF73wdxc5KFXCFDHcqwuh7+l38eytkdpP//vWvqtsQtfu/RN+7rNqLtNK0vGVY8BNALwXJDL1akfyLF3eBRLC+MkQ7o462zo7M1lwsvEA4xWV126ezxZM/nlmyNQwcjug/7EYWbI05nOzZ3dtnGRww3qUXmrYihqnvgEd/bAd2l0U6uW9pgSea2rfeyv3gb8OQsOuhCp/BBQbwn+mghQsXiDngE7oDBW4WTrNu03ITEze35lD+o2cyPQsPGtu7DV3350NXkaXKdiug2LISWjZPaPS5gNrryK303ZnnuwXyT7S3Pa/7aLmoLhTKFoDvND51Vh3mOcyE30g0Sih4lizhBKromkhh3ukbSAiypP5MAU+agPbY1OPgYZkIROkifUoUtV17vLL0fp6wtX4wtS5xGPYevE34iDhnyI5AV3NprHWRvTgU9XmN5ETgdVrujJYlPiI6Y9fZHeXFani0X1jbElatSdEWRFBfrqfWEsweNUczvouMLdw5BWXXkti9O5h9oDWW+NiyXK4DzTj0+vteI6ywqY74ab67YmnimhqMNyz18HoWsRvCPaZgoHCsbjkpdyXH20tdfXM48ImzFp8YubjK6+DjKfpssFgcZe39amM9/+zqQv3EnkTtj4wXlvGwvTS3xmVOL2xLTzMudMo1vahmqS+JLM1okpKbzjfpUNhH05DyziVHBlcrKm1O+k3hXojRvkkIpVQw8edWoDr+/6ZDH6KzpFDmb+w2LTVwWvv3TZ63fAdf7Koj3gDMCKGnitTAAZxjir9EIqvBe4GQ5deV6+zIAEUqWz2O+h4JLMrGyMKjX42du1QTzzZbYEoX7CoAq6j5sbdY7DoivMCgsp0r91ALVyVFH6BUb6dWuxYJ6n5+92NvhJ111qf1Nxu3EeWG0iRie/f4sXMdZMPZEB3nJKQDodIvSdrszK1JUVruWcHybYFMc674VFcblB+mtquoFrM/cuoGL+XDch9FxFXPTAXgkVTUb0GyYaeH9Ecb31DdLzT/ZEVuIvBWortxFS4HoyFAWAj8SuNActNTjID59EDjkwH5LW0P4z3x8Y4+l+kQRrp6MWTUVNbFy8Uxsnm9q//I7Levix75ThiBnkZwBhieYNfJUi3KSjTu6YAF2knYLJieE88gEBoJ3tIbQqBfyz/f6L/FcyFFLJjxLgKA1FOW3vhywW/gBLTbylbwXV+Q/J3zMyEgCHBb2G6unIC/H8Y2xaY4zDX/tqZbc1RTLxBK0T4GZ0DaZI/YLTUhgS0F+MzrhENCQOmQHKVHmyh5wdIi3bMZRfIFPWuBTJre7zUQisx1Xj6mXfW72yhoPRr4PySKTM2mb5RvL2TCXQAjqmnYkCJ484rP2umu2gqAHTghs199hwbgELN9K8NW6yyEu5ZvqIXvUCGCSCfNIMrXXXf5odIHsVkObNkPFDJs8dkA/y5zEJjfx/MDGNhdCHyB4eynY1PkGXBGUOix9zlIQdxnQAAK/eVAF7+mECimEVmfUDI6EcjShoatlnSslqhJAIZcdbsMqEfxhUcJcvkPLT5ob3eEffkhQsbJMCvGkNDTRsNsDYViYMcBRVMEM9TxMY2lFub38GPnw1AtPTWwa7RAtJi//YZR2S/Oc0wRPjOlQTjLdfJWOxq9vukziMf2/KHYeXLaDVbPaGEM1cW93asMLTYSi2Mv6tNPWt7vf6PyIvS4oYTXGnw0x4C22lSm6CL8tO8poydyySDnIAvX+sbEaSdeelQbVtnwl+rkEQM4qzr5QCn6sxxzl4Z4cqUjJirRipsUfNQdHzXe47eBaYdrff2RQ6eJhkDShhTK3vmFT52NuzCid4LxSarxW/yvvrYwrOrTbBSys2TDWwfn2jwo5SQS3sj6wV8Vf5BuQnYfNQYMuLQEoPCwpV7osHSWSgZjCtJjZRPLZLWeXeWI4dqyhrQOOLgYWumD9KkXWOPi0aKXwA6iHCRl+JUCmvdJcuL0mNm4CMaenrmo5pfVuymeD9NqJrULYn80X4O6aF+QLDfdEE3h4WaB75l4xhX3bmfpP6Kt2eiuHVWgxd07PdsKOGI3g8mTMcjCP1x1OAmvr864IAHB1re0g8IqD6h76B9rDN1SJ8NV7JvopQeJP8jY+CPbOvyrnrdgwKlRqHkSWeK4yf9II6yQcZxbVpgq/Vn+3D84HVpz+2GL+q64ogWvoXHI9JfxOG/L2N39guCKsSgPQWXjvGh0r31HjyaOqLMFs2EubLZMzBsXV9sd7oZtDBfpoQLNg5Q3mfgc+qIwJ7q/dKZ4RQjB9T+l5pfTdLIJGLGdmmIH7jAPDi6/Pna29XZbFRemqjMyvZMYcW/IUk55Y3Jl58+Lc6INXfunUX74Ht79skL6d/t3EXqALMBWM77trnmuSYQn/ivSTv2y68raGybsmadPTiRkuUCFKQkHJ/nvB3CE5SefJiB02EynnXOWX43ESWguh28yInrbVLrOGh/Sjoo9RvQfArDha2/hXVduH4uJFTSEcGO2iT8BsXV2EZET1/sIzBtupMd1PybwtK3BvHcm/KEtwTvkpcuieWSrjKvIiaQhUCWt+ZSwKTuQoK4iyy2sxmQW8dpZ1K/87sJwfMQOeKeH9l49m4aNabr/fAZ8NN2k0Mfj/MLqQxEkXK/vn8aN0tUbQWcPozIvYgGTvElWusztY9eRfXBjl2c4x18yL56BrIY/P3lWS/0eQ59Il+SL14962VOLrjQ7xMRFTlinTOwZAHJJu6TNUCXJCFSWn+fJDffNmhYeb+bI8IVBx5M8O33zfQA0BNO1miwgtKA4QpML9qX/7epYf6r8/aBLH5P9DpQy4cnbOcD64zr8nwOL9CcXSOeOP2ZSCOl+s/GsQjeSQbQthha1VKqoWmgrbHuprNzoTOr+l1DS9pqLl9ufnm1jJ4j10kbOoXZS93ulVv4thw+tTGYXsIatk5wnisnK3lUVtNHSbRu8kvb1+kFq5Y1Z40QvSYua6EesfCviUg+vor/s5LYJjG22nLxFp3fVD/9c1PIYd+7Bq76AWHOjISbuTCaoNm1Tbnn25rl6Im7JFjohAwxe6Z5n9/uGsZYWWVEJf2BczHhgVbY2gF1Zmgi/HyxVMAKLx7KUvakc9UabEZ8fyv+NKA6UrVnzDoCNrD8PrMq7+aqF6gmhJkhbqWigUabn9EAm2SGbA2YICHQ6kr2UiJnsgVwCJm3mlzTElFxqCgLemKIj07zq/7LNT0b5FDjS1rJS/ohE18TY4rqilSXlBsRjPKU1FPsZV2fHWeqhgl+3IswSodo9iaPaIYAhbN10LEPH+A8NgAAAAAAAA=","coupe":"data:image/webp;base64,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","crossover":"data:image/webp;base64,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","hatchback":"data:image/webp;base64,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","lamps":"data:image/webp;base64,UklGRjiKAABXRUJQVlA4WAoAAAAgAAAA7QIA7QIASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggSogAANCzAp0BKu4C7gI+dTaWSSSipSqi8/uRUA6JaW6W4F7Pw8V3/3mqwv8X3j49SbPIu5/6PTr/wYuX9ZntjTMtmJ/v/I7Ov+29Hf1b8t3Cs++FC+rDz9R4ea5QLqD69pwfKu5q/6P3X/ML/deqX9L/8P3BP1F/Xf1uP1V92vmI/ZP91vei9IX+G9QT+qf7LrOf2y9gDy5f29+HP+0f9r9zvZ9//+rwfKfKl81+7XiX6R/p3097338Pnn+J/0fNT7sf2f8X7Yv8/wv/Y/5v0Gvdv/C4MW5voKd8/+v/jPXK/D82P4T/Pf9/3Av11/6HsZ/4vHN+3f9X9x/gD/lf9u/6n+G/Ob6lv9H/9f778zPgh+x/7n9t/gj/ZL05v//7of2///fuvfsp/+iuZf6RtuZ7dMm6jbcz26ZN1G25nt0ybqNtzPbpk3Ubbme3TJuo23M9umTdRtuZ7dMm6jbcz26R/5qv3hBmvNTO5dGoe7Ot1Le/rWZEv3iXXDq2Lht4Gk3vsKNH6RtuZ7dMm6jbcz26ZN1G25nsSNQJyr7382GCJpo7CDa+bbqLnD/W1IdYnddPZp1wrMoxWI0UI+5rXTJuozehAMvNWRIiAHjUnEYAwUO1Lo1qNaLWp55OOVqiGvH2DGfFR4WxfVnMrvjTVLpPyyEMG25ntvXVOIDRy0uGY8OtjV4tRH6UDVUzss9DM7A9s0rZAuHYP2F61Iz9vJ2b1MZFAG8oS4NtvpLORhBCDbZu4mb8FQ8nh2irfs4Gn05mTrSjK9ySNNI4Px2qtpiDZ+U3Dm/TmMGF1OXzfUIDY1XlAc5nt0robOB4r7I+/aOkh4VAJxhOsPIbmC3vRo4zbKB8jw1y6JK3zT0CawkjgO6jbbPA+rAKtktGxj2KkY8cTqrUH32zY++GJO73HmIQSNSXaj4M5Y5BwD3bHraMgTVED/BJo3MmFKrDi1epGhNH5qKJYQFIy3B0XjW+sqx8Nx/E4imkveP3FSikwr5308C7DtekPSktnAsbL+VTVMDXajehCg5e047N9neOD0rNBCqmm2aJ9dYHpug1rXOY0wf0JRbVlYqQ1pDuDbcvDAU/2uu6LY5E3j0h/FuVWG+5dPbQ7bbJ4WET1zSRZ+KWQTRKLj45LM5Rhhl66rb0QIjyyzHnowth9vxBI92+HSUCW9t8ixXMAQwLoIqupcFkkcZ5e6CyrnD13cJVpIOUn/mYJ2ris3Re6fCnrcvXBX3GRkhRtMb5LuzaIAuYAzM8G4JVkRIhLuhKFNZ2o5eiQCiXydyeqhuLx46E6Tex0NbFaChlroSyPZc27+6fx8sBdWM0ibst/dZNHwDxDizfXwqMjQiFyv9wFSBYhAfzIVF1pkp42tG/8uVD5wwww0A97zHVcaHq0CyIArpXMKkANPN5kC4IEC+j9FWCcTnMHHbgr9i0hzG7BEdGig57B5PMyEm4Rlht05OyuOs/IwJYarf16yCgPrmptlgnWymXsWcRPlUM5DKx2weWb01B9ZZP7YPfgc4eV6E+TjO85sT/gCerQBPEd0+L+ZEK+5n8caP3alaPrd8fj/WeEZyfGW4ueLFGzpOdJBEeAeE2OFZICwSOT10oz0bmyZc4ZeiDdGnWza/CGupfptpTbRWJk5/BHJ6qexZT9qS7g+K5XUO/unvnqxcfE+BOkTYW+RYJcTEfxfQ1uXKkTLa5xtjUsOS57NywA6HTaj/1mxUTAWY/Bbmzx4ECROZqPl8G4/htnbTlzwi+TLu7vE5yrvqhbQK/+28rWTJwgpjqrQn77sTYJ/eQsYwNggQ/PU+/8RJIK+niSLTmBUwN/Sq9gr+eoCnO+DPaGLzDOqgVv502Kld5d8pyq/W4EM4mpKIv3W9HSs7myO/ZwD8v7Xda4Dp3BC1ZEkPfQRkV/NKRYprpGZ8j/7j3N6XBtMdyHczMPTdyrlFAByk+og71Ouxn9bRWagg5ULxScp30f+V6+pkiEe/+qcWCbnRSIFn3cLpVdvLePTZDJ11lmeWBUfWLpg+r2+5VK9F/O06oEhBZ+7/SmFW+LcwGWPInJQbICDy0HlwUbRL+o+SIO2ZBsLQ94Rkv1OTN+F8KUwYUkRRTViA9dc9LSpNRrXyzM1gMS/rBrNY4qKaqRsA9QKg4TXjtkgtQ3BCW78ZDlydw8oDsCaYdXzr1/4V/kXymca8El7Q3oQUcaLXrF1XA/pPLTuLAe96LrP9juKorApp3TwbWvr+FW7QFd0AA0I7lxn/PXDznQ57Ts1uo/7jhD6x4M9GFYB/ZilDG1sh+c1H/3sCS0lKaI4YiUcwS5asQq5464LREqCcvgFMpO0XiT2G/TSMeF8oGNaiwtlW+ks5i+QVY35aKn888IMEK+xk8ZcfmcgN13gY6W65+I5+ElKFX9IIrVa3MRLIMIR0eLcb2WlN7FOJBBuii4jT3Y2WZ6ELFWGzOzJ+o3knWwzSyNIRNz/LwPWaMoFcGuQCftdamru3MScfltEXZZMCqdqcj0odlj+3B4IKXR/zsXtb0iZOVVLYKXMzQVmqCdWTSVo4s8bOe/rrXChvJHu6rftYWooXVCOylxrw6C7WDZLpZF9LkbDSLr8KdB3ClC46Jqf6OO7vRFq8cOb5KthC8I7QzRUwlsMZD6YYBoT0EJVLUogruBPCYZMMf1BiI2h5cThVNuLHebC2/76qtb+xA6qwSymqdq9QAqVpEG3KES8CMAHo5gQNb8TAP0IlTNhy74GPBCvSJzUbDJ12Icpqvv/ap7yyR2ez61YF0Y+L/7OdmqPECvzvELn/2TLbGHUkS5OQNChmWUsjgVUFZqyB/mlHv7yDR8Vr2BnKhQD7ujRjzKeqQNzV+lNsUbt+m8uk/GYyjbIExsbgujAsBJO3P7riGMeJPPXqbmum/u7VzIDMzVEL0W9wxC7j/pgf6E29xf9vKQNqkddCjAjNW8qHMmNU/fY9+Rpr/9Ixo4Ex8CBAuLq3lnsL09mvp3DpOiGBUs8BjTbo8TiLLYBoJLkkmMQBJeh179eVOtHEXUAIMjjNF2h7H/v7GIOI50HJqACMQ69cB5CEVMTB2ni0hsyOFlG8QGcRbbLK4kvb9Lht05FKd+WbI/IHy4X7qpGd+n6q7GUJsq8GPLe7UVASvNd6VVUy3JKCtEeEWMcUbJhtwcIP6CLwJN7WE3dXEpd2kvRa5rFE96G1ueQY+TvE0r4Cdd+3YnasKA6lMbStWB+FplFFWIaw41pb6pN1ABJUUrs1HFMk4zfqWFJ9Syuuzm4J8XTIw4l3fyIsSGP6GDUboAplV3iB25Z7l3fLTyZTce6t3vd9CgzjPqgMInBI+g75CHmeCKrRGUe/Tp4m0oHFBxIGIqcSzs78epHMnsiVMPfoNw9ezlxEb3fC/5GFBjFoT3Kf30xuKmiIO9VzG86hi8cJGWnv/uBZJ0YJds4c6L4zmuwo20JRbdU4XLW4/q7qMM4IjGE/Y1wCGQZz5G5Dxv1jZ0kQ9JnoKLDKXpQwk68NPh0A2wSjMfyZsE3vSnmvabocOwGvt4KkUy8icFcpGlpcXzGn2FFlAFRhUJt+Zm21hoQxPVdWO2NsYtLDDdTgPk1l81fH/mGWXYYQcMlr7tt2R+kHDOCFIOQ+l/cfqowjxBD9jRKIv+Xl3up6CJXXCfj0u6TlvDJmWLUtBk4Lowg9C8v+krBrqoBm5UlZA0hN3Q6ZPSpvUyDimGs3PqoAKSsePiAv9ZV6YJAy0g0WwlOJvLVti9Fj52l2cs7tsrY4Q7nsQN3kvIThcG6q4m+q9Hr00joHKzipTE70Hw4ODylL2KKt+HI28G8Nyi8CMC/tHJA3APjSE/2diJ5hZurfq02R3RsnDQBDcD7YbgMOJ+G0bbGeKwcxgglpIKOQFMqko7w7OdFKeOpt+Ol0pDuqZmOecd6LMIP4New5PU95PghvG3M9umTdRtuZ7dMm6jcdxvhJfcBwHiYmNLUt5VvhRWRJr02SHlUV1h1S9EIN44BEOjN0ybqNtzPbpk3Ubbme3TIeX1h+6DHCmN+Nrl+B6qWDRMj9itDVeUyRZlSngIfTGb1A8FvnV0+AR3jbmJjA55FVB/i0KQVmaP1yb7sh2NokTfgcuDbcUVdYmc1aOFoIk4oi84qOKiPRm8HvhrIiHC1MLMhgXeUSYUdlslZerDJOGGaffd/bqESsymKl8r/YH43HHLnhB3xpVzKmfoYbBDqf3wdUcB7ClJHoGuysiVJjRc8NRIvBlCT5+uNuZzp9tNCXsRXPyLMZZrmO4yRrHTWztwroP0OR5U5MItHeIHE5rEpq6l8T6yqMmQuO7/ZI6JNgy2WNM6Nx99gABapsl2E8TpwFG/9FNj+GmUEz2FCQJUbtRY6lsqDEbZTw8kqI7xrhhdNGNsg5wpr7ApAfGTCzkQ3viKs11smManxqjjbfSRvYgUf4PyTLbR6GJotP40EUxjCw+SVFYUP00LCJZ68jj37B8Fp3WwPoob5XjupJ2mw/eDb/zZB4OqAo7LY+qAcaUd8b05NcWPKqpeljPV011Biv4fvkiOeIntSpB60M4WTyeu7TAy6ZMdydJXmNWsL8bLURwSLjpFZ8oHq6gXTos1Zi5do3lRyyzCwflhK/mfPL0cs4VG8BsAAXFZM7ipn6PrmCIgAsmVz76SUbzBP39k4EbxA7SEHkfj2+GROc6s5QOAQNd2/iEqW/D2eV1fczdCoPhTKjXwBFeg25+RvttO5f3r0NzH9akVxT3xHTmXVUSgc8UW3f9Veyt7kudW1+cxcRV9juyVPr6eI/49b+Xj92Wn9w7y/J6YT43N76+gHs1ACaDdZgLzks1ocLPIbqr2/ZM2atH5yzJuXEa8YNa4RW/MdwC/qvGetnhKjj64OAzQMaDV7EguIuuAevkzxRn9qF8EpmrpMQTjG7U1d7mGkdznX01fBKD3sYmAjqWF5Sd7jMDpijjh4x8CBngjKYAKozg/iaftjo1PE95GWoxYak3qAJ2X/qRbkA9sC/3RcyTtqiF8HnqPfH7FcyXodimfNqO1qcugSYDrHePlHvwqt2ELAzlpnvSE1ofeKZVO83eTYHwlCGPlacFSLOuBop2ib+jcHzLr1Sm3acEIzZCwlfd9RW9iVzLVLs33xj/280LbcKt/lQ6AHsvol3nUyd1koxdx7Kf4LjyAFFAA4nL/WZGt+t97urodwoEjwaTFm7UkeZKwrU5DO2f5IWrX+tY61Q7LK6i5hMkb+0M+YuESm5Jb3SzYOZNPxn1ey+vfEJ4LA7nRKsiZ64KYOk7i9nz6ClAd6+05/4kXiX8kHqE2mE/5UPO4uq3u+ynuUcNESY2bgY3+kHnbKsMsCnXcCFIy6ao3t50NmbJkH5/CHL4gzpD9yNUbxo05rYRpAYoaZCytrL8sA4+j68NZU3Ghzbjn92f6SnDWppyIRfBEBUVzD7b8xgD3cHUPj884TS/2YXK2bvLy2IYk2yUJlPylZmKLMWvJn2mCXhrsjqPVij9IVRf1eujfH+VFIiaaP2jJ0oM30kZcMx7PpA0rubHoSaf4AUxe7Xl9f5e5UejWGGV2csMcLwYWJpCc5w0zGCHnMU/n5+/1dc6hRP4BmWdlceHeA6224/PVDgGm5erRFbzSUlSAsOFnFOnK8wuKM/ZTJ74DBUhu7JLmpym/kXXVn3+/xhXW0Lii+k26jtI/EC0rz51FEa/NTlXvEq6dGV2qVL0puWZA+LpCNGV7xDB/iMqBYgsv6fWs4cJYdHJxdq9U97sY7R7pRe4MtrovVi3AEfDUfSeWUp2658Qr4gtpNFdUs+MGO9WcJMmsSD2UQMS8UHLt4SiKUCw+JwCP+YhAFW8kJ44ec+R8LEGP+JTWmOAyaPNn2E4FroCOme0bR6X5TpJnbMQQ0Rh4MtoBt853BTBmRzrIfrhyZLF2Rh9OCBcjrIeyOQzz0ToY4yavuuXVQpcf9O4PM8EZqXyNkpdBkSYdkCoHCf1PP4rnwejhqVR3KS0vj/o/QQm5leKFwGzVtnHn+7mTXcNG4pZV7/017JDFVo942bNyCa0bsx0SDORUmcw944FIL9VDeNlE1QQG/N2kaBNHiUh6SwE10HYTs5hdn6ldK2Yw+dkCn1WsDPRkvJRWTBxfVBkbNU2fS49Jacv/SpvF8Tc/UiEfOEWCmztdw//WUEkQjimpjUZBoBzzh2LQVviwKM/1EszV+2zpRB/Ijz20TyX4HNz0IJOy3aEYxWfNbE032Y6JSrnr/hKDcIr9taT6qnaK0Kee/yslyfLJOXc0cSa4vqEF1UeZzXHQDMcglCJdYvstb0gJFxctcUFYjiPnUpCluMhLDWqv+juJo6Hvs3Y9fkJPkiF+apuUQSvAxlt3MHJzXRmeq3FeMY/vzw2O9XDbUhoJ5Yr1WmXSjg33syJOPldGh27NMvbnyYrcfXxMylLCE111hl+gtY22qjGBX/iGQHMYiCRnCNGO0NjRTRL3BFtZ7P30/ScOwHvFrUxr+L8ybGRSoHXYczB5Rbg/KulXcjSnvPrRN69M9IDypKA/BSe0EPX4+qKMfbmFlFPUTmTwEKD/wL9of6k2BC4ASrZxW/Xmjy3KA/glCGDfFdczKB6k8VXv3f2HqKseJzmSVIdklOHyTPvivo4uKRdUygGaN60qQyZAZbULL8/ehnmM62YjiQCu7DoBa4kh6remFIn6O0oNyNCCG37a9+cxbxBsXUMUMJS71p4PcudgcIZR0wnKHRqS0/0gH4mTkUR1CuGA0JGIctTi7qimSYdzFNq7vkGVUBkxsAbNoPHsVTX6lq9BOYVgPoD4IPqFUe8bX8F2iXDFR5eXNz0beEK3IO91Hg1/DOYcIlKEVk36IbDcD1oLaxVRK67kv0cfJ0/f+DmcPMlbE+KMOxCnLqVYDltGNqIecCvyAOhA89NSgYPMZwQ9aLq4LdPxg5Ru7J1Gcf0af/hjxJ7QGE6y44nOFl/qRYx6nByJq0f9/Evn1aXJ/HzOWt6+oORrBXFvY3T+uYlXHbu02i/UN83BnZFn/ZINY4pRiaLIViO/a9xi8jT1SbgiMApLXAt9DClmnm/R2msHdKcuUIYvJuDICljDhTUdlrlObBuRBPEPyyWino42w2gStmXJs10718otC+sQDJsPB8S5glaEJaK8mClDL3RDjlsMShGz4pOk63Obet7ASgsy6AZjiyftPGtq7ZQKDw3iuguymFLsH0Bc9ZrG+ngCa5yHIVXuZUOwrO2fCqSMacQ/N5dPnhn1LzYeuPgLpb32+qByzyF63gUdjqM3w1+fIjEFbgS3nNbefftSSB02DsFudu7HROq7v8OVX+EpLXg7PTYRcUd6Z+jiPPtXT6H/r+zZ9sJkeDiudUuRnM9umTdSGG3wMJxjijvG3M9umTdRtuZ7dMm6jLAAP7+o3AAAAAAAAAAAAAAAAAAABPq1KtQAp9KVNyvWzoUdXsLYOmem2RTC5D2k25yumQ1A1KHor8P5Y0ZfvWwAR8Kw4QBZDkja4yetWz7e5EBZVRiRVa5F7vaEc45N0KYxBOGESVVZEedPMmXVBvOVLra8pvmOKuHBUtT2WUjQOR1w2XqZS03leZOD39J4/z9C6iHU04P6Vx+Vo87V4qTlyfZnn7f1eDEhhQ4HNR8/pJ39sKaS0/umoVParV91hf9gM96Mew8gJIHvsgo973V8cea/lO2eUI3Loj5CQlu0JHPgwKWMzQ23qVoehK9fskA1F6f4i3mnqK0BUxfznW6CDx9psZCfSpTvbE8md9f5+0gbiNgyTrpCkyFw9+Q8ZJwFIiPFed4bh0CxXYRO2andJIldYr5smBdI4X491NhyA+nNcm7vX/pXPLLIAAAAAALjnOh9UWO2weih2ypUKCFh7XYpHHG4xWHU3X8X5p6nsY3hRQT+gnBoq2E40hX18bJq7W6ftOJXocv9d+5XXc5l2PwqtkyEIUp9Y0wQfHJJNOre5kdzbAPLNlGuu4VXRhttweS41RxQq9bqfvaObzxSqWcTnXm9esI7tTkXRPKV26ZUWeuWnx2kF4gvagJ9TvR+2D+g1GLp1RTCLEaguqkPXTa4Nl8TMnANORcR99LlA1NjEtrbpaXO3ns03HBbKFPv/3a7TcNfu4uWBhmYjnfS21I7KI1alMM7kLZtDgahg/MyjB3nlRYZBGrxdDVjTpu9zfSBOXgA2dZJBFyZwk/Ab8CCA6MJPGVXEHga81Jrjej06u2impi4cYs8Z6jvP5L2GeBwkPmxFDjACymc5BjX4DEOJWdIkBHfyHlu0Io7tQKqFP60Vkk7Y/CfhooTY07XBDjI7BUNJkOXGUah4Pml93GFpfuvi9GkoDwRQ4E2DEe6hj4NC8nD5kay1R8GgJiclqb7pNW20gAUn/61J2+JjWgHe0g0/sJR6aL5cQXHyXTGK4c23lxSBxPLaMb27kREbREi7QD1rjERGvNCq3Xf0C6acQW9F2gGeLeQEO/vH3h6I3SFwCj86ZS1BYxHLaMbLQX0HhXzdjF8F90tGsbnA9bf+Sk4K3/+ZajdO2UDWdl77sE+GUuiZ+c4agazDVwvLhPemy16/n5KeFmaz7Een0P7KA1PyQMVXXBTVrv6+kAaVPLY5JB7TKHH+pRayUGiZPNBqOxGIpc93FoKrylRrZ+b8lIyQH6BrF4n0hqBEhawhyroiXvhLKBkvcvpAhrI+5e0YjQcTM/j3Qcz9XJf0zyrSUYxtvKeXHRjCZIMggNb3U6Q6+g98iHh55Iek/Bm2q7WquaGJJf/1+5OYH0/pZGqbZWe0JEkjiy5jGmTOdCuIGX5xa9V/4nM374SsR//un5oKZcnZloxAS3PR5CWAw7RoXMMJuOGk9ZJmchOllkyfx43bbjotHqUQi/DV9ooR6kAgUDMpenXWfrf6yRBKur7PQeyHOH7miXL7q/i4FUFwsJYXgXvOZtprOrW91Ayz5NVlv1oyVMdwgPOQjpHsHcjNiktoM0o/LbFyi7xhO8H2m4dK6cbhcGq7s+GWPHnNvIgBGIX6+Yh7s8vKskLQn1yh9Yk/QdcDL9j2iWIvuCPUxvfhnxxcGcI9xcaEBJHlHPClZc/bKYKV+mPLzNQM7WaxaEzgc9Q4Qj3fom7YgzqPTZN5f8sMU9d0zJrvhppRQhA9esF8AAGoLpzqMriwZOMzBmEyHrzGHSNoh0Ucq99uSOWwdb7l8GYyRQpX/a5WNaWZdz0OkZVkUJzhXJoTHPHrZhAh3UD3oaD2q5mWWvSq5PKmZn/tTtxWK8VjBsZ7NOBfZpQ1fSXZB8ziqbyCHcXG1xL0zdPsj1DFOUYspOz1YU1hBazf1GyUNk7z6AHloaONpwgJWEEwHC5otLxIKYi/D32SRPdkCiXF3EkNlcPuVth0RPbA53bAdYhPLZ8LY13Y2a1CWMJ6NPB/9V+nAMbIg+rB4JgBsKvRJTVhmNKEATgHjNnj3k4XCtSgiaNld/AOoPE4DMWnt9vUfy17Esu47ajMrlGR5vcc8EXnX+aat2LHja7BNmFvd8pjr1yOi3ErkSDf5ur2HibLMWqFvSsKiXHgmpiHjyX+LbECyID+BOQASnYaHKNn1v6YDGzEAl1BC2ztkqwzPFh9Dl1O9xa16jp5jFRq/Orx2tPh1KnpziFE3vrL0ncq5lKRuB/GuxX+Rdm4JXutOEmeo0ZZdCqFGa7mR5nHVqjjnqsmO8spr0o/nzS0XUf3qBPErjVGJwnegxBU3lgFNLLO2/O3Y5nfuB01i9E1+GDkeWj26Cj3+t691qPsjHiY0VBUxO3evfKSHODU17KSEr9MH4t27n0kPHq/njNowBnMKKGjsRwf5rinhoycPiBog9lxKYtxAPSqdJ27KwoEmeZ7Bsq652W3PqKc4GBxJS+z9GerX3JempAsIoDqaX0IPfU7lNuoA13XBdRcQUjMVxUiP+DYUHoT9aD+Cjj70EogbM0yMlQ+5A/YxpjDB4CGxWaSdcq19PK6tUOmh+zX654C82gZ1k2HnRsK578FxCjK0IfzPOHr4PcBWXwDA/qDHLJY7lB5iHiFibK7CdoDylGG0h9sZsexLcoMKgGLFBohtxGy30Vlf/gfY0jo/N+FpEo16Ap5WeWvPNx6K3RkkszfEGQkykH77X96IrucoifTePyJXA9FbRPxU9aAGmQZADVyXgu4Fe/cJn94+UYvkQrgPgtXcgsrk9pp8GQf4mjJwEpqzlUhnTO0v+6TgVAwt9xpt+YwbXurUXYx7gREkPlsaUCUiEF6sB7WemDRW+mEfsmcAtqLahlH5BncWqz4F1sDyzZwflz4Rbf1zilvFdcFCpl3XYcwrI6eiNM88lPf9ebFUeB5MsNeMYoms3wgRFXRfMWF68bcW/ArA7UJRuyoes8mgLnnSxojbmdNqwcoLLcrlLaN9reNcrBvYYn6m1N9mWm/r4ZLX8CsNcfVfPD7rYmgR2FAJOoQ83eZPIy8Kp/Kh/TXHjg1s+aP9rV13a1LRHDnuD9xfIgkh4DZkBzqV1JysCVlKp3g4qM2lKhGljNC6iiUGViW9mBOz1M68WVM9MKPxPs9Ps2iVzVLIY6AU3QV9bYANuQrosBnXOxjX4yTG5QceCWjQEUndzAVhM9t2xI22SRptjSSNgxqMMQ0t46E+lF/lr/sVV2Q9T6koz83d4gxy/kk6Di9YmxcNDOMY4gl+ohBwQp9dtrOkl4uPu1qj5k3LFOaOJUZRPbfnnvaP21u3DH1L7JYrs3w48bC5XUYj86vsM4M8j9ydweoHLqEHEAumTSzKY9v4Bm1ZllPRLOpH++HWjhMFZC+OglZT3k92Kv2BZPYESCWJ6ehLhx+ylml+zm/4wEjtow7zWJSgG7Fbc4/f+pla3KF8JIiUqJlq1xqsfMSUHV7WCvXhYBMkJvw67xHqHpgPukMyMB24qqoRC4jkjecDUE9XdZOs2Vc2OwEtWT0WHeq7YzvuIGuU0Bjx6bPgv5OsPs2kdsvEFzQ++Bq0pCCvQah1g9hXmqfN3Dby8R0fE0KGfV9v7JWT4+M3KvxGDFtLT8vtv8+KRnt98sbMJwoCk/igrlrFRK2t8mkqbqyfCD5oFIgq/pdSEqGN0IBn9uOHZmeDGEaKzcr64WDrMQbQLF0noOaNuHuh4sDNfnTQI5s4uOU+VKDmKBw4/zN347ZbFXSdH0NJl/YEY2N1CRXvH51WWc9aLT0CCVht2b/Uqzt7Zd3yrhWbm4j48JISvP6Yc9XE4N/FSl+/E++XB5wf2XcEieVsjd1HASdORfOyyi9sPwHzEaWP6wxo0TaaqtO20D+t/LLr+rDAzddY1VmPRXEPv6ALvihQyI9Pe/UoAeRJ5TQSOwYD753z32Si6JOamMKFglg9lCeUidnZFCCxVUMLvCb5U+FB3n2zLcaoeFyddTa7J52osz8Yt7Y4Fp1SaYbkYQVGOusg0H3kFCQyAedMOpX1/X8T5qOpkqjwBXbFJAXBH2jgNbmonZuVxSOGnkl+0wOINe6CYUB32gW+ScPKf4pYoE69vht0u9+kW5flrYU5T+qqC8WN9WY1nW6RtAJi1X/YoUy02mDvQqLBFuHjcIKtVloEEhI+VbR0RCYcUYkz6fGAJjs4akp57Y11ehrR0eOMBSzYk/7tsLjKJ/iUYQiVq3CdQttqQ7GY2w4JCg7tuYND1EmFVb0zk7q5QB+CIw6kANIYASTp5mUY7MFNd74q2L3BCpRwwUqQQzTLFMvvsGpdTuQofofCNdU8FRfcDRl/PhoiPPMvgB79BWXnWqYcZ85eVFK8AO9czVEqMBYOglnuNQWZvyGqX6hJ33VqwTHZETV5PeJ40OtDnYUNMTnHlkkL7Zpn2zubG/r/VVDBH4v23+SE0rf70iQSU7EckpzHMeYSHvyx46gwvmdLAB3C7rwRlYI7Sf63R5u/eOx9ak6JXk1X/dTWn7BtKk7iB9wvsjlpnlL9ojO4HPwWGaoISXKpoNR+qaeUSX3PBDtZK5IAqUinyIv06nfXIqmwD2qJ8mlsCZfqJJ0S+HaqAikUdryEsDKCAZls0MhY5sO41699QRiRDhhm40ULsRUhGl3jV4dmnrQs48O6pOc9q8xYo6rU0UBW3itm/IMqq9LGiR4feddLx3wENQXa2k/M8aJbSDnmNdWn/pHcqXFbNrp83MyOFb0RVRTmp+6OcOQYDt2UU2/5Zh59iV+DwrsEiQDFhk4mn9jVYRtK4cRwPlGhYfSmoUc0V3JRRzgx/5cp1ytaZ1gX7b9aH23erbCOxs6+S9jaTvb6Y4vqYXMwfwUKQLhIGk2J4KypiYSVlEToM99PyTOmKghFWUflWqKdtkxqdRAQCSlf60Bi7AVmmpZZWI8LlvUClFeDaUEGWpIg0/vJmRnZoXk7lWzXvcu1rnBZOYX+uOvMTFPhfDVqI3XDSBRVKtV83qGrz+BRs1Py1ylH1N1+qgDvDzVmhVArZLdH4cQJBs2Z9XpjXw6nJJxPPDPenbEdcOnSL96kSqUneV10Ku+F7hRzk1np01XonCC4AOvsHvk2X+kZ3enVhDALgkk0ZvAHf6PFhwbEemDSTm1hlK8z/FNqPqk6Vo+83gXFNg6ZWbwBGSoU5hS+5Mj7USnljXms8LIfcE+pmP7bjdEdDpeswn8coofY7zB99/8b4Soe0aBGOuA7jWDzpmq7p6Er4V17zPzwBy18L91kbslAFCfafKdMVBAzeih+IPxn81xLpFfUKBJ6uRhSM53EXsFyk6Uwt7mo5r1RVSnToYU6Igw9/JEM2Q2Vx/nnbcUxHaWuIQLhd7m8Neqh+fQ1xKPbjonRH5ngYUic32rr8aW3r/NAE4scW1lJn9LdY4cjh2rePyQYN6FEyOthvcnFztEfVVLsywHoCIpjFfVBDYnuxkSOLU3OZyANSxJgBS/7kMC0SFNDwAqSM83f9P4nr5K6WNRCqXwxR3oVtwcb7vVth7youSKWdkZIvsqGRtn99+7CKDZhnkYfmtfgGHrXII2Bc4LBffn2SmXO/d+8sL8T++1wC8/1ajTS13FR1wiHbNkFhvQf7gK6/RJ0CEh27nL8BlMgvRglG8DV3rGem+87RHU+cmrkqC1Jc6i0zD284WFUWHWkokle3UjhCx1adCVGU8fVDEX+fUL0IYpXfnpCI2Rb3f0eIbAQfvzhV+zVbf6aa87FQMUcK5MfV2w2DzeMHEjUBk3wrW3aomaUm0OXOGbLLF6/5xe070fpGfwrJCCRmrA6i/EPQIyNkk1h147vMmogTywciFN40PvjUtFzIoMS0EBZ3LEEOkFcrDFShGKxdjEJ5DSobeiycdKQ+aYXSGdv2NE/3MeaH+tDmpJYl/HbrQVgGDFY9A4epZMn/KNnzFij/K0MhOgApaj4bQ5fIfhuePCOZKucdfuhmzDpUuyo/2s3ipwmx1TfpSoOc7nG4EmiurTgBOZjPpIPI8Dlp4y37x56WnZemve+6/lJYQFm8nzjOTx4wMI1kHXm5d/K9G/zydt/TyLat4a1Ui1tkCk4vlkOc16pxzfd8uERWiP7VzPkiruxZK8njn8Ix66adXQbe5Qy5MhLjq/RPhS0voyyNCgGejq6pp9VqvqBfvSQyJaBy026AJBU//E8VKkj4QDReFoHVD32LuTG6ABRlZ68fWhrbPSVzpfW1D/Bt1THNsg7GxoD2iQiYy88X9M5hIZPJmK9MUGpNMpxplO5qHM42mkQoXDBd++mplwa7m5k6OaQ9d4yarmp9cpxhCi9iBC2FxPsZ3iMf3wVqY3GvzUSRJK2jHNYA6/3OASgpvmZcDdZvZzkmNLYGUmGNbqYiekL5cBq7H0+CXHHhISeEUjuqeF5HT2QtWQptVL0W8YS3DlXNgQjtuytmD2WcQKbgmKcyYi7etdb4tMmICMQKil20gWLSM7hpMRHXruObiYR/yY+vJ3cjBa6hCyGugsZTgwvcwp4QlDO67pmSV3EUE/PkOjqeSuRnWdpfvqaUcWzka0wJ54g4HiAbPlvpzokIDd9qDYpq9PP3DAIhJ487I7CWR9TcCEslPysT+lXvTGQk4A9xhcXBIbDiGnf1XUozIqYXAiwMHLiQ/UhlLGkyoRtl9Nlwrplv8eLKWGWtwLiu+xF1AOLObIXTApih3sWMozC+sr+DYuDFzl/03oRGCHsCVCxUT6z9bP1S8RBV6f8nsqiWPxykHx57mguuHDIQCsSOXbsrj5AsH69ql5vq1cNkKp/N9xLAnBIa+QdFoCRmDNRE+onamDV9uWZqimKrpAqHqIN9g/6sBlEE7ENlYPJ749VZ9pklfGivVWVL3liffHYSW5qtwxPGYDGt/SsHq+wNTnh409MCpaWd+D+ocW5BMugYhc60rtJk8tdTSnCvzvzndR4USc/7Qm3z1sEKa496QGrU6rcHATErcGAQsVz19N2g/MAg8v39hI5xOY25zYv2soqlzmfqk12Xp68dAacJfkcATF8YN82v2oieE37gnUZXgrO2Khi2F5+pUeLFu3cKd9V/PShPm++P+gHx/6+ejIEG4rrcN9fNdtv5oYF/913T0v9dkEfvJyW8ObwHcKSYTpxIv5W6a7m8yZJDonkxu/m3CwctZPHwQ6IkSgsRr++1a7rOLjNZmbwKKDydwg90VAfz8M0el1z0PreMWPL4404dwObXDr7eHMVU6rDaDhKHQzkd0tAUkFuiiMcO8VkmOXIqUthFK4bSGAIdoYQJKcdGxliJwulGrtOvOCOdiCtZplbWK/b3rBF5MfcvCP4O0H8tYntSvfyzbRx0k8RFuNgrwJDC1xvHMiGynw0qXeolHJ93Zik1hqlyzo7LJBP7l9yGd9gD2TTAJC0c2P65T35TM+iwOW5t2qE/OYehVGfcNdr6Y4PYosioLmXzwuDXuDTGd6GZuNr5nPRGupANFsCSQ38G5BXINlmmmnGsVgyQzR03lav/THGwnyoYg6bNbTZAsyQdl9Dicsmq0UO7V35QRkbAhq6/3jP7UzyrY/WC1RgJ+ktEvfRt3/v2XaqUESI0D0Z6B5JtLPTkZKBGMNNdvLR9hKv9n3tMUEcj5DUTPbwvwcCR92b4G2XYG0ck6PeJ+TbekpfJ7C2j2v4CI6QadcwXaXE0ntPfoeG/Gfurcftv9WIFawcF+F3HVahESrn7Wf1HdKMvettzHZ9SRP6qIXnrnami53kKkGQGubFuwE+Lclv3gYZ7MPTfYnXm9SZv65snI2n8c6RzbL2RD9Um4t+Go5Ft2ojjT4wf+KprGTKg0ovcevRf982q+hN6r7gWlAJNESaoxPvli3tPklmMNnMbvJ3Sn2voowjm/YOTnwlRtPamIWCV/tI9mNuZXVAhlpdv9t8ZY15y/Rv19R5aTC7OFe+97PBaxt2/F2rH4GhibKhNc0xDSHuUDRHYBY57AG9s0y9iJmotNGmqt671cfWjppU97yu3IeYTL/5AKf08c2lgvWElsc0C2NC7+LUaUsw0k1VvVlTYipH1YBlBjC8jTYOof7gNAjufYe0JtJefGQQFKb9n6AHGB+skxN3OGHHE06fT7EyXn4kNfvkwju8BjkrbE3hNGQTPw3paldVntyvzUqYtRCzcG+F1QOkNM52fNyDBta08M3LDSE7DKy3jZ6a4rAMr3SFggl61KxV+D8xoxajp2MkZJiuw0SSurrVodyIFUoDDnGHFVqNxOJXgZQ8HFtZHhQrrRdmHlF28S11YO7b5AFjGjOdEiAmBIF83EeYVh5evF0ZE8lhG2v1bH2cLJyrgZuqrIImXhPr18fkrctvwGhSCrgdMddMS7uWuXXspNcX/pUwH0iNzTXNOUWMybqpuQlJiw3F/kM9HXwEuOpP2PBw9w5BV+J/hMOptC7HLu5nJ/abzxjHob3CgN7W9UxwPKZa7zC5foFKnvokz9jgoQNUvZN+FbCLBEMXSQ8tk8kGo68s5USwGjYPOAWEEK4sXj6N7MfMi3GXqdRU0pu55EQx+eXubuWt3SMZh/BVjDfT4yq880F3wW1fUal4WjOzb7jPE8lRiHj69ovq1HDWXP6+l3NqaR6emIuPWehIMLvnWs5glB7S74ccqf/RDHOTVg3lgX5hXX4g1LAN9C4VmdFzLZRNnIFqKzU2xgYymd4VKtoYiMqN3JFVX2o3EN+DLYS1uyZeYuVXZjTT8Tzu8mCRPjxVDCEXmtVRP2diEYidRs1c6SE/TqvHo12GzwBBolsni3bk4bwdcE64oPLQf4KaNejoRbpDU0vqOMBC8NkqZQpBRRucl0P3K/GZ0PgEW0nIduxHhXO862lg7vtNRxAU4Re2uhGhadqBjsHoc9kyvmW/JvtMao9SkEYpKqR/BwFj0OENapqpKy8G4gWw0AzJ5kPVC7/WKu4087Qbf0p/TI1BEvR8J8R8K/ThOS9DPhNh8L64Nk/9p/wyuiGKc3RRLnU6EsuMEV8vjUrLPdq8vU3U51iS8y7GAycfckirSdcb665GvhBrqs+nz/dRr2lbL3ToGAD3JT7TfMMlhli1YlO9OtLCTx9OpqOFTE9GnXDdrChtBDTF+fKyUG3BEgOjn6fe45ENfdHpfGPZtuMW0+OHi9N3rKooP9dnrcpalOU2yWx+HberdZXjoP+zoycFp++m0NpHRzfSuvxe032cDDcmSAF37PuH0kF3TpW7u81fSczlrYm70cKs7MZGzVq/omoW9rhtECFZSivcqAs1NV3RuhHwnvZCOGKpXlQ7WBvhsruswEqQHGC7EreaW6V5bnpUf/VDHGxdoruaxc72yJo2MI+6e4ItqU866Si34DbRUYY62pcn7iG2eoeXZC6yN/AeOXmPoen9T8FrB9zaW29iTjKwN9dAupRrkyYnG+R4yqCgUvmCqj7vzaugM7hENNNVAN0WD3q7yHsjkBc3AZ9lIirOYjrMeehI8Gq+CS6cCFEF+hCewgh5Sw2Dj7oCrRoQOJZRZsR2qBU2tL+hqbN4n04Q94peRxNlMhDEbM3sNQCMydzDW7l7VPGiryv3aSjfuFwG9qZ/lhO4NtdrKiBJnQge1UwIbsTEWpYVs7a4XGBTloHtXBDazdCNVL3OJs8lvOcjwzk/akRmPKE+ihOS3/H2WwNLk4/xwoMtNuL9QmxcnIaZ1KKGtxiq8bapSsY8NM4bU0Ixk/+jJ8bSFv1eHYysB0PX0Xdw9xzZsq7uahCgEXrTgaMpU3cuu7fHkZVOQinxbONPBwMSLM2XpJJ6m6FcZmTg0JeFPfRt7+MUPzOBJlh19sUgXrdb24dTFjuwrxFGImc8iCoOVUB5orhEgLGyZjrRerqPMrygQEOC8qBD8gIDR2/LI9KdTBgeuRnNZkWzjzI0LXWXSs/iMNNrGb5l8Ehy2SP8Vs8+hGzytOc4eW7NXKGP9jGotKwEEHBOyCg/EJS7cOVZtg39nH7b4Y3oe8g5gWpsYh54mneYTwcUEjOCukKrp8obBVvGsP7WgKUmWdSbbsdj58MqKXbgUQl4K3cAaEiReZRystvuJNqD1wPfbRJWEe/sELWUMUOhnTUMVM1mTO1ypmQyLDZFUZi6pZD+2z56IO72PQEljk/KZNwAqKs1wunzh3XUDTGDdLNl5yx2eXxNlWglnslNHCiJk4WRlHG3X3G9MJU6vEP7FrUBwbHKmKFoFUa2b84O7JKUICYRCBqPSqO8eFaWotm/Z58vQBiO6jgL1iMLNfOdq6ebZeIw+7T4FlSmX1pj6Gzi75jEK3ksSS8AQElZaipsf6KK1qE7wWN7yDMvJGbQtI8xMkznjwEBm67gewRrQGlC7DyHOtIkrj5my0hVDK+HFKCfN8XDWo1gNazkQJo0O2bXNLC6trZnFsidsK0euUK1tZQBU0lG23MCLM/sOD5nQ3JIFKl9NM3S3XGTHbitqidiEZIswYxcdcCpmfL/wjMiHxRzIxWMfI6nlon8ZiFPUccFnP9gapHsDvN/aAj0xrhMRH3ceyQdfh+433zxAZ/DUFWcSIZwZrDUK9o0YrSaSpTz62eOB9id0ya3ISWJkcRL9GmHsMOMe8ANsZi5F4LAJZEW5c2Oulj+jbyA3F6C48EQlMo190zCm6kOA3xzKfpXxKu/GAUjZ8gfOr1ESpRUh8E8NMQjQ6S2toIv4MHH/Dy6O0EZ+E8AZFXcDtPvlywwTufYxqaKqSF2fI0kj78ec9UvwHjrwhpUjmfvkurBeSgVUWYP+c6KhzTxWCp7OS6XjMdbyT4ZaP8AU2ehVcFpk2Mn+w6RxF+A8/hyDfsHQAu6MQ/2hKg6euFHFZAfatqSaip0ETakcdu+5adEOcctdZOeThHz+/I3E7afCmv2z8U3Ke9wvdyYqY8uQdZJb6M5d5pzBsEoyBvd25hGzISZu+9aEjW7lNBych+5oDdJC9gl81ogVXgws+3N2pXOTAfE16ca8EfBdHD1jNmte+oqh80QrPG8Ildma9R9tLKrNwl0D5XOZvmIwYHrELXUuw8WoTArlgWPiTxiJlVhiVRJcgxtaHcL6+2yVKK0X5YJT4BcimtVOBfCRhdVhGpZ5D92x/l8ZGWzyTKxHObatxmIYuXlMKQWNGXh80X10/4U04HDqrpPbNHIl2Ts5W7Sfq9NSFMDuGwVmeUIZbSPDpAcSxe9j4ZIuN/rKCGMtdwHoEtGpTh/mCKI+WeY+tJX9hlV7zB77662h7Uc9trulQVmHEJg9sowpufwn8uAloE4yORrO8NrB0+zZ2YYt2aoHuoNn/6MVJNaKW2JjjGQbLztGpkDtLmntskz1n4MhBENelyrl05tGf/jscL1mnFnWg5N3F3QGdmfgbJZyAOv0s3zFEtxrcJivwErWrOloHIBgzvH0bu2S+PNFi/gPhEPCzMQ1XCk/ePt28iSz7dRFYODPFklbTZrEoo4cMDMkc06vjH1HzudyzxHF8GdjoZzRX5uQR8x5gGatXGt2q5v3y6Io//P3ZItYpGEtC12QxFW0qJAijY/tmBxNUNqyWil1MFhVEkYDpf3BBimQNNuKOKpP5UymkiUNB5kFjXktu7vSL3zmWUTJMgDG0CkkofxlwO3PWqgJmtYN5ziid29YYaIXL75nNBtv+g6ISa9jAXnG0NqHBCDq76LX2+ro3lcys0vUJad1krb4ACjiCMEdaFoBUY6Q/lGBMUNBHn7Ryh9LiMUrLEscdZDByP8s35Ll3TKAJkFip0Q07WlYohzcjNmZxHnaoXrtwGuBqGwSlkWubJQbGdS5FzClNeBqgvZJhh00qhWR+lTOjsNPjfvI39IKO9+NDaM0V79OI3E5zSMYkvSbfQq04hEtHMPBq98zN2hEEdrPFTYTOemn4lmi3PqFwn9m0T6pB0E2rZnhKiLjCeKrvg9dOPUbqa+Jq90LKWcrswMDQGiPN0LYnhw9UBsSNnHAd/S3PS4viFzOJHVbF/hanCVmWCe2/yMhqN1Yl6BXTfHOFHRs6hgYrNGS3Vc5tM5QAjLal/e2pBRNdA+SRlS64gvy3ccU5/+d/Z+D/ala/ZEMYcpuOz3C4oNsmibSFxDFSHINSiW0G7wKSBziBvqZLaAzoBdSLgj6K7MI2vGSVZ5IHBOMGHbWtmUCIEM4NGPt02B1ZllcQ/Wtd77QE3LMbBFp1ETKqSzm3TJbifuuCRPKzvTP/0eeClISrrSmq+qyrP1sK8RQ0x9busJ7eL4xJ7v67GvrwAGHCVv8keyeO8EpiDuG29kv4brRbb5GA7Gir9DuQK2hOD4wzaxZ55MeotwUqn+CwtNMrlSQIhBfauJ2m/lE0lTtddmsB3hwHA3D8oM+Oe8lPcDCSUVADTyPAjzKMcPgQREHyIiqXgeJ/jeeK9RSU/EY7+i28lgS2Mgl0YcwB5JYVn1OLeLzhkoRi7uUYiN+Ru7LUXEPDIBi+s8vgZi2NyyyPX18/9HvBYOSBN4KQLOKPFdUEMARIM/2soLpClcKl6Ya/xmUQo6svWLXK6AlSoYdE3AyK103RxDZ/0ms1rRLTpvix4j3h7QbhSm+9jAWqCMVUBaNjCx4ozkglCMUAfa57YwkljNZjzSe8K+uhn2l0mzsv3/HZAnxCxC8AUxHahq9ZVhGiuLX4z+CqoK/IYe5Euwugx13t8PyekvCJ+HKyBJD6xOCzz/MxYwZYs67hsc8MsFLgVPQudQ35eXCCebivHInoLg4rOK3usiU73M4ufQCOWY6qttLD1ACdTofWBVdq8cRBQfiWlM+enU//EkzBXlHl0CJUKZfAkdY585dZawH3DWmkKD5Ki+ZqdM+WElQwEVLtAf8R1pqWHKcd9eZSDJVvgjyavE0eew3tpT8yeyfXKTaF4Cq4vTx3rVejGqc+mlmTlZI8Q6//3yy2v+9mXTb8A2zrmg/T6PGukxq9+ECUgX014m3/rQpFSag7Nk4xjgZs2I/Cv+4YoAWKsOObYUW6kwHy4xxK4UmvCK5RAUZ1S/UV2JiZRyGkIpvqANswQH8HPFyRmSm7tITt1DYMeA4E0uxhmj/F53AuYVXZpIlzF540bWiNcjREanP5sUd2ceL/J2lOekYUcHd7Tq7fjbMjc5hiLKspi5oUJW7e+SD+q2kmOU3nvRzAGi3nEfSNYgPx6+SrXU3cARCiIpNV4gGn9r51iW9br7jjGABqMAY7qPn78QYBFedqXWUXWcUERrU2O/qAAC7YNuL6K3Mh3pv75BQBizVBB1/AiNUs692LKUGeO4rQeHSkMvZX9OpgqZZgpOr5gd7KJGqyzrb0zHVFd6vhKtv7Mfa5fa7pjnhLNuMwmF9vpXoCcNgYWoYP0lZiKGHyTAU7CxK0pNTT7KE+QzPNFDU7xAVNWpM79CtpzHZ88jOcbdsy+6pdcHr8bs2iVcT2G7VXQLBF4bwIF4v+3LJhbwrht4G35vsc7Oqh5Yw9Qyi4Wu9/OVh2Nl4DhMDyM44m+mETZ7o5dg1r1nxiDLaJCqohgdPlRKTkHCpTNg8fbuqKdn6vT5tMMrmaOHXmL0zvgESr3tk3pLcD7XXm2lDqPfjBP7cpy8kIwYntZfnUZfidXMAKaH1NErjvuAhtjq615mRggzNd03jcFI7K1CaM7HlkWs2/HXC8ltihB5DLhY+PJGt6HHlnyPiboJYzD7JvpFCDNlhoviRPJSQtTETsCsN4e0CIfsfcc7evjubZokYmIFsACW7ZJeFOgMCkXIUoaGjUlvgoLOZA3CM0KbIgEqGJtJKpb7hH1wbwL0YoC3TFf2krKsJizaYMiZ0ilzIMhIQyViG37rYnxDXUH2nFblzYzZ5hJHKMDrDsGw1VZU/YQ7gGh1Vv8Tv9yQpnot93CJchrCfO5ZjT5sXFNdPl5D0JyH83eMjMpqosmNo0QqnTAR9crIjW0M+y0tVfbeHRYIS2ojTFBOOED2+fbvjpRqNZq0Vl5Ix2In6A4jRuTxZ1h11gWSM4Wo6bw4zdXSS7piyfZAY7i96Z9koULLMVGX1y5e9A/uGok86aW1s3Ia6qvZta3xKJkVca6zm1ZvlAhtc/587Lyx7yxHSKZrdIJq2QrWOvsSwMFBld4TlpXjkHodgX/WtJFIb5K+xe+Sg5rEVHax6zM2R7DUsqzZ1lmm/1sgxSSspa96lH9BtLHN2dw1cQMmQ3OhDUJqgeoTwZfzpw5KjU9ZblQg4ILR4RltcIKFY9BP8xCcMx6YkfIFzuZU4+tZ7jC4eR7WhlsqZE3WyfjCANl1Qcf5mYExClITTGG9B/dOWXs7XaUYzhvA5QyUsiu7ckwkMmDvQNpGhaWyH0WNXbAqBjZKSZhbRrdNRwfJgjyW252NalJRkwT80k3GnFvNUIqmk7LO5hnLyok4KMj9jQwrR7TtKcxlQE6eT57Up2uAottXYOLgJgYWBjqDcfOBht+AAbuWf2nHC9uO7vtP/NM1pyCJWBnqIY0aMXQiOi/5cLnrz8scQbog/eVktaU1dyjUBr7iWaD2a+gmrR1BgZh8cUXZsj9WjCvtcaizNlp50gvy4TVF2ovsSxhsO9qwtgsQaxMeoN+P+g8QE0f3bflza0O36ArihwhzvPpkLo1S08d+4iqc8wp1rflosBvRlNK+4aMVm7gwce24gKx4EAvGLlmEl8axQEy4iuhYk8mkecsqrd6z1llf43w98cU+Ds2q5pZBhlgNeoHwSNa702ekiedZKHk6itxaMuQW1axJyyix/7SS/29BsCteClASYJ9RvQnExOF/Xh88L+yn3Zv+AAoIUBsyJmMIiX0EDyF7POIyaaC7S/KMu5OCqum6sTGNNskgMRfTUfTb4xFLSE1V3Pu/FlOHSmfVFwnhMvBN3H8bNwSP1Y0+PQ/CiwQe68npSNQ842cNEywW1KnR4NiUXBn6SsvKQyogKBzzv7MYAqBsXRXUR9+/LQxUBG3lBLQq3IRlOGmCdWUrqQxWYsbk+LUev81KRyJabWF/ZbmIl9wfYrNQwClssUStUMufMDVVQQKzdxFtX7IJ2MBPVlKFnhdWcUmbOrGCJK+4K+GXvXjX2rD06pVbCgIt/mOk94CCsOROWqOd4w+GlOOtyTK+qDulhGWaEt4F3vqk5bvRCLVqO8Kzy46MjoYpIsPYrhswWEKn/zo0uNxXQ9P5PBSiy8jvL0XHWnSpYdp8O7hIm9fb8u8HSRJNxJZBfVBoVL6jKmNqxAfQBYmZRS+984cCYnscd2OUkchI+CwRcbhTSpa+zz43qjeAQDEXptZSQpQCAil0+HRvYFF4PoNk1hLUVCt9kMAHHtFlT6Nt5RdomXdNyXw81PEIbn53vyIwY2lwWOl28wW6O76X4Nv0jEs4FWDMKfKB7fL3dWDCnscXtOuEnXdiSL1LbRaGWNMJIUc8/2v9wY2OgyGNVwMdOyDVGNescO2BZ9oRSHd1ncw2NZHL0cDOcr0mlzq+YmG6yVcpNAZ6GxvXQSfHE9S7pHV5PoHDr9xxjELFGCbdE/wwjbXP6MC9u68nsGTekLblCHRqyKTnXUQqSTLAu1o/bQPrNeIsnGNqHFpARH2/s9uJ3LUdyZiMyEAfGXvNXwX0U1BoGyn3TBo4E4gprGaFHWQNbFmMSf7YUZhdPNfyFgpCR2i1o0fNMl9yijpweom/XDcW7f7hc+XVan3tWKrQGG/JYYW5L2aD11XVZGtjPbDaBuyz2zYErzRzOF83unCdq82pOOBbuYEPSu2fO4K/r1Iv/m+qpjlrQE/YfrJGaid2sKJDVnes4AYzpr95vFCOVCHxKQ5ysedzpEF21Tdune7vMh2lxniW3CyQVWNcLqF+4yks0XS1QyxHDkOS5alOIjY5UpfocLkEWPqarXWozZCwliaI1kj99CPna4Voh/0oLPgvb62NeIZzIRTvJtV3IA3O+yNohzO43P85xHMxEEnVSwgI8Aw99dc0HCg/k1osff21C7BSTLHNzib4FkrA2wK2ho9OpHUxNqUGTrM/+de/h7dm4HawadIKVB6xpG8q4KzbJXhbYV85ybt9Mpt+aZ5T3oKU4NYQOGYnDngAwsmYJr+WkoGOAE04da0otIQBnRdyyjETa2OCQKVst3tpS6Q/wyt5v1A04D90i7COB4DncjBcyDv7nro2T6Ny4stsdsn4C/0aXWhmTTvCyhcL2yziCFG86j+0NyDyJjyzQ8z5t5laiHQZMxPteDQrMPE8qdwwwygprxrXKkeBA3AbEp2OIXbcvJsAVwOi4mB/kz34r96ViENhBikcvaFprLnjr48u4mm8oczcV3Dxpu9752bn6gmUfVp5YeI8Lg62uoPu6oU0KjmjRsx7YB8XPiQjETqarrNEKg/dpMuiNaRa5tx99AXrymv7zudgcBFRDnSKf5978mOIPOYdB7T1jEduc1cKPM5cggTG6jVgwzgnNReP5jDC6m1xRpBcOSvECMgJu+egAnTd2TRRdq29ycsPZRJ/CjrxJqus63reDavfQPgXUHLi01ChsYY1kjMenCuMZKyt74K3h0y/Pm3mnL2MgCCPg/R6i2rlq5GghawMAJWwciJTCirUds9B/BN6cn5FpsFSW1WN/SQeUU07Meel1I0/unVuwribM5KRktSE41zmKks+LxKkLWqrIGLOWQFofnCsDOT+Ajcfm6oVZNtVE7z6r5ykbPytcuSE/RR42hbxy3NCiNdeIkvQBK6s7xRa2kbYHx3c2vC0xiKMGJuXPS4c0SwVw1v/wDN3Tp3J4RG6mRc5ozP6Zz/PymoX651T+EGl+qTJX1fblOS1vspPeN/oizpD/ek/5oq+suYNrEuZqOgE8JTwxIbm3G+8Kf+XkwmU4msYIn2YIRUDCG0g8ULVrUWDegclb/N+eWKL3VFx5k5XK5N21ijNCoXO8X4tLbkOEu+SBKK7s2SiyIFQvrejYSgNPnlOhB1T+iRKKbMaewODaxDUBlXGa3g2u82KEbImsC9hWufM+iTks3tryJumuiiSBwG7GPZkdJncbm/+dP8W2JPaDyyilvF7VQarCuoqES74OVcZ/f/6JFua/XPXPWmtSuDjAjUK0k4QHApQySqioeOzVvgpjxaz3LTeWHwoHGdbkAJKbDjZ9cktF7whF+cjP8SMvl4W76OPCVxDMKHbkL+s836KenTuJPEqgFjpfMRYBoBdoorJ2xEL9u+CbFuoAd8oTnG9x4jU9HHvEOiUs4xiqQRiEcKeca6jsU9JZUmL3ICzLo7IqWaQc6KBugA2QsOqd7OtS4oX7P6LR9AaIKwEVQkWALAnFVJQtV+GvdjegPi1pBpcjVAdECBGPUu3Ow5Qnu0Vle57V7e+ifwGkfWqert+6Gl6l1FKLHzYEA2hOAfICdlM18vM/1YA8TqY4p4NOD4BGK0kbmkYd8c0nT9KLhMKEeU7Zts/ibTpFgTjquNURFSYA3dCn1zSpDRCBPmaY2z9euwoTHh51WwNVh9kV93ZVHq7j5bGJN6tLFH3rBwPf8hapWPYAdrWPVwRQ5DfFTaTPMe7b2iuqbjf0Ql+G3+imnv0/82yKkPeJRKisOtiZCzzVMtsCE4Gp83bYLP0uK/KIQDHKyH3oTLC/ndjIO8m6JAtkXhu6Le/67ZC4mqWPvRO/uwB8Ufc5EyJBOy9cQAnwQx3I72D5vjjVUsWK9980utQzYaxiGcrIlQVrTke2OoR1bc3HGTPW3FwPh6QvQbnd0JiYnwxAs3q41bD5fK4+FLo+h4DX6MeoAsQrmv1mrh0IiBK6wiGcXITKBTkfllVP23EJP7A6CxGP4t6fdDtN/KZoX1T5hkuvNTdCks6Rd/53CC84iKxTv+WMQou3kITpNVuHdgcqkeobaeM09K7NLyXa9Ukbwyb0XyWSul+Bclxfrz7YX8MGIzDJbg+aLD0OlXJc67XuzKPOJas47jaY9oxA2fp54aHMD10KIjgwGwz7M5OXHO5Q3zM+3XOjJK6h/JUFjKzkQszNCPmJcTpPK+2lHwJOfdEAyJkWiApB/Fjf5ImqIm5S7xvi1Hnm8lNYWpJLMTYoRtl3uy1ycsKM/3aJsQPeb2ii61/ZGt+f1/uqCCjaoCyOv8+KjTYv2GgvGb1xFmSs4H3fV9Jcb7GdrH2sKsN82iJ/G6h/UPKRV9nD1f2uuaUVgXhQusrE+1YawHJRmyi0Q4GpU+F9W2VwqVN9fTVzo5dMuf216KIfca9ofiN9GqyoYwMRn3TqAKiGCIpKfSwK4NZhYu2tS5v/BbvnoGS4OYDBjIDs/0UPb4QUq+Q3023tfhzdf7fiLT+/yQr/TQVx36zDd2Q5F1yfj0Xxrm4xGMQ2xZfLGFqAXmii3C5AsOrtz5F38FVPDeOyh2jp0OrQMlboH6mJ4ZSIVQ6HuZiUeL1RzQp1fcWpo84U9/WUKeBHO4FeDivT9yetlr0ndEoiuvDnfS027PJCynccV//GyCKmkWg077ZcU8riBcEZx3Ar+d63XZ25TlVC7l7qt1BwteP5Q/oA9Tp7G6fx7LPsbg58GvamTVsgWo6qNhMOMyFvh2/CS0LZQYgMX5rYX3taUdbHOMl4PICcdhb6UqceC/vBxTFf19+XV8bzpVAkxLq7CN0CIGKnBudkG9YLyjZuwQ6rIf4KA3m+q7g7ctkH2Z/yP+tpX7fSmeUCwmqRsF0iGXSjC/mPDeEe+lHJ0E6cBZYIZXPiEdMPfvzxg9QRrYYSIwVKz/L7W9DwJAXyPPCC4EYC9rQbZXUZpQ7zvEXXALvkjtrBSRcjSzZHhMDBwe6mg3eZiuVLD1AfeMGY2cKpCDcof/X8I6WqhBtN7t+NIKTwyM0iSDDBFZJa+z/cStbwu3CSGBnJszxIwwOz6dqxn1Nv4JtlH0MO535F4eZjZvefaXw3Wu7Rw6yNTrNd/VA3joboG4ONE83l7MiVW25EXaDwn1PoaGdVaini77t3S5PCgWJYAUJasWAJMTkJEMEfLLym/cOr/+GuM3Mu5FawZ3QMoRGDBgzJvSj1vN4o4/vWnzLlVo819R4X435RWE5IfHpGqC0PCzR8i8y/WF8xJmBvQJARI3tNeB4sedoO9PwRWrcyrHC8z83Eos7JAJPdAoxBHP+xgvsFt7DipKzFvP0lB4eS12A5Q/esGokmcavsTIVv33XJLM68Bu2Cd64eXGaEWji79mVBwUtItVZcDwq9i7d84GiUFyOEECjIecunsWFqNhsNv/aGcINaul73bVl/UxPklJC7Ba06XdGa1PBgdHRDxyETTCRmWn/EAw5M6W4HM//ODZAAvWjR9ARVVXlKmvZuiNZStmKBnDY8D3HbNavmDbkWoF2n+W+G4nc8RJZhgCSJxYQx3tDMuLHno9X7ZExW7HpCUNUnMuYNTa8b/XjseCsQZ0B7Ta+zLFtdrgmOieIxpFJIVn5Om3CVTAcvoKcDjX+TYRwNFgnDEQu4oVNSYeZNEr4IAckbdq7B32gZTcUjnhonNdtrfbn6S9f100DZCrTPo6J/qzzYDBrTgCw1/BHUNsD50frJmYj4C90x04VKdJirE3vVCQ/DD7HC9DElcqEuW9UJN44bXaA2UkiVWP/EPKZCkwDKXHIBDWCz8KCq0F4Numk7/8OEAURjzFlf28HML6VGrZ5P07jwGIoFutaNneNnyF1H2gY6Yo5/R7J+mBumfkBgnHIW6t8oFxBTVutiLS6+oQtRafBM2SEaVLTdbmcVWlQ3c/H0LOauiEhdv33ANCEUi4Pt2MACiHAX7ESRoEOJpBgkOwuLo0Mh3MslA7o82x4+7bdnJs4ZmNLfvn4dlIjHjtdayLtbtBWiDnux4mhLYLrIFagU2mt31g65bfep7pxMFc2yzQlwFoIthAvdByKRYbh4zvfhhzZP37JqBWUnhJ0AeOBq2Tgq6lAiaEtMPoMySXIE+VhSvEyrTAAAAABLtPimgAGGbXeJz5iBqgEyBYyVlSaQ1gdCsBiPQ74/Z5DGjsjam3GsRLrEjVocDXxfSAqA+XWhwOrM18swqKbTLobEDw5qfRTMhIiQQgipKUIfyjqRGBwt1PDtBSzgs8IvVTxFCu7ywIsnpgFtbY1eRvQtifNp9/ayWHTvqQPFbOjPuEZSmLJywJDK85tAQeEEQCeMfrdwLKXXVpIIF3EqRAl3GltGaESxZjqulj9ABhk6xfLwtTWnK20Ti0RUUVDMYjmfo+owDMfWSuKW2hNcy3tK/kpnPel/nBREUVP1qRs2FclLxE5qIopH/e4M5bgRyssDh/7gu6MFQ1l84L6lGHelGnNZeB++3vkbeAAAAAC6VhlTaKvmdtu+W0m8YUJ9iwIxVP0DnUU5vQrlzPEwAUrEJaMe206q4gMdxcupNAlOIpwr/l1GONI1u+FJW0IQee+QKFwvSAD7g2Ea5jLthP1ZxgggCf7G6I+i7RyFBl6ihHCVCp3YBNtbQYnvxxBI1ptwJf4z2gq+gI/ojXS70RrR7jqzxEq+IQCKMHFZoj94m1Gg05LSltsmTDx/9n7PyGKQAAAAAEwKgOXyeDVc776hkJgDEbSPD8VWHolanpDzy7FSikrn7XGEJqwK6jiF5S7U4LoLnlrf5jSdZspKfaOSCkW2Ajo1Zru9+eLLmVZjJiTVPlo68NfcXS1O7ONuDcQXjSzoPd+r243P7O3B3vLDL8/ix0bV3/gPW6SdU5COpeB+sUXljJ6cfG6JeLv+kDx1f8McLpHd5+J9wvvyodDNrvfXnuGxGqCrnqKDMTzTthvQAHoSeKalNWYnuuQECJYg6xvAHNeZmPMEjDYxKmebo/GLdHg3pMxIePanSd9ezc6C4MjwJsfJtbR9JdMJlZl+gEh8Renem8/cAMO+LXkSZtRWdI+w71Jz41B3nLqnTifjXX+pIPVFnmJz85gYsPVNbrW8G+XpXEthfY2F0GTRp06/LHXOb9bXD8XBcxNOhKpz5CJdQt6n1Y8w1dUmh4nNyOiRmIyaSsX+FYHQAXF4UUbE4iALIdehj8R5LINZOYmOX69f6p2mLTLNDiIYuOA4vNvklaDKYSJsC8GI2++VSG3QMornqBZ5WtIQf65bsBSTTDg7Iuy0d7f4+Ei+7Ei8rawO8EtMPRGgWPRW2HeuJdhptXFd0TJBSOTqYR9Qan7MWXUnvfOhPFrbLrImEVPfCD2CN5r2LD7qWSNQ+H8FNfqMQNyG8sxbIq3H8id7xyd5xMzHPjVBp7ABzATqFBPG8PFPSUKogz6yXnmQ8gyQ6vquEB9fWnybG8I4V2AYqM8jyNIH2bkefs83hWVtkkSldy+84+6/r1dNs95uDcywN0N8kuVsAg3wbanYhZLIvNNQd20oY9RZEArvQQB7gnPJ2IkZQPCMTVVWJibqYKJF5F8dJFLbWGliSaXGaNuVjkA8d1itcvJGWQSS38rYoDz6rQpscjYhuo3U4pagyvh3qvlPyqz8GoFcBBfCGfb0VmzE0J0e7yEvcDKKjePrdeRlwG8gMWGItZCM5U9uJAs0G3wCb8i1Debo5VSuBpcgqipLuNbmk1CoZrgKcaQqXStHrhDGRQM4KYcCAMsCU9EiyEzHP4CY8QWpuhJR1CxJsaezz8nDJrLYw4Ioetx/DdgD1GmXi0ddvPVq15i86YTktiaTrFk5uERX8ak3lqVBi3PZmD7ZVxBkbAQOSyUg0a+dWXNxpiOmWKgNl3xxpCNPzvgNEICvv9voo3H7x2Xasy4if6d1FGFWJkh0RyTz333dpTfSkY2wDu060X87iqyygMKV60ExGbsm/h2RewAACVVb5m0vVPb7Z1+BpdZfrrRmR6VA95QqcE0lS0whS3jNDjoLMSjy+c3zQIP8MoK4bdKQ4yXgq5qvhnAiTyCGnGDX3iA7Qkjn7SqmlHZIuJ1gFLnDlBLNcJgwVHEoLB/Uyx3hfy6brXLJl9rfEUruQ3UQfSDjP9p0VD/f/4wxmFg7X16rY8hlzYTAN0Jot8Zrs8clq/SnU7p2E4QxNTCqB5y/RKuF9AD1H+5r1ucFntF070KZOKCWB78XVQAzrogY3b5hXwgk5HS8IWRDb6CGdVl3Qwc40x2HRwgyVhvn/CCxjAbZhd8Rl24MZ01Ei2sxvnqHWpjXWjhLSaaCSo0MbklxPTiBhnrQySYSSUOsohPPqDxx9zK7JrIuoFrPhVLtzGyMPz6El0kNScTaoIJPVb/9/aeMezE7AB4Z7MJJCYe7oGVo+Tj85wKv4kBo4cjBBXsRJtDUbOXIRIfH6jT5Wl9DuUYhmW04G/ki9b5Ll2/tUbaJ2rAIoZBiixmxQXMvIj8Y1E082LZqaX8+vkmQ7t6Qy7szJIvQamUWuxLklThJsK2AbG8szMYzqFQCowIUAQKIM3hYtw2aeqMy0VgHD2M8+Y2WrDHWj7ywYjOdhO6BrBcxtKw7hqy22b7dljmjWgB95Bgh8fQVlhgJAZoLDtg/Koa3Kcbx6IC1gQx9nyVPqrkaXbHIrL7Tu+qQu2eNAj7K1QTX1UiuPuEUvfTTq3dgfKVuVJtVEA561/2nNk+J5Hlr+89kNfD33Kq/zTjySXVs4Ypx/c6KsP0GuGLelmNSYWifK1Q2cdFTgWYZHUOh7nQ9HvU1sZ+EkpqpsoD/k9D+g/ziZGCnw6lxWHxJVs4otLMfQsB2lXq5kQpKz3egeZJBTqGP9Hi5El8lrO+Jzdiggk1+BBfLIuABEvgdBBpj/X68NmdyI8TdyCvkh43cvFyFrFaKfUoWmIv4IFPFMVKVE3TfKDopKgBt/ip2cdXVeo0A4/l0UP5vfzZH9nbHJfj0f/wyiBlNTqWlF/gKDRcD9jpWZ4mTOXWzGE0y/CbSJN9UqN9DrkjLaYmwj68nNl24mRoQj10CutkSaPNZiTANKyzteooCDRoVyYrHg7pYa5BsaBbN5v5bc/6ZYqPjmyCAnMqdeTU0sx7wLkwrWYuaLCeonyxqAOiv9DEGBGcp15ymnhxI7mxfLA3U2qK6Umr4V8ToR0H/iwI1OrfbD2djOq+0UVCj7o8qGsdO7STh5l0+15ox+PbA8DVqU7VJS9NFVfbaKHQXaONJByy0T0g0bXTI8LILYDZHayUXariBNln6L8d61R8b61k4L/zw6IyJENiK4Q2oKYIm+rYPJRr17J7YhLw8D9xmFx9COhUn7RUke2x8XUxrqtaR/vkU903bedQSesZqy62pEfJKVUEPb91yb7DFKD6dkP6rRs9LxRnj9PGaHaVlXcinQCXTBOLxv5PIjiKbMNbASfj5qs5AHRfdc9Ok1/NU01tPaKH5L1Cd8z8B1tUzUPEz+LtLM+KH0WyaxZlRSRZ47+ahAJrDeLxydjB6eqPrL13TbZM3U/n060RSwPu2nrdu+J0wyPytbBqwYu1aVWjYRwIj+s/DhiChOowJZGEXS0ON42X09W1u+RXpMofNSDRnH9LlpTHNRSgNGxI7sYKUrTlftbIfEhEyrGUyV7JXlgri7c4lMyMkelZjcmOne9UCZg44g4iaQQiIzdKPocRAC2PWTKjxEyD0xq2tlJG0M6ce9NhhDNPhjfWc8rQbB8PoNLl/3KKra1xORWZv1oYeQTfZNu1Ufc2zcvi+yfiTDG0qbJixdLD4AlntkW5N1eVl5zwj69T1O1rEZZNsQictRPB26yUWI+rXwpXR0zivxrimFTmUjANNjK+OB4snd9BiTkrZQlZ336VJx8PYTcmZM5YKded6j3PuCA9gn71lIFzZNSg+g1tefQ1QNV11l6hwnM4cJCGMH55dPh5eoC6Rh5ibjxz3Cd2LRB2mFKQORLbpxy0E0nxedgM12JIZoy+fD5idKEse//hZJ7H/o3DE+0R21Gw8kjANi4p9vJ//9rjimjNBCTe+KXbwClNC5USKQQs1Ek/jnlsQOWTwd2vtsmwuWae1fbY/A5S9wdSqZOxX4KENEKvroduhSc3Xr0+fa8DZWYD8vYeSU9txWh6p7+q6F+FEhrj0g8j30l5Md9dtlMNWOizFP6LGghwYVkcgW1hWKhqIw5K37j1cOxKOKiHaQ8MCf0n9/M7NQvMgLB5AsLPWTF119BQxFFmEN0owf8uBZK6zRfQmF79A2RPstsDulkRWBFe+EtRyGhgomZPD8mBfx5/1NAgnl07HgAm0WtklLJ8jQud5m6Qi2WhI5YMUMLWnjiYRsmZYDY8GEFfuD+QnUAf2iMtgqVxoWAxVKnekOJHDV4S7AekR1jhsOPbGxBbPk7xqE7lJ3sei+qwkBmqotEOtDib116+b6DVl0DXlgLImlRcbw64MXp1p8tDxtTvtMJ44Mm+xIxht9T2DN2rcJiIodHrFrfca1uJPgC0Cw4ct6+wjl8PhjM99vd7IQzJOGuSLjrQzfKDxtBKGcz9qq5krWIAnvfYdeETSxR93NmQSZlKs8DMx0C05zNIrgwFps0LomUF7ObMSp6VNQYToJJxhfLWF5mwRWzSAJnVUpzhJhCYP7kTjprPOTMtMXiosHTILN6EnRH2dDGn4qQ4tifKLYpDH6ULQNH6Tso48XcMOU+I5wayHh1PYGZq3ybLrFtq0D4lgEWabwiW5V7dz/ERC9xw+6xdvmqWsx1DYLr3ZGo/lXVUzHGNJuOUDCYM6AHdMa+x3Ol+Fn1+ym+egEV8wyDuF9QiKG5nU2Iygpm4+GWsnNnjKm81NPaqf/Wc3a+NtBGdJ4lik/lSteNHMuwMRncQrZa6Ce/6rhXZ4Wh3QF4/P8tJMfx5T6RHjN3kwtrk6cz2fVTqZKKzCw2wQqLoeINccjx17uvcEVo2+HlLZykISXWzNPOR1CFxz171fZ9RnoF6wcJ0pPrqo+PoB5IRFWON/vhmRhyYvOrv4gurFoo4gqutuLPFuGfECEJl/RNuJW+fpP+xvhczLJRtZdD2wUNHsbv0/uC/M+pw34/ZLGIgQDnIvJJTc5tSJfImgFoXQPPXOAT3M7FWVQZs6NkUP0mm/23Sn7Jyts24yFFTjAWsSE/E8UI6B+y4rYiIQENxjvKhbmlJQQt5Z+glKdnuup7jN9+nCP04V7W/snQ9y47AM5tb14d9IMD305nUerfwStVB/OOaoOoQv5DVEaI3GT+SYp1vIHsfkGS5IQk6FNTLeKKv26uRcg0VH3N6QuB/s3iVvumKLmiMPpr4HYHrHSVONyTY19vLHzoHbI0d7OWon8oahwWKd+Lezc+AMK179dmYc6VXo+XLIYM0anGPEPzr2dcJSsEc1GRr4Lvh1GA8AklwPZd4ll27x/sf90D513A0eTQBfvyEC+Y+5dOQk5K3C4zF8/fcrRaW1E6paCTVpylV5zXneoK0EmAjf2tuXER6a4Eh71g0po07kZgUqXNXCGx4Aieu/XR/JWYiRXieoFH8+qbbI4M7kUvq32oVgh07NL+zgZSNfLYmwBwzpKKo8gX7l/CwToWD2oIjRZZ60mlwqsLUZ2V0duXi03s48cW0zlywQ1IiM17uhEYikcuk8BAFaTA1sR4FvN82cVOSfa2LVzF1skSUVrm6uN5zKaGtb3bHmQMzC4k4b8xXpKkNrBp20oWePdU52f8027Yje7aIHTVyw0mITYIR0ZqeAgHQTbyZJEXUlPDLAHbF6YZNZbwqTDLA9EawOpeuCQHpH35UMi7OsFq/yEZFgFEh5lM1X+MdSXuaSMfF9UtsknKCRYiUupKiWW26nka+vGNMxQ3gU7Wvf8skFFBqK8Z/+7CwG3/1RMKPPaVu3bCUoboAZ+7Lkchsy1h7TvPSjOpRCNq/JetmwnRfqGs0f8eyyIuBxl4wQcPudQBilzUmM4wD70oueJhj/0FiKqWUsObfQj7xs1qg6y0IE2jPl3gqFec48IS52l5fZ+HF91t1+rPd4xL8ULfEKBsJH3AT5f+QP/nFy3sIZZe6X0T3liLbwbzQFP4F7xvbX9Zl0gI5WtG5q23kVL4nNUUPf4tRQFuOZ9Y28H3fyS60JyiDvwUbJdtnP30+ehjYOiTcOBGDRv6+c+2bJEbSld854nZMueZZrVDgSImlAF3c1z9KczTKocaKBIqOfmhlOfXYNkxtbqjoEL+OT80SaZFU6h/0r0hWAmI0kvtqIa+Ttyw4CNtuCLapYhxYsN3/xgSwCoJwwYHwxcjCzZ67Ehxacj0zcO6Df/BOHEw0XUwneMlD6KpnHhO+lz8WH7umax66/OOBXtS+SSR0eGB1AWA3ofRfuOGtNGE3H5iB94eSSaE2eoinW6zdhR/bHxiHPciDoSPHN1jlIqs1nnLE3LZXpP+Dem7YgHdUYt2QZvX4ZXsR+pyf2zxJd68iwyGmEn4G02kXRdCHxWLlUX1RO25vgWBjyQ2J8A5RjA1kfXnGu20OKWt2jG+WpTqbry8tWthyyAFVIZlPYXr9eIGf+jTc0njvdSrjLS7ziEKioNS/ub5HPli3M+v0GXSarsnmyBeUAuE7XUK/Pe5gAKGgorjTsaS94I6zXNbikAKw3wdb1oJELcYioyWv2jhRIQtoLpy9fb/y4Wg4WY6cvWVbWn/P3uWI0cpQqCBEfajYo+2KiAKNJsR2QmX/Eb38k847OgMuRrPCmBS4PUj7ZtINfzkJ4a0xb2+Fm6K2koMcespvQ9LpjTRxwJHWHntdtH4ID2Jrpo8z5SH46vHG+Um6xS7e8lJh8Y0c+LdOto/pkhffMexkag4t0x5hii1rIiW3Dg2wc/63Hou9V7vOVwul7yDUrWYj2JEHb3KgkTfWvgOAY5lAi3iwuX9HWKyFVDCllrS3eJQE9z52nvCNAhMdALfmkyXBpFYyCCPEzfINM4nv4Jy/e0ym8s/67p9z8WE1SUExWpEbpEKY7iza/J01cMNwKXagJxM0Vm1prWGX/6es33l6kK2zdunLqFupzHimodrR11T9yWqsfGc9zbSaj4cYwkiKTFB4rCR4s5nsAD/54SpL58QCA29rMTiF0PGZhnxLb2wovKh988cU2qviYf/kH+Yp/rLNMvPX0+zDUOf+t64QbjNrLN1Q6Dx/R6ZKHQFVegSwGZNch6wiQQ6wkjtT9IidZJmyVJ8zNeQApflegJqPaza7NqYJnxyGJg8LZJrtIZyfT1CRnX9iv8Wh2Kqkn97yz+nGeZQxKruqqop/DYBel/0jLRrQI9e9A6Ozim7C/YGGZIjWw5dW5Gp/RFndpOnN1A00Vb+PyZy3+SlBGbp3Ws+v9YesMvOvVhsgI+FFCPYt8j3t9FU3xsW3fu7Dohgt8O+Ddy1FRgQHGuEdhjjjMS70iwm/n2NBrfGlC0FdbtvtDZ48xEzlKsoPjG7JbYuF5OMe4HkzkZbHw71QMCFfvOx4nNGXUe7s9ZVRPvjqBAdUL2M32eZp9e4lksKllVkb95P1LUwWCZ0j5JOfwdxuMwOtqqC2/Hjxv0xYPaA3uI/9mYsfj1XiQeWXPazxsGnvs+dRcVkwRqqbnLrPSp5OOeL/YZIfZMJVWLpc2KV2cNWHKmCslaq46izqwQTEvhBjHk7Xh0iSC3dJrq+xnCzE8YNNEkHzt1piEL/QEA7VQOD+dVAFJhXbMZYqqaRt8atbnzL8mAEwf2OnPLD+djHzT8/WYZ4u8MYYAAFPhb+cAkalBKyhCg80+AeZCM6iowqat2hCiTFciTA/VLXLzhNtFhdVVv+1ijUe9uRakkRvjCpmg6uD7yoOIf53DtJvV3rWaYtAFgrRUhmeMJiF7ogFLQdx8xaXrC1Km8X6nFaUiY754snQfFgTvcshv8Kihsr6bZzpdLb9LIm+BSMD/DFVffMGlNE/2nqYTKknd6F92rtQ+CQG1SJfQqYrNeXq3WUvJE87Z7Xdmp/PJlDBqtrYQxSKxID4RiD3p0iDmG7ywCMGGXMFIwFlBtYFkmSGr9Ole/lSZ3uIhzZbpTi7+Wyd97ozbksQ3VtuW2CthGhXE/GKuaY/VgCY3ZQIWJ10bIypWYycOb1WDzLniqh3beQZc2K3OwfaN9pyHpiBsD9KbhqIT2qqns9U4phQw8L1HOpse03nc69vO/WQw55yYxAgrgD0d2wyyvASfjKF7+oVnL4qqcGku/3Fu30mAvmd2tiWuJViOo43ixqFb1kK16IP+l8H/FiIozjCU0+mDbGsJAh1wZnfWBiN9rRxbkxSAu1eLKVkLoi6CQwBGYfV8/x9lJq8fMZs0zsweSrZ9cKijMnhxSw8sNWrSLMTdza9BcHY1wO3Mk/V4eSpisylBwdvD/4Rchf4L3S7dJrp2HnRSh/D/kbof+a1htMz6Xx9d7g+8U50vIdR8mqsOmXS64djBFU4Hlm+WT9tpZEpCBn6N8XffqP0rbGX0cPy/RLt+fNfJgzE+s67tsDyKdfYCLHVCAT2ho/BxXATxAb1Vv6WpgDMadIWJIftFgl6Zpa4Qj5zHBtVI0wTyOgGXaJLBBU3eePrsdkF3lLICOh/AxjSGXPIwd4kzzqFb1iUN3E0f1ITAXc7wPER3xWCgRDTU3pSg/kCBCesMvH3KGcdKM2csneQ3Hr9R7Tco2V24pNwvtteETy40MlmiilmfLjXLyUFbRcYPxBnlVIc2r5ZglLLKhk50zS1s6cp65ghxtgpQBxZ7fgGAT+xHAklF4XqmvyZYcglZxCz4s5fEJaISTelXTjKlRstaZzZKVu1yTZfII6S6ANuzlM2JI5Wtn7Vb6wVplbq/AIjsms6n1Im5MsT28cHd1PNYgwvyH8M9xpoyUzoMNIO70dUJpwqqp0nw38usR3UsLGQKeq7kv/U8ZhJCyUlYnwPSbImEma4aEw1okVDEcRKJathBpdQfwJNUBGy35kbVr9Ec1GTsFtKuzkWJVdXJVrcqCB1ri1ElwHavJaPBivYazBlxTKivscjIXuqiI8mIxTrQ81pawO69yaYO54CZVZxAZ6HUtlprJzpAqoYZeQjW/+JyaLLp1MlQZXbk+W92hfeb37QfODMngFsC/2mLKiMtUeJEudgEQUqT92ufvujG1EtsWVxCsuvtXEY/2tCfCnPtoa7Vsx1R8fw2poic/crLIV9LN0NbRmoux3ct2b4fHN5rHkxS4Bf5AHEOUfmjija7RWl7DEVv9HJRSqiIfX9cUbDURjPiUPBMK63yY5jx+RlBZB8bEhuNIwm72BrPxRa5o2/OgKAy3TjvnHcwT4z8atoW035if2+AYr6DFf1lt66GzW2Tj6fejq6d3wasXPvPFENzSx8TY67OpwXiLh2wx+rkI4VLjJVyz4efP0Q6alIDrmYQADfJYKLoHbdTjYO9crNxUGGOQIX/mO3TQOm4ScELbbyNdy9ghtMuNiqT4rH6fgNpFJ74vVCrJZvnueLAvSFJjNgqvsPLWUmh0qGJb6qTWMQVJOpL8aOunFkCA2jHC1wBxf/T6ZCHFvjbm+2JPan4is6P0Rx6Ls769xmtlECkhcslQeEfi3xoaAxtZvdH216tayCLaRwTXkpzU6QSI+bXF1XE1YtSXJ9/hkSgcUnSU6RHSvCFX4ZzAoUBcHUSpsnkzYIvdi8rruETycS7m1P6Y8i+cHlRMyhDTDXm6tBr+L9zzntryIvSy/0zISNndmNFo7k9tnzRfolpDdwLNFlUUyYZ07uFi9cWATmCE2RnrJOhA72EN3xMm8ykiuOaMj3DeYJsvwF0k0k2iQ9YzBt53/6C0kcXvNlYyDmsY7Ods1jfNUYEKFOfXuGfgbWNc5129FfB+jIUxLBRGej69WqrE24W92jURYyXkrtaKeZl30G5jkm5e9003dmDEiUxtgAlJ+lAS4S5R7Xgts7Qcueqzs1LoiBcka+cJthmdn/b7LdU/Kl3xQJ2N5Mlwb/EJ63DiL+E6alxbFbJGGP5MwgiVmY3euHhQScuCxDGBPhudNCUzM3FeLn/LQCboXOysEzCuyIBuZPVaRUAt4GFw1c+VWvLUyBbcT403ZUhGWzVC/N7t5FE7X+sQlYmTB5+I5XdviVq0bjLtFg0nT2TXWonzfcIqzgxD6w9ZK9W7DBcDHmRoX4bRI4e+iGWpbLpEBQ5dAIEfdFWh1ILenJBdPqK8Z6IpMuxmvQNPTyTRI4m0oMO6NX5Un/pXEJSroT9XY4fv010NnMRlvp8eOegRRxEgFOot5DiVk2I2lU4N/nQgYdgiIbmBAzzHFky1slBBXgz18NdAm6o5uVkvebKj8VD3XXItypoHx0t+I3Fav62to2hKAUuPk1ea4iuT68ELExT/HAawTFBAgkbr96V9L4gcQIJyJFb+XHunlmpgPP2SWWw7EyrUWmpkm4YQixxJm38P2GID7eYqrxi78LSJhmU1HQ2R/k+3owh/1dEUfJCjKhWlPmR0Vcjv9wRTq2DVk9ruI0sMwkmqmNE1dNWhmE4QRw+DNmiCnMswZiL9SWl9FHz1Vyk8us9FNtey+m6UUv4EZ5UIzwJCb7nOiL+nJ5zs+FhK1wM9RI7QrwF+96JPH5jn+tgD6zrRywK/tujn7/U6U7wiz7RbfvkWYkH5aS1c+6Xtn+V3xHHOiCA29Yulj6OL27bbnkRbvM84RKSt6s5upeiWcq4ciFoBqOXHIDQsgNzopSwca/4ugpWI6rve8MpBjyH56nne5st0bd2aZMzZObMcYkdiFjdhHPPU1NYrGvl5mJXIFca/E1CqEvkoeVudmcsUMV4Dp3SM9RwHuFnwQ3HLypTHU4d2wl4jHArLJ7WxHEjgNUo/ieo8hfk9woua4lkCa/+ne5TjbZPWvAg9PrRlM88P/7BMQonqBw8Z/IpnpcjP8FvE0o6IapHWf0gwvoF+iInKs3qSz2efi5fA8N+JNj3niozMQ+YLG7XOLfu51lelRJPOLU5c762A39xRe1LwTb73c0aG6JR6cPHX76EAfqKiWxIVQuJU2OqUPBPdqy6BCtzp+4ixs9FrctXaL76YXiVo/Q2zRt93I8Ewsq8CnpnEdERbVQAXVkZfV67jxqTKups2R/g7rcAR/PQ04nlBTERmilDYXFUH+PLvUaWvIYKMVGXTK6xLugM7T/rR73deevSe+1eoMSVAcTpW4ABZ8Wc74GS0Lx7MBPOkRDkDfhQyrCINnaPWGogHP67BoG2rrCMpjZgD8YenuFPsiQNqetd+zw6st24w++PJjIfOvQr0chjqF1fwPsdqHU8kc8S0CiKh0k9aKOLDtBqCfI4kICwjwosnjA2+dSHgNDFLMJJlaakitarE8TtxZc1/cuXu6jPb2yF6X5u2HBO5CX+Ip2hvH0ERG8QuvGAQQY+F8prNNNwth35nM1v4ZcjPMgJLbLcmU065ud/OH1Nr6Nnhm9YvzGnUz7SCmK3ShnP7oqyWY0Mg8vsvBGuk4JoVuiZ5cKzH80N+Hj1m21VxHxCIs/bkZNY4DMuisSvhp9OOWCsz92oDK6J8tCIEl5iBOnLR93CQWdrwTi70nEYu7j5UvhQaXHIFHg0DcqmNnfBFnPOz0N+A7+pqKi6kIfoFa5BVfGOzrcWoiKsM4nxtnkyik73qeHo8JJbmpRxN96cdjSaTZFDcu6Ier9dwHrqVKE2PI2Lx/2+78kFaia/drEzg+IBO8TZWeMHhiqid6JwJpdxTWdtTod9ZXD6PshzmSbkCqY6Mbr2ucfBH1UUCSMlWzFh3ZwfCF1wy86Oy7XKPO9RDAoHDbSQBNLDRl4adyoW5n3QJhxn73OJ9Qwf3P3dHWWEsWfLv6iNPCzA6nJ4m9YhLWm0moppYTPYTvLtEiQV9E/B0zZw/HJ4WtBcoGYth1QKnUdzvsJ8CEyN8QZmNlWRTcAP9FXv06h00aw/X60QQw/VBP15Kgw62EtGVAtwvT/V0iuIdFkhgFJhm/D7rpjO3XXSnbfZqMqBhNpcYWytKqGJbIZU+Gf4aIxN1eV62YLGZEwUSrLl6YoJfMkx9lSj/3EU9C0cixddriRRoU/hgjhb2DkhsF8ydAG+ZGMRYtaI08rRwgrVig9bteiOwho//2AxW84M/kOZ7fnAUzAMyBFkCslUcnSYUrvTkwem4ebIl+s35mJs9w2Hy9XNbotC3uYzD2CiJT9/5Bn5WeOMXRLyV27tYvO925S7B3OmBowRTY5BQbbfVLFqPUw1ZdQ7sBxl7Llh6CZ8ooMkqBQKM+bVUKvPnulrh8+B85uKVjffvFR4ukNeVk7Tq1M/05ts++nxYkt9XOp08RFuS8haDxZAZDJjKJqLYgjx8U5A5H9umbg9Bl9ME6tq/F3jDI7EEk4jXfPnpozHD6fv8Ak14NBm+c+XiS38Lk1fJyke2ncchLKPBo1gMTWsH/zKQ19t+Ve3mq1pXMVvkikZOpzc2rNH0CS0N00f7lWUfhp7ppGQLRqunfdUdGCqNWwqlao3Pfp0HPR9iORCnEHuw7NxX9oF9Hecc0SRzm1gCP8XzHJ5xkqEPVOvqsANq+m2Yy25fSOGZ+87DocoEb6XgDnh0RCaxDHzwP/mIxzyQJ6YEgDmPgbgfd6eYrIWUZk6m2AEg2X2ANBTIJDrvXf0QuAgOslr/FN1ce9kSLjqwOrujWIXq90HmuaMFMxaBpUBLhAUJ9/GkqDkKvmCR2YCTR7ljnl5A0cNj4Xa0O2N/tFDuqTlHdgJDNdxgkY48PqtAABFN1N/OATvaf4YBkMB8P6gbmE1EY5LR3DZ4cdu8yqPusSLKn2981rRvpDQGCBBCZ0asGORYG1VVTNwyYGeL6fbNQddzlXix4/RlPDisSgkKMcSd2Swou6tB41p5sHE7sGRPoTlxbjwtqAdJfHEGpZ7CtBuOs/Y3t1Z42BA96YA45tTedYeK8Dvg+naaE0SR/fRBPRmkP8JCUmqHgeABZCeVdG/BNWiENqojcJDrBB4WUs7Go4eVJ6ME7SuWS1DlXOOWXxmWXSpukEHq5P2NL4Ota8Qp2lSP+PUJR6zCyUPKSO0seV+BdYn0Zu4ah6BSjnAhqRBQOEzcmfBTVo6yPnsEHuy4ESx1RF59yR++S5+GPSJ4/HK/g+OpvC2RzXoKsztkAJ8LBJWSW3vgnsSn/MSjwCWgJqm9NimGrD04UgqeiBtfZ23Ms39Y9+odrxozvzQuKZ3EnvgeMjTHwqCdoet6DtowqzoGBemsUDmwl4LafhheYk6kuldWvze/4MLfAfqoC8qDVOT3PBWEkniMVBW7+oogGTMVIBuTwPW8ZpfgyyPt5R9Sp2XzlwDcQdK4ThRr/az2I+plNywDnLFKycehQHfQcw7BlR1O/svsxNl3iVFQoVg5689eGyzM3OyzPAyhU7cPl8UuDgY2xHkdgPmiFq7zyJxKuZFVXKSFgFs3qkMD65ehSbKFUdPXY+Io4ZdTLrfZC7wALivsQebgemPL3DYbIt7kWWlx4LUJLRwW6D8EbXDr2ua5EZ0EqZxQA/DG8RXSu8gHS1rELjjJg4Yafpc90B1/NEhLyi7xZcf77yWiLQPrcyrNhp2ZNlZw1wGovihk2vGyreGiRqNykdzR6zu5m7jOai9rA6ENlJ/7dIsYFSh9eZZ4W0wTsAoZ9rRcSsT6MaH5AG/dplxu5Gij1QL8kE1iKJJWDVyHAIFOl945ddU9Ox7vzTGeTqX4I/5PgZgqrZKtEGDfllyGR18FPbpRS8SQDznL+gVEJ84SlrxlcbEMU4QF1aJ/OqsHs56KwtOCZOlAoI3ElWR/T2FwDlZWNMzf+pAN8sYNiY7W7zpuZE1cLhbIiAcf5pCh0i3FbXnLS/O2bgxXo+CCbPdkghhZUAWw8kjSnriakViW2/uEM9YfcOSH/5uSi33Ei19PCLjYia8XGl3MFOjkprOQjEljocLs8tiX5SZsNmfVdqI4pOonchV39lihd7TiF5uWj+jV5iHCHZ3khyG5NKkVxR1TvuDpuxyF88wqOmIBeTF3xPS2fxsjqe36tHEr5JOGEvwwQVwF6I8q6q5hs15aYZBWy0/yKIzUTw16C0Vl8ffESDb+IS9pWg3jE1KyFi6PV98Qo+c9Sc97nhxp7Uenviee/Q70NgDaBo12yll8VtcxWvtc14ch59qktUVdCEEzZZZrfu8qBK43aUJ9ddr7ij7ok8tln1a0om4U8oSHeYHc1smtrCiAzYOTXfzkA4k4+nqvqCb0HrU8OTkZ4XKA305Ldb5UXGnEkJv+wG+lWJ0koYIE09TnA3kmkqDUr3qSngrEuxYxTpz5NuzdtRFUNwyfQhSmYEwGbqvvY61wwtBqNsxVXm1N5eoE1ywagm5Q8wskIZ/ZstLOtRhfVWE7zFvleOwHZWfa/LKOXjsnz+m+bqzyt9tCiYU3uypn9KYpfHmLaQCL9v7kjPBvyCa6PEhWlYEzCnaq5s7JjACS1dBhsNw70Ktz2NEK7AAWtONmjUhbdzwOoY7+1IrbHJaHN/8pX31gKu7wzzVxfzwbiqjTqM4+1VWrTFlUgBCTRPy8OLenFGtdFp85t5HyKjhqOIrpgUuvl6fup2X33HYY/VNoJXyBjy+G6KERD3OUCdgp2mxBjJzDMJRk1n1NxwlmMlfDKioZwaL+O1Bk26UdFOECV/5hAPL/7KiBXDNTU5N7I2dwa3DNuVo+QtFUvkYpj0/+HntzpfVz8LIrIQg0I64ssVcxkbGcIRMspw6hWegDMfGXjqwcmwztt+e1hGkt9DEGQX6RyDPXkHlvbV0/5yyS4JFMgnzadfKgZXdYqcgwQYgGgXF7Khb2WQU/VQhrdkxw0Qbl1Pa3X1/EY6rCekt1a6TJsAWZ+Fz75lYwAvkI1svtzT5kByffF32RtnIjkVWOluKrXezPWJrD0m1K+fgz9cn0b113Q2RZlO3bFnt1Vc7xyTzpkPOEMV7PA1Dn83HBcUWWEtmUZ0qFMjR3gDb7N3JWzAATOGrFFOINmNrygx5LAysPLVuSu7frAQAZOTU3lR8jiVmWyase+Mu5FgLDpF1kqojL0LV3WaDo7Df8YawMKKJX6uqldGzHFsKYSx63JFfVuJjKrrY/6K1VFizwx8ZcXXvxZeEXt5KJQX7G8V63z1VkKMFMsTabJ3MPKIE9/+zFj1i8hIngGMMz+MhXKz9HtpFMo5EonT7TexXXAkl8Slbf14OQPxPvVPcrzjR110kjHWQVsUzs6R8yNGoKDtBftJ9gnLAfRaD5ZBFlk/F09MzawpYyzr/NnzKYv5iJOj4rJwSlGgiET6vcVP0igUx7fa5SJIkrd+ZfhcEYcFJZ4gkPCRWf+X42dxZm5gwEwPRNe2aYXlkWUcqBbQ9EJ5khK80YR87CO/H4mQCZMTJdeAUHltjzYecZdzdNkt+xaD90Gg49o2jdcj+jVuJzwNPkOlcn7dmORpcsAjg84FqNfqJ7UGJAC+Na1MB9+nO6dIb03dXNMYZIF2IwseKfY3KTXDrmDwJ1L6CwyRzARcHpSzKTmXcUEN4uV85cOwxMvrWoBRWAsm25RsGGvmOMad3IvW7B5Np4UQwuPgfBNFskZtMaW5qNmqMSXg+xERkGu4JVrv920IZ9OOVwViT5xEQ/O8DNobOFUWK7KHuLmTkSSXd+nKfFwcadCQ3lHdcV0riisDyraRMNK2o9key0GO/JLits3ojhAjrQxr3/1wH0ktErQGN4oDzTPqEVsvho0K3BFzTa4kx8ViSoXiH99Zg591Q7MqidxrTvPN8+s8kBu5j0wGwYqXNXFL30pL6LxhuNKg72lti2vNZ0eKdHHxoQPNhBPT/V8NC1+Xo0UkMkKTjTGoChrLFMRgRpuHbwpUEusg5HII2YiNtskicUf8omHngoAab7qwQrpX9bINQRBWIfAI2c47laniMebIOBaYCQwZP15XRYMhd6UVuipbQ1jirHnigvwcJ+xqYyAB3Q8mhtBWO147UeVpAUpb+nRuNLi8ATLaitPITIuHrh5WaAM6VG4N3oBCPs43HZDX6yOKvp3WZZ/5I8DJOQ4FBxk+NjjErODesof9h9zYjU42nrqQB99+8+ixPYDduaKD/+XA2hsMHyiJmYLHwdtbcd8IcjP4CXs9if0N+89Pjm3+gk04g1Jz0FHUu6GmEFD1kq44TRr1g+smBReH6WtZ9IrldHvZ4/ZNUBgzmEnhVLJveluf5B0+/W4/SI6yfhMTGciSACk6eUVPdYvtkOT7c/jqSx6O4gltuFvV/5rcxjs3cGWltssmcigjKuq6+J/L0m/srY2JcIX2+fXKy8HB3q35owU6hSwZwofA/RHxLzFmRkYgklRswLn3OMmpe5ng+phxTzbQo/8tue4scPnlvMELIqOrGnEIL7pGYFmPJz6nK94vjhxwahHQNZSGvil7SV4n7YeBdwOyhSmjDWaxKfTEZiZg8u/5wFX2qrL/aGVXi5BHPCo0sGbepqi0ZUQVgkDvbv5xYI+9tKhUXS8HqmmUd5hRYl7XSu6QsWcebTiQj7WcFNeUN+Vv5A+rF5D9pepP0VvouQWnbZ04MU67PcvNmNUnrldAwEXV1EGMDKFXgubLkFjg14Td/x289tH+11ayBLxBSeUdTrLGjgcE+KhEIyeA1wH74KJXJt01mQJmjLX6wPIMHFqA2CrhXvIhGxYopI+tVkiT5CTH+lfHddfDmoE7AWoC2TwxnjXfGls5ddXH4Xd5JYLNJb9tG4OutNGYh57/f+DV07iKp16k8VFvjBsWVgpEWQSLyWqS/cWqRzeuisa/IGQ8/KfVtFVGOY93TinDseSEeXcaGiUkcpcr/zbXQtC3YDoPkp11lcqxfTalxlg9t4xMwqT7tjy2UxkNdsdu5lYCbWwxQ/tMG2zAL0pyzLaPGKAe7dWz6XOFXwpGK8L1aiHZM80Llzsv7KGPHIEC0QQpLr32DFb7Xnu48mnnCAHkswkiXO01qlrw1d27oceSnxelt4R5sF18iL9EyzQARy2oqPF9yEbM1mTanDo5bZi1jZH9ZfzUNNHVF5sInHOsoaKpQTMUhUcxLdACFf2LOPMGXjDP7I80nV/T6V3V5eK8LBvwAwPZg4emYe5Fpm2saJ7BwRH584PRL7YMrrM+Lj7zFQvCAyfAF8QTIKR3czXZn2xxmiv1nyz6hxoKo2h9EH6Xw02liFNIgK7va0ux4s5j3Qrkl3sagJdR2zeWa7e6niclQMlofwWKCz2J+bIT1q/C3DC5etYdJSHQamzJvBulI3g5w0i4dQ9LVP5+NoJJo/zGHpbPy4Ca5yUU1sJTwUa72fwyryEHIMYjHdrFfP5aDBuBQp1M+LwbKvR3IMWDNmzZBV8rtr2z1Nocwy2HWRJD8MgcpNHpk3onIVkdAcFUiBy66YJnWFoXnBvpgTIe2pnc8AVp46zjAhzdjjThlSeTIAQ1IOfHl0CsKiQlmgc9WoEaqRI3qeX4HyBUrSC5TBLGtmEX9uMbn8CozHzcncjWkNty7OtneJGsXKyo7Foe9MTj/8avpKH0Kxijb6qlja2Bkka4Ax8TbeNEGrG/a/OKvplFWw/FuGRRE39s1rUuh8mby57Yn/1kZuFhLINnEofmtO/o6E9itJ+4t3EsPkI/8aCFXEKjEDHV9AHylY7T3TFc72MSZ+kMCM2ZWuM8EJ2rMgSxsP5OsHEgNo9U8hM8vmWi8vLnLEm+kV6yBZQHxu/PZloUnvWdZa3klekoi63Gae7SU7gkpX9AezMdDPcCdlcRdHy1A9AWRhw+1m32gZ4ZDUSSci4wb/gvR0ca7i+FU0BViLSbhFoPumJR7A7WcC8cJAej9qNDcOKxYdCQ3nxPSd8rbvnki8atwtGyOAVaHhUrv0o3rTiMpz7feLHiGcqTtF2Ucpz/3j0pN/MjHK7q/UInLTWk9iqofLzmRmG/ux/YUAmhCQJX0b6PJ7o1dz80B3tvkQRNCOq8GX/z6BHftjjUKBMZBmGxx6o5QX0xeOOX297j4Df09SvTBWrwEcjerlgHV81TigyRo89USURjiN3Bnh7xjV7nheRikeVsBSej5cimc0GYqeXjw+mg6SjiAa94e6qamOskCxkKyvrlzGmEkuIXh0EZ3H5LXEpMg3xzlfC+/78fX1QekondcnT/yrq/PuJvv4IBSMAPxtTrXkk8LUZ6JSKqkQ1LMvHr1FWt1JXZ7ltBQSkjKgghXqWx7teZTlKHN/KA5lLqHwB4Yjyupm0ZFof8SPTIf+YK+ww8bfvaWMC9TD4syxlXEC2tDCtWuIWgpN612DNfxWJ9rtCoWDeYmjwBPSBE4EpVfuecEswXnNXBxU6bM++o4TL3WAtdPgQPZxRrApSKOYA5t7ojv63r9hAhmDzZRbnmxxj+7Ha1cLCDeDDvVvdM3s7wWHzziFH0GPWDKjN/3zxQxUPHjv1YXkditiOlxcQgvmAELKk27Qbabd1nT60ZrBNMKqcVF7tH6jzD+4Vfyk7k32UviOoBiBxEn9qIRhymXlo0QO89KteK2I9ZLRt3TYcwLgQQmHPxADWHlc4uMLt0M6/aU/5rR4iOLEaXfdgfeQ76veTECHQfMVUMoSF9gBh1jTRFugsq7gJfSs+bciT0bO6L16aSOzw3UHYVMyFMrQY2VxaG6s7A4E+TQGd/nVuvfoVL6V/cy4oQ4+VTLSBSJ3mU+S2mYCFaXcqSHVHnCb521Zkf/Db/L17ZutYetGVQdTSqKeacofxrzCG9/9gK6JbKSk74zh0pkBY6EWxxw1qrc86PH042EuocJFJejKgi9HUZ+st7JVI5oHZiZUuePVVU0NAhwd0Yl85Iipq1tRZirjafcF/giOFoLJdmrwwqvCDZMC64/gQuv8yWzQJMWKQ47ADJKpCHR4vJuaoZ+8nXWlt7IPjXo/3FM8wDWsFedEYVJLUITAASRiEqyQnY+SMScg9yY61uj4s5iC/8/znjT4jMqtG56Lt4WvMPOWR26Eb4GAK4F/fTes16gM81nyUm9Eu2ZHJWQcJWuIZ/PbRi1OHoDGRWBLauCaN+QabmKWasXVrQAOvDKoIfYWWCy3eC9/g4pA6I5huzMQKTKj+R265xpubixyd+YHw5Nedb1mBv2JO8DckyD0cupySqphjbBQPm2FYOBbPXnUv0ivFPLOtvUnz7FHWrVQJdoPhPMHGCDAHoPgVe6hbpB1bA3AuvJlW2LjxAHBQJ7Ee8sRE7OP+loziVZoLfMPiYV616oubMLHFy+AobK0YIalJsVj0jT2Ih+A748g8+Mj0QoLe5zo+usCp2QqtCmiz0qM2DfSyKTx3cYUsOD99KmiBEXGN8o2EW2LtMCKMbrcD4tqX4nZsAEhjOL1A/BvuYs3GUy8w3BqXCGpOPpKBajXtLCcCWKHWrBBuwlWaFBF+4CoAANuvVxwC5wAAAAAAAioAAAAAAAAAAAAAAAAA==","minivan":"data:image/webp;base64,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","parts":"data:image/webp;base64,UklGRrBGAABXRUJQVlA4WAoAAAAgAAAADwIADwIASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggwkQAAFBRAZ0BKhACEAI+eTqYSSSjIqEkM4q4kA8JaW74Js8zv9B/eZhltUP2O84fkd+v8LfMH8M/gP3d9k7KP2l/9Pod9pH6v+V9on9v/5f9L5F/Mf/j9Qv81/q3+w4J23voO+6n3z/x/5f1V/xvOP7T+wH5of87xOvyX/S9gb+uf7b0hNF32D7CvTG9Ib91Ce7WvY23O1jOS2u/8dtzhx5PMGv3WdQGzwTME2i3DkA4c+RaO/Cydm17G251AaQ1Np/xtAxjTVDm46Hwia+X2KFexRkTJFVfsyIVC3IXAJ0IoqlUgnGPGi8dBs1eG9LZPwXVu75o+8cH2COW57v/Hbc7WuYlq/RRjfcmC1UiRE89RnV2o4f1wFkDeMhZiyDpO7YHcTwNjxrFcyMc/8IcBxJPfcLK0neHB/0tyYaWCsBrhVbu3YAPp5IxrQToItui7JrbUtWblLhq5sFVjwHbKzbNybzb3OAejv6umyKGufXWRimgUqlivcnVgDmsaB41VBCL1ltGXvtNQY6ykY5ZFXULgAG/JUny4oK41/Ge0q2l3WqQ4BUf+93C5m+vKRpoQMXd03sWpDilpsDo35LJZ2amdDJHUHPA9G8M5aDKlV7VTMlUfJ+EKMKZZkcnkC8jj6sjk9SJ42NfepvshgputliGi5jAqZUE0ocZiFgF4VuYrRX9/Ag13Y3uSUDnFe3iR3JNtzTroKpMDabP/nguDbI6Bju9JW/JScAjzPNZi/lv3m518D9CuN1geSc9HAVL1iRxOKRWJh9haYGz+8/liLrBLi31cphC+/TO0DQTxgGqWAE8Cfvy3tZHXRnGXT1bpttg0w9l3JieGk3Cnsx4jynlufLnriRTNY3K4ReqM57yj6q1KN6RseVl5goIq+CIXUgAdNV6+qVqQggC7h8fO6NX44wUkYJuO+5abecglwYpJWj2jimqPk+sK9CZzAtur+OnepwHVyjdqnreGCYsXdVwwSru6orw9240XmK3D2jtcyPJJbVv6BXsbdKSZZXx/IRT/jGkG+DpDKGen8zIn+0BL5M/mPylzfN3i/BS4/x/6t1TzpsEsoDSFxryNHhlgZCrkPYAt0IM4PrTjXZ7752wuj4YXfgZDUeCq2w3xdgvOUkQQwhq9l60qmQQ/Ga+qWZpHzokMKtoyp5FnTLH6OCG4zKTjh446DPSTptaUJBnCcbDKMMJYFWEMoU8xWe6qtiBCSomd4xV9eKb7YYwSIXEPueJ4IPFkT1ZdNhe7cowQaaPBUGMoY3sAr9tJ3yF+IVMZDBdruKS2ij/WKPlucImQYTVcv7IQ1eoyE3t24ErWLUu7TUGvVhrjGcYCdGussSbutkk00A7YChW2TEOSX1V1pY8XO8AAdbvl0upqI9FK8W9OqZ75Y3U2zq++hpXqXTuHO/bZe8tTn54aIhj8Sy+O7GPnyFRoEhV/wdUcX1DetXVZgvecRkvNj6D5Y+NnC6Kr8TPsICkRflTCh+XZMpnAcpAp5IweiAxknRFQMJVwr1y4TR+ANJbUMRiSG0/47blW3G2k33UwgdnGIqIx8VgSThZsn0YF7SZ8YGGAXnySr0GSa+5I/dKZwdgFwTBQ75JFHYfJIE39N+4SeEEarZB7BMFCykaoddlIp69wpGMs6hLjTf7998T1gG1mz7NNoHrc6gNeCuRoADNek3diD8Y22q+iYkYv5BVKk5K87BA/E1J7zYxrbo2zjdVSAZAnBjAwAyknQ4p0XS0IArXrdng0D7U2n860ztqWfQOD8WnFc/C0br4tuj1vMKwxTGikBZHri08+NNrtQCuOMmzDJo7bnOW+WgcnXz7LO/eJk9JSu2RdTMKxICU7kDc7WvY2getzta9U8wBeD3auZJpalTRdWeQHcyHwP4Hm7xeDMq/tzHjB1KEW65qO9kFBMbtqV8/xsGsTYhoJb1K+XCJHvBhwWlivoAp7DurrkHoTR+uCcWBM5MPP3JIJqlYbOkjEcrDnSULaa7QqVz/I9Q99NF2+iUzKfd1jXnXH9f//VkHT9/6HP4PbA8ix/j4aF/gHqqiU1A1WhIH5laSiZOA0wiqTMIcYSGQUsedpn2XXvsNc8TnCn9zSpHl0rIBgxAgDlrIQcnjiOGzM7tOTFTdsbZ7kOvEV6E7x69nzVmsLvLYKVyoW33LWU+cI/QcHzD47akRLgobFeMq/Uw+4fU7v5+jxazrx2D/5HQaTMbCUnZQitLp7PRJR1BascqCId6k+WAGAp/hhFtRgjpa0EqGv/ALNgnoNpkIsOM2tTX2UQ7AXkBq8taqIjnAJwriVuWcZqE8Nz+h1X2Z0Pm039IdJi3gDsCpx4g9yX0rcI66mLsYNEuDhMb4OuUMQwbEdoi9bkAwZXsCN+09hVIU5VUVVoePCFzRx2RU+gD4an9jYjpd3Ol/gO+LIXsq3MHNZwUIfNUzMfsLCXn2a3kL/0UI/IVoSSpjrVQmwEKSNQFxdyzn89nH8xkfHWjPpI+I3Yd4kfY610taargZCLMeqM5du2BTfqCzddXmToDwNV/EKKK+jGVC5gtoiTSRDfucFpae4eWnfGNuCv15oDZRm+1jbcfceGGoXo4tf1JDTdbwyoz0V5hBdYDxp3CDthmbyltkj0cnJcDdrY7spfzVQAc8ujMLUhxzpxtrJ9woLDQS1tAvfyp7vpALgdV0WXZuNfc18fuMgpDT9nzTbMiE0S24lSvbpkDy1lM4XKOh0/vQQ5OEAIDXaHBaeO252tdqk9rJtd1xSCTVe0KUOY+Ydf4I39MvhWmH2jmPPum/ot2nyY55MbePVwoHrc7WvY22D2NoTmjBIH/jtsCiVTaf8dtyrt1n8x3D/x23K3d/47bArPX8yR1Np1i3HI7Ql5pU2n/Hbc6dAv5qCzE9Qz8J16GqbNqqtojCtFMOI0DsNUA4/0kzu6K/V4/s8GgkD/u4s3UODiBqEaRu+ogOUMqiHTJ7XmdclL6qdN+24sY83lwnr6E9tCFoZONp3MpCmSkoQR2+KdvLn8Ibhvxo8PGsxHJ8/PrUeH1jXug8/EGLEjNTiQ+S0hdNYTtGig1+dpKxcNrLzSc/5cqx5qnvd3shRONt8IIYDze08rsNJA8ezy9bXl+/NAZoXzFb0w7pc9zYc/ZX48Oj2m2hq7AP7E8fHi49AbSJ3cLwAIWbkSeuLg1nihi631HkSKUnpE/dKoZZseyPVHDvmj0ADp7NTuQhNMS0mL6A+zb6wnf/MiTEZUHCEyNZLpr9fws0VALfy5p+xMDd0JmLszoqtAUN7/K2F9UtAt7DpXOmjEr5C/9IQdQdZO+h9uDqs8/roM4z+J1R+nV1IKkR7CX0gSIP6xpeBzC0UYEcwloKIX1db0gEQPJgkPZk3A7giJVy1JZ/bqJ21ysRojx/Y6BYXTJZ0WP7iIyyid1RTczW/77Egz3YiubJNKZkQcGlZWfYOMfoLW385heKXzVoObDNT+Qc8icNyLa/sKhWasN38Q0rwyfMlROfWbhTuVd0jY8YXTTNnEFoo1QnuCO/o5sVQtKox6b5TdoQzz++od/Kd8D/jtAqm0/46zRdxI7sr6rmDg3NHLCG0/47bnaew8dtzta9bqR1Np/x23O1r2NtzlgA/v8AgAKu759gCZFkXtk355tv9RbWOA/GuzjXUXrgLW1gm37Q9lzeToN4GAbpiGcUc95oGUo8VqejjemLAGpY/M7DFQDlGr396DuyJZ1cwGIAcy1wQAFeWTzO3xBmddjhXlfpgvjrYokVUNuklk/DavtwfaSVqEPTD4SBgu98WfNz1AHTBYHHufpxN9XIS73hfq0+Byms5cl3KalZ3KeVQJ1xtPChZGkZNsdc7OMWTWEM494Tsr/Eon+H9ltv0+18LFp5sZZ/NbOE0PtBlTLKoOEEQnaInxbxYEBkgXMzg+dYeW7TZIeoyxl9quBInG4kBiC/Ja3q2g7vySv/Yj0/AqU4UqZPClFM0owpqfzpbHyi5XQlKGuzCrIz3ZV3j5ZY28QNpk7EsgqEC5hWQtUXnbMjiYkpJxPuZe7Uv5a1WlpdeZFeurg67L/WBkwS62vr9IPvyHhoDIwy+7ONXKetqmxT9nUKDevf00hmGJ43LY/n9OfrpmbOcfk3Vcv+IHH9zjCErtkiE2uCX0reW4yr1geHn/chhmdHSyS9Ovwtj8NL+rj0gtKFUX4hXSQfQzJWA66RrSLFJgKQYjFrSDlbfijrQf6bwvPqt56F82nX1iCYAABEQ1bsxiXTTN0qnmdbH0I07owE2aoXpFqR5Inw9EIGSx1xkC1eBoS0tLJa2JbVDlKpKrCHut69DcRGQpwOZnZRkt+oOnFVMeSdWr9E9AN9I2ufMDIEpQKcqgSyg+DReTNwAOSGhrv+wjz6fDRonrkvxv9WcBrWxcMgJ3eCk2WI4OBiNwJqNMN0i0U92QpkW64YjKkqpTwwXOiW4BJ8yn6I4mBCZCPQTHjO6xZJCWKzF0poeI9Zy5UG4O8U5FNi+5izCScvZ/NMkzneZBZS+yeWxpyRhOUSmPZ64+898YxK2VljOhfdnVfMHziMcIBk0Jqkhlj87IQPQQpswPt3N4Uk0j60jD3uXHbayk+LzPfYU2sILISoRASBFITsnaSbnPsluxxuGeZcRdn56svhOm9dXmum+0G4ONKMwcixNqZ4wKYsqnzBCrq4yQq6uaAU0mOB+ftU5mIkKOrN4AAbfNnfpo/I0gRs+K+/fIDG/HKeGS7dU5TnV6+H4lmmIg4nKA22AhcNlisH2XQxkUfCJ7g1ITrXaKJcb+1tx/nsbs9tO3vfzdrZDtGa5ErNk+5529IitpCegRLLe6i9JdDdt3oSxBmHy2iBvsSrtIgsY5wyyAFFugnwGau4fmLOg6k/W/oElAdXdNybKB81mbn6DQU1FLOP3utAqsMIu3Owv6UA/iDOXvt+HYkjgh7hJpjQXY+bEogkZvdwgJvxl3wUbHVMg/ZNr3gyQYSiv25e0dBoHXiTwOGedCbJw313LxVespau7/rHzZhzVImwnEqdhl3/StwBC9rH4asjemOOTKC7ZH0bPQpEa2DqVWMplYAsM8dK74d6ay8g7a74Tm2+RW+ZMBA+J2zAwnQdc3nYLDj7pLanchKv58kzN+mklxPuYM8n+Refuxx4e+OBMFkkC6lWzndlXWzrN7JLORxpbZpY5nOUxLpGDLQkqZrA/+ObWb9o+tdD8oizN4xIXe2lelxo9FmEx8TmDLc1OG2EEoXSeJcZEQmZy/5lCWUAfh+2RRdA1yz95O20UmOL+7aGk/KJBQsqPjHvr2/p3pUr4VAG7mgUdYlVDWV9ayO84IukwJVDsc4F3ZGcpnlwWSHMwAQgffWqDUvdZKKDujCiwIkzCu+Ggk0hys5Kt3IrSQec9qglC3wFss5Q860lJrMk3juzWjOvdGYgIU69xsiaX+XFhCYoRMRrN01YOWF7bCAVDbimD8U2F1/eNqVo+bYwqteort1TjapYDusjGNr3Je9ptrSjPWyDfofdq686fpm5QhK6Ux9m7N6sL+zdoPuPIp5UxC/hlG7WXIrqobogcMyCYpvnZzEHqHY8yCFn7E+tK6EzT0NNDmP2J9U/CGcKUE9GyCfjBOsf7r3OuVbLdcp7Cm2ATsj8o6hIU2MzS0caokjJsjoOabnjH3wgSZzlkRIk6B48Nb67biUYeH0CyYmwqBdpFTTuwm4KY9ajnvrpr+FqvqgJ6cy7PsnC+GIWaNyBFR+tUOvw17mzqLTgfwMAgmrB8AeknIKwgauhUsP75Ly7UiaTsKVg8bUpJt7gagliHVcxSB5CyhqJJvsOYbrVRxz94A5DHNio4AAVUCdoMM+lGUXJrwKpuEjnVpJCyoJtuvuJpLAUD37NGT3MFJOHq5ITRJhxQ+wPUyIOMDigi2KafXOGG+4ixz0wpgaRl79pNHD2F6Nmc+tWJlfQYu1sterJankO0OtxwQ8W/kLCtBzUT+eCcB8sQDOWopctD/I9SVn7n/hWxogUwRIalNWwE6ohK0qV9ab6wLxSg7fNb/2/MBAiYBVG/f7xq0jYKFBkiGQQjTA10FDLLoX5R3FeeLmNUCh/AP6Kmd2ikSx2kH56f7KRl/+krn2+c/bck7tih3B4tqiMZ60Dqlw8JBEqMuLoIPhJcLkWKWYGrb48avsiwAwo4uNGUUJenPSSfPW2dtV/onkNNTui50Nn5qJCToGrwVe0ALzEzBTwHmes7uhgxr1C3ofhYSiaPNBRkLz/9SyLFxZf351p2dA0ey52c4dzAlA9OB7oZ644lv7BfvcYLqzYQM8wExRQdNYtFBf/NoSJt4S75H1HItMXAGH+ToCe36MaxLmJXsOuMz0HgdDeQ8rfBfWvqMW4pURUkyjvl6Bgvl3OmCv4BlVDmJ1/7sx/E+tgO5uW0BlzqRdOvlJxbsMZkO2Od4lwgkF7+3jYY0k8pamR/esk0xSdsU99qloEPMh8C6Phe0gV51KaVulQ2bhVK/67JNzX9CzrXpeOchwESZ7xyd1PeR9SYfoLPNpBCKaKYg3lcCBQy1OYl5eVznheh/ReRkFqZ2/5MNC4Bbi49Fo31Kpt5MAa+83tHnbJslj34fPoFxOhGyVLIpmU89X7vUefrms0rkSojxLkDqsqRgv+PpRkCUyZLqPoP+gvN9hbU3ge4qiqqBOVtQ0arZd892BrZR8pqIHC/L9sIsEkEZVgZPZSH3uOKkm+kuDoI/7yMlF16OG0cT+Om+xfNmsiYf3ITKuavtWMLWzJacAwtaFrIJAvjaeLulJ7P29I9QxI8+d/g2Lp2E0AdBAwaDrai825dzWq96nVIRYkCsTCn2lSXO0wk/VriHi5IrlDZgIMCww3SmeGx664nn4lmmzYXc0cTnNF5qvGdRB0d26XzwlVXFnYwGmcWjfFSOEbjl0LLhCKxFBNZKiJX5WfBnO85FVuXLt1h6Es+iQHJFCbjbc0zz3jbYUdHLJGdYeulFXjquvST3OjpPGpvpCty7uE3EV7glhwJaepfDZiT5JayXmsu+D1sNYr+b+ji89dfTRvNaXMBl/Q2xd7cRhFkzwzQqWvEo+0rN6ic0rZbIzM4LZVcJmNcozj4e2NYfEONH5xYdac7LJkp1uwX9xAJmy2G43sxG84Y0fG422zIuyDqvL+JxP74D0VTNIPyENJsmJDCXggPSSSNYDI6TNUFl2FrSISqRP/Lx8WImmsS8942qmHHXF/Ualx6cZr13U7+nPqC3X12HloWNVnerPC//UDy1fHX69uUwMdDHas/uJ9BGGd82PQPhOVolup6GlogH0L3yCG7XDW0yaoqUyW5P2VFm6osVr3mL1vK9+9P0onJbEaE/9clJykT5VsdDO7iWLtDWjHMuX5Ve7PdtNB553O2IxP+J4OCKnrjaWOR6qqKQnkx4FFHoyxhPgY7ScVXM/0saKg2v4/P5M+IfjJQszIAVH8nPggvnddAm0KfaflRhVQjXeyCktyNP0mNeNB5Rmk9pf9SXmKEmAa3+OsyGw/BxcnwUiOV0Fy52/IGk2uzjFghFpbXYKKIrMREFXkrPhpuHE2y0rikCj1w0PwUqmxap6orOJG6U8n8vajh1H8tgEqdYP/iVJnUmdSEh7gB/OZ0P105U6DpxPvTkghUs02vCyZsmX4RMLao00iLtajmqHT+0DVOSApu5egwYoek+e8OmfmW47A/32lGQanAufD000Q0GZZKefWORtksr9Wnhr2sShrMIecHCsdeyOW+TrXSbw/KJeJap0BjNE9jw/lEmmgkvaL561k9qcZalXYt7hTrJ8gF6vOyu/QiWQN6/CCr8zHpAzDGWXQtB+ZqyrLyq35M+yox+9gkOvcNTEoo+uOhSvhr58Cadbw0zywG6pvPbyx4ny0cSlWcHJhsssrXhpOfbqS587LwTkY9CXfvaxAoc2CSiQfkQRMYK06t5Q0zqMMZLHgNktze0l2KuAQgl6htkJQ9PPEPIedIqdaajx6DZ+fvQxF/8LFId0zcSp7zjbt3Fe063Ui5fOEa5Vtt7ye7E/GP2oL9P7ilhcQqbcbAnpshSZ5GeyiZFHnXTIt68D63RLC0RtwRKgh4szeYiNki1Z7KsijPpYeJAc2XDdanmkmRqUdpFEvaZVloIObasUoJozS5T5Y9YMZYZU9V8hQzojekV43ad7ISkN+UyJsI/UR0q+v91oQVUuM06cmTmxwH2ePw7FGFo6yXoFSuLuK71cuKh5gSb44C9D5d98ZUWKvOR/2b8yBaMOY/ZzcY6s/t7KzMAdX5TSHdyx1BB0NYjEEGQOm4LdQx3les7YgCSsmXbNFJZ4tsZL4wtnb1ljHFldkaHMRWlbj26+nNDaeiUrzQghg49tcVZ4shW4gLEjIo+6IdjNGky23lwcg+j7TISiTQILFc9DvIAinswK3O+pBAHJBZsQvYhkyqlarHFKJGDWJbjUcHQ0sK+u8q0RXei9iWk6YdhgApjKIe1i+w8cyhZ2rkG2+iCMC+e7n/EU8zXlw3r0lqi5mSPkU9jYtRZC00qjMmi/ogqJcDEMZ9sufPDlZ+qWJvcfTgj8PhtetAiiaMFJXAFT24lIBOrjOJAspSC0e41frK2szLGAyQF70E8A2jPxT1wuOJu12XUVU62U5wpZC8vZ84i9PjQBN7x3F5PmUlUfxTBbo8otlsrs82xlVehGlMAVjz31NfMu26ezwXGG7svCpuEiWxETDUED4fv6sKOtgn1ozZJPJzen0vdHBCdeyCZatb5Vs5LH7CuPBtikCGyIKerkc1kPfuaVKtxdMajGH6pkAE6wwfc58ga7dCGci7gR6THPo761YzenGTQFFaJDpnzQZoh502IApcV4Rg+7hwMvqX3u9R/ECBTfByd6cJIvTveZeM5EkufJIfmFtgb052oPXp87tpdNVW+3/jVwyYG5uBfRU6DDbEr5OSh1j/sSxzPI0KpcaSQ4MD8CZ8osBmddzltlEhjUdea+FQ9XU/ltEfjrCwBownZHA3I1sVvogWJCnUAAj+QCr6T8zt3z99x7XQbK7tYyBgPiqU69WlAZ5XkbDMv7P/3GiED1Tw99hwt7tOdQr/Uu8s3AEOjCecX1IDY76/lnNXzdSRxImN903KaZzORPSDGRA6ij5/x/U1pyKM83crCovr2kdqHLsSsKhC9vpnbjTCmOkqKo0q0xaocJJbzY9SxnvLZKy4tFQfGK478ty+MkHqLmDZ5c/6hC+CiBmMFiLcAGb+8ioPYU4ZxAjJzoY4ZkZHij2gYjdsTDFpFsNAHjnzac8PRIvAw2yJ6ME9LT7C21qyoEUG79WhkFeiVmo1gEESENCFCB4+9QKNgpS7vMSYeYG8/7rwO+XKXBnCs5zWA8pxuCvf2nzoRlgUHq9VMPpntHuhqMIhIoQI5V3C2hns8jjuEdWlZ21nWnJSqPOAeEpUGH/fqgn2pbzJU6RiGe/M8t3bIrd8EAAfZVgsgWFqMe/YNSiytVAGyv8D7xh3fuFLKR5O3PC23ujR+QuUBZ3TNwLjSbfrZb0oh3q+7H5s2ttzkMOq4r5TTxJqWehIC60Pf7dMK2FeCABWYxBwbI43o5ykdrVm65O0yrkiBl01NS7xxPFG5CYd3VErKQiAvjjDHV10wA+8oVte31W713TuLam1sUphYZCS6M1kTaWxf7N5cheM7uRnDFHjrD9r1kB4RRvR5Wy/9OV6pMkbkMo7IH9R91Nv2nYLMU3yftC64NSUgLNar8ypFCb4wGgnv/lUx4OkMc4FIZGrebQ4Cysf8yLwr2qFVJDr4IbUzIz6ESXAIVCRNVuufdnpy1fQGlcoUPAW2Cpk8kJSYs8MHYOd/SeUyGNneWBH3zcf+yXnyC3OJAmAsXcjYg+Y2xCHlR9cPM0rKg+lnj6RywH6vCwbUb2KQyphvISDtbRqQQbfmmpdwLKEgINIMr5AdPJQbgQHNnJjCeCXrUiSgxoC2NT3kg+GHVcVWNS8/h7pZ3sPWT9QUX0vD02js4TngsnksxpSmSnuA/qfa6c1jIexPhqyeb6fnMN0HYbA8axdCJlRvrQGqVBwLg9qRKT+Qm1l1dsokwAOlcR9sTj9baFLWuvkTUR47ANztotz5qPHd8us3W5hHZi5R2bK1tPSokhp59U2IvjftiJvxSwtQfR5bmEdCCucZ8N9hA5qYbBX2XfF06vqkhKdxVugWm1ulixaSuQ/7M2gANBqKUyaptRXrW7J3cgYthSj1HIsUb3tJW36sT2aE+hnIJ+++Bzjup23psQD+aaqARS/cQdifaJQANeRzJqDL/iaM0Opqj2B4rPPCoSN+jlw4ge0AzFg1ipoelOIe6S2ODHePJ93hhygAvYyB2nh4Z/MDPV0kYOAfLMxXwTTdsint7B7FJcZEfTE+Sp1iptUN3l0rS0nB16aSMMXBN4vSZNPfblR9PhiOi6f0VoJVefSKVAfBkdZd5FQd6YBsn+Fb5igHQ0h0WqPaU1aJIDPJKr6XJ8Unhp0yljLlPCdUa+FQc1RcUPwuDaol9ccaIz7k8l3j52UrK5OT/4CcZdOWKL2Kg23O1LamJEVVGMD85O1iXQYV6GfWGZlbCUn6KxU7wR5fMuM7XgGmYODpnnoav+rHGKuCkutAn2MfXhQUX197cdAm5ONuAF22eUhJ6KNDXICexTOxx4Vg1d5W96CRzDAmWpnvZBlGP4lhIzy+D/kPcagqz8piK1d68GlzF7Yhfqfv0yN0CqcYMC82DM0XYi6v9GdKFoLPKvcT2uZtSCQPDFoWmEoQBOK8uB5alXwLmUWyVTmfqKRVV7LlhdTKK83UCf5f57iC34E5XfwSptNuHtSJM1byI1weg+qKtt0pdfpPvKrwsDQEChlOl2VQDoiDOOU3XloZm/kW75BIbLd/TjE68hiH7AAL5i9gSvXWV2es0nfyqEalG4/ypopYPTBN2KqF4YJuU1G+0r+P/R5WUYoqarIzLNkFgSk2wtnxumu15855/ZKpNkD845OHGGmZYrPE96eAFOrxsGG00ZjAHa5WEBHAxt0gyBOM+ltO8ApEuHRtqa/Tq3FjUNFpPeNGDhya/ZAr1FVsF793+fGfQW9N4HExFbEfXBjd3Ite8ZnVZdPd6S8dMNXM0ab5/hBQILr5B0qVLR9UzpRPwIJ7SSOpEgOGJG0nG0KIEVQSZH6VXU3odPDvCi6eQg4T3/sIJtwvyXdd1tp8MqbbpoW+KHytwWLvZCeOvQpSeFlsMwALN826tvw5Qpiqv4WFZimCZAZ9QzIW/2cqpOsKz6Pq/m2FSiNI/+snnJ+1UB8Xg1t/aVO2Ehz/bHMl4SRxJ/ny+baJL2Q5KygW9BoaPsKPQeKfv2msHNEO/2iLTXuhZLlMLcc4WwDSPnACsPQt5+rSc85Md53uEtsAPZMbCzT1pCpD0DwbikT2MpfbsNAjT4Bi1eAAWsARF3i5YyRcIUOFzHl5kVyoH3TpPHRrLTlR/kWxJCPIf/mxwDqqt1Jz4Ppw4TErreQ9Rcoqzky6Xee2z+G8M8Ark6fDIdod16XRTpIW8+Hrdqj64X7VavV94FwwKkmrY37DvYzol4t1pMUg0r6I5CsmvGc1aI29F5YuFSBoVwaElw3ZXErt5TQvmk/1vtuq7/HoFdbyhS20Cx5YEfdxnXSA1XEqvnfVUAUrpdJnUr5JM9WdfLWc1FDheG9DnUZF+UtVvlm2I+AHukPTDJp0c3sw3FfgFMbSJ3npAJ85QLi+OWyG4Jx7k8Ei/D9w+lz8gw3i9wZMe3z7U7q6+DGFFv2ZIEfrqdTyO65OaDo4Dc3HL152GCd4MP64ykPaP1PZ7E9C3L8zlJq4QhVJaZzeyjw8w8PyPTEhfRn0PKG+/IuuKegNLck64uRu/Hx0Vmhe2PZQAXMmlrknozO+k9c4f8vehM/Dq5vxSQUP3/5WL7pW5Bmz9QYKEfWNvVFSVU/PmXhocHUXjaROd8lHJa8zCeWkwQemkjoCYY6EZ2HDhrrlJ8tpr0qNcRMkVjrEf6xZAJTVnr7ZUsyjF6FPF++Lc7cXohSIYvYF0U3cVmnSQJA9dqkYeN75iscDid3yTV66ZTYyWJC1mAXirtG1523uCCpkMhgleQWhCElhk0Yxho5+vPiQKV1NOE5tsRUntTjBD3IJ56nKV6hwXETmfdJ3TDU7vi3WT4VEv/iKzO/vHTREBvLg080mZS1yOl/C0FwcxHEzO1KxN5OquY8VvVjMAEnlmOzOPdJwQSy4fFm/U1rTLslmx7Nx5zC3YG3zP/oC2NMmzRIMvqqRogmeH7KmNewbf1WAUwzJD0VmjKqxiGyfSdzNLEJQiogXrLS0npzHxjdwdkF6nh/d0ReP/P4HLBGqXlZHb2ysGH9xk0NHgjd4eyKgQMeq8LIAXSRssVMKgy+6gwgq3W96G0QisACNHuNWbuaffADIpsOW2hyme/f94oiLEwShMz70MBB7h80G6oocc/IaxZwP+BX+mn6RXKxmmZ1IJs9nhpdKexrCRjvqkEvlj0BAf90EbaeXsWoogP7qOjyIcmMr9yK9pntvd2RDEh5H3F4dVxkjBrEh2qSt/VG/y/4au6QJH/awjCb8OATbUVEIKub8Ca9eBTjCWRRQPTgBZnnjTGVxjodLJS5SAYc1polY9YjfNH69kHqpBwYHI+8BGKHgvu60IdCAQ+VG5/fZGaryEn13fkikZkgDn9zPL+KZMobm8XOAFmiAwDDbOwiQIoJTRCZ8kyVJz7Gz+BSWiO6+fpnQuz6MhfHvmyio4qv7bAfF3sOi29TcHPQLQwPJycmG9b1CqFdSQgAAAABmJTIGD4yhTZnYMpBQ7PhohVySoGaGEXC1tQ7sJvgDGoVP55ZuviMyXQtlyx3xXQFH/YagfyMtCAcHzWmPTjzeDbPtqS3rkHhHUTYQ+OIsUaeg+A75vH1nHTdxo4RHXPUb+UZeyLuQPqWrPDGT96VoGqeY6KgQr7tPBF1wkfodF+TsAqATNVS61GxmIV7H+gbSFD/zAAAACbJX6NTLbdta6jBEu+TqAlagiXwSvpH1fi0xRw/uYhGI3WV0sTgL/zYZBt6uSB1Ooh+7+Oq/KOgFpp34njHKE7nNf5qKvc+PyCkJ6Z47C8uFhvCO8y/mwaLYEouLGOTPeMkai+85SuvTD476adwXLRpUeWiyEVl5PfQaEVOAXiY/ji0LzXGbI2qqnDxDkW8h7ETWvmqcW+lF7tbNiUgoA2nSQGAAFV89yRPUln38oBgh2Wct1c9YWzwGIFwm2kzRseqURFdhF/JZjwiRDIzU0O2Rv7ShXz50oPpVY2/TXv1Oy2/yekfQ430YlRsh9KgBB0/43wksKlo0zDpLuUVcew1HymV1IQ0Re1Z5k37a6hbH2oHbx8OkMM8DisyNWhLqck5Sli3U8xjvnM2StD43zXi2M7mZX6HrjRI7quSP1EobB2s8Jsy26kxPr6Q2FeMIJWNHK2xqRoiL0X4znvgsZjxSNiNualJpUEYFWT8r4c1f1hWj0S7+JtlCkfwcW9SchJpKRPrMAsQUf5qSY1IPqEZIndWP/oSb5vu6wp8hCeOmBJTgSyLIFKiRqZuKDlDgCMNCI61fvQBFG4o64HUFLiEx6Hd5skiXDkWGkF9TG9S90KDIhhKBwp2O5DlNb0/cieqA/p8Z8zB8Y/ydbJvWxMF0o5PtfkHpjUVPgqIp/XFiHkv47oQ+ldc6oKpUQA22h7Hfk4qU/S8YxxiDDGMQuMlfqWnmsX9PmjkcmEVa4PVRGmxVY3MTNKaCmVwHLHiLTA1lHQVyndMtSR6c3GQkKP1AQrejMYcL4NCABlMpRlZ5W48E2NYEsH7In714Mq1ZAKOOWFS/Lv/SCkhvl3lwfdIxw1vfkDJm5oplq86Pnw2xkVdspCIfbXXWqnLb77YwxJPyxHfArG0uVAyYVvSQoad/lCWHgumnv/jwAYY2TG0ofoXoNGQu2s+27HroRq2C4de/aq69f6NS2NcNUlVTzbdPRxI0ovbRLNxyZT81/IeyDDIbGyH/hLF6dGOe9daU0D+9As0tOMov+r+8Qi0F58qDKctZeBrIRc2vArzKNfXa7qhJHWNROwzXc/bM26j6YNrX+eq4mSPsRmXKrBN6rZRBbR0/NTlAQLanyD1zrGmUoTMlNrVbVE2Dfvq8UWwOKt9efGJeKyE3RWauyhQNAERiy0OGiyx/Fx3EPQQ4Z8xB/naZ+GeCrhUXwQc1kPDlJOcQJSWU6hAjhfLeKJtjeR9FExV5W+0roPLTUyEGN5xeeBJu/387gDJI/EI0pyMZHU3TxwvbQOilSNViZNxaBiwMGAJRmPBqbbmpSc17DRUt7Y0r0be6irNQlkToku1ma2VCeQjjmgcAt0l/lIILwNzAsaCZMUXtnPmJLWFoLylZvaigU30WRzwaPWR41kJ4DtLzigeHeEGh0odShCWT7tmkDgXuMp9Nhs+Sv1fkhQekekgAnQbenK1b7spyhUhDdzQ6MZG3CpBiwcDrRdZ1mnFkubEYh/I5OMFDqYPDyoVvnD2CahghdfDm2osrGgAhqOS3IpzMxkW1G51TvY/7Al82iUHw6/i/OF7jeXH30GKc2KbubawYq979dDgK+aWolGcVXkMqCadAREDVeHiab+Pzi1WF14BOKXijAmxSrrPSE7l2uf385A1qlik6+2lG+1K0ZcC4DgdP2vyUCS/X3dnQDp/OBf3DCRmBVdplVOgJxITiSbefB3J7aWUp3UBAg1H5Rvg9uxAYyUEiomLpKaiNBL9YydyQhzIuLCo0RBHv2FheHeYNWMpqYdcFNp+7791g1+HQOp26VAX4ukz1Jq5ndYD4Wexs2bYMgDsH1rex07CRZAy1HQYYILp+c3PX43vzYFPr7MZJE0N7tUzoY186lr6XtuPhO9QZEAwt0C7pCBcES3hXu6V93b44nli8UZyzIRijqfvKDA6dxeak7FKwC8LmthPTvEZSkLzDCJ/8dYEa+EWKGq6n6jYLbvOS7qYzNbsrvlKX7hMC9p+F1dr3u16AozXRqB30YTJsZKY3974IQ70iYXHKoFyOV8teeuL4tf3+gxo7ZEOuHwOPdnPNlv16QhK0gxlw5SXtSEPGeB2vURf3QvMepeBPQgezmkItA18f8cZ0ANxRwIVL0FZ8qydw6d2xMUNNwLG4Mh1tLh09/cwNEiK5e3CHDAdZwQd6v7Kj0WGaKliyTvUOtEjrZUsLJVz8DghC6XzeNMyu/tvtEuM1KfRPALuO96+p31YEGf+MMPVd3NPg6f2zHJ7V1bXR41a+hSK2JOVfklc27hC/a7Y9bCTO28AxbiZ5Fx3AQaH6bKVu/MzOCd0V/TLaNeb/YS7RyGoMZtCSuo0bL3pm1sYbD1iBj/l4CuFZMDAS5doN3+H4h2INww1WfnZn8RU4WNmPLHenabfpuCQ4XNF6h5yIlqb1UROvuTeJZLjZApFIzbbuufNkS9NkeAurRNOwrpFZRB0DkJXYQ0YFjFeW05tWxvpislIfvfmYaOfzOt8ok+GrczNBC8amUd0Mpd6SqqHFUr/8QI4NXWkwheNyOyVpeIO6/G9J+drkZu+JEOKtgkFBwzri8xe9ojwk4PwgowuQMWF4VFu6gBz4T9VSrADVpBKt4sw99KJ8R6ArBAlIgRp48iHDYCNTPwAUHsLYor8kGv48T437y1NG4blX8PRawOmi5pZjbQpZWwVCKV2HqWe5LxQbWcU7eskIAe8SO1EzI0t+rUEvY4nJ+BdJqCsWKrPrg79BFE5VNMJm1zz1iVlQTX2nStgiKXXDp1l7fRJuBb95zsMra0U7Yc1XebshG9G+P5O2mY+WiHkH7YrQ5Bf9acMHTfFC1PIf+EC8ixvT2ICD91591zL/ekc9rH4SfycihU/Fq3F/m3U2icjOIvNimr6y5QkSd/e1cM5c3eIO8GRHRjJs6+LrU+EA3o4LtxC8e3irjH+5kHDm19ZNTjE+YgNlqaG38sTNLDOOpgQIWXYSWivqfYsQuH+l2xj0aZz8MG5kiiNjooYiBIXKlIMeXoWLWt8APrEZlqlcrEsUDml8BigElAuJPfuHYka0EwOgcsbnMvR+K2+elOx+0kKsARLmMMiG9CnqHK8AiAm8Zekcd0sHTXTY9csmH21PsCYhUD6GtyM9RLloPU+ql4mqbUP9LK/vuBw9i4W4n/Gqy/mTm8e+Twk5P6+DsXrnZuadzHq4GPKiepuusxWRVscieDzlUhDgGNxHYJBJZzCeo4t27oy5LRY1Zj2AONUTp/ptQetlFbBIH6z1pR3aVlROOcexQ4KqtOqxuLx+2txJvRDeRTuwQ1TY21Vb+2OBLI/0WW76s15G+09H1BRCEHfsOsUuxaCcHaTYTKzMGoQskQYIfr9Bqfvo/aJ3Qww87pVUTFE5l9iFrqhdDrRQtfqvGscqhN9uzcMBL/WyDZ8I67ZmF9CfuJ0cjVeu+nrmVzSn08QyhJtRU9JEawIr3Iht5SE7qS/ZK/LYthwbW+ziVbIxDes3MyfuOEtoMcqXxOBt2t/x2xxO5z8958sZSP+Rg8nf7jc+821+Zl60UJ42Yu/W9Dt2cncovUx/DBwHY1NHabG5zOEDu0DofW/4y59ufZ6t54FJZydYBjRkYWLMQU5kvdnyUKgDVkTDefmj7Cd1MRovibFNzVsuqJ9PhkQbBALe7D5i/R8dgRzSmskC+qetZ732LQC9nHnhx+Dy+RGdS94S1Yi/HZZKEgNq9SK4ji9UjjH7D36LB2P8TWjPIbzhSudaHL9QU8pDobKcExOvPeT9uDNf0fDcV2OX0byvJ4aVgIeSID8WPzcvekSzJojtA1kB3NPm71cwJjEbdURe1Xpt/+dPNQijQ47II3Bd7vHyBTNRKh7D2BdiLGXD4lzILuGFx63t+Rc/uHahihU0g2an4B4oHvR1HgTrgRKSYv8GnmmGkYCeY0Il1j/mx4prEIV1Bj/5sMCjtD9NDocNjeA7dkUQ1HcHBcqamT83p1sBS7yl82CEVne1+bkX0D3qMwcOjeThuZJKw+M5vT5vu59ybRdw78jFPa1AzahZ/ByEmlEora2gGG1ljp6IxoMEk8YnAUC0Gp6OpClnXzfhErM7DIwJjOIgivmFLr3WCwpo7xNbfI9YqSu+q9AO5XQxZmAldmr9f1GdqIp4NkfYkfUGBiNj+a2DeSfS3/K1cZA9ue9RA/jFXB9cIpmGUjlrJF++vdXV74MiVCXOHSESF3veXzO0TNJ4ryGxkGEM+rzLLJf+mIx1d83L+nroHnca/6nW95omzMBEaqPaxYEF1synx/YAtDDZTzBvg9efIVbSaL5ifSnRYdq7tWzVFctkhbmXo5aYyBR8olWC067Hhr+xaoEeaio7+RC7zaW//1xrpF/ap8ssgZMOL4aBo0t+2gAFuucQl0CT7PA/MzwHVSpQnIkkOZsjlHdZKE/PUwKs0/Pr693tnpx3Gz+DeLGcdW/SNAHYald0mnQ/9XYxDtL9pqpZIcNjnTtxIAweUhjf+/Vf2tO+w/cL45ri0oI2+LzGOQvGvqEq/nhWTveVO+d7uJYfH5qUQNmxIbk3IqWYvPndgIV6aq7O69Al1omN0OZ8ppNZG7qS3Dw1VdBHZgdTfTLxwfkTqYWj+6Oh8VPfstq9KeJ2tCy8/Prhl336BTJhO1sBcGQ/oQVL4uk36iNYjPCkTDVoTcWBaCf/4aD17OjmBQgVouRNFOPncJJvmDZPzez6/Z0H6net84wFKyH5BncaDuj/88yLxOaR3CHk9MJUK7rxicCInBKb/AXPrNCQrt6DKg4gIM6eOM+x6pHTEwzHeF2H24psE0B+ZPekRurNvJhBC+0xR5nAD0xL9SCF1qdieqBWHIwCXC6u6oTnsJzTTuC6pyGeIWmcGCTH23PVNdbZmJwvFj/5HqiD89Pc0jjg6qA3kXCOPz0Fb69yaix+KLWwBuT4VcvjTh8/rWNewBkbyytotppF7+HTAGE2TmE4RRC1a23qiP+HIOEHqfSHSi39mc9KYH0kt70142GXbAsZSC7VgPIoijGhakIoyeRiuXZbqCOvxpnH+z1oalarjIC+M0CnlcNAoqJBS9i1wwABEIVNB76Z9nwKfvwCSsfOHPwSMR+TXmd2sJd9fvlec6MhIpfrdk/IPG1Y9nf46DdF4BksdNEDTlXO3fYpvKFKja+3GI55FIWu4miYAh6YHShkFvjQpJNpJTQZuuItd8/j78vHxoBHOPExwLComHGRYH+Xv7VZ1MX5OmaCeh65zi0D1yu/A+MUcVbiiayorQJMH9cCFlQnc289i9ITReAcKcWqJPLVeGUcMjQAOsMEcLMSQKAaThjudOQAEidgZAlVxP6cF97ALxCc9ii01RH7nnREq6WITPCqotof7NwC9GgsclRprC7NRW4NOXaGgezv4hjvDxvVG09m+wxl0WlSzvj1bxyMx3dDgHCNR/GwWuUbAn3TOZQU0xLZCnXv9giodl7kTQJtnMHha2Fnnv/hi1oDX5Ig6TI6hGiAl9EO0dBACHUIBPtcy2hr/Q34Lr2TNa7gdro3JsnXtsOWyG43U7QTr3zMXWEuEeeX7Ud81s7w5EGYv5Bsgo8l41bh3Y4zGgHzuMuhEHkXhKYvUYhR+FDIi7I1XupJH60YB5uzzVhNEimAuXGqGF2f0amWoLt92L89u01kHzdND79DwIfZeh9Ftixy5XjaRJZicIXQ/06dcB3eixtPPZPqqdz5XokNoKN8KsRkQCEW4lGM7id6BXRo5IjNx+lyzOc3X6+v/emilnvfY21xSRaW1vIUBCP3qSBbcAjz7X1m8IjrvAv2lO2Yd0KGWm44FvsdPtD/cah58dSy/Nluxq3XeQ3JHeCLaV2COdNaFCAQ7t7ywKEtbXKkS3xWkUAAAAFbzivRapvtSn6o+5c4pgzthjZYi0+OBzLlTh5OxbizU7dK5wANkrHnMeJ9LXb7xaXfpzq4ibR3Ha2E7Wkr9zr6PjNigq5g2GmfAUcokXVPGB7pwtkycMHOpKttMa1zcFzlSTXyOKJUyqABt3/dIA1XAucwMjSQEJAezTP1DMGjrxLp3GGlWR8p9lzWIhaVKOxEohxc+oaVc5TPyNTliZadioZ0xbj5MRPONaRTVRpk535FPw5vKUXnWd7df9bk5UJrJSmp/KhfmncCAlwhnP0B6Pqa7D1/UeP2WycmUn759y7lO1V3bLZeVMkbbqjiSVsNdXJ+UlzyFTIBt1vlvpTxFxaR0zs4jiH11/39NhTSOxwOGAGMqI2YTxzG8otoi9NfdG+SeLU0Yoko1dRnKTZoHQYtufDhIGWu2y2enjSixwyidCi/ws9rhwA3/bfYh3npUaax3EkiS8CauJlpPeF3PWKYPoGTRKCfbX2p+ZgMHICqjQ68QNRCI8jVWWPoWhSAv6OOkvBM/AAAAAAAAAAAAAAAAAAMS0T5bZXzFDmRG3nh3D9LTcF1ryOXi3vG7p6qBgisbAllqyL2Y9NCwpHqmJ0SsvYPZUt0rx+kBIYyc+FsRXZ5NT+a4dWOLpZeHmJkgpt8QjUMjo9Gsee3yw+yFsSNFWOpFYrRTRteaXaD6jfXR2bro9/kGyyVGDW2dTtFpzj1LiA6F7ReL6jToK4DD/FysbqjJKcZjsaxDvIOPEzuZ8rzbXfuFb2cGOuF/2kMpH8iDosjwQ7IOy66iX9uVQ9NW/ejE5T4A+EdVSj76O8fIm3F0aDckHFJYZWDKJjNUphzNbXwIVKusDmWgPcjzLLUVqd4HZ5m4AEALOxq7ZSietprrV66EC88ryc2H8GHWRIc17S8p/xR8EPovvzg1fw8dGwv9v1l+EN1oggi+AbtPGIyeNZk0tVrPOjI23oYHb3hZwyia12/+OorJEujQY9yaCGbdCVDkXruwcsk2HWsXXw5xQg98+Nh1K5TLlxHPE60IhWUouspj3Cmzw4VvyxEgO9y2wWnYvQyg0sSug9z41WRaVIakWi711jiyW2OVQCIThHB+4JSW7TcziC3j9iu+WUopL7XLNj2ty719j11NRCx0xEziFUc/n0R/xZr33VDvTmQokxCGpaKiM1en8vSXVmnxlMvzNBo48MZZ59Hw3nkpnDtukTJFmVgJmhquMiEwhYwZFtfVAy6lP4qt285B4fj9zYGJSdBGsMlGTS98XQH8ClV/hicxrGdn7Dd/52vlVpTChxZMAUSTjq+jERNto0XG3v/jS/yVwYcdeSPTv3k1hWXk3jlftGebMqB06CLr5jcw7uuVmSr3bx78EWAUhe5jM4TApynW24UNknOGqwfCkG3KLalze4OfvYhTExFKL8SL3YbHwdPlNcx/EMwgWKCt6DwLih1+EQe3DGyw4jpc4d5vKRVtzegNoAXULtJIYVa+9EzZGFyl4WZ4JRAxCVOgfTp7z5EBOINIs3PHU2e+0Gn7koPCZ86eniDRyQ716UsYhnhvuCNt9wAnShQCo4+3Sln/uWdYJ6fPxkU0w5P6CH0tR7WzMx9IGxutNFeOu++fqkfDdFtU7uqAqwItyvynZSg3WyQvkbcNoSvHRndUnQjRXM1bh/g2GX51s+Xj2/SuX073mWcwxqr+jkOX3gxUCHJVW5EEsucVIb6z0OHRiJPk6KDvZsl31B2ojd7VGleWEVFloAKkwJB0OsEiaNe5z+pZTop+yZfPE0Xy1pC2gLH0eB8wfuoKFkYDVHieZCazBCecWuH5o/cmfKn7TmWNoU6yrO94cm2lWF95oNRKOwBJLXRvCcqnJgoCPP9wSwRTrdXwnX9GUgfCf/VXM07pBTohseMR1f4Mw4pLjdKtygRacvBSEq+bfAzOhEAcUSyPJ7b1DNfF2e9O0Q+F/+h1Omv5RQkKtE8Sua5/I2rRrg3Ug/FnDr+vHEbL/b/C9MgB5Hf5t2RyT7+l2zgVRahWxUvl+jQXdm4c8tQXfAfpwmjuOwiZHqqPKmAMO3VMYwr0gAB+tx2FpjfKxufQWwFCMmsmTSZjEEwCFKTLe52gMMGwWcz703LtkV7EvmqFvbrI6dQupi/b/mpudhRlxOPsk7prFBnja+aNNJDARLNNwR1zNloKE2/2GTGUf8q5aVisy4uRQm1zF5a1msEICP0DPA/8P8bV/BR+9wIz5rVfNpkKAuirvnl1em61mndXDRYoql0cY1xT36Ll+mvDGfwM5JTJ3JBJ9B03xo5RqC+HHlKWYrNijor70MAHMn63FTCzOwP9CPc0Fn/Nsm/ZEHSznsChYpEtjGKXdnwEwQDanS0PM6hZesS8zx0HAWebTgEhuDif02tuLg/mqTlC2/tHRmrK5trY9be7QrYFEqGszeJAfgxL4p0d/Y6h2gBykegjXs3MPrnn1gQk6PemVBtLys3w0X9btQCrhyBOYxpufc5Mt4B5j9a1Geq8Y6Vo0UXeA9ycW36IQNsDkq/0Pr/+Pj5hf5J0DJlRyzbX1jMQdDelKGA5FCbPsdAnsmliHv4yxk5vKzrJI16PxxnLgPf+ZJ54znXq7tyWjSyzGr5EZRcw2/U3p5nYdFfZNWiplct3uX1J2eDo8JrbaEJAFdJfO5L06YoRYGaA5qGZBdCCggT21SbC5OpwDZUsFkOzsP1ot6Oy2C6LmBNREf1IfnxkrChhRxplqr0kgUywZJtGfcoGGbt5FScJm5YVF+qLO0KOwOKOcucLLrB+F1SDlzDuqUV7HyMF3+NyejsRYA1tUZ+m5k0XwPLxqg1KxT19U0hxRcr6NQKrePrBsKdVgdyyWaQomv+gSYjXP0bn9SXHGpMlk76rhj1pOSVJFHCR8ZoVgHb6jMHz/PZrZ/9YU8dZeeehViJBPDziKiB2cZqpjiItG/dXnJEk3cjcMoUJ2dzH2Bnz6zde9zXAXITTqUZVrchidjg2ARQDEWAatdL+2105ku2Pji2q28KnywplcBWWdvNGfVE71YMF3cG4hQGCcbgnPNl1X4OijRos0PfGVomu48w9nE5aP9L4DvbeUwlDWCV200nK1sss1MY2KjgvI5FQQ4/LGfIunFMgsMUSlYSbd33OBr+B4/CYnIa4Bs4L0/uA693zIwAKD+Aatt/oph/CFqvU6NuxnmQZITsBycjceK0/hZrH/teGY94RMXXUPv/53+Mi0n9J8zdMcuC5lIHO9mc1nKJLB7xNC9B5wrb3ZhdK29BkTiLKDMRzac++XmU0KBfhsnUeP0zCKwWno1nvPrVgkL2AAdWkykmGZkGupqyYBj+piIeDqxSwjAYIzr0g7E2NwWfHK85JXJrZcS9EDBlkFrS/K1cLtOTYNRz1BTNmLotoBhfCLPtZE2nga4WNqpfaQ4mK7opqCbDyU73IKwAgJoY2h5FkHloO5qGwDfajELKCSp6DHqump6ISra00fgR8yqJXExFdeJKL/4+xSTc9pKKdtV1XKYFy/R0QE8xVC2LKVOj9X3xAnVJMGbE8TA1bvNaXC9vFFfalr0ZkXjKAF8OTi9R6uRDJhMtUrJBONApGvl/spjwlrZkeekxVnfUoFZfiPT7r3OlywaeMlQ06Bm2rojrn+CxKEfK3Tb1uNuJzhqhDIedlHCJl16sGNoEMIjCXfm6qx+aeilA4YSNHco0NJV31OA2Ww0XNOgiiT1LDkT4iLEEcNBSrAoZxx5hfWYMUPnvgyz3n5Pd9IZDPHTD/ivC6prOKtfwXH0Y0XzAnM2XvMOQLo0TK0XMd9NKU8jHmbKZ6YaCFhhBycp8JYZqj9uyrZZjcDZAdIIXxzsXeZWPAWvY7SscOH/ji/GCV4a8tuKad8sHTxO9HsfmsiRo94DRCBE3XH+WSxzD7tvo7U5iKL2JVnZPe7GkNS0vQh0pjl+ZgCEVtTH5iYdBHjN6uzhTZW9JEWqe8qnr+uHDWCoMKV+sF89SG/Gf7kngkxr2wpq0og/T77ydhtdohU136k7zGcn047Gtw27AbRg/v5NXikmVZaPxzz6zShjtyMB7CLxJe+42MMPuqD9dW0rZv98xD1wKnTgwcBImMIIVl1e4zvIviR35NXylrnSDdfj17HIEGziv6s/jcsHiaIuJmKHPOHX10isqD8lDqoxDsGVyIWxxtnXxrLgSXOXbxZm+3Uoz1zTli83HSGUyuNQcYh4zB8zBNXld+UjSogEuDZ87QZBvoAE8YOESNDXhWN8e8GXOWkP0PsgNZbMCEWV0V1bOqj6rzn3N+QeIS2nDJ2toL4wRbdyi1GjavLPIA4pC7DXZXVV+RODRYSQeqNpV3GGmNVwskrKk+Jqwft6RHGkrpRhJtFrUkF6kI1noA2HNXbGbpbEBitB0k/hnK9AdCrMg8NFKsLTbRTcrkF6sDZyy+NaN7G8vq0Qk+oXJpS3sMnnSDq7kAS3LyGNMaBYVoujZVYqASXiSwWHmETZO24eY7JLQVsgDJC9e5TV5Bmdd4YO3pMPwjYGzoH9H1IXbGQ3iz+owG5u31LXPPC3eQOsCNJ/bMlFFFMMCkze56bxziY/z+7jfq1DUwgRKxgAAxMg4AAAAAAAAAAAAA=","pickup-truck":"data:image/webp;base64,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","sedan":"data:image/webp;base64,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","station-wagon":"data:image/webp;base64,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","suv":"data:image/webp;base64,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"};
  const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
  const keyOf=normalize;
  const $=(selector,parent)=>parent.querySelector(selector);
  const $$=(selector,parent)=>[...parent.querySelectorAll(selector)];
  const titleCase=s=>s[0].toUpperCase()+s.slice(1);
  const nextPriority=lines=>1+lines.reduce((n,l)=>Math.max(n,Number(l.match(/^\s*(\d+)\./)?.[1]||0)),0);
  function el(p,tag,txt='',cls=''){
    const n=document.createElement(tag);n.className=cls;n.textContent=txt;p.append(n);return n;
  }
  function btn(p,label,fn,cls=''){
    const b=el(p,'button',label,cls);b.type='button';b.onclick=WT.guard(fn);return b;
  }
    const defaults = ['Wheel Alignment', 'Fuel Induction Service', 'Brake Fluid Service',
    'Coolant Service', 'Transmission Fluid Service', 'Power Steering Fluid Service',
    'Tire Rotation', 'Wipers Replacement', 'Cabin Filter Replacement',
    'Engine Air Filter Replacement', 'Spark Plugs Replacement', 'Synthetic Oil Change',
    'Drive Belt Replacement', 'Coolant Hoses Replacement',
    'Front Shocks / Struts Replacement', 'Rear Shocks / Struts Replacement'];
  // A bare "is due" is only a schedule for an exact service label. Prefer review
  // when a technician's wording can't be distinguished from a new reminder.
  const serviceNames = new Set([...defaults, 'Front Differential Fluid Service',
    'Rear Differential Fluid Service', 'Transfer Case Fluid Service', 'Oil Change',
    'Engine Oil Change', 'Air Filter', 'Cabin Air Filter Replacement', 'Drive Belt'
  ].map(keyOf));
  
  const reminderStatus = /\s+(?:is|are)\s+(not\s+(?:yet\s+)?due|over\s*due|past\s+due|due(?:\s+(?:soon|now|today))?)\b(?!\s+to\b)/gi;
  const duration = String.raw`\d[\d,.]*\s*(?:miles?|mi|kms?|days?|weeks?|months?|mos?|years?|yrs?)\b\.?`;
  const reminderInterval = new RegExp(String.raw`^(?:(?:by|in|for|at)\s+)?${duration}`, 'i');
  // Detect Auto sometimes attributes its interval to the OEM. Require a numeric
  // schedule so a technician's own recommendation stays in Tech Findings.
  const historyPrefix = String.raw`(?:(?<history>no\s+history|last\s+serviced\b[^()]*?)\s*[–—-]\s*)?`;
  const frequency = String.raw`recommended\s+(?:by\s+OEM\s+)?(?:every\s+)?(?<interval>${duration}(?:\s*(?:or|and|,|/)\s*${duration})?)`;
  const serviceSchedule = new RegExp(String.raw`\(\s*${historyPrefix}${frequency}\s*\)`, 'i');
  const reminderHistory = new RegExp(String.raw`^(?:\(\s*no\s+history\s*\)|${serviceSchedule.source})`, 'i');
  const inlineSchedule = new RegExp(serviceSchedule, 'gi');
  const reminderSeparator = /^(?:[\s:;|–—-]|\.(?!\d))+/;

  // Only consume the matched service and schedule. A preceding sentence or a
  // following comment can itself contain "due", even on the very same line.
  function reminders(line) {
    const matches = [];
    let cursor = 0;
    for (const status of line.matchAll(reminderStatus)) {
      if (status.index < cursor) continue;
      const before = line.slice(cursor, status.index);
      const prefix = before.match(/^.*(?:[.!?]\s+|[;|]\s*|\s+[–—-]\s+)/)?.[0] || '';
      const subject = before.slice(prefix.length).replace(reminderSeparator, '');
      const label = clean(subject);
      if (!label) continue;
      const tail = line.slice(status.index + status[0].length).trimStart();
      let rest = tail;
      // Both mileage and elapsed time can be present on one reminder.
      while (reminderInterval.test(rest)) {
        rest = rest.replace(reminderInterval, '').trimStart();
        const next = rest.replace(/^(?:or\b|and\b|,|\/)\s*/i, '');
        if (reminderInterval.test(next)) rest = next;
      }
      const history = reminderHistory.test(rest);
      if (history) rest = rest.replace(reminderHistory, '');
      const detailed = rest !== tail;
      const key = keyOf(label);
      // Additional Detect Auto services need both a service title and schedule evidence.
      if (!serviceNames.has(key)) {
        if (!detailed || !/^[A-Z][\w-]*(?:\s+[A-Z][\w-]*){0,6}$/.test(label)) continue;
        if (!history && !/\s(?:Service|Replacement|Change|Flush|Rotation|Alignment|Inspection|Exchange)$/.test(label)) continue;
      }
      const start = status.index - subject.length;
      const end = line.slice(0, line.length - rest.length).trimEnd().length;
      const upcoming = /^due\s+soon/i.test(status[1]) || (/^due$/i.test(status[1]) && /^(?:in|at)\b/i.test(tail));
      const due = !/^not\b/i.test(status[1]);
      const info = upcoming ? null : {
        label, key, due, detail:clean(line.slice(status.index,end)),
        status: !due ? 'Not due' : /^due\b/i.test(status[1]) ? 'Due' : 'Overdue'
      };
      matches.push({start, end, info, detailed});
      cursor = end;
    }
    return matches;
  }

  function lineInfo(text) {
    const line = text.trim();
    const match = reminders(line)[0];
    return match?.start === 0 && match.end === line.length ? match.info : null;
  }

  function findingLine(line) {
    // History sometimes wraps onto its own line.
    const value = line.trim();
    const comments = [];
    let cursor = value.match(reminderHistory)?.[0].length || 0;
    for (const {start,end,detailed} of reminders(value)) {
      // Keep the service context in short annotated findings such as
      // "Brake Fluid Service is due - Fluid tested high for moisture."
      if (!detailed && !/^\s*(?:[.;|]|$)/.test(value.slice(end))) continue;
      const piece = value.slice(cursor,start).replace(/[\s;|–—-]+$/, '');
      const before = cursor ? piece.replace(reminderSeparator,'') : piece;
      if (before) comments.push(before);
      cursor = end;
    }
    const tail = value.slice(cursor);
    comments.push(cursor ? tail.replace(reminderSeparator, '') : tail);
    // A detached interval can also follow a real comment in the same note.
    const comment = comments.filter(Boolean).join(' ');
    return serviceSchedule.test(comment) ? clean(comment.replace(inlineSchedule, ' ')) : comment;
  }

  function technicianText(text) {
    return text.replace(/[\u200b\ufeff]/g, '').replace(/\r\n?|\u2028|\u2029/g, '\n')
      .replace(/\([^()]*\)/g, detail => reminderHistory.test(detail) ? clean(detail) : detail)
      .replace(/\b((?:over)?due(?:\s+soon)?(?:\s+(?:by|in|for|at))?)\s*\n\s*(?=\d|(?:by|in|for|at)\s+\d)/gi, '$1 ')
      .split('\n').map(findingLine).filter(Boolean).join('\n');
  }

  // Read a detached copy so hidden rows retain line breaks and the original notes stay intact.
  function writtenFindings(notes) {
    const findings = [];
    for (const note of notes) {
      if (note.isContentEditable || $('textarea,input,[contenteditable="true"]', note)) continue;
      const copy = note.cloneNode(true);
      for (const br of $$('br', copy)) br.replaceWith('\n');
      for (const block of $$('div,p,li', copy)) { block.before('\n'); block.after('\n'); }
      for (const span of $$('span + span', copy)) {
        if (reminders(span.textContent.trim()).length) span.before('\n');
      }
      const text = technicianText(copy.textContent);
      if (text) findings.push(text);
    }
    return findings;
  }
  // Only use saved, written findings. Never persist a draft or switch a visible row open.
const rowTitle='.inspection-item-name,.inspection-title,.item-name,.item-title,.service-item-name,.service-item-title';
const rowToggle='[data-action="toggle"][data-target],[aria-controls][aria-expanded]';
const priorityRow=name=>/^(?:technician|tech) recommendations?\b|^priority list\b/.test(normalize(name));
let selectedSection;
function rememberSection(event){
  const section=event.target.closest?.('.inspections-section');
  if(section&&event.target.closest('.service-item'))selectedSection=section;
}
document.addEventListener('click',WT.guard(rememberSection),true);
WT.onStop('inspection',()=>document.removeEventListener('click',WT.guard(rememberSection),true));

function previousRows(){
  const sections=$$('.inspections-section',document).filter(section=>{
    const header=section.closest('.service')?.querySelector('.service-header-title');
    return !header||normalize(header.textContent)==='multi point inspection';
  });
  const source=sections.includes(selectedSection)?selectedSection:null;
  const groups=sections.map(section=>{
    const rows=[];
    for(const row of $$('.service-item',section)){
      const control=row.querySelector(rowToggle);
      const title=clean(row.querySelector(rowTitle)?.textContent||control?.textContent||control?.getAttribute('aria-label'));
      if(priorityRow(title))return {section,rows,matched:true};
      const id=control?.dataset.target?.replace(/^#/,'')||control?.getAttribute('aria-controls');
      const name=byHeading.get(normalize(title))?.name||title;
      rows.push({row,id,name});
    }
    return {section,rows};
  });
  const matched=groups.filter(g=>g.matched);
  const group=matched.length===1?matched[0]:source?groups.find(g=>g.section===source):groups.length===1?groups[0]:null;
  return group?.rows||[];
}

function priorities(step,ta,presets,add){
  const path=location.pathname;
  const heading=el(step,'strong','','priority-heading');
  const list=el(step,'div','','previous');
  const loading=el(step,'small');
  const group=el(step,'details');
  el(group,'summary','Common recommendations');
  const options=el(group,'div','','options');
  el(step,'small','Match the inspection color to the first item.');
  const key=s=>clean(s).replace(/^\d+\.\s+/,'').toLowerCase();
  function choice(parent,text,name){
    const b=btn(parent,text,()=>{
      if(location.pathname!==path)return;
      add(text);
    });
    b.dataset.priority=key(text);
    if(parent===list){
      name=name||'Finding';
      const tag=el(b,'span',name);
      b.prepend(tag);
    }
  }
  for(const text of presets)choice(options,text);
  function sync(){
    const lines=ta.value.split('\n'),used=new Set(lines.map(key));
    heading.textContent='Choose priority #'+nextPriority(lines);
    for(const b of $$('button[data-priority]',step))b.disabled=used.has(b.dataset.priority);
  }

  // Shop-Ware may unload collapsed detail panels. Read only matching native IDs in a
  // temporary view of this exact order, and discard that view on exit or timeout.
  const loaded=new Map(),requested=new Set();
  let frame,deadline,signature,finished=false;
  function closeFrame(){
    frame?.remove();frame=null;
  }
  function readMissing(ids){
    if(!ids.length||finished){closeFrame();return;}
    if(!frame){
      if(!/^\/work_orders\/\d+\/?$/.test(path))return;
      frame=document.createElement('iframe');
      frame.hidden=true;frame.title='Read prior inspection rows';frame.src=location.href;
      deadline=Date.now()+15000;
      document.body.append(frame);
    }
    if(Date.now()>deadline){finished=true;closeFrame();return;}
    const doc=frame.contentDocument;
    if(!doc||doc.location.pathname!==path||doc.readyState!=='complete')return;
    const pending=new Set(ids);
    for(const button of $$('.service .service-header-title',doc)){
      if(normalize(button.textContent)!=='multi point inspection')continue;
      const service=button.closest('.service');
      const expand=$$('button',service).find(b=>clean(b.textContent)==='Expand all findings');
      const opener=service.querySelector('.service-header[data-action="toggle"][data-target]');
      const control=expand||(!service.querySelector('.inspections-section')&&opener);
      if(control&&!requested.has(control)){requested.add(control);(WT.active() && control.click());}
    }
    let opened=0;
    for(const section of $$('.inspections-section',doc)){
      const header=section.closest('.service')?.querySelector('.service-header-title');
      if(header&&normalize(header.textContent)!=='multi point inspection')continue;
      for(const control of $$(rowToggle,section)){
        const id=control.dataset.target?.replace(/^#/,'')||control.getAttribute('aria-controls');
        if(!pending.has(id)||!control.closest('.service-item')||control.closest('.inspection-note'))continue;
        const target=doc.getElementById(id);
        if(!target||!section.contains(target))continue;
        const notes=$$('.inspection-note .note-text',target);
        if(notes.some(note=>clean(note.textContent))||/^no findings?/i.test(clean(target.textContent))){
          loaded.set(id,writtenFindings(notes));
        }else if(!requested.has(id)&&opened<3&&(control.getAttribute('aria-expanded')==='false'||target.hidden||getComputedStyle(target).display==='none')){
          requested.add(id);opened++;(WT.active() && control.click());
        }
      }
    }
  }
  function refresh(){
    if(!step.isConnected||location.pathname!==path){closeFrame();return;}
    const lines=new Map(),missing=[];
    for(const {row,id,name} of previousRows()){
      const notes=$$('.inspection-note .note-text',row);
      const saved=row.querySelector('.add-note-button .icon-file-check-1');
      const empty=row.querySelector('.add-note-button .icon-doc-add,[title="Create Finding"]')&&!saved;
      const lazy=id&&!empty&&!notes.some(note=>clean(note.textContent))&&!row.querySelector('.attachment,textarea,[contenteditable=true]')&&
        !/^no findings?/i.test(clean(document.getElementById(id)?.textContent));
      if(lazy&&!loaded.has(id))missing.push(id);
      const texts=lazy?loaded.get(id)||[]:writtenFindings(notes);
      if(id&&!lazy)loaded.delete(id);
      for(const note of texts)for(const part of note.split('\n')){
        const text=clean(part).replace(/^\d+\.\s+/,'');
        if(text&&!lines.has(key(text)))lines.set(key(text),{text,name});
      }
    }
    readMissing(missing);
    loading.textContent=missing.length?(frame?'Checking closed rows…':'Some closed rows were unavailable.'):'';
    const next=JSON.stringify([...lines]);
    if(signature===next)return;
    signature=next;
    list.replaceChildren();
    for(const {text,name} of lines.values())choice(list,text,name);
    if(!group.querySelector(':focus'))group.open=!lines.size;
    sync();
  }
  ta.addEventListener('input',WT.guard(sync));
  refresh();
  const timer=setInterval(WT.guard(refresh),500);
  return ()=>{clearInterval(timer);ta.removeEventListener('input',WT.guard(sync));closeFrame();};
}

  // Labels are short on screen. Always pass the library's original value to the note.
const bodyStyles={
  sedan:'Sedan',coupe:'Coupe','pickup-truck':'Pickup truck',suv:'SUV',hatchback:'Hatchback',
  'station-wagon':'Station wagon',convertible:'Convertible',crossover:'Crossover',minivan:'Minivan','cargo-van':'Cargo van'
};
let bodyChoice;
function vehicleStyle(){
  if(bodyChoice?.path===location.pathname)return bodyChoice.style;
  const detail=document.querySelector('.job-detail-vehicle-container');
  const info=normalize(detail?.dataset.bodyStyle||detail?.querySelector('[data-body-style]')?.dataset.bodyStyle||detail?.innerText||'');
  return Object.keys(bodyStyles).find(style=>(' '+info+' ').includes(' '+style.replace('-',' ')+' '))||
    (/\bpickup\b/.test(info)?'pickup-truck':/\bwagon\b/.test(info)?'station-wagon':'sedan');
}
function car(p,style){
  const img=el(p,'img','','vehicle');
  img.src=images[style];img.alt='';img.draggable=false;
}
function vehicleMenu(guide,draw){
  const style=vehicleStyle();
  const select=el(guide,'select');
  select.setAttribute('aria-label','Vehicle body style');
  for(const [id,label] of Object.entries(bodyStyles))el(select,'option',label).value=id;
  select.value=style;
  select.onchange=WT.guard(()=>{
    bodyChoice={style:select.value,path:location.pathname};
    draw(select.value);
  });
  draw(style);
}

const compactLabels={
  'The brake pedal feels abnormal.':'Abnormal feel','The brake pedal pulsates when braking.':'Pulsing',
  'The ABS light is on.':'ABS','The traction control light is on.':'Traction',
  'The ABS and traction control lights are on.':'Both',
  'Engine oil leak. Source not confirmed.':'Unknown source',
  'Engine oil is leaking from the valve cover.':'Valve cover',
  'Engine oil is leaking from the oil pan.':'Oil pan',
  'Engine oil is leaking from the timing cover.':'Timing cover',
  'Power steering fluid is leaking from the pump.':'Pump',
  'Power steering fluid is leaking from a hose.':'Hose',
  'Power steering fluid is leaking from the rack and pinion.':'Rack & pinion',
  'Power steering fluid is visible. Source not confirmed.':'Unknown source',
  'Transmission shifts are delayed.':'Delayed shifts','The transmission does not shift.':'No shifts',
  'Ride quality is poor.':'Poor ride','The ride is bouncy.':'Bouncy',
  'An exhaust manifold bolt is broken.':'One bolt','Multiple exhaust manifold bolts are broken.':'Multiple bolts',
  'the vehicle would not start':'Won’t start','the vehicle could not be driven':'Can’t drive',
  'the test was limited to the lot':'Lot only','the inspection was limited to the shop':'Shop only',
  'have play':'Play','are cracking':'Cracking','have play and are cracking':'Play + cracking',
  'a lug nut':'One lug nut','multiple lug nuts':'Multiple lug nuts',
  'is noisy':'Noise','has excessive play':'Excessive play','is noisy and has excessive play':'Noise + play',
  'is below the minimum mark':'Below min','does not register on the dipstick':'Dry dipstick',
  'dents and scratches':'Both','inner and outer':'Both edges'
};
function shortLabel(value){
  return compactLabels[value]||titleCase(value);
}
function option(p,value,choose,label=shortLabel(value),cls=''){
  const b=btn(p,label,()=>choose(value),cls);
  if(label!==titleCase(value)){
    b.title=titleCase(value);
    b.setAttribute('aria-label',b.title);
  }
  return b;
}

// Front is always up. The center column and side callouts are real touch targets.
function locationMap(step,guide,f,choose,body){
  const map=el(step,'div','',body?'map body':'map corners');
  vehicleMenu(guide,style=>{
    map.replaceChildren();
    car(map,style);
    const hatch=!['sedan','coupe','convertible','pickup-truck'].includes(style);
    const positions={
      'left front':[1,2],'right front':[3,2],'left side':[1,3],'right side':[3,3],
      'left rear':[1,4],'right rear':[3,4],front:[2,1],hood:[2,2],roof:[2,3],
      'trunk lid':hatch?[3,5]:[2,4],liftgate:hatch?[2,4]:[3,5],rear:[2,5]
    };
    if(!body)el(map,'strong','↑ Front','orientation');
    for(const value of f.options){
      if(!positions[value]){option(map,value,choose);continue;}
      const [column,row]=positions[value];
      const cls=row===1||row===5?'end':column===2?'panel':column===1?'left-zone':'right-zone';
      const b=option(map,value,choose,titleCase(value),cls);
      b.style.gridColumn=column;b.style.gridRow=row;
      if(cls.endsWith('-zone'))el(b,'span','','hit');
    }
  });
}
function axleOptions(step,guide,f,choose,front){
  const row=el(step,'div','','axles');
  vehicleMenu(guide,style=>{
    row.replaceChildren();
    for(const value of f.options){
      const which=/\bleft\b/.test(value)?'Left':/\bright\b/.test(value)?'Right':'Both';
      const b=option(row,value,choose,which);
      const view=el(b,'span','',front?'axle front':'axle rear');
      car(view,style);
      if(which!=='Right')el(view,'i','','left');
      if(which!=='Left')el(view,'i','','right');
      b.prepend(view);
    }
  });
}
function edgeOptions(step,f,choose,position){
  const row=el(step,'div','','axles');
  // Orient the highlighted shoulders relative to the selected tire, not the screen.
  for(const edge of f.options){
    const b=option(row,edge,choose);
    const tires=el(b,'span','','tires');
    for(const side of ['left','right']){
      if(!position.includes(side)&&!position.includes('pair'))continue;
      const tire=el(tires,'i','','tire');
      for(const part of ['inner','outer'])if(edge.includes(part))
        el(tire,'i','',((part==='inner')===(side==='left'))?'right':'left');
    }
    b.prepend(tires);
  }
}
function lamps(step,f,choose){
  const panels=el(step,'div','','lamps');
  for(const front of [true,false]){
    const panel=el(panels,'div','',front?'lamp front':'lamp rear');
    // Looking at the grille reverses the vehicle's left and right.
    const sides=front?['right','left']:['left','right'];
    el(panel,'strong',titleCase(sides[0]));
    el(panel,'strong',front?'Front':'Rear','face');
    el(panel,'strong',titleCase(sides[1]));
    const photo=el(panel,'div','','photo');
    const sprite=el(photo,'span','','sprite');
    sprite.style.backgroundImage='url("'+images.lamps+'")';
    const types=front?['headlight','front turn signal']:['brake light','tail light','rear turn signal','reverse light'];
    function lamp(value,label,col,row,tone){
      if(!f.options.includes(value))return;
      const b=option(panel,value,choose,label,tone);
      b.style.gridColumn=col;b.style.gridRow=row;
    }
    const labels=['Headlight','Turn','Brake','Tail','Turn','Reverse'];
    types.forEach((type,i)=>sides.forEach((side,j)=>{
      lamp(side+' '+type,labels[(front?0:2)+i],j?3:1,i+2,
        type.includes('turn')?'amber':type==='brake light'||type==='tail light'?'red':'white');
    }));
    if(!front){
      lamp('center brake light','Center brake',2,2,'center');
      lamp('license plate light','Plate',2,5,'center');
    }
  }
}
function driveline(step,f,choose){
  const diagram=el(step,'div','','drive');
  el(diagram,'strong','↑ Front','orientation');
  el(diagram,'strong','Rear','orientation');
  const spots={
    'left front axle seal':[1,2,'Left seal'],'front differential':[2,2,'Front diff'],'right front axle seal':[3,2,'Right seal'],
    'transfer case':[2,3,'Transfer case'],
    'left rear axle seal':[1,4,'Left seal'],'rear differential':[2,4,'Rear diff'],'right rear axle seal':[3,4,'Right seal']
  };
  for(const v of f.options){
    const part=v.replace(/^The | is leaking\.$/g,'');
    if(!spots[part]){option(diagram,v,choose);continue;}
    const [col,row,label]=spots[part];
    const b=option(diagram,v,choose,label,col===2?(row===4?'shaft rear':'shaft'):'seal');
    b.setAttribute('aria-label',titleCase(part));
    if(col!==2)b.classList.add(col===1?'seal-left':'seal-right');
    b.style.gridColumn=col;b.style.gridRow=row;
  }
}

// Simple dashboard symbols remain recognizable at label size.
const dashboard={
  'Check engine':'M2 10v7m0-3h3m0-6h3l2-3h6l2 3h2v3l3-2v9l-3-2v3H10l-3-3H5zm5-6h6m-3 0v3',
  'TPMS':'M5 3Q-1 13 5 20H19Q25 13 19 3M12 6v7m0 3v.5M7 20v2m5-2v2m5-2v2',
  'Brake warning':'M12 4a8 8 0 1 0 .01 0M4 4Q-2 12 4 20M20 4Q26 12 20 20M12 8v5m0 3v.1',
  'Oil pressure':'M1 9h5l3 3h3l7-4 3 3-3-1-4 7H7zM5 6h8M9 6v5m12 3q-3 5 0 5t0-5',
  'Airbag':'M16 2a2 2 0 1 0 .01 0M17 9l-2 6H8l-4 6M21 8l-3 10H9M6 2a5 5 0 1 0 .01 0',
  'Low coolant message':'M12 2v11m0-10h4m-4 4h3m-3 4h3M9 16a3 3 0 1 1 6 0M2 17q2-2 5 0t5 0t5 0t5 0M2 21q2-2 5 0t5 0t5 0t5 0',
  'Washer fluid':'M2 12q10-7 20 0l-4 8q-6-4-12 0zM12 17v-5m0-5V5M9 7L6 4H3m12 3 3-3h3'
};
function warningIcon(b,label){
  const path=dashboard[label];
  if(!path)return;
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  const line=document.createElementNS(svg.namespaceURI,'path');
  line.setAttribute('d',path);svg.append(line);
  svg.setAttribute('aria-hidden','true');svg.setAttribute('viewBox','0 0 24 24');
  b.prepend(svg);
}
const partPhotos=['Valve cover','Oil pan','Timing cover','Pump','Hose','Rack & pinion','Fuel filter','Timing belt'];
function parts(step,f,choose){
  const options=el(step,'div','','parts');
  for(const value of f.options){
    const i=partPhotos.indexOf(shortLabel(value));
    const b=option(options,value,choose);
    if(i<0){b.className='unknown';continue;}
    const pic=el(b,'span','','part');
    pic.style.backgroundImage='url("'+images.parts+'")';
    pic.style.backgroundPosition=(i%3)*50+'% '+Math.floor(i/3)*50+'%';
    b.prepend(pic);
  }
}
function showOptions(step,guide,f,choose,answers,cat){
  switch(f.title){
    case 'Location':case 'Wheel position':return locationMap(step,guide,f,choose,f.title==='Location');
    case 'Which tire?':case 'Which side?':case 'Which rotor?':
      return axleOptions(step,guide,f,choose,[15,18].includes(cat.id));
    case 'Wear pattern':return edgeOptions(step,f,choose,answers[0]);
    case 'Which light?':return lamps(step,f,choose);
    case 'Where is the leak?':return driveline(step,f,choose);
    case 'Confirmed source':case 'Which item?':return parts(step,f,choose);
  }
  const row=el(step,'div','','options');
  for(const value of f.options){
    const b=option(row,value,choose);
    if(f.title==='Side')b.classList.add(value==='left'?'pull-left':'pull-right');
    if(f.title==='Which fluid?')warningIcon(b,{
      coolant:'Low coolant message','engine oil':'Oil pressure','brake fluid':'Brake warning','washer fluid':'Washer fluid'
    }[value]);
  }
}


  const resize=WT.track(new ResizeObserver(WT.guard(()=>current?.fit())));
  function attach(cat,ta,anchor){
    const host=document.createElement('div'),root=host.attachShadow({mode:'closed'});
    host.setAttribute('data-woodys-picker','');
    anchor.after(host);
    el(root,'style',":host{display:block;container-type:inline-size;margin:5px 0 16px;color:#163a40;font:14px/1.35 system-ui,sans-serif;--teal:#09675f;--line:#a6c9c4}\n*{box-sizing:border-box}\n[hidden],.status:empty,small:empty{display:none!important}\nsection{padding:11px 12px;background:#f2f8f7;border:1px solid #c8e0dd;border-radius:10px}\nheader,.guide,.trail,.choices,.options,.row,.caption,.modes{display:flex;align-items:center;gap:6px;flex-wrap:wrap}\nheader,.caption{justify-content:space-between}\nheader{margin-bottom:7px;min-height:28px;font-size:15px}\nbutton,summary,select{font:inherit;font-weight:600;cursor:pointer;color:#105c57;background:white;border:1px solid var(--line);border-radius:8px;min-height:41px;padding:8px 11px;max-width:100%;overflow-wrap:anywhere;touch-action:manipulation}\nbutton{line-height:1.2}\n@media(hover:hover){button:enabled:hover,select:hover,summary:hover{border-color:var(--teal);background:#dff3ef;color:#124842}}\nbutton:enabled:active{background:#c3e5de}\nbutton:focus-visible,select:focus-visible,summary:focus-visible{outline:3px solid #267cb4;outline-offset:-3px}\nbutton:disabled{cursor:default;opacity:.65}\nbutton[aria-pressed=true],.main,button[aria-pressed=true]:hover,.main:enabled:hover{background:var(--teal);color:white;border-color:var(--teal)}\n.sub,summary{font-size:13px;padding:5px 7px;min-height:29px;border-color:transparent;background:transparent}\n.choices>button{flex:none}\n.next:after{content:\"\";display:inline-block;border:solid currentColor;border-width:0 1.8px 1.8px 0;transform:rotate(-45deg);width:6px;height:6px;margin:0 1px 1px 9px}\n.toggle{border-color:#b9d5d1;min-height:40px}\n.toggle:after{content:\"▾\";margin-left:5px}\n.toggle[aria-expanded=true]:after{content:\"▴\"}\nsvg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round;vertical-align:middle;margin-right:6px;width:23px;height:23px}\n.step{border-top:1px solid #cadfdd;padding-top:8px;max-height:clamp(290px,54vh,455px);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}\n.step:has(.lamps,.map,.drive){max-height:none;overflow:visible}\n.guide{gap:8px;margin-bottom:9px;font-size:16px;outline:none}\n.guide select{margin-left:auto;font-size:13px;min-height:34px;padding:4px 6px}\n.count{font-size:13px;color:#fff;background:var(--teal);padding:4px 9px;border-radius:6px;font-weight:700;white-space:nowrap}\n.trail{margin:0 0 9px}\n.trail button:not(.sub){background:#d6eee8;border-color:#aad8cc;padding:6px 9px;min-height:34px}\n.trail .sub{margin-left:auto}\n.status,.hint{color:#10594f;margin-top:8px;font-weight:600;overflow-wrap:anywhere}\n.status{font-size:13px}\n.options button{flex:1 0 auto;min-height:48px}\n.pull-left:before{content:\"← \";font-size:18px}\n.pull-right:after{content:\" →\";font-size:18px}\n.modes{flex-wrap:nowrap;background:#deebe9;border-radius:9px;padding:3px;gap:3px}\n.modes button{flex:1 1 0;padding:6px 4px;background:none;border-color:transparent}\n.modes button[aria-pressed=true]{background:var(--teal)}\n.hint{margin:9px 0;text-align:center}\n.pair,.extras:has(details+details){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.pair .reading{background:#fff;border:1px solid #78aba6;border-radius:9px;padding:7px}\n.pair .filled{border-color:#6fb4a8;background:#e2f4ed}\n.caption{margin:1px 1px 8px;font-size:15px}\n.caption span{font-size:13px;color:#476863}\n.filled .caption span{color:#096057;font-weight:700}\n.readings,.keys{display:grid;gap:5px;grid-template-columns:repeat(auto-fit,minmax(min(51px,100%),1fr))}\n.readings button,.keys button{font-size:15px;min-width:0;padding:6px 1px;font-variant-numeric:tabular-nums}\n.pair .readings{grid-template-columns:repeat(3,minmax(0,1fr))}\n@container (min-width:590px){.pair .readings{grid-template-columns:repeat(6,minmax(0,1fr))}}\n.extras{margin-top:6px}\n.extras details[open]{grid-column:1/-1}\n.extras .row.readings{display:flex}\n.extras .readings button{flex:1 0 55px}\noutput{font-size:18px;font-weight:600}\n.keys{grid-template-columns:repeat(3,1fr);max-width:300px}\n.exact{margin:6px 0;justify-content:space-between;max-width:300px}\nsummary{min-height:35px}\n.priority-heading{display:block;font-size:16px;margin-bottom:7px}\n.previous{display:grid;gap:5px}\n.previous button{text-align:left;display:grid;grid-template-columns:minmax(70px,23%) 1fr;align-items:center;gap:10px;padding:8px 10px;line-height:1.4}\n.previous button span{font-size:12px;color:#506968}\n.previous button:disabled,.options button:disabled{background:#d5eee6;opacity:1}\n.previous button:disabled span:before,.options button:disabled:before{content:'✓ '}\nsmall{display:block;padding-top:6px;color:#465f5e}\n\n/* Front-up vehicle maps */\n.map,.drive{position:relative;display:grid;max-width:464px;margin:auto;grid-template-columns:minmax(0,1fr) clamp(86px,30cqi,126px) minmax(0,1fr);grid-template-rows:auto repeat(3,66px) auto;align-items:center;justify-items:center;isolation:isolate}\n.vehicle{object-fit:contain;pointer-events:none;user-select:none}\n.map>.vehicle{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);height:202px;z-index:-1}\n.map button,.drive button{padding:6px;font-size:14px;min-width:min(108px,94%);position:relative}\n.map .panel{font-size:13px;background:#ffffffed;border-color:#7ba8a3;box-shadow:0 1px 3px #17363b25;min-width:60%;min-height:36px;padding:4px}\n.map .panel:hover{background:#c3ede6}\n.map .left-zone,.map .right-zone{min-width:80%}\n.left-zone:before,.right-zone:before,.left-zone:after,.right-zone:after{content:'';position:absolute;top:50%;background:#107d74;pointer-events:none}\n.left-zone:before,.right-zone:before{height:2px;width:calc(12% + 13px)}\n.left-zone:after,.right-zone:after{height:7px;width:7px;border-radius:50%;border:1px solid white;margin-top:-4px}\n.left-zone:before{left:100%}.right-zone:before{right:100%}\n.left-zone:after{left:calc(112% + 9px)}.right-zone:after{right:calc(112% + 9px)}\n.map .hit{position:absolute;top:50%;transform:translateY(-50%);width:26px;height:53px;border-radius:13px}\n.left-zone .hit{left:calc(112% + 12px)}.right-zone .hit{right:calc(112% + 12px)}\n.map button:is(:active,:focus-visible) .hit{background:#00af9770;box-shadow:inset 0 0 0 2px #087869}\n@media(hover:hover){.map button:hover .hit{background:#00af9770;box-shadow:inset 0 0 0 2px #087869}}\n.orientation{color:#446c68;text-align:center;font-size:12px;text-transform:uppercase;letter-spacing:1px;grid-column:2;grid-row:1}\n.corners{grid-template-rows:24px 68px 48px 68px 0}\n.corners>.vehicle{height:184px;top:calc(50% + 12px)}\n.axles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\n.parts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}\n.parts:has(:last-child:nth-child(2)){grid-template-columns:repeat(2,minmax(0,1fr))}\n.parts button{padding:7px 3px}\n.part{display:block;width:min(100%,96px);aspect-ratio:1;margin:0 auto 5px;background-size:300% 300%;mix-blend-mode:multiply}\n.parts .unknown{grid-column:1/-1;grid-row:2}\n.axles button{padding:9px 3px;display:grid;justify-items:center;align-content:center;gap:7px}\n.axle{height:100px;width:58px;position:relative}\n.axle img{position:absolute;height:100%;left:50%;transform:translateX(-50%)}\n.axle i{position:absolute;width:13px;height:25px;background:var(--teal);box-shadow:0 0 0 2px white,0 0 0 3px var(--teal);border-radius:4px}\n.front i{top:12px}.rear i{bottom:12px}\n.left{left:0}.right{right:0}\n.tires{display:flex;gap:6px;height:62px;width:100%;justify-content:center}\n.tire{width:41px;position:relative;background:repeating-linear-gradient(90deg,transparent 0 18%,#1e3039 18% 24%),repeating-linear-gradient(-28deg,#455760 0 5px,#2d3f48 5px 7px);border-radius:8px;overflow:hidden}\n.tire i{position:absolute;width:25%;top:0;bottom:0;background:repeating-linear-gradient(28deg,#f59e27 0 5px,#cb6518 5px 7px)}\n/* Lamp controls flank the side they refer to. */\n.lamps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,304px),1fr));gap:9px}\n.lamp{display:grid;grid-template-columns:1fr minmax(32%,1.4fr) 1fr;gap:5px;align-content:center;background:white;padding:7px;border:1px solid #c4dcd8;border-radius:9px;text-align:center}\n.lamp strong{font-size:13px;color:#496361}\n.lamp .face{color:#143a3a;font-size:15px}\n.lamp button{font-size:13px;padding:5px 2px;position:relative;z-index:1}\n.lamp .photo{grid-area:2/2/4/3;align-self:center;pointer-events:none}\n.lamp.rear .photo{grid-row:3/5}\n.sprite{display:block;width:100%;aspect-ratio:1.24;background-size:188% auto;background-position:94% 10%;background-repeat:no-repeat}\n.rear .sprite{background-position:94% 94%}\n.lamp button:not(.center):before{content:'';display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:5px;background:var(--light,#e5f5ff);border:1px solid #234b5760}\n.amber{--light:#ffad19}.red{--light:#e44137}\n.drive{grid-template-rows:23px 64px 65px 64px 23px;gap:2px 6px;padding-inline:5px}\n.drive .orientation:nth-child(2){grid-row:5}\n.drive:before,.drive:after,.drive .shaft:before{content:'';position:absolute;z-index:-1;background:#97abae}\n.drive:before,.drive:after{width:76%;height:9px;top:52px;box-shadow:inset 0 2px 0 #83999b,inset 0 -2px 0 #83999b}\n.drive:after{bottom:52px;top:auto}\n.drive .shaft:before{width:10px;height:50px;top:100%;left:calc(50% - 5px)}\n.drive .shaft.rear:before{display:none}\n.drive .shaft{min-width:95%;border-color:#50958c;background:#dbf0eb}\n.drive .shaft:enabled:hover{background:#bae7de}\n.drive .seal:before{content:'';display:block;position:absolute;top:50%;transform:translateY(-50%);height:52px;width:22px;border-radius:7px;background:repeating-linear-gradient(90deg,#374e54 0 4px,#24383d 4px 6px);z-index:-1}\n.drive .seal-left:before{left:-5px}\n.drive .seal-right:before{right:-5px}\n@container (max-width:540px){\n  section{padding:8px}\n  button{font-size:13px;min-height:44px;padding:8px}\n  .choices{gap:5px}\n  .toggle{min-height:44px}\n  .guide{font-size:15px;gap:5px}\n  .guide select{max-width:114px}\n  .pair{gap:6px}\n  .pair .reading{padding:5px}\n  .pair .readings{gap:3px}\n  .pair .readings button{font-size:13px}\n  .map button,.drive button{font-size:13px;padding:6px 3px}\n  .map .left-zone,.map .right-zone{min-width:89%}\n  .left-zone:before,.right-zone:before{width:10%}\n  .left-zone:after{left:calc(110% - 4px)}.right-zone:after{right:calc(110% - 4px)}\n  .left-zone .hit{left:110%}.right-zone .hit{right:110%}\n  .map .hit{width:20px}\n  .caption{font-size:14px}\n  .caption span{font-size:12px}\n  .lamp{padding:5px;gap:4px}\n  .sprite{max-width:105px;margin:auto}\n  .lamp button{min-height:40px}\n}\n@container (max-width:350px){\n  .guide select{max-width:94px}\n  .map .left-zone,.map .right-zone{min-width:96%}\n  .left-zone .hit{left:104%}.right-zone .hit{right:104%}\n  .map .hit{width:15px}\n  .map button,.drive button,.lamp button{font-size:12px}\n  .pair .readings button{font-size:12px}\n  .lamp button:not(.center):before{width:6px;height:6px;margin-right:3px}\n}\n@container (max-width:310px){.lamp button:not(.center):before{display:none}}\n");
    const wrap=el(root,'section'),head=el(wrap,'header');
    const title=el(head,'strong','Quick Add');
    const cancel=btn(head,'Cancel choices',()=>reset(),'sub');
    const person=btn(head,'',()=>WT.switchOperator(),'sub');
    const picks=el(wrap,'div','','choices'),step=el(wrap,'div','','step');
    const status=el(wrap,'div','','status');
    status.setAttribute('role','status');
    let activeButton,stopPriority,expanded=false;
    const buttons=cat.items.map(r=>{
      const b=btn(picks,r.label,()=>start(r,b));
      if(r.fields.length||r.kind==='psi'||r.kind==='pads'||r.kind==='tread')b.className='next';
      if(cat.id===7)warningIcon(b,r.label);
      return b;
    });
    const toggle=btn(picks,'Show more',()=>{expanded=!expanded;fit();},'sub toggle');
    function fit(){
      if(picks.hidden||!picks.clientWidth)return;
      // Measure the real labels in this modal, including icons, font changes and the gap.
      toggle.hidden=true;
      for(const b of buttons)b.hidden=false;
      const width=picks.getBoundingClientRect().width, gap=parseFloat(getComputedStyle(picks).columnGap);
      const widths=buttons.map(b=>b.getBoundingClientRect().width);
      if(widths.reduce((a,b)=>a+gap+b,-gap)<=width)return;
      toggle.hidden=false;
      toggle.textContent=expanded?'Show less':'Show more';
      toggle.setAttribute('aria-label',toggle.textContent);
      toggle.setAttribute('aria-expanded',String(expanded));
      if(expanded)return;
      let available=width-toggle.getBoundingClientRect().width;
      buttons.forEach((b,i)=>{
        available-=widths[i]+gap;
        b.hidden=i>0&&available<0;
      });
    }
    resize.observe(host);
    function reset(msg=''){
      stopPriority?.();stopPriority=null;
      step.replaceChildren();step.hidden=cancel.hidden=true;
      picks.hidden=person.hidden=false;title.textContent='Quick Add';
      status.textContent=msg;fit();
      if(activeButton)(activeButton.hidden?toggle:activeButton).focus({preventScroll:true});
      activeButton=null;
    }
    reset();
    const prior=new Map();
    function insert(r,text){
      if(!text)return;
      if(!host.isConnected||!ta.isConnected||ta.disabled||ta.readOnly||!WT.active()||current?.path!==location.pathname)return;
      const k=r.kind,original=ta.value,lines=original.split('\n');
      const match=line=>line.trim().replace(/^\d+\.\s+/,'')===text;
      const feedback=msg=>{if(k==='priority')status.textContent=msg;else reset(msg);};
      if(lines.some(match))return feedback('Already in this note.');
      const measure=['psi','tread','pads'].includes(k);
      const replace=measure?prior.get(k):null;
      let idx=replace?lines.indexOf(replace):-1;
      if(measure&&idx<0)idx=lines.findIndex(l=>/^(I adjusted (the front|all four) tires|(?:Front|Rear) (?:tread depth|pad thickness|inner pads measure))\b/.test(l)&&
        (k==='psi'?l.startsWith('I adjusted'):k==='tread'?l.includes('tread depth'):l.includes('pad')));
      const conflict=k==='drums'?/pad (thickness|wear)|pads (measure|are|show)|brake pads|rust is visible on .*rotors/i:
        ['pads','padwear'].includes(k)?/drum brakes|shoe linings/i:null;
      const conflicts=cat.id===19&&conflict?lines.filter(l=>conflict.test(l)):[];
      if(conflicts.length){
        if(!confirm('Replace these conflicting rear brake findings?\n\n'+conflicts.join('\n')+'\n\nWith\n'+text))return reset();
        for(const line of conflicts)lines.splice(lines.indexOf(line),1);
        idx=replace?lines.indexOf(replace):-1;
      }
      if(idx>=0){
        if((lines[idx]!==replace||lines.lastIndexOf(replace)!==idx)&&!confirm('Replace this reading?\n\n'+lines[idx]+'\n\nWith\n'+text))return reset();
        lines[idx]=text;
      }else{
        if(replace&&!confirm('The earlier reading was edited or removed. Keep the current note and append this new reading?\n\n'+text))return reset();
        if(k==='priority')text=nextPriority(lines)+'. '+text;
        if(lines.at(-1)==='')lines.pop();
        lines.push(text);
      }
      const value=lines.join('\n');
      if(ta.maxLength>=0&&value.length>ta.maxLength)return feedback('This note would exceed the character limit.');
      Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(ta,value);
      (WT.active() && ta.dispatchEvent(new Event('input',{bubbles:true,composed:true})));
      (WT.active() && ta.dispatchEvent(new Event('change',{bubbles:true,composed:true})));
      if(measure)prior.set(k,text);
      feedback(k==='priority'?'✓ Added '+text:'✓ Added to Note · '+text);
    }
    function exact(p,k,choose,side){
      const unit=k==='tread'?'/32':k==='pads'?' mm':' psi';
      const group=el(p,'details');
      el(group,'summary',side?'Other · '+side:(k==='psi'?'Other pressures':'Exact readings'));
      group.ontoggle=WT.guard(()=>{if(group.open)for(const sibling of p.children)if(sibling!==group)sibling.open=false;});
      const other=el(group,'div','','row readings');
      const values=k==='psi'?[20,24,26,28,42,44,45,50,55,60,65,70,75,80]:Array.from({length:17},(_,i)=>i).filter(x=>x<=1||x>=(k==='pads'?6:8));
      const use=x=>choose(k==='psi'?String(x):x+unit);
      for(const x of values)btn(other,x+unit,()=>use(x));
      const row=el(group,'div','','row exact'),out=el(row,'output'),save=btn(row,'Use reading',()=>use(Number(raw)),'main'),keys=el(group,'div','','keys');
      let raw='';
      function show(){out.textContent=(raw||'—')+unit;save.disabled=!/^\d+(\.\d+)?$/.test(raw);}
      for(const x of ['1','2','3','4','5','6','7','8','9','.','0','⌫'])btn(keys,x,()=>{
        if(x==='⌫')raw=raw.slice(0,-1);
        else if(raw.length<12&&!(x==='.'&&raw.includes('.')))raw+=x==='.'&&!raw?'0.':x;
        show();
      });
      show();
    }
    function prompt(label,position,total){
      const guide=el(step,'div','','guide');
      if(total>1)el(guide,'span',position+' of '+total,'count');
      el(guide,'strong',label);
      guide.tabIndex=-1;
      guide.focus({preventScroll:true});
      return guide;
    }
    function measurements(r){
      const k=r.kind,psi=k==='psi';
      const modes=psi?['All four','Front / rear']:['Both sides','Left / right',...(k==='pads'?['Inner / outer']:[])];
      const values=psi?Array.from({length:12},(_,i)=>String(29+i)):k==='tread'?tread:pads;
      function show(mode){
        step.replaceChildren();
        const row=el(step,'div','','modes');
        modes.forEach((s,i)=>{
          const b=btn(row,s,()=>{if(mode!==i)show(i);});
          b.setAttribute('aria-pressed',String(mode===i));
        });
        const sides=!mode?[modes[0]]:psi?['Front','Rear']:mode===2?['Inner','Outer']:['Left','Right'];
        const hint=el(step,'div',mode?'Pick one reading in each column':psi?'Adjusted pressure in psi':k==='tread'?'Tread depth in 32nds':'Pad thickness in mm','hint');
        hint.setAttribute('role','status');
        const columns=el(step,'div','',mode?'pair':'single'),answers=[];
        const extra=el(step,'div','','extras');
        sides.forEach((side,i)=>{
          const col=el(columns,'div','','reading');
          col.setAttribute('role','group');col.setAttribute('aria-label',side);
          const caption=el(col,'div','','caption');
          el(caption,'strong',side);
          const result=el(caption,'span',psi?'— psi':k==='pads'?'— mm':'— /32');
          caption.hidden=!mode;
          const grid=el(col,'div','','readings');
          function choose(x){
            answers[i]=x;
            col.classList.add('filled');
            result.textContent='✓ '+describe(k,x);
            for(const b of grid.children)b.setAttribute('aria-pressed',String(b.textContent===x));
            if(!mode||answers[0]&&answers[1]){
              insert(r,reading(cat,k,mode,answers));
              return;
            }
            hint.textContent='1 of 2 selected · Pick '+sides[1-i].toLowerCase()+' next';
            for(const group of extra.children)group.open=false;
            step.scrollTop=0;
          }
          for(const v of values)btn(grid,v,()=>choose(v));
          exact(extra,k,choose,mode?side:'');
        });
        row.children[mode].focus({preventScroll:true});
      }
      show(0);
    }
    function start(r,b){
      if(!r.fields.length&&!['tread','pads','psi'].includes(r.kind))return insert(r,r.msg);
      activeButton=b;
      picks.hidden=person.hidden=true;step.hidden=cancel.hidden=false;
      cancel.textContent=r.kind==='priority'?'Done':'Cancel choices';
      title.textContent=r.label;
      status.textContent='';
      if(!r.fields.length)return measurements(r);
      if(r.kind==='priority'){
        stopPriority=priorities(step,ta,r.fields[0].options,text=>insert(r,text));
        return;
      }
      const answers=[];
      function draw(){
        step.replaceChildren();
        if(answers.length){
          const trail=el(step,'div','','trail');
          answers.forEach((answer,i)=>{
            const value=shortLabel(answer);
            const edit=btn(trail,'✓ '+value,()=>{answers.length=i;draw();});
            edit.title='Change '+value;
          });
          btn(trail,'Back',()=>{answers.pop();draw();},'sub');
        }
        const f=r.fields[answers.length];
        const guide=prompt(f.title==='Confirmed source'?'Where is the leak?':f.title,answers.length+1,r.fields.length);
        function choose(opt){
          answers.push(opt);
          if(answers.length<r.fields.length)return draw();
          let i=0;
          insert(r,r.msg.replace(/\[[^\]]+\]/g,()=>answers[i++]));
        }
        showOptions(step,guide,f,choose,answers,cat);
      }
      draw();
    }
    return {host,ta,cat,fit,path:location.pathname,
      update(){person.textContent=WT.operatorName();},
      remove(){stopPriority?.();resize.unobserve(host);host.remove();}
    };
  }
  // Shop-Ware retains the custom element while replacing the Ant dialog.
  let current,observed;
  function scan(){
    const shadow=document.querySelector('inspection-note-modal')?.shadowRoot;
    if(shadow!==observed){
      observer.disconnect();observed=shadow;
      if(shadow)observer.observe(shadow,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['style','aria-hidden','disabled','readonly']});
    }
    const modal=shadow?.querySelector('[role=dialog],.ant-modal');
    const title=modal?.querySelector('.ant-modal-title, [role=heading], h1, h2, h3')?.textContent.trim()||
      modal?.getAttribute('aria-label')||modal?.querySelector('.ant-modal-header')?.textContent.trim();
    const item=[...modal?.querySelectorAll('.ant-form-item')||[]].find(x=>x.querySelector('label')?.textContent.trim()==='Inspection Title');
    const category=byHeading.get(normalize(item?.querySelector('.ant-form-item-control-input-content')?.textContent||''));
    const ta=modal?.querySelector('textarea[placeholder="Write a new note"]');
    const valid=category?.items.length&&ta&&!ta.disabled&&!ta.readOnly&&ta.getClientRects().length&&/^(Create|Edit) Finding$/i.test(title);
    if(current&&(!valid||current.path!==location.pathname||current.ta!==ta||current.cat!==category||!current.host.isConnected)){
      current.remove();current=null;
    }
    if(valid&&!current)current=attach(category,ta,item);
    current?.update();
  }
  const observer=WT.track(new MutationObserver(WT.guard(scan)));
  const timer=setInterval(WT.guard(scan),600);
  scan();
  WT.onStop('inspection',()=>{clearInterval(timer);observer.disconnect();current?.remove();});
})();

},
due:function(WT){


(() => {
    'use strict';

    const shopDay = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit'
    });
    const hooked = new WeakSet();
    const restoring = new WeakSet();
    let active = null;
    const inPicker = node => !!node?.closest?.('.bootstrap-datetimepicker-widget');

    function isDueIn(input) {
        if (!(input instanceof HTMLInputElement) || input.type === 'hidden') return false;
        if (/due[_-]?in(?:[_-]?(?:date|time|at))?(?:\]|$)/i.test(input.id) ||
            /\bdue[_-]?in(?:[_-]?(?:date|time|at))?(?:\]|$)/i.test(input.name)) return true;
        const label = /^due\s+in\s*:?$/i;
        if ([...input.labels || []].some(el => label.test(el.textContent.trim())) ||
            label.test((input.getAttribute('aria-label') || '').trim())) return true;
        // Some Shop-Ware rows use a bold caption alongside the input wrapper.
        for (let el = input; el && el !== document.body; el = el.parentElement) {
            const sibling = el.previousElementSibling;
            if (sibling && !sibling.matches('input, select') && !sibling.querySelector('input, select') &&
                label.test(sibling.textContent.trim())) return true;
            if (el.parentElement?.querySelectorAll('input:not([type="hidden"])').length > 1) break;
        }
        return false;
    }

    function dayKey(value) {
        const us = /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s|$)/.exec(value.trim());
        if (us) return us[3] + '-' + us[1].padStart(2, '0') + '-' + us[2].padStart(2, '0');
        return /^(\d{4}-\d\d-\d\d)(?:T|\s|$)/.exec(value.trim())?.[1];
    }

    function needsConfirmation(day) {
        return day && day <= dayKey(shopDay.format(new Date()));
    }

    function confirmDate(input, day, resolve) {
        const [year, month, date] = day.split('-');
        const previousValue = input.value;
        const page = location.href;
        const stillCurrent = () => input.isConnected && location.href === page && input.value === previousValue;
        // Finish the original picker event before moving focus into the dialog.
        queueMicrotask(WT.guard(() => {
            if (!stillCurrent()) return;
            const dialog = document.createElement('dialog');
            dialog.id = 'woodys-due-in-confirm';
            dialog.setAttribute('aria-labelledby', 'woodys-due-in-title');
            dialog.setAttribute('aria-describedby', 'woodys-due-in-message');
            dialog.innerHTML = `
                <style>
                    #woodys-due-in-confirm { padding:0; border:0; border-radius:6px; background:white;
                        width:min(420px, calc(100vw - 32px)); color:inherit; font:inherit; box-shadow:0 5px 18px #0005; }
                    #woodys-due-in-confirm::backdrop { background:rgba(0,0,0,.45); }
                    #woodys-due-in-confirm header, #woodys-due-in-confirm .modal-body,
                    #woodys-due-in-confirm footer { padding:15px 20px; }
                    #woodys-due-in-confirm header { border-bottom:1px solid #ddd; }
                    #woodys-due-in-confirm h4 { margin:0; font-size:18px; }
                    #woodys-due-in-confirm footer { display:flex; align-items:stretch; justify-content:flex-end;
                        gap:8px; border-top:1px solid #ddd; }
                    #woodys-due-in-confirm footer::before, #woodys-due-in-confirm footer::after { content:none; }
                    #woodys-due-in-confirm footer button { box-sizing:border-box; min-height:30px; margin:0;
                        padding:4px 10px; line-height:20px; border-radius:4px; cursor:pointer; }
                    #woodys-due-in-confirm .due-in-cancel { color:#334155; background:#fff;
                        border:1px solid #94a3af; font:inherit; font-weight:600; }
                    #woodys-due-in-confirm .due-in-cancel:hover { background:#eef3f5; }
                    #woodys-due-in-confirm .due-in-cancel:focus-visible { outline:2px solid #245b70; outline-offset:2px; }
                </style>
                <header class="modal-header"><h4 class="modal-title" id="woodys-due-in-title">Confirm Due In date</h4></header>
                <div class="modal-body" id="woodys-due-in-message"></div>
                <footer class="modal-footer"><button type="button" class="due-in-cancel" autofocus>Cancel</button>
                    <button type="button" class="btn btn-primary">Set Due In</button></footer>`;
            const when = day === dayKey(shopDay.format(new Date())) ? 'today' : 'a past date';
            dialog.querySelector('.modal-body').textContent = month + '/' + date + '/' + year +
                ' is ' + when + '. Set this as the Due In date?';
            const [cancel, confirm] = dialog.querySelectorAll('button');
            cancel.onclick = WT.guard(() => dialog.close());
            confirm.onclick = WT.guard(() => dialog.close('apply'));
            dialog.onclose = WT.guard(() => {
                dialog.remove();
                if (stillCurrent()) resolve(dialog.returnValue === 'apply');
            });
            document.body.append(dialog);
            dialog.showModal();
        }));
    }

    // Let the picker display edits immediately. Hold same-day and past change
    // notifications until focus leaves both the input and its popup.
    function hookPicker($) {
        if (!$?.event?.special || hooked.has($)) return;
        const special = $.event.special.dp ||= {};
        const previous = special.trigger;
        special.trigger = function (event, ...args) {
            if (WT.active() && event.namespace === 'change') {
                const input = this.matches?.('input') ? this : this.querySelector?.('input:not([type="hidden"])');
                if (restoring.has(input)) return false;
                const edit = active;
                if (edit && input === edit.input) {
                    const day = event.date?.format?.('YYYY-MM-DD');
                    if (needsConfirmation(day)) {
                        if (!edit.pickerChange) edit.oldDate = event.oldDate?.clone?.() || null;
                        const chosen = event.date.clone();
                        const picker = $(this).data('DateTimePicker');
                        edit.pickerDay = day;
                        edit.pickerChange = accepted => {
                            if (accepted) {
                                $(this).trigger($.Event('dp.change', { date: chosen, oldDate: edit.oldDate }), args);
                            } else if (picker) {
                                picker.date(edit.oldDate);
                            }
                        };
                        return false;
                    }
                    edit.original = input.value;
                    edit.pickerChange = null;
                    edit.pickerDay = null;
                    edit.nativeChange = false;
                }
            }
            return previous?.call(this, event, ...args);
        };
        hooked.add($);
    }

    function finish(edit) {
        if (active !== edit) return;
        active = null;
        clearTimeout(edit.timer);
        const input = edit.input;
        if (!input.isConnected || (!edit.pickerChange && !edit.nativeChange)) return;
        const day = dayKey(input.value) || edit.pickerDay;
        function resolve(accepted) {
            if (accepted) {
                edit.pickerChange?.(true);
                if (edit.nativeChange) (WT.active() && input.dispatchEvent(new Event('change', { bubbles: true })));
            } else {
                restoring.add(input);
                try {
                    edit.pickerChange?.(false);
                    input.value = edit.original;
                } finally { restoring.delete(input); }
            }
        }
        if (needsConfirmation(day)) confirmDate(input, day, resolve);
        else resolve(true);
    }

    function deferExit(edit) {
        clearTimeout(edit.timer);
        edit.timer = setTimeout(WT.guard(() => {
            if (document.activeElement !== edit.input && !inPicker(document.activeElement) &&
                !edit.pickerPointer) finish(edit);
        }), 0);
    }

    window.addEventListener('pointerdown', WT.guard(event => {
        hookPicker(WT.page.jQuery);
        if (!active) return;
        active.pickerPointer = inPicker(event.target);
        // A popup click can leave focus on the body. The next outside click
        // then ends the edit without producing another blur event.
        if (!active.pickerPointer && event.target !== active.input) deferExit(active);
    }), true);
    window.addEventListener('focus', WT.guard(event => {
        hookPicker(WT.page.jQuery);
        if (inPicker(event.target) || event.target === active?.input) return;
        if (active) finish(active);
        if (isDueIn(event.target)) active = { input: event.target, original: event.target.value };
    }), true);
    window.addEventListener('focusout', WT.guard(event => {
        if (!active || (event.target !== active.input && !inPicker(event.target))) return;
        if (event.relatedTarget || inPicker(event.target)) active.pickerPointer = false;
        deferExit(active);
    }), true);
    window.addEventListener('keydown', WT.guard(() => {
        if (active) active.pickerPointer = false;
    }), true);
    window.addEventListener('change', WT.guard(event => {
        const input = event.target;
        if (restoring.has(input)) { event.stopImmediatePropagation(); return; }
        if (input !== active?.input) return;
        if (needsConfirmation(dayKey(input.value))) {
            active.nativeChange = true;
            event.stopImmediatePropagation();
        } else {
            active.original = input.value;
            active.nativeChange = false;
            active.pickerChange = null;
            active.pickerDay = null;
        }
    }), true);
})();

},
titles:function(WT){


(() => {
    'use strict';

    const sourceSelector =
        '.service-header-title .editable-container ' +
        '.editable-input > input[type="text"], ' +
        '.service-item-name.labor-service-item > .editable-open + .editable-container ' +
        '.editable-input > :is(textarea, input[type="text"]):not(.sw-title-textarea)';

    const editors = new Map();
    const toolbars = new Set();
    const storageKey = 'woodys.titleTemplates.v1';
    const defaults = [
        ['R&R', 'Remove & Replace:'],
        ['Brakes', 'Brake Pads & Rotors-Front', 'Brake Pads & Rotors-Rear'],
        ['Suspension', 'Shock or Struts', 'Shock or Struts-Front', 'Shock or Struts-Rear', 'Axle Shaft Assembly/Seal'],
        ['Maintenance', 'Drive Belts', 'Spark Plugs', 'Radiator Hoses'],
        ['Fluids', 'Transmission Fluid', 'Brake Fluid', 'Power Steering Fluid', 'Coolant'],
        ['Tires', 'Mount & Balance', 'Road Hazard'],
        ['Specials', 'Oil Change Special', 'Strut Discount']
    ].map(([name, ...titles]) => ({ name, items: titles.map(text => ({ text })) }));
    let categories = defaults;
    let storageError = '';
    try {
        const saved = localStorage.getItem(storageKey);
        if (saved !== null) categories = parseTemplates(saved);
    } catch {
        storageError = 'Saved templates unavailable. Using starters. Saving will replace any stored collection.';
    }
    let queued = false;

    GM_addStyle(`
        input.sw-title-source {
            position: absolute !important;
            width: 1px !important;
            height: 1px !important;
            opacity: 0 !important;
            pointer-events: none !important;
        }

        .editable-input > textarea.sw-title-textarea {
            box-sizing: border-box !important;
            width: min(420px, 55vw);
            min-width: 182px;
            max-width: min(850px, 65vw);
            height: 64px;
            min-height: 36px;
            max-height: 65vh;
            padding: 5px 24px 5px 6px;
            white-space: pre-wrap !important;
            overflow-wrap: anywhere !important;
            overflow: auto !important;
            resize: both !important;
            vertical-align: top;
            font: inherit;
            line-height: 1.4;
        }

        .sw-title-textarea ~ .editable-clear-x {
            top: 15px !important;
        }

        .service-item-name.labor-service-item > .editable-open
            + .editable-container .editable-input > textarea {
            resize: both !important;
            white-space: pre-wrap !important;
            overflow-wrap: anywhere !important;
            overflow: auto !important;
        }
    `);

    function visible(element) {
        return Boolean(
            element?.isConnected &&
            element.getClientRects().length &&
            getComputedStyle(element).visibility !== 'hidden'
        );
    }

    function parseTemplates(json) {
        const data = JSON.parse(json);
        const names = new Set();
        if (!Array.isArray(data) || !data.length) throw Error('At least one category is required.');
        return data.map(group => {
            const name = typeof group?.name === 'string' && group.name.trim();
            if (!name || names.has(name.toLowerCase()) || !Array.isArray(group.items)) {
                throw Error('Use a unique name for each category and include its template list.');
            }
            names.add(name.toLowerCase());
            const items = group.items.map(item => {
                if (typeof item?.text !== 'string' || !item.text.trim()) throw Error('Template text is required.');
                return {
                    text: item.text.replace(/[\r\n\t]+/g, ' ').trim(),
                    favorite: item.favorite === true,
                    pinned: item.pinned === true
                };
            });
            return { name, items };
        });
    }

    function insertTitle(field, text) {
        const { selectionStart: start, selectionEnd: end, value } = field;
        const left = value.slice(0, start);
        const right = value.slice(end);
        const space = (a, b) => a && b && !/[\s([/{-]$/.test(a) && !/^[\s.,;:!?)}\]/-]/.test(b) ? ' ' : '';
        const addition = space(left, text) + text + space(text, right);
        field.focus({ preventScroll: true });
        if (field.maxLength >= 0 && left.length + addition.length + right.length > field.maxLength) {
            return 'Title exceeds ' + field.maxLength + ' characters. Shorten it before inserting.';
        }
        field.setRangeText(addition, start, end, 'end');
        (WT.active() && field.dispatchEvent(new Event('input', { bubbles: true })));
        if (field.scrollHeight > field.clientHeight) {
            const style = getComputedStyle(field);
            const extra = style.boxSizing === 'border-box'
                ? field.offsetHeight - field.clientHeight
                : -parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
            field.style.height = (field.scrollHeight + extra) + 'px';
        }
        return '';
    }

    function button(label, action) {
        const el = document.createElement('button');
        el.type = 'button';
        el.textContent = label;
        el.onclick = WT.guard(action);
        return el;
    }

    function attachToolbar(field) {
        const host = document.createElement('span');
        host.className = 'sw-title-tools';
        field.after(host);
        // Keep Shop-Ware's form selectors and styles away from template controls.
        const root = host.attachShadow({ mode: 'open' });
        root.innerHTML = `
            <style>
                :host { display:block; margin:4px 0; white-space:normal; text-align:left;
                    color:#20384a; font:12px/1.4 system-ui,sans-serif; }
                * { box-sizing:border-box; }
                .bar,.row { display:flex; flex-wrap:wrap; gap:4px; align-items:center; }
                button,select,input,textarea { font:inherit; color:inherit; background:white;
                    border:1px solid #bbcbd6; border-radius:5px; padding:4px 7px; min-width:0; }
                button { cursor:pointer; background:#f4f8fb; max-width:100%; overflow:hidden;
                    white-space:nowrap; text-overflow:ellipsis; }
                button:hover,button[aria-expanded=true] { background:#dbeefa; border-color:#538caa; }
                button:disabled { opacity:.5; cursor:default; }
                .bar button { padding:2px 6px; max-width:min(180px,100%); }
                .pin { background:#fff4d3; border-color:#e6cb82; }
                .menu { margin-top:4px; max-height:180px; overflow:auto; background:white;
                    border:1px solid #bbcbd6; border-radius:6px; padding:3px; }
                .menu button { display:block; width:100%; text-align:left; border:0;
                    white-space:normal; overflow-wrap:anywhere; }
                dialog { width:min(620px,94vw); max-height:88vh; overflow:auto; padding:18px;
                    border:0; border-radius:12px; color:#20384a; font:14px/1.45 system-ui,sans-serif;
                    box-shadow:0 12px 50px #10283944; }
                dialog::backdrop { background:#10283966; }
                h2 { font-size:18px; margin:0 0 12px; }
                .row { margin:7px 0; gap:6px; }
                .grow { flex:1; }
                .list { max-height:32vh; overflow:auto; }
                textarea { width:100%; resize:vertical; }
                .primary { background:#116497; color:white; }
                .primary:hover { background:#094c75; }
                [role=alert] { color:#a22b20; }
                small { display:block; margin:10px 0 4px; }
            </style>
            <span class="bar"></span><div class="menu" hidden></div><div role="alert"></div>
        `;
        const bar = root.querySelector('.bar');
        const menu = root.querySelector('.menu');
        const notice = root.querySelector('[role=alert]');
        const resize = WT.track(new ResizeObserver(WT.guard(() => {
            host.style.width = field.offsetWidth + 'px';
            host.style.display = field.offsetWidth ? 'block' : 'none';
        })));
        resize.observe(field);
        let active;
        function closeMenu() {
            active?.setAttribute('aria-expanded', 'false');
            active = null;
            menu.hidden = true;
            menu.replaceChildren();
        }
        function insert(item) {
            closeMenu();
            notice.textContent = insertTitle(field, item.text);
        }
        function category(name, items) {
            const trigger = button(name, () => {
                const toggle = active === trigger;
                closeMenu();
                if (toggle) return;
                active = trigger;
                trigger.setAttribute('aria-expanded', 'true');
                menu.hidden = false;
                menu.scrollTop = 0;
                for (const item of items) menu.append(button(item.text, () => insert(item)));
                if (!items.length) menu.textContent = 'Add entries in Manage Templates.';
                if (root.activeElement === trigger) menu.querySelector('button')?.focus();
            });
            trigger.setAttribute('aria-expanded', 'false');
            bar.append(trigger);
        }
        function render() {
            closeMenu();
            bar.replaceChildren();
            const all = categories.flatMap(group => group.items);
            for (const item of all.filter(item => item.pinned)) {
                const pin = button(item.text, () => insert(item));
                pin.title = item.text;
                pin.className = 'pin';
                bar.append(pin);
            }
            categories.forEach(group => category(group.name, group.items));
            category('★ Favorites', all.filter(item => item.favorite));
            bar.append(button('⚙ Manage Templates', () => {
                closeMenu();
                manageTemplates(root, field);
            }));
            notice.textContent = storageError;
        }
        for (const event of ['pointerdown', 'mousedown', 'click', 'keydown', 'keyup', 'input', 'change']) {
            root.addEventListener(event, WT.guard(e => {
                e.stopPropagation();
                if (event === 'mousedown' && e.target.closest('button')) e.preventDefault();
                if (event === 'keydown' && e.key === 'Escape' && active) {
                    closeMenu();
                    field.focus();
                }
            }));
        }
        function outside(event) {
            if (active && !event.composedPath().includes(host)) closeMenu();
        }
        document.addEventListener('pointerdown', WT.guard(outside), true);
        toolbars.add(render);
        render();
        return () => {
            document.removeEventListener('pointerdown', WT.guard(outside), true);
            toolbars.delete(render);
            resize.disconnect();
            host.remove();
        };
    }

    function manageTemplates(root, field) {
        let draft = structuredClone(categories);
        let index = 0;
        const dialog = document.createElement('dialog');
        dialog.setAttribute('aria-label', 'Manage Templates');
        dialog.innerHTML = `
            <h2>Manage Templates</h2>
            <div class="row">
                <select class="grow" aria-label="Category"></select>
                <button type="button" id="up" title="Move category earlier">↑</button>
                <button type="button" id="down" title="Move category later">↓</button>
                <button type="button" id="new">+ Category</button>
            </div>
            <div class="row">
                <input class="grow" aria-label="Category name">
                <button type="button" id="remove">Delete category</button>
            </div>
            <small>★ adds to Favorites. Pin puts a button directly on the toolbar.</small>
            <div class="list"></div>
            <textarea rows="2" aria-label="New templates" placeholder="Type a template or paste cells from Excel. Each row or tab starts a new template."></textarea>
            <div class="row"><button type="button" id="add">+ Add templates</button></div>
            <hr>
            <div class="row">
                <input type="file" hidden accept=".json,application/json">
                <button type="button" id="import">Import JSON</button>
                <button type="button" id="export">Export JSON</button>
                <span class="grow"></span>
                <button type="button" id="cancel">Cancel</button>
                <button type="button" id="save" class="primary">Save templates</button>
            </div>
            <small>Saved in this browser. Import replaces the collection when you save.</small>
            <div role="alert"></div>
        `;
        root.append(dialog);
        const get = selector => dialog.querySelector(selector);
        const select = get('select');
        const name = get('input');
        const list = get('.list');
        const paste = get('textarea');
        const error = get('[role=alert]');
        const file = get('[type=file]');
        // Keep unadded Excel cells with their category while switching or reordering.
        const pending = new Map();
        paste.oninput = WT.guard(() => pending.set(draft[index], paste.value));
        error.textContent = storageError;
        function draw() {
            const group = draft[index];
            select.replaceChildren(...draft.map(g => new Option(g.name)));
            select.selectedIndex = index;
            name.value = group.name;
            paste.value = pending.get(group) || '';
            get('#up').disabled = index === 0;
            get('#down').disabled = index === draft.length - 1;
            get('#remove').disabled = draft.length === 1;
            list.replaceChildren();
            for (const item of group.items) {
                const row = document.createElement('div');
                row.className = 'row';
                const title = document.createElement('input');
                title.className = 'grow';
                title.setAttribute('aria-label', 'Template text');
                title.value = item.text;
                title.oninput = WT.guard(() => item.text = title.value);
                row.append(title);
                for (const [key, caption] of [['favorite', '★'], ['pinned', 'Pin']]) {
                    const label = document.createElement('label');
                    const check = document.createElement('input');
                    check.type = 'checkbox';
                    check.checked = !!item[key];
                    check.setAttribute('aria-label', key);
                    check.onchange = WT.guard(() => item[key] = check.checked);
                    label.append(check, caption);
                    row.append(label);
                }
                row.append(button('Delete', () => {
                    group.items.splice(group.items.indexOf(item), 1);
                    row.remove();
                }));
                list.append(row);
            }
        }
        select.onchange = WT.guard(() => {
            index = select.selectedIndex;
            draw();
        });
        name.oninput = WT.guard(() => {
            draft[index].name = name.value;
            select.options[index].text = name.value;
        });
        get('#new').onclick = WT.guard(() => {
            index = draft.push({ name: 'New category', items: [] }) - 1;
            draw();
            name.select();
        });
        get('#remove').onclick = WT.guard(() => {
            if (!confirm('Delete this category and its templates?')) return;
            pending.delete(draft[index]);
            draft.splice(index, 1);
            index = Math.min(index, draft.length - 1);
            draw();
        });
        function move(delta) {
            const [current] = draft.splice(index, 1);
            index += delta;
            draft.splice(index, 0, current);
            draw();
        }
        get('#up').onclick = WT.guard(() => move(-1));
        get('#down').onclick = WT.guard(() => move(1));
        function add(group) {
            const items = group.items;
            for (const text of (pending.get(group) || '').split(/[\r\n\t]+/).map(s => s.trim())) {
                if (text && !items.some(item => item.text === text)) items.push({ text });
            }
            pending.delete(group);
        }
        get('#add').onclick = WT.guard(() => {
            add(draft[index]);
            draw();
            list.scrollTop = list.scrollHeight;
        });
        get('#import').onclick = WT.guard(() => (WT.active() && file.click()));
        file.onchange = WT.guard(async () => {
            const selected = file.files[0];
            if (!selected) return;
            file.value = '';
            try {
                const next = parseTemplates(await selected.text());
                if (!confirm('Replace all draft categories with the imported templates?')) return;
                draft = next;
                index = 0;
                pending.clear();
                error.textContent = '';
                draw();
            } catch (e) {
                error.textContent = 'Import failed. ' + e.message;
            }
        });
        function commit(exportOnly) {
            try {
                if (pending.size) {
                    draft.forEach(add);
                    draw();
                }
                const next = parseTemplates(JSON.stringify(draft));
                const json = JSON.stringify(next, null, 2);
                if (exportOnly) {
                    const link = document.createElement('a');
                    link.download = 'woodys-title-templates.json';
                    link.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
                    (WT.active() && link.click());
                    setTimeout(WT.guard(() => URL.revokeObjectURL(link.href)), 30000);
                    return;
                }
                localStorage.setItem(storageKey, json);
                categories = next;
                storageError = '';
                toolbars.forEach(render => render());
                dialog.close();
            } catch (e) {
                error.textContent = e.message;
            }
        }
        get('#save').onclick = WT.guard(() => commit(false));
        get('#export').onclick = WT.guard(() => commit(true));
        get('#cancel').onclick = WT.guard(() => dialog.close());
        dialog.onclose = WT.guard(() => {
            dialog.remove();
            field.focus({ preventScroll: true });
        });
        draw();
        dialog.showModal();
    }

    function openEditor(input) {
        if (editors.has(input) || input.readOnly || input.disabled) return;

        const wrapper = input.parentElement;
        if (!visible(wrapper)) return;

        if (input instanceof HTMLTextAreaElement) {
            const detach = attachToolbar(input);
            editors.set(input, () => {
                detach();
                editors.delete(input);
            });
            return;
        }

        const form = input.form;
        const originalTabIndex = input.getAttribute('tabindex');
        const hadFocus = document.activeElement === input;
        const caretStart = input.selectionStart;
        const caretEnd = input.selectionEnd;
        const textarea = document.createElement('textarea');

        textarea.className = 'sw-title-textarea';
        textarea.setAttribute('aria-label', 'Service title');
        textarea.wrap = 'soft';
        textarea.value = input.value;
        textarea.placeholder = input.placeholder;

        if (input.maxLength >= 0) {
            textarea.maxLength = input.maxLength;
        }

        function syncTitle() {
            const title = textarea.value.replace(/[\r\n]+/g, ' ');

            if (title !== textarea.value) {
                const { selectionStart, selectionEnd } = textarea;
                textarea.value = title;
                textarea.setSelectionRange(selectionStart, selectionEnd);
            }

            if (input.value !== title) {
                input.value = title;
                (WT.active() && input.dispatchEvent(new Event('input', { bubbles: true })));
            }
        }

        function readSource() {
            if (textarea.value !== input.value) {
                textarea.value = input.value;
            }
        }

        function redirectFocus() {
            // Let Shop-Ware finish its clear/focus handlers first.
            queueMicrotask(WT.guard(() => {
                if (!editors.has(input) || !visible(wrapper)) return;

                readSource();

                if (document.activeElement === input) {
                    textarea.focus({ preventScroll: true });
                }
            }));
        }

        function onClear(event) {
            if (
                event.target instanceof Element &&
                event.target.closest('.editable-clear-x')
            ) {
                queueMicrotask(WT.guard(readSource));
                redirectFocus();
            }
        }

        textarea.addEventListener('input', WT.guard(event => {
            if (!event.isComposing) syncTitle();
        }));

        textarea.addEventListener('compositionend', WT.guard(syncTitle));

        textarea.addEventListener('keydown', WT.guard(event => {
            if (
                event.isComposing ||
                !['Enter', 'Escape'].includes(event.key)
            ) return;

            const button = form?.querySelector(
                event.key === 'Enter'
                    ? '.editable-submit, button[type="submit"]'
                    : '.editable-cancel'
            );

            if (!button) return;

            event.preventDefault();
            event.stopPropagation();

            if (!event.repeat) {
                syncTitle();
                (WT.active() && button.click());
            }
        }));

        editors.set(input, () => {
            detach();
            wrapper.removeEventListener('click', WT.guard(onClear));
            input.removeEventListener('focus', WT.guard(redirectFocus));
            input.removeEventListener('input', WT.guard(readSource));
            input.removeEventListener('change', WT.guard(readSource));
            form?.removeEventListener('submit', WT.guard(syncTitle), true);

            input.classList.remove('sw-title-source');

            if (originalTabIndex === null) {
                input.removeAttribute('tabindex');
            } else {
                input.setAttribute('tabindex', originalTabIndex);
            }

            textarea.remove();
            editors.delete(input);
        });

        input.after(textarea);
        const detach = attachToolbar(textarea);
        input.classList.add('sw-title-source');
        input.tabIndex = -1;

        input.addEventListener('focus', WT.guard(redirectFocus));
        input.addEventListener('input', WT.guard(readSource));
        input.addEventListener('change', WT.guard(readSource));
        wrapper.addEventListener('click', WT.guard(onClear));
        form?.addEventListener('submit', WT.guard(syncTitle), true);

        // Only transfer focus when this input already had it.
        if (hadFocus) {
            textarea.focus({ preventScroll: true });
            textarea.setSelectionRange(caretStart, caretEnd);
        }
    }

    function updateEditors() {
        queued = false;

        for (const [input, close] of editors) {
            if (
                !input.isConnected ||
                input.disabled || input.readOnly ||
                !input.matches(sourceSelector) ||
                !visible(input.parentElement)
            ) {
                close();
            }
        }

        for (const input of document.querySelectorAll(sourceSelector)) {
            openEditor(input);
        }
    }

    function scheduleUpdate() {
        if (queued) return;

        queued = true;
        requestAnimationFrame(WT.guard(updateEditors));
    }

    // Catch focus before dialog handlers can stop it from bubbling.
    document.addEventListener('focus', WT.guard(scheduleUpdate), true);
    document.addEventListener('focusin', WT.guard(scheduleUpdate), true);

    // Detect editors created after opening Edit Service.
    WT.track(new MutationObserver(WT.guard(scheduleUpdate))).observe(document.documentElement, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ['class', 'style', 'hidden', 'disabled', 'readonly']
    });

    scheduleUpdate();
})();

},
notes:function(WT){


(() => {
  'use strict';

  const NOTES_BOX = '.js-workorder-detail.js-notes-box';
  const SAVED_NOTE = '.note-detail-text .editable-pre-wrapped';
  const NOTE_FORM = '.note-detail-text .editableform';
  const NOTES_TOGGLE = '.toolbar.notes-tab > .toolbar-toggle.notes-toggle';
  const SIDEBARS = '.toolbar.notes-tab, .toolbar.log-tab';
  const ALL_NOTES = 'all';
  const START = '--- RO NOTE START ---';
  const END = '--- RO NOTE END ---';
  const markers = /^--- RO NOTE (START|END) ---[ \t]*$/gm;
  const timestampPattern = String.raw`[ \t]*((0?[1-9]|1[0-2])\/(0?[1-9]|[12]\d|3[01])\/(\d{4}|\d{2})[ \t]*@[ \t]*(0?[1-9]|1[0-2]):([0-5]\d)[ \t]*(AM|PM))[ \t]*[-–—][ \t]?`;
  const timestamp = new RegExp(`^${timestampPattern}`, 'i');
  const lineTimestamps = new RegExp(`^${timestampPattern}`, 'gim');

  const clock = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    month: 'numeric',
    day: 'numeric',
    year: '2-digit',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  function normalize(text) {
    return text.replace(/\r\n?/g, '\n');
  }

  function sameNoteText(left, right) {
    // The read-only span may contain outer whitespace that the native editor omits.
    return left !== null && right !== null && left.trim() === right.trim();
  }

  function formatStamp(now) {
    const time = Object.fromEntries(
      clock.formatToParts(now).map(part => [part.type, part.value])
    );

    return `${time.month}/${time.day}/${time.year} @ ${time.hour}:${time.minute} ${time.dayPeriod}`;
  }

  function readHeader(match, start) {
    if (!match) return null;

    const [, label, month, day, year, hour, minute, period] = match;
    const fullYear = year.length === 2 ? 2000 + Number(year) : Number(year);
    const date = new Date(Date.UTC(fullYear, Number(month) - 1, Number(day)));

    if (date.getUTCDate() !== Number(day)) return null;

    const hours = Number(hour) % 12 + (period.toUpperCase() === 'PM' ? 12 : 0);

    return {
      label,
      time: date.getTime() + (hours * 60 + Number(minute)) * 60000,
      bodyStart: start + match[0].length,
    };
  }

  function parseNotes(raw) {
    const entries = [];
    let openMarker = null;

    for (const marker of raw.matchAll(markers)) {
      if (marker[1] === 'START') {
        openMarker = marker;
        continue;
      }

      if (!openMarker) continue;

      const headerStart = openMarker.index + openMarker[0].length + 1;
      const header = readHeader(
        timestamp.exec(raw.slice(headerStart, marker.index)),
        headerStart
      );

      if (header) {
        entries.push({
          ...header,
          kind: 'marked',
          start: openMarker.index,
          bodyEnd: Math.max(header.bodyStart, marker.index - 1),
          markerEnd: marker.index + marker[0].length,
        });
      }

      openMarker = null;
    }

    let markedIndex = 0;
    const legacy = [];

    for (const match of raw.matchAll(lineTimestamps)) {
      while (entries[markedIndex]?.markerEnd <= match.index) {
        markedIndex += 1;
      }

      if (entries[markedIndex]?.start <= match.index) continue;

      const header = readHeader(match, match.index);

      if (header) {
        legacy.push({
          ...header,
          kind: 'legacy',
          start: match.index,
        });
      }
    }

    entries.push(...legacy);
    entries.sort((left, right) => left.start - right.start);

    const prelude = raw.slice(0, entries[0]?.start ?? raw.length);

    if (prelude.trim()) {
      entries.unshift({
        kind: 'undated',
        start: 0,
        bodyStart: 0,
        label: 'Uncategorized',
        time: -Infinity,
      });
    }

    return entries.map((entry, index) => {
      const nextStart = entries[index + 1]?.start ?? raw.length;
      const textEnd = entry.markerEnd ?? entry.bodyStart;
      const remaining = raw.slice(textEnd, nextStart);
      const contentEnd = textEnd + remaining.trimEnd().length;
      const bodyEnd = entry.bodyEnd ?? contentEnd;

      const closing = entry.markerEnd === undefined
        ? ''
        : raw.slice(bodyEnd, entry.markerEnd);

      const continuation = entry.markerEnd === undefined
        ? ''
        : raw.slice(entry.markerEnd, contentEnd);

      return {
        ...entry,
        index,
        end: contentEnd,
        closing,
        body: raw.slice(entry.bodyStart, bodyEnd) + continuation,
      };
    });
  }

  function appendNote(raw, stamp, body) {
    const gap = raw.endsWith('\n\n') || !raw
      ? ''
      : raw.endsWith('\n')
        ? '\n'
        : '\n\n';

    return `${raw}${gap}${START}\n${stamp} - ${body}\n${END}`;
  }

  function replaceBody(raw, entry, body) {
    return raw.slice(0, entry.bodyStart) +
      body +
      entry.closing +
      raw.slice(entry.end);
  }

  function removeNote(raw, entry) {
    // A marked entry ends at its closing marker. Preserve any text after it.
    const remaining =
      raw.slice(0, entry.start) +
      raw.slice(entry.markerEnd ?? entry.end);

    return remaining.trim() ? remaining : '';
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);

    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;

    return node;
  }

  function button(label, className, action) {
    const node = element('button', className, label);
    node.type = 'button';
    node.addEventListener('click', WT.guard(action));
    return node;
  }

  function dialogHeading(title, dismiss) {
    const heading = element('header', 'wrn-dialog-heading');
    const close = button('×', 'wrn-close', dismiss);

    close.title = 'Close';
    close.setAttribute('aria-label', 'Close');

    heading.append(title, close);
    return heading;
  }

  function dismissOnBackdrop(dialog, dismiss) {
    let startedOutside = false;

    const outside = event => {
      if (event.target !== dialog) return false;

      const { left, right, top, bottom } = dialog.getBoundingClientRect();

      return event.clientX < left ||
        event.clientX > right ||
        event.clientY < top ||
        event.clientY > bottom;
    };

    dialog.addEventListener('pointerdown', WT.guard(event => {
      startedOutside = event.button === 0 && outside(event);
    }));

    dialog.addEventListener('click', WT.guard(event => {
      const dismissRequested = startedOutside && outside(event);
      startedOutside = false;

      if (dismissRequested) dismiss();
    }));
  }

  function visible(node) {
    return Boolean(
      node?.getClientRects().length &&
      getComputedStyle(node).visibility !== 'hidden'
    );
  }

  function workOrder() {
    return /^\/work_orders\/(\d+)\/?$/.exec(location.pathname)?.[1];
  }

  function notesBox() {
    const boxes = document.querySelectorAll(NOTES_BOX);
    return boxes.length === 1 ? boxes[0] : null;
  }

  function savedText(box) {
    const node = box?.querySelector(SAVED_NOTE);

    if (!node) return null;
    if (node.classList.contains('editable-empty')) return '';

    if (!node.querySelector('br')) {
      return normalize(node.textContent);
    }

    const copy = node.cloneNode(true);

    for (const lineBreak of copy.querySelectorAll('br')) {
      lineBreak.replaceWith('\n');
    }

    return normalize(copy.textContent);
  }

  function nativeEditor(box) {
    const form = box?.querySelector(NOTE_FORM);
    if (!form) return null;

    const field = form.querySelector('textarea');
    const loading = form.parentElement.querySelector('.editableform-loading');

    if (
      !field ||
      !(
        visible(form) ||
        visible(loading) ||
        box.querySelector(`${SAVED_NOTE}.editable-open`)
      )
    ) {
      return null;
    }

    return {
      field,
      save: form.querySelector('.editable-submit'),
      cancel: form.querySelector('.editable-cancel'),
      error: form.querySelector('.editable-error-block'),
      loading: visible(loading),
    };
  }

  const wait = milliseconds =>
    new Promise(resolve => setTimeout(WT.guard(resolve), milliseconds));

  async function waitFor(check, timeout) {
    const deadline = performance.now() + timeout;

    do {
      const result = check();
      if (result) return result;
      await wait(60);
    } while (performance.now() < deadline);

    return null;
  }

  function currentBox(order) {
    if (workOrder() !== order) {
      throw new Error('This draft belongs to a different repair order.');
    }

    return notesBox();
  }

  function closeOwnedEditor(editor, value) {
    if (
      editor?.field.value === value &&
      !editor.loading &&
      visible(editor.cancel)
    ) {
      (WT.active() && editor.cancel.click());
    }
  }

  async function confirmSave(draft) {
    const pending = draft.pending;

    const result = await waitFor(() => {
      const box = currentBox(draft.order);
      const editor = nativeEditor(box);

      if (!editor && sameNoteText(savedText(box), pending.text)) {
        return { saved: true };
      }

      if (
        editor?.field.value === pending.text &&
        !editor.loading &&
        visible(editor.error) &&
        editor.error.textContent.trim()
      ) {
        return {
          error: editor.error.textContent.trim(),
          editor,
        };
      }

      return null;
    }, 8000);

    if (result?.saved) return pending.index;

    if (result?.error) {
      closeOwnedEditor(result.editor, pending.text);
      draft.pending = null;
      throw new Error(`Shop-Ware reported: ${result.error}`);
    }

    if (draft.deleting) {
      throw new Error(
        'Shop-Ware has not confirmed the deletion. Use Check Deletion to verify it.'
      );
    }

    throw new Error(
      'Shop-Ware has not confirmed the save. Use Check Save, or copy your draft and check the original Notes field.'
    );
  }

  async function saveDraft(draft, body, useMarkers) {
    if (draft.pending) return confirmSave(draft);

    const box = currentBox(draft.order);
    const shown = savedText(box);

    if (shown === null) {
      throw new Error('The Shop-Ware Notes field could not be found.');
    }

    if (nativeEditor(box)) {
      throw new Error(
        'Close the open Shop-Ware Notes editor before saving here.'
      );
    }

    if (draft.entry && !sameNoteText(shown, draft.original)) {
      if (draft.deleting) {
        throw new Error(
          'The Notes field changed. Close this window and select the entry again.'
        );
      }

      throw new Error(
        'The Notes field changed while you were editing. Copy your draft, close this window, then reopen the entry.'
      );
    }

    const detail = box.querySelector('.js-note-detail');
    const pencil = detail?.querySelector('.js-note-detail-edit-btn');

    if (!pencil) {
      throw new Error('Shop-Ware is not offering an Edit button for this RO.');
    }

    if (!detail.classList.contains('open')) {
      (WT.active() && detail.querySelector('.js-note-detail-toggle-btn')?.click());
    }

    if (
      !await waitFor(
        () => currentBox(draft.order) === box && visible(pencil),
        1200
      )
    ) {
      throw new Error('Shop-Ware’s Edit button is unavailable.');
    }

    (WT.active() && pencil.click());

    const editor = await waitFor(() => {
      const activeBox = currentBox(draft.order);
      return activeBox === box && nativeEditor(activeBox);
    }, 1800);

    if (!editor) {
      throw new Error('Shop-Ware’s Notes editor did not open.');
    }

    const original = editor.field.value;
    const raw = normalize(original);
    const currentEntries = parseNotes(raw);
    const entry = draft.entry && currentEntries[draft.entry.index];

    if (
      !sameNoteText(raw, shown) ||
      (
        draft.entry &&
        (
          !entry ||
          entry.kind !== draft.entry.kind ||
          entry.label !== draft.entry.label ||
          entry.body !== draft.entry.body
        )
      )
    ) {
      closeOwnedEditor(editor, original);

      if (draft.deleting) {
        throw new Error(
          'Shop-Ware’s Notes changed or could not be matched. Close this window and select the entry again.'
        );
      }

      throw new Error(
        'Shop-Ware’s Notes changed or could not be matched. Copy your draft and reopen the entry.'
      );
    }

    let next;
    let index = null;

    if (draft.deleting) {
      next = removeNote(raw, entry);
    } else if (entry) {
      next = replaceBody(raw, entry, body);
      index = entry.index;
    } else if (!useMarkers) {
      next = body.trim() + (raw ? '\n' + raw : '');
      index = 0;
    } else {
      next = appendNote(raw, formatStamp(new Date()), body);
      index = parseNotes(next).length - 1;
    }

    if (next === raw) {
      closeOwnedEditor(editor, original);
      return index;
    }

    if (
      !visible(editor.save) ||
      editor.save.disabled ||
      (
        editor.field.maxLength >= 0 &&
        next.length > editor.field.maxLength
      )
    ) {
      closeOwnedEditor(editor, original);

      throw new Error(
        'Shop-Ware cannot save this text in the current Notes field.'
      );
    }

    editor.field.value = next;
    (WT.active() && editor.field.dispatchEvent(new Event('input', { bubbles: true })));
    (WT.active() && editor.field.dispatchEvent(new Event('change', { bubbles: true })));

    draft.pending = { text: next, index };
    (WT.active() && editor.save.click());

    return confirmSave(draft);
  }

  const style = element('style');

  style.textContent = `
    .wrn-notes-view {
      margin: 10px 0 14px;
      border: 1px solid #bfcbd5;
      border-radius: 6px;
      background: #fff;
      color: #203247;
    }

    .wrn-notes-view .wrn-header {
      display: flex;
      gap: 8px;
      align-items: center;
      justify-content: space-between;
      padding: 8px 10px;
      background: #edf3f7;
      border-radius: 6px;
    }

    .wrn-quick { border: 0; margin: 0; min-width: 0; padding: 6px 10px; }
    .wrn-choices, .wrn-methods { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; }
    .wrn-choices + .wrn-choices:not(:empty) { margin-top: 6px; border-top: 1px solid #c9d5de; padding-top: 6px; }
    .wrn-methods { width: 100%; }
    .wrn-methods strong { min-width: 8em; }
    .wrn-quick button[aria-expanded="true"] { background: #dcebf5; }

    .wrn-notes-view button,
    .wrn-dialog button {
      cursor: pointer;
      font: inherit;
    }

    .wrn-notes-view .wrn-toggle {
      padding: 4px;
      border: 0;
      background: transparent;
      color: #203247;
      font-weight: 700;
      text-align: left;
    }

    .wrn-notes-view .wrn-primary,
    .wrn-dialog .wrn-primary {
      padding: 5px 10px;
      border: 1px solid #17466a;
      border-radius: 4px;
      background: #235c87;
      color: #fff;
      font-weight: 600;
      white-space: nowrap;
    }

    .wrn-notes-view .wrn-danger,
    .wrn-dialog .wrn-danger {
      padding: 5px 10px;
      border: 1px solid #8f2b23;
      border-radius: 4px;
      background: #a3332a;
      color: #fff;
      font-weight: 600;
      white-space: nowrap;
    }

    .wrn-notes-view .wrn-note-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .wrn-notes-view .wrn-primary:disabled,
    .wrn-dialog button:disabled {
      cursor: default;
      opacity: .55;
    }

    .wrn-notes-view .wrn-content {
      padding: 8px 10px 10px;
    }

    .wrn-notes-view [hidden] {
      display: none !important;
    }

    .wrn-notes-view .wrn-tabs {
      display: flex;
      gap: 5px;
      overflow: auto;
      padding: 3px;
    }

    .wrn-notes-view [role="tab"] {
      flex: 0 0 auto;
      padding: 5px 8px;
      border: 1px solid #c7d2dc;
      border-radius: 4px;
      background: #f5f8fa;
      color: #203247;
    }

    .wrn-notes-view [aria-selected="true"] {
      background: #dcebf6;
      border-color: #235c87;
      font-weight: 700;
    }

    .wrn-notes-view .wrn-body,
    .wrn-dialog .wrn-delete-preview {
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      margin: 8px 0;
    }

    .wrn-dialog .wrn-delete-preview {
      max-height: 40vh;
      overflow: auto;
      padding: 8px 10px;
      background: #f5f8fa;
      border: 1px solid #c7d2dc;
      border-radius: 4px;
    }

    .wrn-notes-view .wrn-status {
      margin: 4px 0;
      color: #415368;
    }

    dialog.wrn-dialog {
      position: fixed;
      inset: 0;
      margin: auto;
      box-sizing: border-box;
      width: min(620px, calc(100vw - 32px));
      max-height: calc(100vh - 32px);
      overflow: auto;
      padding: 18px;
      border: 1px solid #a8b8c7;
      border-radius: 8px;
      background: #fff;
      color: #203247;
      box-shadow: 0 10px 36px #0004;
    }

    dialog.wrn-dialog::backdrop {
      background: #17263775;
    }

    /* This button stays outside Shop-Ware's toolbar markup. */
    .wrn-popout-trigger {
      position: fixed;
      z-index: 1001;
      display: grid;
      place-items: center;
      box-sizing: border-box;
      width: 35px;
      height: 36px;
      padding: 0;
      border: 0;
      border-radius: 8px 0 0 8px;
      background: #151515;
      color: #fff;
      font: 24px/1 Arial, sans-serif;
      cursor: pointer;
      box-shadow: 0 2px 6px #0003;
    }

    .wrn-popout-trigger[hidden] {
      display: none !important;
    }

    .wrn-popout-trigger:hover,
    .wrn-popout-trigger:focus-visible {
      background: #235c87;
    }

    dialog.wrn-popout {
      width: min(780px, calc(100vw - 32px));
    }

    .wrn-dialog-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 8px;
    }

    .wrn-popout [hidden] {
      display: none !important;
    }

    .wrn-dialog-heading h2 {
      margin: 0;
      font-size: 20px;
      line-height: 1.3;
    }

    .wrn-dialog .wrn-close {
      flex: 0 0 32px;
      height: 32px;
      padding: 0;
      border: 0;
      border-radius: 4px;
      background: transparent;
      color: #203247;
      font: 26px/1 Arial, sans-serif;
    }

    .wrn-dialog .wrn-close:hover {
      background: #edf3f7;
    }

    .wrn-dialog p {
      margin: 6px 0;
    }

    .wrn-dialog textarea {
      box-sizing: border-box;
      width: 100%;
      min-height: 160px;
      resize: vertical;
      font: inherit;
    }

    .wrn-dialog footer {
      display: flex;
      justify-content: flex-start;
      gap: 8px;
      margin-top: 10px;
    }

    .wrn-dialog .wrn-error {
      color: #972b23;
      min-height: 1.2em;
    }
  `;

  document.head.append(style);

  let view = null;
  let popout = null;
  let dialogOpen = false;

  const popoutButton = button('↗', 'wrn-popout-trigger', openPopout);

  popoutButton.title = 'Open RO Notes in a popup';
  popoutButton.setAttribute('aria-label', popoutButton.title);
  popoutButton.setAttribute('aria-haspopup', 'dialog');

  const readyNotes = {
    'Spoke with customer': 'Spoke with customer and let them know the vehicle is ready for pickup.',
    LVM: 'Left voicemail letting customer know the vehicle is ready for pickup.',
    Text: 'Sent text letting customer know the vehicle is ready for pickup.',
    'LVM + text': 'Left voicemail and sent text letting customer know the vehicle is ready for pickup.',
    Email: 'Emailed customer to let them know the vehicle is ready for pickup.',
  };

  const moreNotes = {
    'Timing update': {
      'Customer requested by': 'Customer requested the vehicle by [date and time].',
      'Advised estimated completion': 'Advised customer of estimated completion on [date and time].',
    },
    'Estimate / decision': {
      'Reviewed pricing': 'Reviewed pricing with customer for [work and price].',
      'Approved selected repair': 'Customer approved [specific repair].',
      'Deferred selected repair': 'Customer deferred [specific repair].',
      'Approved additional diagnostic time': 'Customer approved [hours] of additional diagnostic time for [concern].',
    },
    'Deposit / storage': {
      'Deposit requested': 'Requested a deposit of [amount].',
      'Customer plans to pay': 'Customer plans to pay a deposit of [amount] on [date].',
      'Deposit received': 'Received a deposit of [amount].',
      'Storage notice': 'Advised customer that storage fees of [rate] begin on [start date].',
    },
    'Discount / promo': {
      'Discount details': 'Discount discussed: [description], [amount or percentage].',
    },
    'Parts / warranty / sublet': {
      'Supplier quote / ETA': '[Supplier] quoted [part and price]. ETA: [date or lead time].',
      'Warranty / labor claim': '[Part or labor] claim with [vendor]. Status: [claim status].',
      'Sublet / shipment': '[Item] sent to [vendor]. Shipment or tracking details: [details].',
    },
  };

  function pickupDate(offset) {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago', year: 'numeric', month: 'numeric', day: 'numeric',
    }).formatToParts(new Date());
    const { year, month, day } = Object.fromEntries(parts.map(p => [p.type, p.value]));
    return new Date(Date.UTC(+year, month - 1, +day + offset));
  }

  function quickNotes(state) {
    const bar = element('fieldset', 'wrn-quick');
    bar.setAttribute('aria-label', 'Quick notes');
    const favorites = element('div', 'wrn-choices');
    const options = element('div', 'wrn-choices');
    bar.append(favorites, options);
    let active = null;

    function start(body) {
      active?.setAttribute('aria-expanded', 'false');
      active?.focus();
      active = null;
      options.replaceChildren();
      openDialog(state, null, false, null, body);
    }

    function choice(label, action, parent = options) {
      parent.append(button(label, 'btn', action));
    }

    function menu(label, populate) {
      const toggle = button(label, 'btn', () => {
        const closing = active === toggle;
        active?.setAttribute('aria-expanded', 'false');
        options.replaceChildren();
        active = closing ? null : toggle;
        if (active) {
          toggle.setAttribute('aria-expanded', 'true');
          populate();
          options.querySelector('button,input')?.focus();
        }
      });
      toggle.setAttribute('aria-expanded', 'false');
      favorites.append(toggle);
    }

    function templates(items) {
      for (const [label, body] of Object.entries(items)) choice(label, () => start(body));
    }

    function arranged(date) {
      const day = date.toLocaleDateString('en-US', {
        timeZone: 'UTC', weekday: 'long', month: 'short', day: 'numeric', year: 'numeric',
      });
      start('Customer plans to pick up ' + day + '.');
    }

    function contactMethods() {
      options.replaceChildren();
      const reasons = {
        Recommendations: 'review recommendations', Deposit: 'discuss the deposit',
        Financing: 'discuss financing', 'Pickup/payment': 'arrange pickup and payment',
      };
      const methods = {
        LVM: 'Left voicemail', Text: 'Sent text', 'LVM + text': 'Left voicemail and sent text',
        Email: 'Sent email', 'Mailbox full': 'Mailbox full',
      };
      for (const [reason, purpose] of Object.entries(reasons)) {
        const group = element('div', 'wrn-methods');
        group.append(element('strong', '', reason));
        for (const [method, phrase] of Object.entries(methods)) {
          choice(method, () => start(method === 'Mailbox full'
            ? 'Called to ' + purpose + '. Mailbox full, unable to leave voicemail.'
            : phrase + ' asking customer to call back to ' + purpose + '.'), group);
        }
        options.append(group);
      }
    }

    choice('LVM + text · Review recs', () => start('Left voicemail and sent text asking customer to call back to review recommendations.'), favorites);
    menu('Ready for pickup', () => templates(readyNotes));
    menu('Pickup arranged', () => {
      choice('Today', () => arranged(pickupDate(0)));
      choice('Tomorrow', () => arranged(pickupDate(1)));
      const date = element('input');
      date.type = 'date';
      const label = element('label', '', 'Choose date ');
      label.append(date);
      options.append(label);
      choice('Use date', () => {
        if (date.valueAsDate) arranged(date.valueAsDate);
        else date.focus();
      });
    });
    menu('Customer will call back', () => templates({
      'With a decision': 'Customer will call back with a decision on the recommended work.',
      'To schedule': 'Customer will call back to schedule the recommended work.',
    }));
    menu('More', () => {
      choice('Contact attempt', contactMethods);
      for (const [group, items] of Object.entries(moreNotes)) {
        choice(group, () => {
          options.replaceChildren();
          templates(items);
          options.firstElementChild.focus();
        });
      }
    });
    return bar;
  }

  function makeView(order, inPopout = false) {
    const panel = element('section', 'wrn-notes-view');

    panel.id = inPopout
      ? 'woodys-ro-notes-popup'
      : 'woodys-ro-notes';

    panel.setAttribute('aria-label', 'RO note entries');

    const header = element('div', 'wrn-header');
    const content = element('div', 'wrn-content');

    content.id = `${panel.id}-content`;

    const state = {
      order,
      panel,
      inPopout,
      raw: undefined,
      selected: null,
      collapsed: false,
      message: '',
    };

    const heading = inPopout
      ? element('strong')
      : button('', 'wrn-toggle', () => {
          state.collapsed = !state.collapsed;
          render(state);
        });

    if (!inPopout) {
      heading.setAttribute('aria-controls', content.id);
    }

    const add = button(
      '+ Add Note',
      'wrn-primary',
      () => openDialog(state)
    );

    state.heading = heading;
    state.add = add;
    state.content = content;

    header.append(heading, add);
    state.quick = quickNotes(state);
    panel.append(header, state.quick, content);

    return state;
  }

  function render(state) {
    const entries = parseNotes(state.raw ?? '');

    entries.sort((a, b) =>
      b.time - a.time || b.index - a.index
    );

    const count = entries.length;

    if (state.inPopout) {
      entries.push({
        index: ALL_NOTES,
        label: 'All Notes',
        body: state.raw,
      });
    }

    const selected =
      entries.find(entry => entry.index === state.selected) ??
      entries[0];

    state.selected = selected?.index ?? null;

    if (state.inPopout) {
      state.heading.textContent =
        `${count} ${count === 1 ? 'entry' : 'entries'}`;
    } else {
      state.heading.textContent =
        `${state.collapsed ? '▸' : '▾'} RO Notes (${count})`;

      state.heading.setAttribute(
        'aria-expanded',
        String(!state.collapsed)
      );
    }

    state.add.disabled = state.raw === null;
    state.quick.disabled = state.add.disabled;
    state.quick.hidden = state.collapsed;
    state.content.hidden = state.collapsed;
    state.content.replaceChildren();

    if (!selected) {
      state.content.append(
        element('p', 'wrn-status', 'No entries yet.')
      );
    } else {
      const tabs = element('div', 'wrn-tabs');

      tabs.setAttribute('role', 'tablist');
      tabs.setAttribute('aria-label', 'RO note entries');

      const active = element('div');
      active.id = `${state.panel.id}-note`;

      const tabId = entry =>
        `${state.panel.id}-tab-${entry.index}`;

      const select = entry => {
        state.selected = entry.index;
        render(state);

        document.getElementById(tabId(entry))
          ?.focus({ preventScroll: true });
      };

      active.setAttribute('role', 'tabpanel');
      active.setAttribute('aria-labelledby', tabId(selected));

      for (const [position, entry] of entries.entries()) {
        const tab = button(entry.label, '', () => select(entry));

        tab.id = tabId(entry);
        tab.setAttribute('role', 'tab');
        tab.setAttribute('aria-controls', active.id);

        tab.setAttribute(
          'aria-selected',
          String(entry === selected)
        );

        tab.tabIndex = entry === selected ? 0 : -1;

        tab.addEventListener('keydown', WT.guard(event => {
          const offset = event.key === 'ArrowLeft'
            ? -1
            : event.key === 'ArrowRight'
              ? 1
              : 0;

          if (
            !offset &&
            event.key !== 'Home' &&
            event.key !== 'End'
          ) {
            return;
          }

          event.preventDefault();

          let next =
            (position + offset + entries.length) % entries.length;

          if (event.key === 'Home') next = 0;
          if (event.key === 'End') next = entries.length - 1;

          select(entries[next]);
        }));

        tabs.append(tab);
      }

      if (selected.index === ALL_NOTES) {
        const placeholder = state.raw === null
          ? 'The Shop-Ware Notes field is unavailable.'
          : 'No notes yet.';

        active.append(
          element(
            'p',
            'wrn-body',
            selected.body?.trim() ? selected.body : placeholder
          )
        );
      } else {
        active.append(
          element('p', 'wrn-body', selected.body || 'Empty entry')
        );

        const actions = element('div', 'wrn-note-actions');

        actions.append(
          button(
            'Edit',
            'wrn-primary',
            () => openDialog(state, selected)
          )
        );

        if (
          selected.kind === 'marked' ||
          selected.kind === 'legacy'
        ) {
          actions.append(
            button(
              'Delete Note',
              'wrn-danger',
              () => openDialog(state, selected, true)
            )
          );
        }

        active.append(actions);
      }

      state.content.append(tabs, active);
    }

    const status = element('p', 'wrn-status', state.message);
    status.setAttribute('role', 'status');
    state.content.append(status);
  }

  function openPopout() {
    if (popout || dialogOpen) return;

    const order = workOrder();
    const box = order && notesBox();

    if (!box) return;

    const dialog = element('dialog', 'wrn-dialog wrn-popout');
    const browserPane = element('div');
    const title = element('h2', '', 'RO Notes');

    title.id = 'wrn-popout-title';

    const heading = dialogHeading(title, () => dialog.close());
    const state = makeView(order, true);

    state.raw = savedText(box);

    const popup = {
      dialog,
      browserPane,
      state,
      editor: null,
    };

    popout = popup;

    browserPane.append(heading, state.panel);
    dialog.append(browserPane);
    dialog.setAttribute('aria-labelledby', title.id);

    dismissOnBackdrop(dialog, () => {
      if (popup.editor) popup.editor.dismiss();
      else dialog.close();
    });

    dialog.addEventListener('cancel', WT.guard(event => {
      if (!popup.editor) return;

      event.preventDefault();
      popup.editor.cancel();
    }));

    dialog.addEventListener('close', WT.guard(() => {
      dialog.remove();

      if (popout !== popup) return;

      if (popup.editor) dialogOpen = false;
      popout = null;
    }), { once: true });

    render(state);
    document.body.append(dialog);
    dialog.showModal();
  }

  function openDialog(state, entry = null, deleting = false, followup = null, quickBody = '') {
    const popup = popout?.state === state ? popout : null;

    if (
      dialogOpen ||
      (!popup && view !== state) ||
      state.raw === null
    ) {
      return;
    }

    dialogOpen = true;

    const draft = {
      order: state.order,
      original: state.raw,
      entry,
      deleting,
      pending: null,
    };

    const dialog =
      popup?.dialog ?? element('dialog', 'wrn-dialog');

    const editorPane = element('div');
    const opener = document.activeElement;

    const titleText = deleting
      ? 'Delete RO Note?'
      : entry
        ? 'Edit RO Note'
        : 'Add RO Note';

    const title = element('h2', '', titleText);
    title.id = 'wrn-dialog-title';

    dialog.setAttribute('aria-labelledby', title.id);

    const hintText = deleting
      ? `This will remove the entry dated ${entry.label} from this repair order.`
      : entry?.label ??
        'Wichita date and time will be added when you save.';

    const hint = element('p', '', hintText);
    hint.id = 'wrn-draft-hint';

    const formatOption = !entry && !followup && !quickBody ? element('label') : null;
    const formatBox = formatOption && element('input');
    if (formatBox) {
      formatBox.type = 'checkbox';
      formatBox.checked = true;
      formatOption.append(formatBox, ' Use RO NOTE START / END and timestamp');
      formatBox.addEventListener('change', WT.guard(() => {
        hint.textContent = formatBox.checked ? hintText :
          'Your text will appear first in Scheduling Notes (for example, 1.85-1 PM).';
      }));
    }

    const input = deleting ? null : element('textarea');

    if (input) {
      input.rows = 7;
      input.autofocus = true;
      input.setAttribute('aria-label', 'Note text');
      input.setAttribute('aria-describedby', hint.id);
      input.value = entry?.body ?? followup?.body ?? quickBody;
    }

    const initialBody = input?.value;

    const field = input ?? element(
      'p',
      'wrn-delete-preview',
      state.raw.slice(
        entry.bodyStart,
        entry.bodyEnd ?? entry.end
      ) || 'Empty entry'
    );

    const error = element('p', 'wrn-error');
    error.setAttribute('role', 'status');

    const footer = element('footer');
    let saving = false;

    const canDismiss = () => !saving && (
      !input ||
      draft.pending ||
      input.value === initialBody ||
      window.confirm('Discard unsaved changes to this note?')
    );

    const dismiss = () => {
      if (canDismiss()) dialog.close();
    };

    const heading = dialogHeading(title, dismiss);
    const closeButton = heading.lastElementChild;

    const closeEditor = () => {
      if (!popup) {
        dialog.close();
        return;
      }

      editorPane.remove();
      popup.browserPane.hidden = false;

      dialog.setAttribute(
        'aria-labelledby',
        'wrn-popout-title'
      );

      popup.editor = null;
      dialogOpen = false;

      const focus = opener?.isConnected
        ? opener
        : state.content.querySelector('[aria-selected="true"]');

      (focus ?? state.add).focus({ preventScroll: true });
    };

    const cancel = button('Cancel', 'btn', closeEditor);
    cancel.autofocus = deleting;

    const actionLabel = deleting ? 'Delete Note' : 'Save Note';

    const submit = button(
      actionLabel,
      deleting ? 'wrn-danger' : 'wrn-primary',
      async () => {
        const body = normalize(input?.value ?? '');

        if (input && !draft.pending) {
          const missing = quickBody.match(/\[[^\]]+\]/g)?.find(part => body.includes(part));
          if (missing) {
            error.textContent = 'Fill in or remove ' + missing + ' before saving.';
            input.focus();
            input.setSelectionRange(input.value.indexOf(missing), input.value.indexOf(missing) + missing.length);
            return;
          }
          if (!body.trim()) {
            error.textContent = 'Enter some note text before saving.';
            return;
          }

          if ([...body.matchAll(markers)].length) {
            error.textContent =
              'Remove any RO NOTE START or RO NOTE END marker lines from the note body.';
            return;
          }

          if (
            ((entry && entry.kind !== 'marked') || formatBox?.checked === false) &&
            [...body.matchAll(lineTimestamps)].some(
              match => readHeader(match, match.index)
            )
          ) {
            error.textContent =
              'Remove any date-and-time headers from the note body before saving plain text.';
            return;
          }
        }

        saving = true;
        closeButton.disabled = true;
        cancel.disabled = true;
        submit.disabled = true;

        if (input) input.readOnly = true;
        if (formatBox) formatBox.disabled = true;

        error.textContent = 'Waiting for Shop-Ware…';

        try {
          state.selected = await saveDraft(draft, body, formatBox?.checked ?? true);
          if (followup) (WT.active() && document.dispatchEvent(new CustomEvent('woodys:followup-note-saved', { detail: followup.attemptId })));
          sync();

          state.collapsed = false;
          state.message = deleting
            ? 'Note deleted in Shop-Ware.'
            : 'Note saved in Shop-Ware.';

          render(state);
          closeEditor();
        } catch (failure) {
          const fallback = deleting
            ? 'The note could not be deleted.'
            : 'The note could not be saved.';

          error.textContent = failure instanceof Error
            ? failure.message
            : fallback;
        } finally {
          saving = false;
          closeButton.disabled = false;
          cancel.disabled = false;
          submit.disabled = false;

          if (input) {
            input.readOnly = Boolean(draft.pending);
          }
          if (formatBox) formatBox.disabled = Boolean(draft.pending);

          submit.textContent = draft.pending
            ? deleting
              ? 'Check Deletion'
              : 'Check Save'
            : actionLabel;
        }
      }
    );

    if (deleting) footer.append(cancel, submit);
    else footer.append(submit, cancel);

    editorPane.append(heading);
    if (formatOption) editorPane.append(formatOption);
    editorPane.append(hint, field, error, footer);
    dialog.append(editorPane);

    if (popup) {
      popup.editor = {
        dismiss,
        cancel: () => {
          if (canDismiss()) closeEditor();
        },
      };

      popup.browserPane.hidden = true;
      (input ?? cancel).focus({ preventScroll: true });
      return;
    }

    dismissOnBackdrop(dialog, dismiss);

    dialog.addEventListener('cancel', WT.guard(event => {
      if (!canDismiss()) event.preventDefault();
    }));

    dialog.addEventListener('close', WT.guard(() => {
      dialog.remove();
      dialogOpen = false;
    }), { once: true });

    document.body.append(dialog);
    dialog.showModal();
  }

  // The tracker can propose a draft. Saving still uses the usual reviewed RO note flow.
  document.addEventListener('woodys:followup-note', WT.guard(event => {
    if (typeof event.detail !== 'string' || dialogOpen) return;
    let request;
    try { request = JSON.parse(event.detail); } catch { return; }
    if (!request || request.order !== workOrder() || typeof request.body !== 'string' || typeof request.attemptId !== 'string') return;
    sync();
    const state = popout?.state ?? view;
    if (!state || state.order !== request.order || typeof state.raw !== 'string') return;
    openDialog(state, null, false, request);
    event.preventDefault();
  }));

  let sidebar = {
    order: undefined,
    manual: false,
    until: 0,
  };

  let dockFrame = 0;
  let dockUntil = 0;

  function resetSidebar(order) {
    sidebar = {
      order,
      manual: false,
      until: performance.now() + 15000,
    };
  }

  function preserveSidebarChoice(event) {
    if (
      !event.isTrusted ||
      !(event.target instanceof Element)
    ) {
      return;
    }

    if (
      !event.target.closest(SIDEBARS) &&
      !event.target.closest('.wrn-popout-trigger, .wrn-dialog')
    ) {
      return;
    }

    if (
      event.type === 'pointerdown' &&
      event.button !== 0
    ) {
      return;
    }

    if (
      event.type === 'keydown' &&
      event.key !== 'Enter' &&
      event.key !== ' '
    ) {
      return;
    }

    const order = workOrder();
    if (!order) return;

    if (sidebar.order !== order) resetSidebar(order);

    // Stop startup auto-closing as soon as the user uses either sidebar.
    sidebar.manual = true;
  }

  function syncSidebarLayout() {
    const panels = [...document.querySelectorAll(SIDEBARS)];
    if (!panels.length) return;

    const notesOpen = panels.some(panel =>
      panel.classList.contains('notes-tab') &&
      panel.classList.contains('toggled')
    );

    const anyOpen = panels.some(panel =>
      panel.classList.contains('toggled')
    );

    // Shop-Ware positions Log to the left while Notes is open.
    // Never leave a closed Notes panel reserving that space.
    for (const panel of panels) {
      panel.classList.toggle(
        'shift-toolbar-left',
        panel.classList.contains('log-tab') && notesOpen
      );
    }

    // Keep Shop-Ware's responsive layout classes in step with the panels.
    // No widths, margins, transforms, or overflow styles are overridden.
    for (const container of document.querySelectorAll(
      '.main-container, .bottom-container, .bottom-btn-row'
    )) {
      container.classList.toggle('toolbar-extended', anyOpen);
    }
  }

  function closeStartingSidebars(box) {
    if (
      sidebar.manual ||
      performance.now() >= sidebar.until
    ) {
      return;
    }

    if (dialogOpen || popout || nativeEditor(box)) {
      sidebar.manual = true;
      return;
    }

    // Both panels can reopen late during page initialization.
    // No href="#" clicks or scrolling.
    for (const panel of document.querySelectorAll(SIDEBARS)) {
      if (panel.classList.contains('toggled')) {
        panel.classList.remove('toggled');
      }
    }
  }

  function positionPopoutButton() {
    const toggle =
      workOrder() &&
      notesBox() &&
      document.querySelector(NOTES_TOGGLE);

    if (!toggle || !visible(toggle)) {
      popoutButton.hidden = true;
      return;
    }

    const rect = toggle.getBoundingClientRect();
    const height = 36;

    if (
      rect.width <= 0 ||
      rect.left >= innerWidth ||
      rect.right <= 0 ||
      rect.top < height ||
      rect.top >= innerHeight
    ) {
      popoutButton.hidden = true;
      return;
    }

    popoutButton.style.left = `${rect.left}px`;
    popoutButton.style.top = `${rect.top - height}px`;
    popoutButton.style.width = `${rect.width}px`;
    popoutButton.hidden = false;
  }

  function schedulePopoutPosition() {
    // Follow the native 0.3-second slide, then stop requesting frames.
    dockUntil = performance.now() + 450;

    if (dockFrame) return;

    const update = () => {
      positionPopoutButton();

      if (performance.now() < dockUntil) {
        dockFrame = requestAnimationFrame(WT.guard(update));
      } else {
        dockFrame = 0;
      }
    };

    dockFrame = requestAnimationFrame(WT.guard(update));
  }

  const noteViews = new WeakMap();
  const listMarker = /---\s*RO\s+NOTE\s+(?:START|END)\s*---/gi;

  function formatListNotes(container) {
    // Keep Shop-Ware's text node in its original position so the app can reuse or remove it.
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const raw = node.data;
      if (!raw.trim() || node.parentElement?.closest(
        '.wrn-list-note, script, style, textarea, [contenteditable="true"]'
      )) continue;
      const normalized = normalize(raw).trim();
      let lines = normalized.replace(listMarker, '\n');
      if (lines === normalized && !lines.match(lineTimestamps)) continue;
      // Shop-Ware sometimes cuts the preview partway through a closing marker.
      lines = lines.replace(/(--- RO[^\n]*?)(\.{3}|…)$/i, (all, tail, dots) =>
        END.startsWith(tail.trimEnd().toUpperCase()) ? dots : all);

      const view = element('span', 'wrn-list-note');
      view.style.cssText = 'display:block;white-space:pre-line;overflow-wrap:anywhere';
      const headings = Array.from(lines.matchAll(lineTimestamps));
      const prelude = lines.slice(0, headings[0]?.index ?? lines.length).trim();
      if (prelude) view.append(prelude);
      for (const [index, heading] of headings.entries()) {
        const stamp = element('strong', '', heading[1]);
        stamp.style.cssText = 'display:block;font-weight:700';
        if (view.hasChildNodes()) {
          stamp.style.borderTop = '1px solid #cbd3d7';
          stamp.style.marginTop = '0.4em';
          stamp.style.paddingTop = '0.4em';
        }
        view.append(stamp, lines.slice(heading.index + heading[0].length, headings[index + 1]?.index).trim());
      }
      node.data = '';
      node.after(view);
      noteViews.set(view, node);
    }
  }

  function formatListRoot(root) {
    // Remove stale presentations when a reactive row replaces its original text.
    for (const view of root.querySelectorAll('.wrn-list-note')) {
      const source = noteViews.get(view);
      if (source !== view.previousSibling || source?.data !== '') view.remove();
    }
    formatListNotes(root === document ? document.body : root);
  }

  let jobsRoot;
  let shadowRetry;
  function syncListNotes() {
    const path = location.pathname.replace(/\/$/, '');
    if (/^\/customers\/\d+$/.test(path)) {
      for (const cell of document.querySelectorAll('td, [role="cell"]')) {
        formatListRoot(cell);
      }
      return;
    }
    if (path !== '/estimates' && !/^\/work_orders\/(workflow|open_jobs|closed_jobs|my_jobs)$/.test(path)) return;
    if (!document.body) return;
    formatListRoot(document);
    const host = document.querySelector('work-orders-index-page');
    const root = host?.shadowRoot;
    if (root) {
      if (root !== jobsRoot) {
        observer.observe(root, observerOptions);
        jobsRoot = root;
      }
      formatListRoot(root);
    } else if (host && !shadowRetry) {
      // Attaching a shadow root doesn't emit a light-DOM mutation.
      shadowRetry = setTimeout(WT.guard(() => {
        shadowRetry = null;
        syncListNotes();
      }), 250);
    }
  }

  function sync() {
    const order = workOrder();
    if (!order) syncListNotes();

    if (sidebar.order !== order) {
      resetSidebar(order);
    }

    const box = order && notesBox();

    if (popout && popout.state.order !== order) {
      popout.dialog.close();
    }

    if (order) {
      closeStartingSidebars(box);
      syncSidebarLayout();
    }

    const toggle =
      box && document.querySelector(NOTES_TOGGLE);

    if (toggle) {
      // Keep native toolbar children in their original order.
      if (popoutButton.parentElement !== document.body) {
        document.body.append(popoutButton);
      }

      schedulePopoutPosition();
    } else {
      popoutButton.remove();
    }

    if (!box) {
      view?.panel.remove();
      view = null;
      return;
    }

    if (view?.order !== order) {
      view?.panel.remove();
      view = makeView(order);
    }

    if (box.nextElementSibling !== view.panel) {
      box.after(view.panel);
    }

    const raw = savedText(box);

    const popupView = popout?.state.order === order
      ? popout.state
      : null;

    for (const state of [view, popupView]) {
      if (state && state.raw !== raw) {
        state.raw = raw;
        state.message = '';
        render(state);
      }
    }
  }

  let scheduled = false;

  const observer = WT.track(new MutationObserver(WT.guard(() => {
    if (scheduled) return;

    scheduled = true;

    requestAnimationFrame(WT.guard(() => {
      scheduled = false;
      sync();
    }));
  })));
  const observerOptions = {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['class'],
  };
  // In-page navigation can replace the entire body while this script stays loaded.
  observer.observe(document, observerOptions);
  if (document.querySelector('work-orders-index-page')) {
    customElements.whenDefined('work-orders-index-page').then(sync);
  }

  document.addEventListener(
    'pointerdown',
    WT.guard(preserveSidebarChoice),
    true
  );

  document.addEventListener(
    'click',
    WT.guard(preserveSidebarChoice),
    true
  );

  document.addEventListener(
    'keydown',
    WT.guard(preserveSidebarChoice),
    true
  );

  window.addEventListener('resize', WT.guard(schedulePopoutPosition));

  document.addEventListener(
    'scroll',
    WT.guard(schedulePopoutPosition),
    { capture: true, passive: true }
  );

  window.addEventListener('popstate', WT.guard(sync));

  window.addEventListener('pageshow', WT.guard(event => {
    if (!event.persisted) return;

    resetSidebar(workOrder());
    sync();
  }));

  sync();
})();

},
colors:function(WT){


(() => {
    'use strict';

    const noteSelector = '.service-item .inspection-note .note-text';
    const statusAttribute = 'data-woodys-maintenance';
    const statusPattern = /\bis\s+(not\s+(?:yet\s+)?due|over\s*due|past\s+due|due(?!\s+(?:in|soon|at)\b))\b/i;

    const colors = new CSSStyleSheet();
    colors.replaceSync(`
        [data-woodys-maintenance="due"] { color: #b42318; }
        [data-woodys-maintenance="not-due"] { color: #17653a; }
        [data-woodys-maintenance]::before {
            display: inline-block;
            width: 1.4em;
            font-weight: bold;
        }
        [data-woodys-maintenance="due"]::before { content: "✗" / ""; }
        [data-woodys-maintenance="not-due"]::before { content: "✓" / ""; }
    `);
    document.adoptedStyleSheets.push(colors);

    function getStatus(text) {
        const match = text.match(statusPattern);
        if (!match) return null;
        return /^not\b/i.test(match[1]) ? 'not-due' : 'due';
    }

    function decorateLines(node) {
        const decorated = node.nodeType === Node.ELEMENT_NODE &&
            node.hasAttribute(statusAttribute);
        if (!decorated && node.nodeType !== Node.TEXT_NODE) return;

        // Keep Shop-Ware's original line breaks, including blank lines.
        const lines = node.textContent.split(/(\r\n|\r|\n)/).filter(Boolean).map(text => ({
            text,
            status: getStatus(text)
        }));

        if (decorated && lines.length === 1 && lines[0].status) {
            const status = lines[0].status;
            if (node.getAttribute(statusAttribute) !== status) {
                node.setAttribute(statusAttribute, status);
            }
            return;
        }

        if (!decorated && !lines.some(line => line.status)) return;

        node.replaceWith(...lines.map(({ text, status }) => {
            if (!status) return text;

            const span = document.createElement('span');
            span.setAttribute(statusAttribute, status);
            span.textContent = text;
            return span;
        }));
    }

    function updateRecommendations() {
        if (!/^\/work_orders\/\d+(?:\/|$)/.test(location.pathname)) return;

        for (const note of document.querySelectorAll(noteSelector)) {
            // Quick Add owns the wrappers in inspected rows, including mixed notes.
            if (note.isContentEditable || note.hasAttribute('data-woodys-quick-lines')) continue;

            for (const node of Array.from(note.childNodes)) {
                decorateLines(node);
            }
        }
    }

    let updateQueued = false;

    function scheduleUpdate() {
        if (updateQueued) return;
        updateQueued = true;

        requestAnimationFrame(WT.guard(() => {
            updateQueued = false;
            updateRecommendations();
        }));
    }

    WT.track(new MutationObserver(WT.guard(scheduleUpdate))).observe(document.body, {
        subtree: true,
        childList: true,
        characterData: true
    });

    window.addEventListener('popstate', WT.guard(scheduleUpdate));
    updateRecommendations();
})();

},
oil:function(WT){


(() => {
    'use strict';

    const catalog = 'https://www.showmethepartsdb3.com/bin/ShowMeConnect.exe';
    const finder = 'https://www.prime-guard.com/product-finder';
    const cardSelector = '.job-detail-vehicle-container .js-job-header-vehicle-toggle-section';
    const panelId = 'woody-prime-guard-oil-filter';
    const vinPattern = /^[A-HJ-NPR-Z0-9]{17}$/;
    const partPattern = /^PO[FS][A-Z0-9]+(?:[-.][A-Z0-9]+)*$/;
    const cachePrefix = 'woodys-oil-filter:v1:';

    let activeView;
    let scheduled = false;

    function text(node) {
        return (node?.textContent ?? '').replace(/\s+/g, ' ').trim();
    }

    function field(node, name) {
        return text(node.querySelector(`:scope > ${name}`));
    }

    function normalize(value) {
        return value.toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim();
    }

    function loadSaved(vehicle) {
        if (!vinPattern.test(vehicle.vin)) return null;

        try {
            const saved = JSON.parse(
                localStorage.getItem(cachePrefix + vehicle.vin)
            );

            if (!saved
                || saved.version !== 1
                || saved.vin !== vehicle.vin
                || saved.roEngine !== normalize(vehicle.engine)
                || typeof saved.vehicleLabel !== 'string'
                || typeof saved.engine !== 'string'
                || !Number.isFinite(saved.savedAt)
                || saved.savedAt <= 0
                || !Array.isArray(saved.filters)
                || !saved.filters.every(filter => filter
                    && typeof filter.number === 'string'
                    && partPattern.test(filter.number)
                    && typeof filter.type === 'string'
                    && normalize(filter.type) === 'ENGINE OIL FILTER'
                    && Array.isArray(filter.notes)
                    && filter.notes.every(note => typeof note === 'string'))) {
                return null;
            }

            return saved;
        } catch {
            return null;
        }
    }

    function readVehicle() {
        const card = document.querySelector(cardSelector);

        if (!card || !/^\/work_orders\/\d+\/?$/.test(location.pathname)) {
            return null;
        }

        const title = text(
            card.parentElement.querySelector('.job-header-item-heading-main')
        );

        const engineLabel = [
            ...card.querySelectorAll(':scope > .job-header-item > strong')
        ].find(label => /^engine\s*:/i.test(text(label)));

        const engine = text(engineLabel?.nextElementSibling);

        const vin = text(card.querySelector('.vin-box'))
            .replace(/\s/g, '')
            .toUpperCase();

        const year = title.match(/^(\d{4})\b/)?.[1] ?? '';

        return {
            card,
            title,
            year,
            engine,
            vin,
            key: [location.pathname, title, engine, vin].join('|'),
        };
    }

    function catalogLookup(action, parameters, expectedRoot) {
        const url = new URL(catalog);

        url.search = new URLSearchParams({
            lookup: action,
            ...parameters,
            id: 'PrimeGecomm',
        });

        return new Promise((resolve, reject) => {
            const unavailable = () => reject(
                new Error('The Prime Guard catalog could not be reached.')
            );

            (WT.active() && GM_xmlhttpRequest({
                method: 'GET',
                url: url.href,
                anonymous: true,
                timeout: 12000,
                onerror: unavailable,
                onabort: unavailable,

                ontimeout: () => reject(
                    new Error('The Prime Guard catalog timed out.')
                ),

                onload(response) {
                    if (response.status === 401
                        || response.status === 403
                        || response.status === 429) {
                        reject(new Error(
                            `The Prime Guard catalog declined the request (HTTP ${response.status}).`
                        ));
                        return;
                    }

                    if (response.status < 200 || response.status >= 300) {
                        unavailable();
                        return;
                    }

                    const root = new DOMParser()
                        .parseFromString(
                            response.responseText,
                            'application/xml'
                        )
                        .documentElement;

                    if (root?.localName !== expectedRoot
                        || root.querySelector('parsererror')) {
                        reject(new Error(
                            'The Prime Guard catalog returned an unexpected response.'
                        ));
                        return;
                    }

                    if (root.getAttribute('err_num') !== '0'
                        && root.getAttribute('totalrecords') !== '0') {
                        reject(new Error(
                            'The Prime Guard catalog could not complete the search.'
                        ));
                        return;
                    }

                    resolve(root);
                },
            }));
        });
    }

    async function catalogOptions(action, parameters) {
        const rootName =
            `ShowMeTheParts_${action[0].toUpperCase()}${action.slice(1)}`;

        const root = await catalogLookup(action, parameters, rootName);

        return [...root.querySelectorAll(`:scope > ${action}`)]
            .map(row => ({
                id: field(row, 'id'),
                label: field(row, 'data'),
            }))
            .filter(option => option.id && option.label);
    }

    function oilFilters(root) {
        const results = new Map();

        for (const row of root.querySelectorAll('partsdata')) {
            const number = field(row, 'part_no').toUpperCase();
            const type = field(row, 'part_type');

            if (normalize(field(row, 'supplier')) !== 'PRIME GUARD'
                || normalize(type) !== 'ENGINE OIL FILTER'
                || !partPattern.test(number)) {
                continue;
            }

            const notes = ['application', 'comment', 'location', 'bodystyle']
                .map(name => field(row, name))
                .filter(Boolean)
                .join(' · ');

            if (!results.has(number)) {
                results.set(number, {
                    number,
                    type,
                    notes: new Set(),
                });
            }

            if (notes) results.get(number).notes.add(notes);
        }

        return [...results.values()].sort((a, b) =>
            a.number.localeCompare(b.number, 'en', { numeric: true })
        );
    }

    function engineMatches(shopEngine, catalogEngine) {
        if (!shopEngine) return true;

        const displacement = value =>
            value.match(/\b(\d+(?:\.\d+)?)\s*(?:LITERS?|L)\b/i)?.[1];

        const cylinders = value =>
            value.match(/\b(?:V|L|I|H|W|F)(\d{1,2})\b/i)?.[1]
            ?? value.match(/\b(\d{1,2})[\s-]*CYL/i)?.[1];

        const shopSize = displacement(shopEngine);
        const catalogSize = displacement(catalogEngine);
        const shopCylinders = cylinders(shopEngine);
        const catalogCylinders = cylinders(catalogEngine);

        if (!shopSize || !catalogSize) {
            return normalize(shopEngine) === normalize(catalogEngine);
        }

        return Number(shopSize) === Number(catalogSize)
            && (!shopCylinders
                || !catalogCylinders
                || shopCylinders === catalogCylinders);
    }

    function vinApplications(root) {
        return [...root.querySelectorAll(':scope > app > app_data')]
            .map(row => ({
                year: field(row, 'yearid') || field(row, 'year'),
                make: field(row, 'makeid'),
                model: field(row, 'modelid'),

                vehicleLabel: [
                    field(row, 'year'),
                    field(row, 'make'),
                    field(row, 'model'),
                ].filter(Boolean).join(' '),

                engine: {
                    id: field(row, 'engineid'),
                    label: field(row, 'engine')
                        .replace(/&#126;|&#x7e;|~/gi, ' ')
                        .replace(/\s+/g, ' ')
                        .trim(),
                },

                parts: row,
            }))
            .filter(app =>
                /^\d{4}$/.test(app.year) && app.make && app.model
            );
    }

    function element(tag, label, className) {
        const node = document.createElement(tag);

        if (label) node.textContent = label;
        if (className) node.className = className;

        return node;
    }

    function button(label) {
        const node = element('button', label, 'btn btn-default btn-xs');
        node.type = 'button';
        return node;
    }

    function isCurrent(view) {
        if (view !== activeView || !view.panel.isConnected) return false;

        const current = readVehicle();

        return current?.card === view.vehicle.card
            && current.key === view.vehicle.key;
    }

    function show(view, ...children) {
        if (isCurrent(view)) view.content.replaceChildren(...children);
    }

    async function run(view, action) {
        if (!isCurrent(view) || view.busy) return;

        view.busy = true;
        view.trigger.disabled = true;
        view.fallback.hidden = false;

        show(view, element('div', 'Looking up Prime Guard oil filters…'));

        try {
            await action();
        } catch (error) {
            const message = element(
                'div',
                error.message || 'The oil filter lookup failed.'
            );

            if (view.result && isCurrent(view)) {
                displayResults(view, view.result, view.cacheWarning);
                view.content.append(message);
            } else {
                show(view, message);
            }
        } finally {
            view.busy = false;
            view.trigger.disabled = false;
        }
    }

    function choose(view, label, options, continuation, note) {
        if (!options.length) {
            show(view, element(
                'div',
                `No catalog ${label.toLowerCase()} options were found.`
            ));
            return;
        }

        const picker = element('select', '', 'form-control input-sm');
        picker.setAttribute('aria-label', label);

        const placeholder = new Option(
            `Select ${label.toLowerCase()}`,
            ''
        );
        placeholder.disabled = true;

        picker.append(
            placeholder,
            ...options.map((option, index) =>
                new Option(option.label, String(index))
            )
        );

        picker.selectedIndex = 0;

        const next = button('Continue');
        next.disabled = true;

        picker.addEventListener('change', WT.guard(() => {
            next.disabled = !picker.value;
        }));

        next.addEventListener('click', WT.guard(() =>
            run(view, () => continuation(options[Number(picker.value)])))
        );

        const row = element('div');
        row.style.cssText =
            'display:flex;align-items:center;gap:6px;margin-top:4px';

        row.append(picker, next);

        show(
            view,
            element(
                'div',
                note || `Choose the catalog ${label.toLowerCase()}.`
            ),
            row
        );
    }

    function renderResults(view, vehicleLabel, engine, parts) {
        if (!isCurrent(view)) return;

        const result = {
            version: 1,
            vin: view.vehicle.vin,
            roEngine: normalize(view.vehicle.engine),
            vehicleLabel,
            engine,
            savedAt: Date.now(),

            filters: oilFilters(parts).map(filter => ({
                ...filter,
                notes: [...filter.notes],
            })),
        };

        let cacheWarning = '';

        if (vinPattern.test(result.vin)) {
            try {
                localStorage.setItem(
                    cachePrefix + result.vin,
                    JSON.stringify(result)
                );
            } catch {
                cacheWarning =
                    'Your browser could not save this lookup. These results are available on this page.';
            }
        }

        displayResults(view, result, cacheWarning);
    }

    function displayResults(view, result, cacheWarning = '') {
        if (!isCurrent(view)) return;

        Object.assign(view.panel.dataset, { vehicle: result.vehicleLabel, engine: result.engine, savedAt: String(result.savedAt) });
        view.result = result;
        view.cacheWarning = cacheWarning;
        view.trigger.textContent = 'Refresh Oil Filter';
        view.fallback.hidden = false;

        const vehicle = element('strong', result.vehicleLabel, 'wof-fitment');
        const fitment = element('div', `Catalog engine: ${result.engine}`, 'wof-fitment');

        const timestamp = element(
            'div',
            `Lookup from ${new Date(result.savedAt).toLocaleString()}`, 'wof-fitment'
        );

        const warning = element('div', cacheWarning);
        const filters = result.filters;

        if (!filters.length) {
            show(
                view,
                vehicle,
                fitment,
                timestamp,
                element(
                    'div',
                    'No Prime Guard POF or POS engine oil filter was listed.'
                ),
                warning
            );
            return;
        }

        const list = element('ul');
        list.className = 'wof-results';

        for (const filter of filters) {
            const row = element('li');
            const copy = button('Copy');

            copy.style.marginLeft = '6px';
            copy.setAttribute('aria-label', `Copy ${filter.number}`);

            copy.addEventListener('click', WT.guard(() => {
                (WT.active() && GM_setClipboard(filter.number, 'text', () => {
                    copy.textContent = 'Copied';
                }));
            }));

            row.append(
                element('strong', filter.number),
                copy,
                element('div', filter.type, 'text-muted')
            );

            for (const note of filter.notes) {
                row.append(element('div', note, 'text-muted'));
            }

            list.append(row);
        }

        show(view, vehicle, fitment, timestamp, list, warning);
    }

    async function searchEngines(view, vehicle, message) {
        const { year, make, model, vehicleLabel } = vehicle;
        const parameters = { year, make, model };

        const products = await catalogOptions('product', parameters);

        if (!isCurrent(view)) return;

        const product =
            products.find(option =>
                normalize(option.label) === 'ENGINE OIL FILTER'
            )
            ?? products.find(option =>
                option.id === '0002'
                && normalize(option.label) === 'FILTERS'
            )
            ?? products.find(option =>
                normalize(option.label) === 'FILTERS'
            );

        if (!product) {
            show(view, element(
                'div',
                'The catalog did not list a filter category for this vehicle.'
            ));
            return;
        }

        parameters.product = product.id;

        const engines = (await catalogOptions('engine', parameters))
            .filter(option =>
                !/^all\b/i.test(option.label)
                && !/^all~*$/i.test(option.id)
            );

        if (!isCurrent(view)) return;

        const matches = engines.filter(option =>
            engineMatches(view.vehicle.engine, option.label)
        );

        const findParts = async engine => {
            const root = await catalogLookup(
                'parts',
                { ...parameters, engine: engine.id },
                'ShowMeThePartsDetail'
            );

            renderResults(view, vehicleLabel, engine.label, root);
        };

        if (!message && matches.length === 1) {
            await findParts(matches[0]);
            return;
        }

        const note = message || (matches.length
            ? `Confirm the catalog engine for ${vehicleLabel}.`
            : `The RO lists ${view.vehicle.engine || 'no engine'}. Verify the catalog engine for ${vehicleLabel} before choosing.`);

        choose(
            view,
            'Engine',
            [
                ...matches,
                ...engines.filter(engine => !matches.includes(engine)),
            ],
            findParts,
            note
        );
    }

    function matchHeading(heading, options) {
        const value = normalize(heading);

        const matches = options.filter(option => {
            const label = normalize(option.label);

            return label
                && (value === label || value.startsWith(`${label} `));
        }).sort((a, b) =>
            normalize(b.label).length - normalize(a.label).length
        );

        return matches[0]
            && normalize(matches[0].label).length
                !== normalize(matches[1]?.label ?? '').length
            ? matches[0]
            : null;
    }

    async function searchByVehicle(view) {
        const { year, title } = view.vehicle;

        if (!year) {
            show(view, element(
                'div',
                'The RO has no usable VIN or model year for catalog lookup.'
            ));
            return;
        }

        const heading = title.slice(year.length).trim();
        const makes = await catalogOptions('make', { year });

        if (!isCurrent(view)) return;

        const selectModel = async make => {
            const models = await catalogOptions('model', {
                year,
                make: make.id,
            });

            if (!isCurrent(view)) return;

            const findEngine = model => searchEngines(view, {
                year,
                make: make.id,
                model: model.id,
                vehicleLabel: `${year} ${make.label} ${model.label}`,
            });

            const makeLabel = normalize(make.label);
            const vehicleHeading = normalize(heading);

            const modelHeading = vehicleHeading.startsWith(`${makeLabel} `)
                ? vehicleHeading.slice(makeLabel.length).trim()
                : '';

            const modelMatch = matchHeading(modelHeading, models);

            if (modelMatch) {
                await findEngine(modelMatch);
            } else {
                choose(view, 'Model', models, findEngine);
            }
        };

        const makeMatch = matchHeading(heading, makes);

        if (makeMatch) {
            await selectModel(makeMatch);
        } else {
            choose(view, 'Make', makes, selectModel);
        }
    }

    async function lookup(view) {
        const { vin, year, engine } = view.vehicle;

        if (!vinPattern.test(vin)) return searchByVehicle(view);

        let root;

        try {
            root = await catalogLookup(
                'vinappparts',
                { vin },
                'ShowMeThePartsDetail'
            );
        } catch {
            if (!isCurrent(view)) return;

            show(view, element(
                'div',
                'VIN lookup unavailable. Searching by year, make, model, and engine…'
            ));

            return searchByVehicle(view);
        }

        if (!isCurrent(view)) return;

        const applications = vinApplications(root)
            .filter(app => !year || app.year === year);

        const identities = new Set(
            applications.map(app =>
                [app.year, app.make, app.model].join('|')
            )
        );

        if (identities.size !== 1) return searchByVehicle(view);

        const matches = applications.filter(app =>
            app.engine.id
            && app.engine.label
            && engineMatches(engine, app.engine.label)
        );

        if (matches.length === 1) {
            const match = matches[0];

            renderResults(
                view,
                match.vehicleLabel,
                match.engine.label,
                match.parts
            );
            return;
        }

        const note = matches.length
            ? 'The VIN returned multiple matching applications. Confirm the catalog engine before continuing.'
            : `The VIN lookup did not confirm the RO engine (${engine || 'not listed'}). Verify the engine before choosing.`;

        await searchEngines(view, applications[0], note);
    }

    const sheet = element('style');
    sheet.textContent = `
      #woody-prime-guard-oil-filter{box-sizing:border-box;margin-top:6px;padding:12px;border:1px solid #d3ddeb;border-radius:10px;background:#fbfdff;color:#192f47;font:14px/1.45 system-ui,sans-serif;overflow-wrap:anywhere}
      [data-bg-active] #woody-prime-guard-oil-filter{margin:0;border-top:0;border-radius:0 0 12px 12px}
      [data-bg-active] #woody-prime-guard-oil-filter .wof-fitment{display:none}
      .wof-results{list-style:none;display:grid;gap:6px;margin:0;padding:0}
      .wof-results li{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:3px 12px;padding:10px 14px;background:white;border:1px solid #d7e2ee;border-radius:8px}
      .wof-results strong{color:#115b9c;font-size:18px}.wof-results li div{grid-column:1/-1;color:#4a5f75}
      #woody-prime-guard-oil-filter button{border:1px solid #bbcee2;border-radius:7px;background:#fff;color:#205c92;padding:4px 9px;cursor:pointer}
    `;
    document.head.append(sheet);

    function mount(vehicle) {
        const panel = element('div', '', 'job-header-item');
        panel.id = panelId;

        const trigger = button('Look Up Oil Filter');

        const details = element('div', '', 'text-muted');
        details.style.marginTop = '4px';
        details.setAttribute('role', 'status');
        details.setAttribute('aria-live', 'polite');

        const content = element('div');

        const fallback = element('a', 'Open Prime Guard Product Finder');
        fallback.href = finder;
        fallback.target = '_blank';
        fallback.rel = 'noopener noreferrer';
        fallback.hidden = true;
        fallback.style.marginTop = '4px';

        details.append(content, fallback);
        panel.append(trigger, details);

        const view = {
            vehicle,
            panel,
            trigger,
            content,
            fallback,
            busy: false,
        };

        trigger.addEventListener('click', WT.guard(() =>
            run(view, () => lookup(view)))
        );

        vehicle.card.append(panel);

        return view;
    }

    function sync() {
        const vehicle = readVehicle();

        if (vehicle?.key === activeView?.vehicle.key
            && activeView?.panel.parentElement === vehicle?.card) {
            return;
        }

        activeView?.panel.remove();
        activeView = vehicle ? mount(vehicle) : null;

        if (activeView) {
            const saved = loadSaved(vehicle);

            if (saved) displayResults(activeView, saved);
        }
    }

    const observer = WT.track(new MutationObserver(WT.guard(() => {
        if (scheduled) return;

        scheduled = true;

        requestAnimationFrame(WT.guard(() => {
            scheduled = false;
            sync();
        }));
    })));

    observer.observe(document.body, {
        childList: true,
        characterData: true,
        subtree: true,
    });

    sync();
})();

},
quick:function(WT){


(() => {
  'use strict';
  if (window.top !== window || document.getElementById('wqa-style')) return;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const clean = s => String(s || '').replace(/\s+/g, ' ').trim();
  const keyOf = s => clean(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const visible = el => !!el && !!el.getClientRects().length;
  const shop = WT.shopPath;
  const storeKey = WT.profileKey('woodys.quick-add.v1.' + shop);
  const attemptKey = () => storeKey + '.unverified.' + location.pathname;
  // begin shared findings
  const defaults = ['Wheel Alignment', 'Fuel Induction Service', 'Brake Fluid Service',
    'Coolant Service', 'Transmission Fluid Service', 'Power Steering Fluid Service',
    'Tire Rotation', 'Wipers Replacement', 'Cabin Filter Replacement',
    'Engine Air Filter Replacement', 'Spark Plugs Replacement', 'Synthetic Oil Change',
    'Drive Belt Replacement', 'Coolant Hoses Replacement',
    'Front Shocks / Struts Replacement', 'Rear Shocks / Struts Replacement'];
  // A bare "is due" is only a schedule for an exact service label. Prefer review
  // when a technician's wording can't be distinguished from a new reminder.
  const serviceNames = new Set([...defaults, 'Front Differential Fluid Service',
    'Rear Differential Fluid Service', 'Transfer Case Fluid Service', 'Oil Change',
    'Engine Oil Change', 'Air Filter', 'Cabin Air Filter Replacement', 'Drive Belt'
  ].map(keyOf));
  // end shared findings
  let mappings = WT.mapping('jobs',storeKey);
  let operation = null, settings = null, queued = false;
  const watchedRoots = new WeakSet();

  function read(storage, key) {
    try {
      const v = JSON.parse(storage.getItem(key) || '{}');
      return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
    } catch {
      return {};
    }
  }

  function saveMapping(key, value) { if(!WT.canEdit('jobs'))throw Error('Canned job editing requires permission for this shop.');
    const next = { ...mappings };
    if (value) next[key] = value;
    else delete next[key];
    localStorage.setItem(storeKey, JSON.stringify(next));
    mappings = next;
  }

  function attempts() {
    return read(sessionStorage, attemptKey());
  }

  function reserve(key, job) {
    sessionStorage.setItem(attemptKey(), JSON.stringify({
      ...attempts(),
      [key]: job
    }));
  }

  function release(key) {
    const next = attempts();
    delete next[key];
    sessionStorage.setItem(attemptKey(), JSON.stringify(next));
  }

  function node(tag, text, cls) {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  }

  function button(text, action) {
    const el = node('button', text, 'wqa-button');
    el.type = 'button';
    el.addEventListener('click', WT.guard(e => {
      e.preventDefault();
      e.stopPropagation();
      action();
    }));
    return el;
  }

  function inspectionJobs(doc = document) {
    return $$('#workorder-services .service-header-title', doc)
      .filter(title => keyOf(title.textContent) === 'multi point inspection')
      .map(title => title.closest('.service')).filter(Boolean);
  }

  function inspectionSections(doc = document) {
    return inspectionJobs(doc).flatMap(job => $$('.inspections-section', job));
  }

  function entries(sections = inspectionSections()) {
    const mounted = sections.flatMap(section => $$('.service-item .inspection-note .note-text [data-woodys-maintenance]', section))
      .filter(span => !span.isContentEditable && !span.closest('.note-text')?.querySelector('textarea,input,[contenteditable="true"]'))
      .map(span => ({
        ...lineInfo(span.textContent), span,
        trigger: span.closest('.service-item')?.querySelector('.add-recommendation')
      })).filter(entry => entry.key);
    const items = [...mounted];
    for (const [control, state] of inspectionsByControl) {
      if (!sections.some(section => section.contains(control) && section.contains(state.owner))) {
        state.snapshot?.remove();
        inspectionsByControl.delete(control);
        continue;
      }
      const target = detailTarget(control);
      const owns = element => (target || state.owner).contains(element);
      const current = mounted.filter(entry => owns(entry.span));
      const content = target || state.owner;
      const notes = $$('.inspection-note .note-text', content);
      const photos = inspectionPhotos(content);
      const editing = notes.some(note => note.isContentEditable || $('textarea,input,[contenteditable="true"]', note));
      const cleared = operation?.openedInspection !== control && isExpanded(control, target) &&
        !content.matches(loadingRow) && !content.querySelector(loadingRow) && !hasSavedFinding(state.owner) &&
        (state.liveNote || state.owner.querySelector('.add-note-button .icon-doc-add'));
      if (!editing && (current.length || photos.length || notes.some(note => clean(note.textContent)) || cleared)) {
        state.readLive = true;
        state.liveNote = !!(notes.length || photos.length);
        state.photos = photos;
        state.findings = writtenFindings(notes);
        state.items = current;
        state.cached = false;
        const lines = current.map(e => e.span.textContent);
        const signature = JSON.stringify([lines, state.findings]);
        if (signature !== state.liveSignature) {
          state.liveSignature = signature;
          rememberRow(control, lines, state.findings);
        }
        state.snapshot?.remove();
        state.snapshot = null;
      } else if (state.items?.length && (state.cached || !isExpanded(control, target))) {
        // Keep detached findings available to the BG companion after native collapse.
        if (!state.snapshot) {
          state.snapshot = node('div', '', 'inspection-note');
          state.snapshot.hidden = true;
          const note = node('div', '', 'note-text');
          state.snapshot.append(note);
          for (const entry of state.items) {
            entry.span = entry.span.cloneNode(true);
            note.append(entry.span);
            entry.source = control;
          }
          document.body.append(state.snapshot);
        }
        items.push(...state.items);
      }
    }
    return items;
  }
  // Keep attachment links in memory only. Never copy native edit or delete controls.
  function inspectionPhotos(root) {
    const images = new Map();
    for (const img of $$('.inspection-note .attachment img, .inspection-note img[alt="Image attachment"]', root)) {
      const link = img.closest('a[href]');
      const thumb = img.getAttribute('data-src') || img.getAttribute('src');
      const full = link?.getAttribute('href');
      try {
        if (!thumb && !full) continue;
        const url = new URL(full && !full.startsWith('#') ? full : thumb, img.baseURI);
        if (url.protocol !== 'https:') continue;
        const preview = new URL(thumb || url.href, img.baseURI);
        const id = url.origin + url.pathname;
        images.set(id, {id, full:url.href, thumb:preview.protocol === 'https:' ? preview.href : url.href});
      } catch { /* Ignore an incomplete attachment during upload. */ }
    }
    return [...images.values()];
  }

  function inspectionColor(owner) {
    return ['red','yellow','green'].find(color => owner.classList.contains('item-' + color)) || 'neutral';
  }

  // begin shared findings
  const reminderStatus = /\s+(?:is|are)\s+(not\s+(?:yet\s+)?due|over\s*due|past\s+due|due(?:\s+(?:soon|now|today))?)\b(?!\s+to\b)/gi;
  const duration = String.raw`\d[\d,.]*\s*(?:miles?|mi|kms?|days?|weeks?|months?|mos?|years?|yrs?)\b\.?`;
  const reminderInterval = new RegExp(String.raw`^(?:(?:by|in|for|at)\s+)?${duration}`, 'i');
  // Detect Auto sometimes attributes its interval to the OEM. Require a numeric
  // schedule so a technician's own recommendation stays in Tech Findings.
  const historyPrefix = String.raw`(?:(?<history>no\s+history|last\s+serviced\b[^()]*?)\s*[–—-]\s*)?`;
  const frequency = String.raw`recommended\s+(?:by\s+OEM\s+)?(?:every\s+)?(?<interval>${duration}(?:\s*(?:or|and|,|/)\s*${duration})?)`;
  const serviceSchedule = new RegExp(String.raw`\(\s*${historyPrefix}${frequency}\s*\)`, 'i');
  const reminderHistory = new RegExp(String.raw`^(?:\(\s*no\s+history\s*\)|${serviceSchedule.source})`, 'i');
  const inlineSchedule = new RegExp(serviceSchedule, 'gi');
  const reminderSeparator = /^(?:[\s:;|–—-]|\.(?!\d))+/;

  // Only consume the matched service and schedule. A preceding sentence or a
  // following comment can itself contain "due", even on the very same line.
  function reminders(line) {
    const matches = [];
    let cursor = 0;
    for (const status of line.matchAll(reminderStatus)) {
      if (status.index < cursor) continue;
      const before = line.slice(cursor, status.index);
      const prefix = before.match(/^.*(?:[.!?]\s+|[;|]\s*|\s+[–—-]\s+)/)?.[0] || '';
      const subject = before.slice(prefix.length).replace(reminderSeparator, '');
      const label = clean(subject);
      if (!label) continue;
      const tail = line.slice(status.index + status[0].length).trimStart();
      let rest = tail;
      // Both mileage and elapsed time can be present on one reminder.
      while (reminderInterval.test(rest)) {
        rest = rest.replace(reminderInterval, '').trimStart();
        const next = rest.replace(/^(?:or\b|and\b|,|\/)\s*/i, '');
        if (reminderInterval.test(next)) rest = next;
      }
      const history = reminderHistory.test(rest);
      if (history) rest = rest.replace(reminderHistory, '');
      const detailed = rest !== tail;
      const key = keyOf(label);
      // Additional Detect Auto services need both a service title and schedule evidence.
      if (!serviceNames.has(key)) {
        if (!detailed || !/^[A-Z][\w-]*(?:\s+[A-Z][\w-]*){0,6}$/.test(label)) continue;
        if (!history && !/\s(?:Service|Replacement|Change|Flush|Rotation|Alignment|Inspection|Exchange)$/.test(label)) continue;
      }
      const start = status.index - subject.length;
      const end = line.slice(0, line.length - rest.length).trimEnd().length;
      const upcoming = /^due\s+soon/i.test(status[1]) || (/^due$/i.test(status[1]) && /^(?:in|at)\b/i.test(tail));
      const due = !/^not\b/i.test(status[1]);
      const info = upcoming ? null : {
        label, key, due, detail:clean(line.slice(status.index,end)),
        status: !due ? 'Not due' : /^due\b/i.test(status[1]) ? 'Due' : 'Overdue'
      };
      matches.push({start, end, info, detailed});
      cursor = end;
    }
    return matches;
  }

  function lineInfo(text) {
    const line = text.trim();
    const match = reminders(line)[0];
    return match?.start === 0 && match.end === line.length ? match.info : null;
  }

  function findingLine(line) {
    // History sometimes wraps onto its own line.
    const value = line.trim();
    const comments = [];
    let cursor = value.match(reminderHistory)?.[0].length || 0;
    for (const {start,end,detailed} of reminders(value)) {
      // Keep the service context in short annotated findings such as
      // "Brake Fluid Service is due - Fluid tested high for moisture."
      if (!detailed && !/^\s*(?:[.;|]|$)/.test(value.slice(end))) continue;
      const piece = value.slice(cursor,start).replace(/[\s;|–—-]+$/, '');
      const before = cursor ? piece.replace(reminderSeparator,'') : piece;
      if (before) comments.push(before);
      cursor = end;
    }
    const tail = value.slice(cursor);
    comments.push(cursor ? tail.replace(reminderSeparator, '') : tail);
    // A detached interval can also follow a real comment in the same note.
    const comment = comments.filter(Boolean).join(' ');
    return serviceSchedule.test(comment) ? clean(comment.replace(inlineSchedule, ' ')) : comment;
  }

  function technicianText(text) {
    return text.replace(/[\u200b\ufeff]/g, '').replace(/\r\n?|\u2028|\u2029/g, '\n')
      .replace(/\([^()]*\)/g, detail => reminderHistory.test(detail) ? clean(detail) : detail)
      .replace(/\b((?:over)?due(?:\s+soon)?(?:\s+(?:by|in|for|at))?)\s*\n\s*(?=\d|(?:by|in|for|at)\s+\d)/gi, '$1 ')
      .split('\n').map(findingLine).filter(Boolean).join('\n');
  }

  // Read a detached copy so hidden rows retain line breaks and the original notes stay intact.
  function writtenFindings(notes) {
    const findings = [];
    for (const note of notes) {
      if (note.isContentEditable || $('textarea,input,[contenteditable="true"]', note)) continue;
      const copy = note.cloneNode(true);
      for (const br of $$('br', copy)) br.replaceWith('\n');
      for (const block of $$('div,p,li', copy)) { block.before('\n'); block.after('\n'); }
      for (const span of $$('span + span', copy)) {
        if (reminders(span.textContent.trim()).length) span.before('\n');
      }
      const text = technicianText(copy.textContent);
      if (text) findings.push(text);
    }
    return findings;
  }
  // end shared findings

  // Take over wrapping from Maintenance Colors and BG, including any spans they
  // created before Quick Add started. Never color a technician comment as a job.
  function prepareLines(root) {
    for (const note of $$('.service-item .inspection-note .note-text', root)) {
      if (note.isContentEditable || $('textarea,input,[contenteditable="true"]', note)) continue;

      if (!note.hasAttribute('data-woodys-quick-lines')) note.setAttribute('data-woodys-quick-lines','');
      for (const child of [...note.childNodes]) {
        const wrapped = child.matches?.('span[data-woodys-maintenance]');
        if (!wrapped && child.nodeType !== Node.TEXT_NODE) continue;
        if (wrapped && child.childElementCount) continue;
        const text = child.textContent;
        if (wrapped) {
          const info = lineInfo(text);
          if (info) {
            const status = info.due ? 'due' : 'not-due';
            if (child.dataset.woodysMaintenance !== status) child.dataset.woodysMaintenance = status;
            continue;
          }
        }
        const parts = [];
        let cursor = 0;
        for (const line of text.matchAll(/[^\r\n\u2028\u2029]+/g)) {
          for (const {start,end,info} of reminders(line[0])) {
            if (!info) continue;
            if (line.index + start > cursor) parts.push(text.slice(cursor,line.index + start));
            const span = node('span', line[0].slice(start,end));
            span.dataset.woodysMaintenance = info.due ? 'due' : 'not-due';
            parts.push(span);
            cursor = line.index + end;
          }
        }
        if (wrapped || parts.length) {
          if (cursor < text.length) parts.push(text.slice(cursor));
          child.replaceWith(...parts);
        }
      }
    }
  }

  const inspectionsByControl = new Map();
  let scanPath;
  const initializedInspections = new Map();
  const inspectionHeader = '.service-section-header[data-action="toggle"][data-target]';
  const detailControls = '[data-action="toggle"][data-target], [aria-controls][aria-expanded]';
  const openingHeaders = new WeakSet();
  let requestedFindings = new WeakSet();
  let listLoading = false, listTimer;

  function finishListLoad() {
    clearTimeout(listTimer);
    listLoading = false;
  }

  function expandFindingButtons(doc = document) {
    return inspectionJobs(doc).flatMap(job => $$('button', job)).filter(btn =>
      !btn.disabled && clean(btn.textContent) === 'Expand all findings' && (doc !== document || visible(btn)));
  }

  // Native collapse can unload the rows. Keep the list mounted and fold just its presentation.
  function foldList(header, target, folded) {
    header.classList.toggle('wqa-folded-header', folded);
    target.classList.toggle('wqa-folded-list', folded);
    const expanded = String(!folded);
    if (header.getAttribute('aria-expanded') !== expanded) header.setAttribute('aria-expanded', expanded);
  }

  function prepareInspectionLists(sections, doc = document) {
    for (const section of sections) {
      for (const header of $$(inspectionHeader, section)) {
        if (header.closest('.service-item,.inspection-wrapper,.wqa-board')) continue;
        const target = detailTarget(header);
        if (!target || !section.contains(target) || target.contains(header) ||
            target.matches('.collapsing') || target.querySelector('.wqa-board')) continue;
        const id = header.dataset.target;
        const main = doc === document;
        if (!openingHeaders.has(header)) {
          if (target.hidden || getComputedStyle(target).display === 'none' ||
              header.getAttribute('aria-expanded') === 'false') {
            (WT.active() && header.click());
          }
          openingHeaders.add(header);
        }
        if (main) {
          if (!initializedInspections.has(id)) initializedInspections.set(id, true);
          foldList(header, target, initializedInspections.get(id));
        }
      }
    }
    for (const btn of expandFindingButtons(doc)) {
      const job = btn.closest('.service');
      if (!job || requestedFindings.has(job) || !job.querySelector('.inspections-section')) continue;
      if (doc === document) {
        const list = $('.wqa-folded-list', job);
        if (!list || list.hidden || getComputedStyle(list).display === 'none' || list.matches('.collapsing')) continue;
        listLoading = true;
        clearTimeout(listTimer);
        listTimer = setTimeout(WT.guard(() => { finishListLoad(); schedule(); }), 8000);
      }
      requestedFindings.add(job);
      (WT.active() && btn.click());
    }
  }

  document.addEventListener('click', WT.guard(event => {
    const header = event.target.closest?.(inspectionHeader);
    if (!header || !openingHeaders.has(header) || !initializedInspections.has(header.dataset.target) ||
        !header.closest('.inspections-section')) return;
    const target = detailTarget(header);
    if (!target) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const folded = !initializedInspections.get(header.dataset.target);
    initializedInspections.set(header.dataset.target, folded);
    foldList(header, target, folded);
  }), true);

  function detailTarget(control) {
    try {
      return control.dataset.target ? control.ownerDocument.querySelector(control.dataset.target) :
        control.ownerDocument.getElementById(control.getAttribute('aria-controls'));
    } catch { return null; }
  }

  function isExpanded(control, target) {
    const expanded = control.getAttribute('aria-expanded');
    return expanded === null ? target && !target.hidden && getComputedStyle(target).display !== 'none' : expanded === 'true';
  }

  // Open only the ancestors that hide this inspection, outside in. Shop-Ware
  // can animate or replace a body after a click. Recheck it before going deeper.
  function revealParents(element, requested) {
    const closed = el => el.hidden || el.matches('details:not([open]),.wqa-folded-list,[aria-hidden="true"]') ||
      getComputedStyle(el).display === 'none';
    const parents = [];
    for (let el = element; el; el = el.parentElement) {
      if (el.matches('.collapsing')) return false;
      if (closed(el)) parents.unshift(el);
    }
    if (!parents.length) return true;
    const controls = $$(detailControls, element.ownerDocument);
    for (const parent of parents) {
      if (!closed(parent)) continue;
      if (parent.matches('details')) parent.open = true;
      else {
        const control = controls.find(c => !parent.contains(c) && !c.disabled &&
          !c.closest('.wqa-board,.modal,.dropdown-menu') && detailTarget(c) === parent);
        if (!control || requested.has(control)) return false;
        requested.add(control);
        (WT.active() && control.click());
      }
      if (!element.isConnected || parent.matches('.collapsing') || closed(parent)) return false;
    }
    return true;
  }

  function readerSections(frame, path, requested) {
    const doc = frame.contentDocument;
    if (!doc || doc.location.pathname !== path || doc.readyState !== 'complete') return null;
    const sections = [];
    for (const job of inspectionJobs(doc)) {
      const mounted = $$('.inspections-section', job);
      // A freshly loaded job may not create its inspection until first expanded.
      if (!mounted.length) {
        const header = $('.service-header:is(' + detailControls + ')', job);
        const body = header && detailTarget(header);
        if (body && job.contains(body)) revealParents(body, requested);
      }
      sections.push(...mounted);
    }
    if (!sections.every(section => revealParents(section, requested))) return null;
    prepareInspectionLists(sections, doc);
    return sections;
  }

  function trackInspectionRows(section, registry = inspectionsByControl) {
    for (const control of $$(detailControls, section)) {
      const owner = control.closest('.service-item') || control.closest('.inspection-wrapper');
      if (!owner || control.closest('.inspection-note,.wqa-board,.modal,.dropdown-menu') ||
          (owner.matches('.inspection-wrapper') && $$('.service-item', owner).length > 1)) continue;
      const target = detailTarget(control);
      if (!target && !control.hasAttribute('aria-expanded')) continue;
      if (!registry.has(control)) registry.set(control, {owner});
    }
  }

  // Only persist plain inspection text. Rebuild actions from the current RO's controls.
  const cachePrefix = storeKey + '.inspection.v1.';
  const cacheLife = 7 * 86400000;
  const rowId = control => control.dataset.target || control.getAttribute('aria-controls');
  let cacheKey, savedRows, dirtyRows = new Map(), cacheTimer;

  function flushRows() {
    clearTimeout(cacheTimer);
    cacheTimer = null;
    if (!dirtyRows.size) return;
    try {
      const now = Date.now();
      const saved = read(localStorage, cacheKey);
      const rows = new Map();
      for (const row of Array.isArray(saved.rows) ? saved.rows : []) {
        if (row?.at > now - cacheLife) rows.set(row.id, row);
      }
      for (const [id, row] of dirtyRows) {
        if (!(rows.get(id)?.at > row.at)) rows.set(id, row);
      }
      const value = JSON.stringify({at:now, rows:[...rows.values()]});
      if (value.length <= 100000) localStorage.setItem(cacheKey, value);
      else localStorage.removeItem(cacheKey);
    } catch { /* A full browser store must not stop live inspection loading. */ }
    dirtyRows.clear();
  }

  function pruneRows() {
    try {
      const recent = [];
      const cutoff = Date.now() - cacheLife;
      for (const key of Object.keys(localStorage)) {
        if (!key.startsWith(cachePrefix)) continue;
        const saved = read(localStorage, key);
        if (!(saved.at > cutoff) || !Array.isArray(saved.rows)) {
          localStorage.removeItem(key);
          continue;
        }
        if (key !== cacheKey) recent.push({key, at:saved.at});
      }
      recent.sort((a,b) => b.at - a.at).slice(39).forEach(({key}) => localStorage.removeItem(key));
    } catch { /* Caching is optional. */ }
  }

  function loadRows() {
    flushRows();
    cacheKey = cachePrefix + location.pathname.split('/')[2];
    savedRows = new Map();
    const saved = read(localStorage, cacheKey);
    const cutoff = Date.now() - cacheLife;
    for (const row of Array.isArray(saved.rows) ? saved.rows : []) {
      if (row?.at > cutoff && typeof row.id === 'string' &&
        [row.lines,row.findings].every(list => Array.isArray(list) && list.every(s => typeof s === 'string'))) {
        savedRows.set(row.id, row);
      }
    }
    // Keep other ROs off the first render path.
    setTimeout(WT.guard(pruneRows), 2000);
  }

  function rememberRow(control, lines, findings) {
    const id = rowId(control);
    if (!id || scanPath !== location.pathname) return;
    const row = {id, lines, findings, at:Date.now()};
    savedRows.set(id, row);
    dirtyRows.set(id, row);
    if (!cacheTimer) cacheTimer = setTimeout(WT.guard(flushRows), 150);
  }
  window.addEventListener('pagehide', WT.guard(flushRows));

  function setRow(control, state, lines, findings, cached = false, photos = []) {
    state.photos = photos;
    state.cached = cached;
    state.unread = false;
    state.findings = findings;
    if (!cached) rememberRow(control, lines, findings);
    if (state.items && JSON.stringify(state.items.map(e => e.span.textContent)) === JSON.stringify(lines)) return;
    state.snapshot?.remove();
    state.snapshot = null;
    state.items = lines.map(text => {
      const info = lineInfo(text);
      if (!info) return null;
      const span = node('span', text);
      span.dataset.woodysMaintenance = info.due ? 'due' : 'not-due';
      return {...info, span, source:control};
    }).filter(Boolean);
  }

  function restoreRows() {
    const unique = new Map();
    for (const control of inspectionsByControl.keys()) {
      const id = rowId(control);
      unique.set(id, unique.has(id) ? null : control);
    }
    for (const [id,control] of unique) {
      if (!control || !savedRows.has(id)) continue;
      const state = inspectionsByControl.get(control);
      if (state.checked || state.readLive || state.cached) continue;
      const row = savedRows.get(id);
      // Older caches can contain reminders in findings and lost prose in the
      // maintenance list. Recover it while waiting for the live inspection.
      const findings = row.findings.map(technicianText).filter(Boolean);
      for (const line of row.lines) {
        const text = technicianText(line);
        if (text && !findings.some(note => note.split('\n').includes(text))) findings.push(text);
      }
      setRow(control, state, row.lines, findings, true);
    }
  }

  let reader = null;
  const blankSince = new WeakMap();
  const loadingRow = '[aria-busy="true"],.collapsing,.loading,.spinner,.is-loading';
  // Shop-Ware keeps the "Create Finding" title on both states of this button.
  const hasSavedFinding = owner => !!$('.add-note-button .icon-file-check-1', owner);

  function inspectionLabel(owner, control, fallback) {
    const title = $('.inspection-item-name,.inspection-title,.item-name,.item-title,.service-item-name,.service-item-title', owner);
    return clean(title?.textContent) || clean(control?.textContent) ||
      clean(control?.getAttribute('aria-label')) || fallback;
  }

  function rowName(control, state) {
    return inspectionLabel(state.owner, control, 'Inspection row ' + rowId(control));
  }

  // A collapsed lazy panel can be blank even when it contains a saved finding.
  // Require a native empty state or a loaded, settled blank note.
  function inspectionResult(control, owner, target) {
    const content = target || owner;
    const notes = $$('.inspection-note .note-text', content);
    if (content.matches(loadingRow) || content.querySelector(loadingRow + ',textarea,[contenteditable="true"],.alert-danger,.load-error')) {
      blankSince.delete(control);
      return null;
    }
    const photos = inspectionPhotos(content);
    if (photos.length || notes.some(note => clean(note.textContent))) {
      blankSince.delete(control);
      return {lines:$$('[data-woodys-maintenance]', content).map(span => span.textContent), findings:writtenFindings(notes), photos};
    }
    if (hasSavedFinding(owner)) return null;
    const create = $('.add-note-button .icon-doc-add,[title="Create Finding"],[aria-label="Create Finding"]', owner) ||
      $$('.add-note-button,button,a', owner).some(b => /^create finding$/i.test(clean(b.textContent)));
    const empty = {lines:[], findings:[]};
    if (create && (!target || !clean(target.textContent))) return empty;
    if (target && /^no findings?(?: yet)?[.!]?$/i.test(clean(target.textContent))) return empty;
    if (!notes.length || !isExpanded(control,target)) return null;
    if (!blankSince.has(control)) blankSince.set(control, Date.now());
    return Date.now() - blankSince.get(control) >= 900 ? empty : null;
  }

  function stopReader() {
    if (!reader) return;
    clearInterval(reader.timer);
    reader.frame.remove();
    reader = null;
  }

  // Run Shop-Ware's lazy inspection loaders in a separate view of this RO.
  // Only pair rows with matching native target identifiers in the two documents.
  function readClosedRows() {
    if (reader || scan || closePaused || manualCheck) return;
    const pending = new Map([...inspectionsByControl].filter(([control, state]) =>
      !state.checked && !state.readLive && (state.cached || !isExpanded(control, detailTarget(control))))
      .sort(([,a],[,b]) => Number(!!a.cached) - Number(!!b.cached)));
    if (!pending.size) return;
    for (const state of pending.values()) state.checked = true;
    const frame = document.createElement('iframe');
    frame.hidden = true;
    frame.title = 'Quick Add inspection reader';
    const path = location.pathname;
    frame.src = location.href;
    const deadline = Date.now() + 30000;
    const requested = new WeakSet();

    function poll() {
      if (location.pathname !== path) { stopReader(); schedule(); return; }
      if (Date.now() >= deadline) {
        for (const state of pending.values()) state.unread = !state.readLive;
        stopReader(); schedule(); return;
      }
      const sections = readerSections(frame, path, requested);
      if (!sections) return;
      const controls = [];
      for (const section of sections) {
        prepareLines(section);
        controls.push(...$$(detailControls, section));
      }
      let clicks = 0;
      for (const [control, state] of pending) {
        if (!inspectionsByControl.has(control) || !control.isConnected || state.readLive || (!state.cached && isExpanded(control, detailTarget(control)))) {
          pending.delete(control);
          continue;
        }
        const attr = control.dataset.target ? 'data-target' : 'aria-controls';
        const matches = controls.filter(c => c.getAttribute(attr) === control.getAttribute(attr));
        if (matches.length !== 1) continue;
        const copy = matches[0];
        const target = detailTarget(copy);
        const owner = copy.closest('.service-item') || copy.closest('.inspection-wrapper');
        if (!owner) continue;
        const result = inspectionResult(copy, owner, target);
        if (result) {
          setRow(control, state, result.lines, result.findings, false, result.photos);
          pending.delete(control);
          schedule();
        } else if (!state.requested && !isExpanded(copy, target) && clicks < 3) {
          state.requested = true;
          (WT.active() && copy.click());
          clicks++;
        }
      }
      if (!pending.size) { stopReader(); schedule(); }
    }
    reader = {frame, pending, timer:setInterval(WT.guard(poll), 300)};
    document.body.append(frame);
  }

  // A manual toggle takes precedence over cleanup of a user-requested Quick Add action.
  document.addEventListener('click', WT.guard(event => {
    const source = operation?.openedInspection;
    if (event.isTrusted && source && event.composedPath().includes(source)) {
      operation.openedInspection = null;
    }
  }), true);

  function recommendationRoots() {
    return $$('recommendations-component')
      .map(el => el.shadowRoot)
      .filter(Boolean);
  }

  function recommendationPanel() {
    for (const root of [document, ...recommendationRoots()]) {
      const heading = $$('h3', root).find(el =>
        /^Recommendations\s*\(/i.test(clean(el.textContent))
      );
      if (heading) return heading.closest('.ant-collapse-item');
    }
    return null;
  }

  function titles() {
    const isSaved = el =>
      !el.closest('.modal,dialog,[role="dialog"],.service-preview,.search_results_row');

    const elements = [
      ...$$('#workorder-services .service-header-title'),
      ...$$('.published-recs .recommendation-description-section a[data-action="preview"]'),
      ...$$('tr[data-row-key] [data-testid="rec-description"]')
    ];

    for (const root of recommendationRoots()) {
      elements.push(
        ...$$('tr[data-row-key] [data-testid="rec-description"]', root)
      );
    }

    return elements.filter(isSaved).map(el => keyOf(el.textContent));
  }

  function watchRecommendations() {
    for (const root of recommendationRoots()) {
      if (watchedRoots.has(root)) continue;
      watchedRoots.add(root);

      WT.track(new MutationObserver(WT.guard(schedule))).observe(root, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['class', 'aria-expanded']
      });

      schedule();
    }
  }

  const axleOf = key => /\b(front|rear) (?:axle )?diff(?:erential)?\b/.exec(key)?.[1]
    || /\bdiff(?:erential)? (front|rear)\b/.exec(key)?.[1];

  function axleTitle(title, axle) {
    const side = axle === 'front' ? 'Front' : 'Rear';
    const name = title.split(/[-–—]/)[0];
    if (/\b(front|rear)\b/i.test(name)) return title.replace(/\b(front|rear)\b/i, side);
    return /\bdiff(?:erential)?\b/i.test(name)
      ? title.replace(/\bdiff(?:erential)?\b/i, side + ' $&')
      : side + ' ' + title;
  }

  function duplicate(job, entryKey) {
    const full = keyOf(job.title);
    const short = keyOf(job.title.split(/[-–—]/)[0]);
    const axle = axleOf(entryKey);
    if (axle) {
      const marked = axleTitle(job.title, axle);
      const names = new Set([keyOf(marked), keyOf(marked.split(/[-–—]/)[0])]);
      // Older recommendations may have the axle before the brand or after the job name.
      if (!/\b(front|rear)\b/.test(short)) {
        for (const title of [full, short]) {
          names.add(axle + ' ' + title);
          names.add(title + ' ' + axle);
        }
      }
      return titles().some(title => names.has(title));
    }
    return titles().some(title => title === full || title === short);
  }

  function modal() {
    return $$('.search-service-modal').find(el =>
      visible(el) && el.classList.contains('in')
    );
  }

  function rows(m) {
    return $$('#canned-jobs .search_results_row', m);
  }

  function jobOf(row) {
    return {
      title: clean($('td strong', row)?.textContent),
      scope: clean($('td:first-child .muted', row)?.textContent)
    };
  }

  function matches(m, job) {
    return rows(m).filter(row => {
      const j = jobOf(row);
      return j.title === job.title && j.scope === job.scope;
    });
  }

  function closeNative(m) {
    (WT.active() && $('.modal-header .close', m)?.click());
  }

  function check(op) {
    if (
      operation !== op ||
      location.pathname !== op.path ||
      (!op.submitted && !(op.entry.source || op.entry.trigger)?.isConnected)
    ) {
      throw new Error('The RO or inspection changed. Please try again on the current RO.');
    }
  }

  async function waitFor(op, test, message, ms = 15000) {
    const start = Date.now();

    while (Date.now() - start < ms) {
      check(op);
      const result = test();
      if (result) return result;
      await new Promise(resolve => setTimeout(WT.guard(resolve), 100));
    }

    throw new Error(message);
  }

  function techRecommendation(entry) {
    const {owner, source, id, label, findings, photoIds} = entry;
    const target = source && detailTarget(source);
    const content = target || owner;
    const changed = 'This finding changed. Review the updated category before adding a recommendation.';
    if (!owner.isConnected || (source && (!owner.contains(source) || rowId(source) !== id)) ||
        !owner.contains(content) || inspectionLabel(owner, source, label) !== label) throw new Error(changed);
    if (content.matches(loadingRow) || content.querySelector(loadingRow + ',textarea,[contenteditable="true"]')) return;

    const actions = $$('.add-recommendation', owner).filter(b =>
      !b.matches(':disabled,.disabled,[aria-disabled="true"]'));
    if (actions.length > 1) throw new Error('This category has multiple recommendation buttons. Choose the finding in Shop-Ware.');
    const trigger = actions[0];
    const notes = $$('.inspection-note .note-text', content);
    const photos = inspectionPhotos(content);
    let actual;
    if (photos.length || notes.some(n => clean(n.textContent))) {
      actual = {findings:writtenFindings(notes), photos};
    } else {
      // A new finding can reach the background reader before this tab's details.
      // Only the matching row's independent header action can work in that case.
      const state = inspectionsByControl.get(source);
      if (!trigger || target?.contains(trigger) || state?.owner !== owner ||
          state.cached || state.unread || scanFailed) return;
      actual = state;
      if (state.readLive && isExpanded(source, target)) {
        // A previously empty, open row keeps its local state during a refresh.
        // Accept a newly verified finding, never one just removed from this tab.
        if (state.liveNote || !snapshot || snapshot.before.some(row => row.id === id)) return;
        actual = snapshot.groups.find(row => row.id === id && row.label === label);
      }
      if (!actual?.findings) return;
    }
    if (JSON.stringify(actual.findings) !== JSON.stringify(findings) ||
        JSON.stringify(actual.photos.map(p => p.id)) !== JSON.stringify(photoIds)) throw new Error(changed);
    return trigger;
  }

  async function openPicker(op) {
    if ($$('.modal.in,dialog[open]').some(visible)) {
      throw new Error('Close the open dialog first.');
    }

    const source = op.entry.source;
    if (op.entry.tech) {
      const {owner} = op.entry;
      // Recommend a Service is normally a sibling of the toggle. Opening the
      // detail in that layout can unload the very finding being acted on.
      if (source && !$('.add-recommendation', owner) && !isExpanded(source, detailTarget(source))) {
        op.openedInspection = source;
        (WT.active() && source.click());
      }
      const trigger = await waitFor(op, () => techRecommendation(op.entry),
        'Could not verify the finding or its recommendation button. Refresh the RO and check this category in Inspections.', 6000);
      op.entry = {...op.entry, trigger, source:null};
    } else if (source) {
      if (!isExpanded(source, detailTarget(source))) {
        op.openedInspection = source;
        (WT.active() && source.click());
      }
      const owner = inspectionsByControl.get(source)?.owner;
      const live = await waitFor(op, () => {
        const sections = inspectionSections();
        sections.forEach(prepareLines);
        return entries(sections).find(e => !e.source && e.key === (op.entry.sourceKey || op.entry.key) && e.trigger?.isConnected &&
          (detailTarget(source)?.contains(e.span) || owner?.contains(e.span)) &&
          (op.mode === 'choose' || e.due));
      }, 'The inspection changed. Review the current recommendation before continuing.');
      op.entry = {...op.entry, span:live.span, trigger:live.trigger, source:null};
    }
    if (op.mode === 'add') {
      const panel = recommendationPanel();
      const header = panel && $('.ant-collapse-header', panel);

      if (header?.getAttribute('aria-expanded') === 'false') {
        (WT.active() && header.click());

        await waitFor(
          op,
          () => header.getAttribute('aria-expanded') === 'true',
          'Open the Recommendations section before adding a canned job.'
        );

        await new Promise(resolve => setTimeout(WT.guard(resolve), 650));
        check(op);
      }

      if (duplicate(mappings[op.entry.key], op.entry.key)) {
        throw new Error('This canned job is already on the RO.');
      }
    }

    (WT.active() && op.entry.trigger.click());

    const m = await waitFor(
      op,
      modal,
      'Shop-Ware did not open its canned-job picker.'
    );

    op.modal = m;

    if (!/Recommend a Service/i.test($('.modal-header', m)?.textContent || '')) {
      throw new Error('Shop-Ware opened a different dialog. No job was added.');
    }

    if (op.mode === 'estimator') return m;

    const tab = $('a[href="#canned-jobs"]', m);
    if (!tab) throw new Error('The Canned Jobs tab was not found.');

    if (!$('#canned-jobs.active', m)) (WT.active() && tab.click());
    return m;
  }

  async function findJob(op, job) {
    const m = op.modal;

    await waitFor(
      op,
      () => rows(m).length || $('.results-text', m),
      'The canned-job list did not load.'
    );

    if (matches(m, job).length) return matches(m, job);

    const field = $('#search-services', m);
    const search = $('#search-services-btn', m);

    if (!field || !search) {
      throw new Error('The canned-job search controls changed.');
    }

    const query = clean(job.title.split(/[-–—]/)[0]).slice(0, 80);
    field.value = query;
    (WT.active() && field.dispatchEvent(new Event('input', { bubbles: true })));
    (WT.active() && field.dispatchEvent(new Event('change', { bubbles: true })));
    (WT.active() && search.click());

    await waitFor(
      op,
      () => clean($('.results-text b', m)?.textContent) === '"' + query + '"',
      'The canned-job search did not finish.'
    );

    let signature = '';
    let since = Date.now();

    await waitFor(op, () => {
      const current = rows(m).map(r => JSON.stringify(jobOf(r))).join('|');

      if (current !== signature) {
        signature = current;
        since = Date.now();
      }

      return Date.now() - since > 600 &&
        !$$('.search-service-spinner', m).some(visible);
    }, 'The canned-job search is still loading.');

    return matches(m, job);
  }

  // The picker and recommendation builder can use different modal classes.
  function recommendationBuilder() {
    return $$('.modal,[role="dialog"]').find(m =>
      visible(m) &&
      /^(?:Build a Recommended Service|Edit Recommendation)$/i.test(
        clean($('.modal-header h4', m)?.textContent)
      )
    );
  }

  function recommendButton(target) {
    const b = target?.closest?.('button,a');

    return b &&
      b.closest('.modal-footer') &&
      /^Recommend Service$/i.test(clean(b.textContent))
      ? b
      : null;
  }

  async function markAxle(op, modal, original, title) {
    const header = $('.service-header-title', modal);
    if (keyOf(header.textContent) === keyOf(title)) return;
    const warning = 'Check the recommendation title before saving. Expected “' + title + '”.';
    const active = () => {
      check(op);
      if (op.finalSubmitted || recommendationBuilder() !== modal) throw new Error(warning);
    };
    if ($$('.editableform', modal).some(visible)) throw new Error(warning);
    (WT.active() && ($('.editable,[data-name="title"],a', header) || header).click());
    const form = await waitFor(op, () => {
      active();
      return $$('.editableform', header).find(visible);
    }, warning, 2500);
    const input = $('.editable-input input, .editable-input textarea', form);
    const submit = $('.editable-submit', form);
    if (!input || !submit || keyOf(input.value) !== keyOf(original)) throw new Error(warning);
    input.value = title;
    (WT.active() && input.dispatchEvent(new Event('input', {bubbles:true})));
    (WT.active() && submit.click());
    await waitFor(op, () => {
      active();
      return !visible(form) && keyOf($('.service-header-title', modal)?.textContent) === keyOf(title);
    }, warning, 5000);
  }

  async function completeAddition(op, job) {
    let emptySince = 0;

    const stage = await waitFor(op, () => {
      if (duplicate(job, op.entry.key)) return { saved: true };
      if (op.finalSubmitted) return { saving: true };

      const m = recommendationBuilder();

      if (m) {
        emptySince = 0;

        const title = clean($('.service-header-title', m)?.textContent);
        const buttons = $$('.modal-footer button,.modal-footer a', m)
          .filter(b =>
            /^Recommend Service$/i.test(clean(b.textContent)) && visible(b)
          );

        if (!title || buttons.length !== 1) return null;

        if (keyOf(title) !== keyOf(job.title)) {
          throw new Error(
            'The loaded recommendation title differs from the assigned job. Review the open form; it was not submitted.'
          );
        }

        return { modal: m, title };
      }

      // Shop-Ware may close a canceled form without a final button click.
      if (!$$('.modal,[role="dialog"]').some(visible)) {
        if (!emptySince) emptySince = Date.now();

        if (Date.now() - emptySince > 2000) {
          return { closed: true };
        }
      } else {
        emptySince = 0;
      }

      return null;
    }, 'Shop-Ware did not finish loading the recommendation. Review the RO before retrying.', 30000);

    if (stage.saved) return true;
    if (stage.closed) return false;

    if (stage.modal) {
      op.modal = stage.modal;
      op.awaitingUser = true;
      schedule();

      const axle = axleOf(op.entry.key);
      const draftTitle = axle ? axleTitle(stage.title, axle) : stage.title;
      if (axle) {
        try { await markAxle(op, stage.modal, stage.title, draftTitle); }
        catch (err) {
          if (!op.finalSubmitted && stage.modal.isConnected)
            $('.modal-header', stage.modal).append(node('div', err.message, 'wqa-picker-message'));
        }
      }
      if (!op.finalSubmitted && stage.modal === recommendationBuilder() &&
          (op.spec || /fluid|oil change|coolant|differential|transfer case/i.test(op.entry.label)))
        installFluidPrefill(op, draftTitle, stage.modal);

      // Review has no deadline; the control clearly says Finish in Shop-Ware.
      while (!op.finalSubmitted) {
        check(op);
        if (duplicate(job, op.entry.key)) return true;

        const current = recommendationBuilder();

        if (!current) {
          // A save may close the form before the refreshed RO arrives.
          const start = Date.now();

          while (Date.now() - start < 2000) {
            check(op);
            if (duplicate(job, op.entry.key)) return true;
            if (op.finalSubmitted) break;

            await new Promise(resolve => setTimeout(WT.guard(resolve), 100));
          }

          if (!op.finalSubmitted) return false;
          break;
        }

        if (op.fluidPanel && !current.contains(op.fluidPanel) &&
            keyOf($('.service-header-title', current)?.textContent) === keyOf(draftTitle)) {
          op.fluidPanel = node('div', 'The fluid draft refreshed. Check the parts and quantity before recommending.', 'wqa-picker-message');
          $('.modal-header', current).append(op.fluidPanel);
        }
        // Shop-Ware can replace the original modal node.
        op.modal = current;
        await new Promise(resolve => setTimeout(WT.guard(resolve), 150));
      }

      op.awaitingUser = false;
      op.saving = true;
      schedule();
    }

    await waitFor(
      op,
      () => duplicate(job, op.entry.key),
      'Shop-Ware has not confirmed the saved recommendation. Check the RO before unlocking this item in Quick Add Settings.',
      30000
    );

    return true;
  }

  function finish(op, close = true) {
    if (operation !== op) return;

    op.modal?.classList.remove('wqa-picking');
    $('.wqa-picker-message', op.modal || document)?.remove();

    // After Add Service, Shop-Ware owns the remaining save workflow.
    // Never dismiss a loading modal or an unsaved recommendation editor.
    if (close && !op.submitted && op.modal) closeNative(op.modal);

    const source = op.openedInspection;
    if (source?.isConnected && location.pathname === op.path && isExpanded(source, detailTarget(source))) (WT.active() && source.click());
    operation = null;
    schedule();
  }

  function laborLookup(key) {
    if (/^spark plugs?(?: replacement)?$/.test(key))
      return {query:'spark plug', title:/^spark plugs? r&r$/i};
    if (/^drive belts?(?: replacement)?$/.test(key))
      return {query:'drive belt', title:/^drive belt r&r$/i};
    const shock = key.match(/^(front|rear) shocks?(?: struts?)?(?: replacement)?$/);
    if (shock) return {query:'shock', title:/^suspension shock or strut r&r$/i, axle:shock[1]};
  }

  async function openJobSearch(entry, mode) {
    if (operation) return;

    settings?.close();

    const op = {
      mode,
      entry,
      path: location.pathname
    };

    operation = op;
    schedule();

    try {
      const m = await openPicker(op);
      if (mode === 'estimator') {
        const lookup = laborLookup(entry.key);
        const estimator = $('a[href="#estimator"]', m);
        if (!estimator) throw new Error('The Estimator tab is unavailable for this vehicle.');
        (WT.active() && estimator.click());
        const pane = await waitFor(op, () => $('#estimator.active', m), 'The Estimator did not open.');
        const field = $('#search-services', m);
        const search = $('#search-services-btn', m);
        if (!field || !search) throw new Error('The Estimator search controls are unavailable.');
        field.value = lookup.query;
        (WT.active() && field.dispatchEvent(new Event('input', {bubbles:true})));
        (WT.active() && field.dispatchEvent(new Event('change', {bubbles:true})));
        (WT.active() && search.click());
        const currentSearch = () => visible(m) && pane.matches('.active') && field.value === lookup.query;
        const cells = await waitFor(op, () => {
          if (!currentSearch()) return [];
          if (!clean(pane.textContent).replace(/[“”]/g, '"').includes('Results for "' + lookup.query + '"')) return false;
          const results = $$('td', pane).filter(visible);
          return results.length ? results : false;
        }, 'No matching labor operation appeared. Review the available Estimator results.');
        // Expanded operation cells also contain a nested table of vehicle options.
        const operationTitle = td => clean([...td.childNodes].filter(n => n.nodeName !== 'TABLE')
          .map(n => n.textContent).join(' '));
        const matches = cells.filter(td => lookup.title.test(operationTitle(td)));
        if (matches.length === 1) {
          if (!lookup.axle || !$$('td', matches[0]).some(visible)) (WT.active() && matches[0].click());
          if (lookup.axle) {
            const choices = await waitFor(op, () => {
              if (!currentSearch()) return [];
              const parents = $$('td', pane).filter(td => visible(td) && lookup.title.test(operationTitle(td)));
              if (parents.length > 1) return [];
              const options = parents.length ? $$('td', parents[0]).filter(visible) : [];
              return options.length ? options : false;
            }, 'Select the appropriate axle in the Estimator.');
            const axle = choices.filter(td => keyOf(td.textContent) === lookup.axle);
            if (axle.length === 1) (WT.active() && axle[0].click());
          }
        }
        finish(op, false);
        return;
      }
      if (mode === 'manual') {
        const field = await waitFor(op, () => $('#search-services', m), 'The canned-job search field was not found.');
        if (field.value) {
          field.value = '';
          (WT.active() && field.dispatchEvent(new Event('input', { bubbles: true })));
          (WT.active() && field.dispatchEvent(new Event('change', { bubbles: true })));
          (WT.active() && $('#search-services-btn', m)?.click());
        }
        field.focus();
        return;
      }
      m.classList.add('wqa-picking');

      const message = node(
        'div',
        'Choose a canned job for “' + entry.label + '”. This saves the assignment only; it does not add a job to the RO.',
        'wqa-picker-message'
      );

      $('.modal-header', m).append(message);
    } catch (err) {
      finish(op, mode !== 'estimator');
      alert(err.message);
    }
  }

  // Capture before Shop-Ware's delegated Add Service handler during assignment.
  window.addEventListener('click', WT.guard(event => {
    const op = operation;

    if (op?.mode === 'add' && op.submitted) {
      const b = recommendButton(event.target);
      const m = b?.closest('.modal,[role="dialog"]');

      if (m && (m === op.modal || m === recommendationBuilder())) {
        op.modal = m;
        op.finalSubmitted = true;
        op.awaitingUser = false;
        op.saving = true;
        schedule();
      }

      return;
    }

    if (op?.mode !== 'choose') return;

    const picker = op.modal || modal();
    if (!picker || !picker.contains(event.target)) return;

    const target = event.target.closest('button,a,.canned-job-preview-icon');
    if (!target) return;

    const add = target.closest('.js-action-btn');

    const forbidden =
      target.matches('.blank-service-btn,.canned-job-preview-icon') ||
      target.closest('.search-options-container') &&
      !target.matches('a[href="#canned-jobs"]');

    if (!add && !forbidden) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    if (!add) return;

    const row = add.closest('#canned-jobs .search_results_row');
    if (!row) return;

    const job = jobOf(row);

    if (!job.title || matches(picker, job).length !== 1) {
      alert(
        'These canned jobs have identical names and vehicle labels. Give them distinct names in the Cannery before assigning one.'
      );
      return;
    }

    try {
      check(op);

      saveMapping(op.entry.key, {
        ...job,
        label: op.entry.label
      });

      finish(op);
      setTimeout(WT.guard(openSettings), 350);
    } catch (err) {
      alert('Could not save the assignment: ' + err.message);
    }
  }), true);

  async function add(entry) {
    if (operation) return;

    const job = mappings[entry.key];

    if (!job) {
      openSettings();
      return;
    }

    if (duplicate(job, entry.key) || attempts()[entry.key]) {
      schedule();
      return;
    }

    const op = {
      mode: 'add',
      entry,
      path: location.pathname,
      submitted: false
    };

    operation = op;
    schedule();

    try {
      await openPicker(op);
      const found = await findJob(op, job);

      if (found.length !== 1) {
        throw new Error(found.length
          ? 'More than one matching canned job exists. Rename the jobs distinctly and assign again.'
          : 'The assigned job is not available for this vehicle, or its name changed. Choose a current canned job in Quick Add Settings.'
        );
      }

      const row = found[0];
      const action = $('.js-action-btn', row);

      if (!action || action.disabled) {
        throw new Error('Shop-Ware cannot add this canned job right now.');
      }

      check(op);

      if (
        !op.entry.span.isConnected || !lineInfo(op.entry.span.textContent)?.due ||
        !row.isConnected ||
        modal() !== op.modal ||
        !$('#canned-jobs.active', op.modal) ||
        duplicate(job, entry.key)
      ) {
        throw new Error('The recommendation or job changed. Please review the RO.');
      }

      op.spec = op.entry.span.dataset.bgSpecs;
      // Keep a retry lock if the response is uncertain.
      reserve(entry.key, job);
      op.submitted = true;
      (WT.active() && action.click());

      await completeAddition(op, job);
      release(entry.key);
    } catch (err) {
      alert(err.message);
    } finally {
      finish(op, !op.submitted);
    }
  }

  const fluidKey = WT.profileKey('woodys.quick-add.v1.' + shop,'fluids') + '.bg-fluids';
  // US liquid measures, in milliliters.
  const ml = {qt:946.352946, gal:3785.411784, pt:473.176473, 'fl oz':29.5735295625, L:1000, mL:1};
  const unitNames = {qt:'qt', quart:'qt', gal:'gal', gallon:'gal', pt:'pt', pint:'pt',
    floz:'fl oz', fluidounce:'fl oz', l:'L', liter:'L', litre:'L', ml:'mL', milliliter:'mL', millilitre:'mL'};

  function volume(value) {
    const match = clean(value).match(/^(\d+(?:\.\d+)?|\.\d+)\s*(?:US\s+)?([a-z .]+)$/i);
    if (!match) return null;
    const unit = unitNames[match[2].toLowerCase().replace(/[ .]/g, '').replace(/s$/, '')];
    return unit && Number(match[1]) > 0 ? {amount:Number(match[1]), unit} : null;
  }

  function fluidRows(spec) {
    try {
      const rows = JSON.parse(spec || '{}').rows;
      return Array.isArray(rows) ? rows.filter(r => r && typeof r === 'object') : [];
    } catch { return []; }
  }

  const pg02 = 'BG PG02';
  // Guide product numbers identify fluids. Shop-Ware search terms can identify a specific package.
  const fluidCatalog = new Map([
    ['BG 312', []], ['BG 314', []], ['BG 315', []],
    ['BG 316', ['DEXRON-VI full synthetic ATF']],
    ['BG 318', ['Premium Full Synthetic CVT Fluid']],
    ['BG 319', ['Verify product and selling unit', '319']],
    ['BG 332', ['Power Clean steering fluid']],
    ['BG 332R', ['Power Clean steering fluid, red']],
    ['BG 334', ['Universal Synthetic Power Steering Fluid']],
    ['BG 338', ['Electric-hydraulic power steering fluid']],
    ['BG 588', ['Prediluted antifreeze']],
    ['BG 589', ['Antifreeze concentrate', '5891']],
    ['BG 750', ['Ultra-Guard 75W-90', 'BG 75064']],
    ['BG 751', ['Ultra-Guard LS 75W-90', 'BG 75132']],
    ['BG 752', ['Ultra-Guard HD 75W-140', '75232']],
    ['BG 753', ['Ultra-Guard LS HD 75W-140']],
    ['BG 792', ['Syncro Shift II']],
    ['BG 79232', ['Syncro Shift II, 1 qt', '79232']],
    ['BG 835', ['DOT 5.1 brake fluid']],
    ['BG 840', ['DOT 4 brake fluid']],
    ['BG 841', ['Low Viscosity DOT 4 brake fluid']],
    ['BG 850', ['DOT 3 brake fluid']],
    ['PG 01', []], [pg02, []]
  ]);
  function productName(value) {
    const name = bgProduct(value);
    return /^(?:BG[ -]*)?PG[ -]*02$/i.test(name) ? pg02 : name;
  }

  function fluidMappings() {
    const saved = WT.mapping('fluids',fluidKey);
    for (const name of Object.keys(saved)) {
      if (name !== pg02 && productName(name) === pg02) {
        saved[pg02] ??= saved[name];
        delete saved[name];
      }
    }
    return saved;
  }

  function products(row) {
    return bgProduct(row.bg).split(/\s*(?:,|;|\s+or\s+|\s*\/\s*(?=BG\b|PG[ -]*02\b))\s*/i).map(productName).filter(Boolean);
  }

  function applications(rows) {
    const choices = new Map();
    const hasQuartSyncroShift = !!fluidMappings()['BG 79232'];
    for (const row of rows) {
      let capacities = rows.filter(r => r.capacity && clean(r.component) === clean(row.component) &&
        (!row.variant || !r.variant || r.variant === row.variant));
      if (row.variant && capacities.some(r => r.variant === row.variant))
        capacities = capacities.filter(r => r.variant === row.variant);
      if (!capacities.length) capacities = [row];
      const productsForRow = products(row);
      if (hasQuartSyncroShift && productsForRow.includes('BG 792') && !productsForRow.includes('BG 79232'))
        productsForRow.push('BG 79232');
      for (const cap of capacities) for (const capacityText of cap.capacities?.length ? cap.capacities : [cap.capacity]) {
        // BG commonly prints a single capacity in both quarts and liters.
        const values = clean(capacityText).split(/\s+\/\s+/);
        const parsed = values.map(volume);
        const paired = parsed.length === 2 && parsed.every(Boolean) && parsed[0].unit !== parsed[1].unit &&
          Math.abs(parsed[0].amount * ml[parsed[0].unit] - parsed[1].amount * ml[parsed[1].unit]) <=
          0.051 * (ml[parsed[0].unit] + ml[parsed[1].unit]);
        for (const product of productsForRow) for (const capacity of paired ? [capacityText] : values) {
          const label = [product, row.component, cap.variant || row.variant, row.oem, capacity].filter(Boolean).join(' · ');
          choices.set(label, {product, component:row.component, variant:cap.variant || row.variant,
            oem:row.oem, capacity, volumes:paired ? parsed : [volume(capacity)].filter(Boolean)});
        }
      }
    }
    return [...choices.values()];
  }

  function fluidQuantity(choice, mapping) {
    const v = choice.volumes.find(v => v.unit === mapping.unit) || choice.volumes[0];
    if (!v || !(mapping.size > 0) || !ml[mapping.unit]) return null;
    const units = v.amount * ml[v.unit] / (mapping.size * ml[mapping.unit]);
    const qty = Math.ceil(units - Math.min(units / 2, Number.EPSILON * units * 2));
    return Number.isSafeInteger(qty) && qty > 0 ? qty : null;
  }

  const partLabel = text => clean(String(text || '').split('|')[0]);
  function widgetFor(input) {
    const jq = WT.page.jQuery;
    return input && jq && (jq(input).data('ui-autocomplete') || jq(input).data('autocomplete'));
  }

  function includeAllInventory(input) {
    const body = input.closest('.parts-items-body');
    if (!body) return;
    // Shop-Ware mirrors this toggle in its autocomplete and its empty-results menu.
    const filter = () => {
      const controls = $$('.js-filter[data-name="on_hand"]', body);
      return controls.find(visible) || controls[0];
    };
    const toggle = filter();
    if (!toggle?.classList.contains('active')) return;
    (WT.active() && toggle.click());
    return () => {
      const current = filter();
      if (current?.isConnected && !current.classList.contains('active')) (WT.active() && current.click());
    };
  }

  function inventoryId(item) {
    return String(item?.id ?? item?.part_id ?? item?.inventory_id ?? item?.part?.id ?? '');
  }

  function fluidSettings(entries, draft) { if(!WT.canEdit('fluids'))return node('p','Fluid mapping changes require an editor at this shop.');
    const panel = node('details');
    panel.append(node('summary', 'BG fluids'));
    const names = new Set([...Object.keys(fluidMappings()), pg02]);
    for (const row of fluidRows($('.woodys-bg-details')?.dataset.bgProducts))
      for (const name of products(row)) names.add(name);
    for (const entry of entries) for (const row of fluidRows(entry.span?.dataset.bgSpecs))
      for (const name of products(row)) names.add(name);
    const field = (caption, element) => {
      const label = node('label', caption + ' ');
      element.setAttribute('aria-label', caption);
      label.append(element);
      panel.append(label);
      return element;
    };
    const product = field('BG product', node('select'));
    const options = draft ? [draft.product] : [...new Set([...names, ...fluidCatalog.keys()])].sort();
    for (const name of options) {
      const description = fluidCatalog.get(name)?.[0];
      product.add(new Option(description ? name + ' — ' + description : name, name));
    }
    if (!draft) product.value = [...names].sort()[0];
    const search = field('Inventory search', node('input'));
    search.type = 'search';
    const results = node('select');
    const size = node('input');
    size.type = 'number'; size.min = '0'; size.step = 'any';
    const unit = node('select');
    for (const key of Object.keys(ml)) unit.add(new Option(key, key));
    let candidates = [], revision = 0;
    const status = node('p');
    status.setAttribute('role', 'status');
    const load = () => {
      revision++;
      const item = fluidMappings()[product.value];
      candidates = item ? [item] : [];
      results.replaceChildren(...candidates.map((i, k) => new Option(i.label, String(k))));
      search.value = item?.query || fluidCatalog.get(product.value)?.[1] || product.value;
      size.value = item?.size || 1;
      unit.value = item?.unit || 'qt';
      status.textContent = item ? 'Saved association' : 'Choose an inventory item.';
    };
    const find = () => {
      const token = ++revision, query = clean(search.value);
      results.replaceChildren(); candidates = [];
      if (!query) { status.textContent = 'Enter a part name or number.'; return; }
      const input = draft ? $('.parts-items-body .part-item-name-input', draft.modal) :
        $$('.parts-search .part-item-name-input').find(el => !el.value && widgetFor(el));
      const widget = widgetFor(input);
      if (!widget) { status.textContent = 'Expand a Parts section on the RO to enable inventory search.'; return; }
      status.textContent = 'Searching inventory…';
      let restore;
      try {
        restore = includeAllInventory(input);
        if (restore && !draft) panel.closest('dialog').addEventListener('close', WT.guard(restore), {once:true});
        // Ask the initialized Shop-Ware picker for results without selecting anything on the RO.
        widget.source({term:query}, items => {
          if (draft) restore?.();
          if (token !== revision || !panel.isConnected) return;
          const list = WT.page.jQuery('<ul>');
          candidates = (items || []).map(item => {
            const label = partLabel(widget._renderItem(list, item).text());
            return {id:inventoryId(item), label, query};
          }).filter(item => item.label);
          results.replaceChildren(new Option('Choose inventory item', ''), ...candidates.map((i,k) => new Option(i.label,String(k))));
          status.textContent = candidates.length ? 'Select the exact inventory item.' : 'No matching inventory items.';
        });
      } catch { restore?.(); status.textContent = 'Shop-Ware inventory search is unavailable.'; }
    };
    panel.append(button('Search inventory', find));
    search.addEventListener('keydown', WT.guard(e => { if (e.key === 'Enter') { e.preventDefault(); find(); } }));
    field('Shop-Ware part', results);
    field('Volume per selling unit', size);
    field('Volume unit', unit);
    panel.append(button(draft ? 'Save mapping and apply' : 'Save fluid mapping', () => {
      const chosen = results.value !== '' && candidates[Number(results.value)];
      if (!chosen || !(Number(size.value) > 0) || !Number.isFinite(Number(size.value))) {
        status.textContent = 'Select an inventory item and enter a positive selling-unit volume.'; return;
      }
      if(!WT.canEdit('fluids'))return; const next = fluidMappings();
      next[product.value] = {...chosen, size:Number(size.value), unit:unit.value};
      localStorage.setItem(fluidKey, JSON.stringify(next)); load();
      draft?.apply();
    }), button('Clear mapping', () => {
      if(!WT.canEdit('fluids'))return; const next = fluidMappings(); delete next[product.value];
      localStorage.setItem(fluidKey, JSON.stringify(next)); load();
    }), status);
    product.onchange = WT.guard(load); load();
    if (draft) {
      panel.open = true;
      queueMicrotask(WT.guard(() => { if (panel.isConnected) find(); }));
    }
    return panel;
  }

  function fluidOptionCard(choice, service) {
    const card = node('span', '', 'wqa-fluid-card');
    const name = node('strong', choice.component || service);
    if (choice.variant) name.append(node('span', choice.variant));
    const oem = node('span'), product = node('span'), capacity = node('span');
    oem.append(node('small', 'OEM fluid'), choice.oem || '—');
    product.append(node('small', 'BG fluid'), node('b', choice.product));
    capacity.append(node('small', 'Capacity'));
    for (const part of (choice.capacity || 'Unavailable').split(' / ')) {
      const line = node('span', part);
      const amount = /^[\d.,]+/.exec(part)?.[0];
      if (amount) line.replaceChildren(node('b', amount), part.slice(amount.length));
      capacity.append(line);
    }
    card.append(name, oem, product, capacity);
    return card;
  }

  function installFluidPrefill(op, draftTitle, modal) {
    const choices = applications(fluidRows(op.spec));
    const panel = node('div', '', 'wqa-picker-message');
    const status = node('span');
    status.setAttribute('role', 'status');
    panel.append(status);
    op.fluidPanel = panel;
    $('.modal-header', modal).append(panel);
    let mappingForm, picker;
    const current = () => {
      check(op);
      if (op.finalSubmitted || modal !== recommendationBuilder() ||
          keyOf($('.service-header-title', modal)?.textContent) !== keyOf(draftTitle))
        throw new Error('The draft changed. Review the parts in Shop-Ware.');
    };
    async function apply(choice) {
      if (op.fluidStarted) return;
      let restoreFilter;
      try {
        current();
        mappingForm?.remove();
        const mapping = fluidMappings()[choice.product];
        if (!mapping) {
          status.textContent = 'No inventory mapping for ' + choice.product + '. Select the matching stock item and confirm its selling-unit volume.';
          mappingForm = fluidSettings([], {product:choice.product, modal, apply:() => apply(choice)});
          panel.append(mappingForm);
          return;
        }
        const qty = fluidQuantity(choice, mapping);
        if (!qty) throw new Error('BG has no usable capacity for ' + choice.product + '. Enter the quantity manually.');
        op.fluidStarted = true;
        if (picker) picker.disabled = true;
        status.textContent = 'Adding ' + mapping.label + ' × ' + qty + '…';
        const scope = $('.parts-items-body', modal);
        const input = scope && $('.part-item-name-input', scope);
        if (!input || input.value) throw new Error('The parts search is unavailable or in use. Review the draft.');
        const existing = new Set($$('.part-wrapper[data-id]', scope).map(el => el.dataset.id));
        const wait = (test, error) => waitFor(op, () => { current(); return test(); }, error, 7000);
        const widget = widgetFor(input);
        if (!widget) throw new Error('Shop-Ware inventory search is unavailable.');
        restoreFilter = includeAllInventory(input);
        const menu = widget.menu.element[0];
        const previous = new Set($$('.ui-menu-item', menu));
        input.focus(); input.value = mapping.query;
        widget.search(mapping.query);
        const result = await wait(() => {
          if (input.value !== mapping.query) throw new Error('The parts search changed. Review the draft.');
          const hits = $$('.ui-menu-item', menu).filter(el => visible(el) && !previous.has(el) &&
            partLabel(el.textContent) === mapping.label && (!mapping.id ||
            inventoryId(WT.page.jQuery(el).data('ui-autocomplete-item') || WT.page.jQuery(el).data('item.autocomplete')) === mapping.id));
          if (hits.length > 1) throw new Error('Multiple inventory records match. Choose the part manually.');
          return hits[0];
        }, 'Mapped part unavailable. Review the inventory search.');
        (WT.active() && ($('a', result) || result).click());
        const newRow = () => {
          const found = $$('.part-wrapper[data-id]', modal).filter(el => {
            if (existing.has(el.dataset.id)) return false;
            const name = $('.service-item-name', el)?.cloneNode(true);
            if (!name) return false;
            name.querySelectorAll('.part-location').forEach(n => n.remove());
            return clean(name.textContent) === mapping.label;
          });
          return found.length === 1 && found[0];
        };
        const row = await wait(newRow, 'Check whether the fluid line was added. Enter its quantity manually if needed.');
        const id = row.dataset.id;
        const quantity = () => {
          const item = newRow();
          return item?.dataset?.id === id && $$('[data-model="part"][data-name="quantity"]', item).find(visible);
        };
        const control = quantity();
        if (!control) throw new Error('Check the quantity on the new fluid line.');
        if (Number(clean(control.textContent)) !== qty) {
          if ($$('.editableform').some(visible)) throw new Error('An editor is open. Check the new fluid quantity.');
          (WT.active() && control.click());
          const form = await wait(() => {
            const forms = $$('.editableform', row).filter(visible);
            return forms.length === 1 && forms[0];
          }, 'Open the quantity on the new fluid line and enter ' + qty + '.');
          const field = $('.editable-input input', form), submit = $('.editable-submit', form);
          if (!field || !submit || !quantity()) throw new Error('Check the quantity on the new fluid line.');
          field.value = String(qty);
          (WT.active() && field.dispatchEvent(new Event('input', {bubbles:true})));
          (WT.active() && submit.click());
        }
        await wait(() => Number(clean(quantity()?.textContent)) === qty, 'Check the new fluid line. Expected quantity ' + qty + '.');
        status.textContent = 'Added ' + mapping.label + ' × ' + qty + '.';
      } catch (err) { status.textContent = err.message; }
      finally { restoreFilter?.(); }
    }
    if (choices.length === 1) { void apply(choices[0]); return; }
    if (!choices.length) { status.textContent = 'No BG fluid is listed for this service. Review the parts manually.'; return; }
    panel.classList.add('wqa-applications');
    picker = node('select');
    picker.setAttribute('aria-label', 'BG fluid and capacity');
    const prompt = new Option('Choose BG fluid and capacity (' + choices.length + ')', '', true, true);
    prompt.disabled = true;
    prompt.hidden = true;
    // A custom select button keeps the chosen card out of the modal's layout.
    const cards = CSS.supports('appearance:base-select') && CSS.supports('selector(::picker(select))');
    const summary = cards && node('button', prompt.text);
    if (summary) {
      summary.type = 'button';
      picker.append(summary);
    }
    picker.add(prompt);
    choices.forEach((c, index) => {
      const label = [c.product, c.variant, c.capacity || 'Capacity unavailable', c.component, c.oem && 'OEM ' + c.oem]
        .filter(Boolean).join(' · ');
      const option = new Option(label, String(index));
      option.setAttribute('aria-label', label);
      if (cards) option.replaceChildren(fluidOptionCard(c, op.entry.label));
      picker.add(option);
    });
    picker.addEventListener('change', WT.guard(() => {
      if (!picker.value) return;
      picker.title = picker.selectedOptions[0].getAttribute('aria-label');
      if (summary) summary.textContent = picker.title;
      void apply(choices[Number(picker.value)]);
    }));
    panel.prepend(picker);
  }

  function openSettings() {
    if (operation || settings?.open) return;

    const all = entries();
    const labels = new Map(defaults.map(label => [keyOf(label), label]));

    for (const e of all) labels.set(e.key, e.label);

    for (const [key, job] of Object.entries(mappings)) {
      labels.set(key, job.label || key);
    }

    const d = node('dialog', '', 'wqa-dialog');
    settings = d;

    const h = node('div', '', 'wqa-heading');

    h.append(
      node('h3', 'Recommendation Quick Add'),
      button('×', () => d.close())
    );

    d.append(
      h,
      node(
        'p',
        'Editors can save changes here, then publish them in Woody’s Tools → Settings. Editing permissions apply to this location.'
      )
    );

    const list = node('div', '', 'wqa-list');

    const fallback = all.find(e => e.trigger?.isConnected) || all.find(e => e.trigger || e.source);
    for (const [key, label] of labels) {
      const entry = all.find(e => e.key === key) || {
        label,
        key,
        trigger: fallback?.trigger || inspectionSections().map(section => $('.add-recommendation', section)).find(Boolean),
        source: fallback?.source,
        sourceKey: fallback?.key
      };

      const row = node('div', '', 'wqa-setting');
      const info = node('div');

      info.append(node('strong', label));

      const job = mappings[key];

      const detail = node(
        'div',
        job ? job.title + ' · ' + job.scope : 'No canned job assigned',
        'wqa-detail'
      );

      detail.title = detail.textContent;
      info.append(detail);

      const pick = button(
        job ? 'Change' : 'Choose job',
        () => openJobSearch(entry, 'choose')
      );

      pick.disabled = !WT.canEdit('jobs') || !(entry.trigger || entry.source);
      row.append(info, pick);

      if (job && WT.canEdit('jobs')) {
        row.append(button('Clear', () => {
          try {
            saveMapping(key, null);
            d.close();
            openSettings();
            schedule();
          } catch (err) {
            alert(err.message);
          }
        }));
      }

      list.append(row);
    }

    d.append(fluidSettings(all), list);

    for (const [key, job] of Object.entries(attempts())) {
      if (duplicate(job, key)) {
        release(key);
        continue;
      }

      const row = node('div', '', 'wqa-unverified');

      row.append(
        node('p', 'Unverified addition: ' + job.title),
        button('I checked the RO — allow retry', () => {
          if (!confirm(
            'Only unlock this after checking that the job is absent from both services and recommendations. Allow another attempt?'
          )) return;

          release(key);
          d.close();
          openSettings();
          schedule();
        })
      );

      d.append(row);
    }

    d.append(button('Done', () => d.close()));

    d.addEventListener('click', WT.guard(event => {
      const r = d.getBoundingClientRect();

      if (
        event.target === d &&
        (
          event.clientX < r.left ||
          event.clientX > r.right ||
          event.clientY < r.top ||
          event.clientY > r.bottom
        )
      ) {
        d.close();
      }
    }));

    d.addEventListener('close', WT.guard(() => {
      if (settings === d) settings = null;
      d.remove();
    }));

    document.body.append(d);
    d.showModal();
  }

  function serviceIcon(label) {
    const paths = [
      [/vehicle/i, 'M3 15V11L5 6h14l2 5v7h-3v-2H6v2H3z M4 11h16 M6 13h2m8 0h2'],
      [/filter/i, 'M5 5c0-3 14-3 14 0s-14 3-14 0v14c0 3 14 3 14 0V5 M9 9v9m3-9v10m3-10v9'],
      [/differential|axle/i, 'M2 7h3v10H2z M19 7h3v10h-3z M5 12h4m6 0h4 M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0'],
      [/transmission/i, 'M5 5v14m7-14v14m7-14v7H5 M3 4h4m3 0h4m3 0h4'],
      [/steering/i, 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0 M3 11h6l3 3 3-3h6 M12 14v7'],
      [/brake/i, 'M12 3a9 9 0 1 0 9 9h-4a5 5 0 0 0-5-5z M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0'],
      [/transfer|service/i, 'M9 3h6l1 3 3 1 2 4-2 2v3l-3 2-1 3H9l-1-3-3-2v-3l-2-2 2-4 3-1z M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0'],
    ];
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', paths.find(([pattern]) => pattern.test(label))?.[1] ||
      'M12 2C10 6 4 12 4 15a8 8 0 0 0 16 0c0-3-6-9-8-13z');
    for (const [key, value] of Object.entries({ viewBox: '0 0 24 24', width: 22, height: 22,
      fill: 'none', stroke: 'currentColor', 'stroke-width': 1.7, 'stroke-linejoin': 'round',
      'stroke-linecap': 'round', 'aria-hidden': 'true' })) svg.setAttribute(key, value);
    svg.append(path);
    return svg;
  }

  let dashboard, dashboardRO, selectedStatus = 'Due', query = '', detailSequence = 0;
  const cards = new Map();

  function actionFor(e, pending) {
    const job = mappings[e.key];
    const exists = job && duplicate(job, e.key);
    const uncertain = !!pending[e.key];
    const adding = operation?.mode === 'add' && operation.entry.key === e.key;
    let label = job ? '+ Add' : 'Assign job';
    if (exists) label = 'Added';
    else if (adding) label = operation.awaitingUser ? 'Finish in Shop-Ware' : operation.saving ? 'Saving…' : 'Loading…';
    else if (uncertain) label = 'Verify RO';
    return { label, disabled: !!operation || !!exists || uncertain, title: job?.title || 'Choose a canned job' };
  }

  function findingGroups(sections, registry, sources) {
    const rows = new Map();
    for (const [control, state] of registry) {
      if (!rows.has(state.owner) || state.findings?.length || state.photos?.length) {
        rows.set(state.owner, {control, findings:state.findings || [], photos:state.photos || []});
      }
    }
    // Some inspections render their notes directly without a detail toggle.
    for (const section of sections) {
      for (const note of $$('.inspection-note', section)) {
        const owner = note.closest('.service-item,.inspection-wrapper') || section;
        if (rows.get(owner)?.control) continue;
        if (!rows.has(owner)) rows.set(owner, {findings:[], photos:inspectionPhotos(owner)});
        rows.get(owner).findings.push(...writtenFindings($$('.note-text',note)));
      }
    }
    const groups = [];
    const ordered = [...rows.keys()].sort((a,b) => a === b ? 0 :
      a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    ordered.forEach((owner, index) => {
      const {control, findings, photos} = rows.get(owner);
      if (!sources && !findings.length && !photos.length) return;
      const label = inspectionLabel(owner, control, 'Inspection row ' + (index + 1));
      const id = control?.dataset.target || control?.getAttribute('aria-controls') || owner.id || label;
      if (sources) sources.set(id, sources.has(id) ? null : {owner,control});
      if (findings.length || photos.length) groups.push({id, label, findings, photos, color:inspectionColor(owner)});
    });
    return groups;
  }

  let techOpen = false, collapsed = false, alertButton, scan, snapshot, scanFailed = false;
  let failedRows = [];
  function unreadNames() {
    if (scanFailed) return failedRows;
    if (snapshot) return [];
    return [...inspectionsByControl].filter(([, state]) => state.unread && !state.readLive)
      .map(([control,state]) => rowName(control,state));
  }

  function verificationMessage() {
    const names = unreadNames();
    if (names.length > 3) return 'Quick Add could not verify ' + names.length + ' inspection rows.';
    return names.length ? 'Quick Add could not verify ' + names.join(' · ') + '.' :
      'Quick Add could not verify the full inspection. The inspection page did not finish loading.';
  }
  let pendingCount = 0, manualCheck = '', resuming = null, reviewed = {}, closePaused = false;
  const reviewKey = () => storeKey + '.review.' + location.pathname.split('/')[2];
  const localGroups = () => findingGroups(inspectionSections(), inspectionsByControl);

  function switchPanel(tech, hide = false) {
    hidePhotoPreview();
    techOpen = tech;
    collapsed = hide;
    try { sessionStorage.setItem(reviewKey() + '.collapsed', String(hide)); } catch {}
    for (const name of ['maintenance','tech']) {
      const selected = tech === (name === 'tech');
      $('#wqa-' + name + '-tab', dashboard).setAttribute('aria-selected', String(selected));
      $('#wqa-' + name, dashboard).hidden = hide || !selected;
    }
    const toggle = $('.wqa-collapse', dashboard);
    toggle.setAttribute('aria-expanded', String(!hide));
    toggle.setAttribute('aria-label', hide ? 'Expand' : 'Collapse');
    toggle.title = (hide ? 'Expand' : 'Collapse') + ' recommendations and tech findings';
  }

  // Acknowledge only the notes rendered at the time of an intentional visit.
  function findingsVisible(panel) {
    return visible(panel) && !panel.closest('.collapsing,[aria-hidden="true"]') &&
      panel.checkVisibility?.({visibilityProperty:true, opacityProperty:true}) !== false;
  }

  function reviewDisplayed() {
    const panel = $('.wqa-findings', dashboard);
    if (!pendingCount || !panel?.reviewKeys?.length || !findingsVisible(panel) ||
        dashboardRO !== location.pathname || closeNotice || scan?.close) return;
    reviewed = Object.fromEntries(panel.reviewKeys.map(key => [key,true]));
    try { localStorage.setItem(reviewKey(), JSON.stringify(reviewed)); } catch {}
    render();
  }

  let revealTimer;
  function showFindings(acknowledge = false) {
    clearTimeout(revealTimer);
    const path = location.pathname;
    if (!dashboard?.isConnected || dashboardRO !== path) return;
    switchPanel(true);
    const requested = new WeakSet();
    const deadline = Date.now() + 4000;
    function reveal() {
      if (path !== location.pathname || !techOpen || collapsed) return;
      if (dashboard?.isConnected && revealParents(dashboard, requested) && findingsVisible($('#wqa-tech', dashboard))) {
        if (acknowledge) reviewDisplayed();
        $('#wqa-tech-tab', dashboard).focus({preventScroll:true});
        dashboard.scrollIntoView({block:'start'});
      } else if (Date.now() < deadline) revealTimer = setTimeout(WT.guard(reveal), 60);
    }
    reveal();
  }

  // Release the modal before returning focus to Shop-Ware or the findings tab.
  let closeNotice;
  function dismissNotice() {
    closeNotice?.close();
    closeNotice?.remove();
    closeNotice = null;
  }

  function resumeClose(close) {
    resuming = close;
    try { (WT.active() && close.click()); } finally { resuming = null; }
  }

  function explainClose(close) {
    dismissNotice();
    const path = location.pathname;
    const checking = !!scan?.close;
    const popup = node('dialog', '', 'wqa-close-notice');
    closeNotice = popup;
    popup.setAttribute('role','alertdialog');
    popup.setAttribute('aria-labelledby','wqa-close-title');
    popup.setAttribute('aria-describedby','wqa-close-reason');
    const title = node('strong', checking ? 'Checking before Close RO' : 'Close RO paused');
    title.id = 'wqa-close-title';
    const reason = node('p', checking ?
      'Checking for new technician notes. If nothing needs review, Shop-Ware will continue automatically. This check takes up to 8 seconds.' :
      pendingCount ? pendingCount + (pendingCount === 1 ? ' tech finding needs' : ' tech findings need') +
        ' review. Opening Tech Findings marks the displayed notes as reviewed.' :
      closePaused ? verificationMessage() + ' You can retry or check the inspection manually.' :
      'The repair order changed during the check. Review the current inspection and click Close RO again.');
    reason.id = 'wqa-close-reason';
    const action = button(checking ? 'Stop and check manually' : 'View Tech Findings', () => {
      if (checking) { pauseCheck(); render(); }
      dismissNotice();
      showFindings(!checking);
    });
    const cancel = () => {
      if (checking) { pauseCheck(); render(); }
      dismissNotice();
    };
    popup.addEventListener('cancel', WT.guard(event => {
      event.preventDefault();
      cancel();
    }));
    const actions = node('div');
    actions.append(action);
    if (close.isConnected) {
      reason.append(' Continue to Close RO skips this check once and leaves unreviewed findings flagged.');
      actions.append(button('Continue to Close RO', () => {
        if (closeNotice !== popup) return;
        if (checking) cancelScan();
        dismissNotice();
        schedule();
        if (path !== location.pathname || !close.isConnected || !close.closest('.bottom-btn-row') ||
            close.disabled || close.getAttribute('aria-disabled') === 'true') {
          alert('The RO or its close button changed. Click Close RO again on the current ticket.');
          return;
        }
        resumeClose(close);
      }));
    }
    actions.append(button('Cancel close', cancel));
    popup.append(title, reason, actions);
    document.body.append(popup);
    popup.showModal();
  }

  function reviewAlert(message) {
    if (!message) { alertButton?.remove(); return; }
    if (!alertButton) {
      alertButton = button('', () => showFindings(true));
      alertButton.classList.add('wqa-alert');
      alertButton.setAttribute('aria-live','polite');
    }
    if (alertButton.textContent !== message) alertButton.textContent = message;
    const bar = $('.bottom-btn-row');
    const right = bar && $('.bottom-row-right', bar);
    const parent = right?.parentElement || bar || dashboard;
    if (alertButton.parentElement !== parent) parent.insertBefore(alertButton, right || parent.firstChild);
  }

  // Keep compact fingerprints, not the inspection text, in browser storage.
  function fingerprint(value) {
    let a = 2166136261, b = 5381;
    for (let i = 0; i < value.length; i++) {
      a = Math.imul(a ^ value.charCodeAt(i), 16777619);
      b = Math.imul(b, 33) ^ value.charCodeAt(i);
    }
    return (a >>> 0).toString(36) + '-' + (b >>> 0).toString(36);
  }

  let photoPreview;
  function hidePhotoPreview() {
    if (!photoPreview) return;
    clearTimeout(photoPreview.timer);
    photoPreview.remove();
    photoPreview = null;
  }

  function previewPhoto(open, photo) {
    hidePhotoPreview();
    const preview = photoPreview = node('div', '', 'wqa-photo-preview');
    preview.setAttribute('aria-hidden','true');
    const thumb = $('img', open);
    function display(img) {
      // A previous download can finish after the pointer has moved on.
      if (photoPreview !== preview || !img.naturalWidth || !img.naturalHeight) return;
      if (!visible(open)) { hidePhotoPreview(); return; }
      const box = open.getBoundingClientRect();
      const gap = 16, edge = 12, ratio = img.naturalWidth / img.naturalHeight;
      const width = document.documentElement.clientWidth, height = innerHeight;
      const left = box.left, right = width - box.right, above = box.top, below = height - box.bottom;
      // Prefer a side preview. Use the space above or below on narrow screens.
      const limit = Math.min(640, width - edge*2, height * 0.75 * ratio);
      const side = Math.min(limit, Math.max(left,right) - gap - edge);
      const vertical = Math.min(limit, (Math.max(above,below) - gap - edge) * ratio);
      const w = Math.max(side,vertical), h = w / ratio;
      if (w <= 0) return;
      const fit = (center, size, space) => Math.max(edge, Math.min(center - size/2, space - size - edge));
      let x = fit(left + box.width/2,w,width), y = fit(above + box.height/2,h,height);
      if (side >= vertical) {
        // Leave neighboring photos in view when the whole strip fits beside the preview.
        const strip = open.parentElement.getBoundingClientRect();
        if (strip.right + gap + w <= width - edge) x = strip.right + gap;
        else x = right >= left ? box.right + gap : left - gap - w;
      } else {
        y = below >= above ? box.bottom + gap : above - gap - h;
      }
      Object.assign(preview.style, {left:x+'px', top:y+'px', width:w+'px', height:h+'px'});
      preview.replaceChildren(img === thumb ? img.cloneNode() : img);
      if (!preview.isConnected) document.body.append(preview);
    }
    preview.timer = setTimeout(WT.guard(() => {
      if (thumb?.naturalWidth) {
        display(thumb);
        if (thumb.currentSrc === photo.full) return;
      }
      const full = node('img');
      full.onload = WT.guard(() => display(full));
      full.onerror = WT.guard(() => {
        if (photoPreview !== preview || preview.isConnected) return;
        if (thumb?.naturalWidth) display(thumb);
        else hidePhotoPreview();
      });
      full.src = photo.full;
    }), 140);
  }

  window.addEventListener('scroll', WT.guard(hidePhotoPreview), true);
  window.addEventListener('resize', WT.guard(hidePhotoPreview));
  window.addEventListener('blur', WT.guard(hidePhotoPreview));
  document.addEventListener('keydown', WT.guard(event => { if (event.key === 'Escape') hidePhotoPreview(); }));

  function viewPhoto(label, photos, index) {
    hidePhotoPreview();
    const dialog = node('dialog', '', 'wqa-gallery');
    dialog.setAttribute('aria-label',label + ' photos');
    const heading = node('strong');
    const img = node('img');
    const error = node('p', 'Photo unavailable. Check the original inspection in Shop-Ware.');
    const controls = node('div');
    function show(next) {
      index = (next + photos.length) % photos.length;
      const photo = photos[index];
      heading.textContent = label + ' · ' + (index + 1) + ' of ' + photos.length;
      img.alt = label + ' photo ' + (index + 1);
      error.hidden = true;
      img.hidden = false;
      img.onerror = WT.guard(() => {
        if (img.src !== photo.thumb) img.src = photo.thumb;
        else { img.hidden = true; error.hidden = false; }
      });
      img.src = photo.full;
    }
    if (photos.length > 1) {
      controls.append(button('Previous', () => show(index-1)), button('Next', () => show(index+1)));
      dialog.onkeydown = WT.guard(event => {
        if (event.key === 'ArrowLeft') show(index-1);
        if (event.key === 'ArrowRight') show(index+1);
      });
    }
    controls.append(button('Close', () => dialog.close()));
    dialog.append(heading,img,error,controls);
    dialog.onclose = WT.guard(() => dialog.remove());
    document.body.append(dialog);
    show(index);
    dialog.showModal();
  }

  function updateFindings(sections, unread) {
    const sources = new Map();
    const local = findingGroups(sections, inspectionsByControl, sources);
    const closed = $$('.bottom-btn-row button,.bottom-btn-row a').some(b => visible(b) && /^reopen ro$/i.test(clean(b.textContent)));
    let groups = local;
    if (snapshot) {
      // Keep fresh server results for untouched rows, even when a different row is edited.
      const changed = new Set();
      for (const row of [...local, ...snapshot.before]) {
        const sameRow = other => other.id === row.id;
        if (JSON.stringify(local.filter(sameRow)) !== JSON.stringify(snapshot.before.filter(sameRow))) changed.add(row.id);
      }
      groups = snapshot.groups.filter(row => !changed.has(row.id)).concat(local.filter(row => changed.has(row.id)));
      // Keep newly loaded rows in inspection order instead of moving them to the bottom.
      const order = new Map([...sources.keys()].map((id,index) => [id,index]));
      if (groups.every(row => order.has(row.id))) groups.sort((a,b) => order.get(a.id) - order.get(b.id));
    }
    const busy = !!scan || !!reader || listLoading;
    // A missed background update doesn't undo a review. Keep the warning for
    // an empty result or an explicit check that couldn't finish before Close RO.
    const incomplete = scanFailed || (!snapshot && unread);
    const failed = incomplete && (closePaused || !groups.length);
    const problem = failed && !busy && !manualCheck ? verificationMessage() : '';
    const seen = {}, keys = [];
    const annotated = groups.map(({id,label,findings,photos,color}) => ({
      id, label, photos, color, notes:(findings.length ? findings : ['']).map((text,index) => {
        const identity = [id, label, text];
        if (!index && photos.length) identity.push(photos.map(p => p.id).sort());
        const hash = fingerprint(JSON.stringify(identity));
        seen[hash] = (seen[hash] || 0) + 1;
        const key = hash + '-' + seen[hash];
        keys.push(key);
        return {text, fresh:!reviewed[key]};
      })
    }));
    pendingCount = keys.filter(key => !reviewed[key]).length;
    if (pendingCount) manualCheck = '';
    const count = keys.length;
    const warning = pendingCount + (pendingCount === 1 ? ' tech finding needs review' : ' tech findings need review');
    const message = manualCheck ? 'Manually verified · Click Close RO' :
      scan?.close ? 'Checking findings · View or stop check' :
      pendingCount ? warning + ' · View findings' : failed ? 'Inspection check incomplete · View findings' : '';
    reviewAlert(message);
    const tab = $('#wqa-tech-tab', dashboard);
    const label = 'Tech Findings (' + count + ')' + (pendingCount ? ' · ' + pendingCount + ' new' : failed ? ' · Check needed' : '');
    if (tab.textContent !== label) tab.textContent = label;
    tab.classList.toggle('wqa-attention', !!pendingCount || failed);
    const panel = $('.wqa-findings', dashboard);
    panel.reviewKeys = keys;
    const cached = [...inspectionsByControl.values()].some(state => state.cached);
    const addingDisabled = !!operation || !!scan?.close;
    const version = JSON.stringify([annotated, busy, incomplete, problem, manualCheck, cached, closed]);
    if (panel.lastRender === version) {
      // Opening or dismissing a picker should leave the notes and photos in place.
      for (const add of $$('.wqa-tech-add', panel)) {
        if (add.disabled !== addingDisabled) add.disabled = addingDisabled;
      }
      return problem;
    }
    panel.lastRender = version;
    hidePhotoPreview();
    panel.replaceChildren();
    if (busy || problem || (!count && !manualCheck)) panel.append(node('p', busy ? (cached ? 'Showing saved findings while checking for updates…' : 'Checking inspection findings…') :
      problem ? problem + ' Retry or check the inspection manually before closing.' : 'No written findings.'));
    const list = node('dl');
    for (const {id, label, notes, color, photos} of annotated) {
      const heading = node('dt');
      heading.dataset.color = color;
      const title = node('span',label);
      title.setAttribute('role','heading');
      title.setAttribute('aria-level','4');
      if (color !== 'neutral') title.setAttribute('aria-label',label + ' · ' + color);
      heading.append(title);
      const details = node('dd');
      const add = button('+ Add', () => {
        if (closed) {
          alert('This RO is closed. Reopen it in Shop-Ware before adding a recommendation.');
          return;
        }
        const current = new Map();
        findingGroups(inspectionSections(), inspectionsByControl, current);
        const row = current.get(id);
        if (!row?.owner.isConnected || dashboardRO !== location.pathname) {
          alert('This category could not be matched to a single inspection row. Refresh the RO and try again.');
          return;
        }
        openJobSearch({tech:true, id, label, owner:row.owner, source:row.control,
          trigger:row.owner, findings:notes.map(note => note.text).filter(Boolean), photoIds:photos.map(p => p.id)}, 'manual');
      });
      add.classList.add('wqa-add','wqa-tech-add');
      add.setAttribute('aria-label','Add recommendation for ' + label);
      add.disabled = addingDisabled;
      add.title = closed ? 'Reopen the RO in Shop-Ware to add a recommendation.' : 'Search canned jobs for ' + label;
      heading.append(add);
      for (const {text,fresh} of notes) {
        if (!text && !fresh) continue;
        const line = node('div');
        line.append(node('span', text));
        if (fresh) line.prepend(node('strong','New or changed','wqa-new'));
        details.append(line);
      }
      if (photos.length) {
        const strip = node('div', '', 'wqa-photos');
        photos.forEach((photo,index) => {
          const open = button('', () => viewPhoto(label,photos,index));
          open.setAttribute('aria-label','View ' + label + ' photo ' + (index+1));
          open.addEventListener('pointerenter', WT.guard(event => {
            if (event.pointerType !== 'touch' && !event.buttons) previewPhoto(open, photo);
          }));
          open.addEventListener('pointerleave', WT.guard(hidePhotoPreview));
          open.addEventListener('pointercancel', WT.guard(hidePhotoPreview));
          const img = node('img');
          img.loading = 'lazy';
          img.alt = 'Photo ' + (index+1);
          img.onerror = WT.guard(() => {
            if (img.src !== photo.full) img.src = photo.full;
            else open.textContent = 'View photo ' + (index+1);
          });
          img.src = photo.thumb;
          open.append(img);
          strip.append(open);
        });
        details.append(strip);
      }
      list.append(heading, details);
    }
    if (count) panel.append(list);
    const actions = node('div', '', 'wqa-board-head');
    if (pendingCount) {
      const mark = button('Mark Reviewed', reviewDisplayed);
      mark.classList.add('wqa-review');
      actions.append(mark, node('strong', warning));
    } else if (count) actions.append(node('strong','✓ Displayed findings reviewed','wqa-reviewed'));
    if (busy) actions.append(button('Stop check', () => { dismissNotice(); pauseCheck(); render(); }));
    if (incomplete && !failed && !busy) actions.append(button('Refresh findings', () => refreshFindings()));
    if (problem) {
      actions.append(button('Retry', () => { dismissNotice(); refreshFindings(); }));
      if (!pendingCount) actions.append(button('I checked the inspection manually', () => {
        dismissNotice();
        manualCheck = location.pathname;
        render();
      }));
    }
    if (manualCheck) actions.append(node('span','Manual check confirmed for the next Close RO.'));
    if (actions.childElementCount) panel.prepend(actions);
    return problem;
  }

  function pauseCheck() {
    finishListLoad();
    failedRows = scan?.missing || [...(reader?.pending || [])].map(([control,state]) => rowName(control,state));
    stopReader();
    cancelScan();
    scanFailed = closePaused = true;
  }

  function cancelScan() {
    if (!scan) return;
    if (scan.close) dismissNotice();
    clearInterval(scan.timer);
    clearTimeout(scan.watchdog);
    scan.frame.remove();
    scan = null;
  }

  // Use a new copy of this RO so previously opened or empty rows are checked again.
  function refreshFindings(close = null) {
    if (!dashboard?.isConnected || dashboardRO !== location.pathname) return;
    if (scan) {
      if (!close || scan.close) return;
      cancelScan();
    }
    manualCheck = '';
    if (close && reader) stopReader();
    const path = location.pathname;
    const before = localGroups();
    const frame = node('iframe');
    frame.hidden = true;
    frame.title = 'Verify inspection findings';
    frame.src = location.href;
    const requested = new WeakSet();
    const timeout = close ? 8000 : 30000;
    const deadline = Date.now() + timeout;
    let previous;
    function finish(groups, registry) {
      if (scan?.frame !== frame) return;
      failedRows = groups ? [] : scan.missing;
      cancelScan();
      scanFailed = !groups;
      closePaused = (!!close || closePaused) && scanFailed;
      if (groups) {
        const byId = new Map();
        for (const [copy,state] of registry) {
          const id = rowId(copy);
          byId.set(id, byId.has(id) ? null : state);
        }
        for (const [control,state] of inspectionsByControl) {
          const fresh = byId.get(rowId(control));
          if (!fresh) continue;
          // A verified blank row must not start another cache read during closeout.
          state.checked = true;
          state.unread = false;
          const lines = fresh.lines || [], findings = fresh.findings || [];
          if (state.readLive && (isExpanded(control,detailTarget(control)) || state.owner.querySelector('.inspection-note .note-text'))) {
            rememberRow(control, lines, findings);
          } else {
            setRow(control, state, lines, findings, false, fresh.photos);
          }
        }
        snapshot = {before, groups};
      }
      render();
      if (!close || path !== location.pathname || !dashboard?.isConnected) return;
      if (scanFailed || pendingCount || reader || !close.isConnected) {
        showFindings();
        explainClose(close);
        return;
      }
      resumeClose(close);
    }
    function poll() {
      if (path !== location.pathname || !dashboard?.isConnected) { cancelScan(); return; }
      if (Date.now() >= deadline) { finish(null); return; }
      const sections = readerSections(frame, path, requested);
      if (!sections?.length || reader || sections.length < inspectionSections().length) return;
      if (!sections.some(section => section.matches('.service-item') || section.querySelector('.service-item,.inspection-wrapper,.inspection-note'))) return;
      const registry = new Map();
      for (const section of sections) {
        prepareLines(section);
        trackInspectionRows(section, registry);
      }
      let waiting = false, clicks = 0;
      const missing = new Set();
      for (const [control,state] of registry) {
        const target = detailTarget(control);
        const result = inspectionResult(control, state.owner, target);
        if (result) {
          Object.assign(state, result);
          continue;
        }
        missing.add(rowName(control,state));
        waiting = true;
        if (!requested.has(control) && !isExpanded(control,target) && clicks < 3) {
          requested.add(control);
          (WT.active() && control.click());
          clicks++;
        }
      }
      const ids = new Set([...registry.keys()].map(c => c.dataset.target || c.getAttribute('aria-controls')));
      for (const [control,state] of inspectionsByControl) {
        if (!ids.has(rowId(control))) missing.add(rowName(control,state));
      }
      scan.missing = [...missing];
      if (missing.size) waiting = true;
      if (waiting || sections.some(s => s.querySelector('[aria-busy="true"],.collapsing'))) { previous = null; return; }
      const groups = findingGroups(sections, registry);
      const signature = JSON.stringify(groups);
      if (signature === previous) finish(groups, registry);
      else previous = signature;
    }
    scan = {frame, close, missing:[], timer:setInterval(WT.guard(poll), 300),
      watchdog:setTimeout(WT.guard(() => finish(null)), timeout)};
    document.body.append(frame);
    render();
    if (close) explainClose(close);
  }

  window.addEventListener('click', WT.guard(event => {
    const close = event.target.closest?.('button,a,input[type="submit"],input[type="button"],[role="button"]');
    if (!close || close === resuming || !close.closest('.bottom-btn-row') ||
      ![close.textContent,close.value,close.title,close.getAttribute('aria-label')].some(s => /^close (ro|repair order)$/i.test(clean(s)))) return;
    render();
    if (!dashboard?.isConnected || dashboardRO !== location.pathname) return;
    if (manualCheck === location.pathname && !pendingCount) {
      manualCheck = '';
      closePaused = false;
      schedule();
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
    if (scan?.close) { pauseCheck(); render(); }
    if (pendingCount || closePaused) { showFindings(); explainClose(close); return; }
    refreshFindings(close);
  }), true);

  function onReturn() {
    if (!document.hidden && !scan && !reader && !manualCheck && !closePaused) refreshFindings();
  }
  document.addEventListener('visibilitychange', WT.guard(onReturn));
  window.addEventListener('focus', WT.guard(onReturn));
  window.addEventListener('pageshow', WT.guard(event => { if (event.persisted) onReturn(); }));
  setInterval(WT.guard(onReturn), 60000);

  function makeDashboard(section) {
    dashboard?.remove();
    cards.clear();
    dashboard = node('section', '', 'wqa-board');
    dashboard.setAttribute('aria-label', 'Maintenance Recommendations');
    const head = node('div', '', 'wqa-board-head');
    const filters = node('div', '', 'wqa-filters');
    for (const status of ['All','Due','Not due']) {
      const btn = button(status, () => { selectedStatus = status; render(); });
      btn.dataset.filter = status;
      filters.append(btn);
    }
    const search = node('input');
    search.type = 'search';
    search.placeholder = 'Search recommendations…';
    search.setAttribute('aria-label','Search recommendations');
    search.value = query;
    search.oninput = WT.guard(() => { query = search.value; render(); });
    const loading = node('span', 'Loading recommendations', 'wqa-loading');
    loading.setAttribute('role', 'status');
    loading.hidden = true;
    const load = button('Load inspection findings', () => {
      expandFindingButtons().forEach(btn => (WT.active() && btn.click()));
      schedule();
    });
    load.classList.add('wqa-load-findings');
    head.append(node('span', '', 'wqa-count'), loading, load, filters, search,
      button('Quick Add Settings', openSettings));
    const scroll = node('div', '', 'wqa-scroll'), table = node('table');
    table.setAttribute('aria-label','Maintenance recommendations');
    const headers = table.createTHead().insertRow();
    for (const label of ['Status','Service / Recommendation','Interval','Due status','Fluid / Spec & Capacity','Action']) {
      const th = node('th',label);
      th.scope = 'col';
      headers.append(th);
    }
    for (const label of ['With BG fluid', 'No BG fluid listed']) {
      const group = table.createTBody();
      group.setAttribute('aria-label', label);
      const heading = node('th', label);
      heading.scope = 'rowgroup';
      heading.colSpan = headers.cells.length;
      group.insertRow().append(heading);
    }
    scroll.append(table);
    const findings = node('section', '', 'wqa-findings');
    findings.setAttribute('aria-label', 'Tech Findings');
    const tabs = node('div', '', 'wqa-tabs');
    const tablist = node('div');
    tablist.setAttribute('role','tablist');
    tablist.setAttribute('aria-label','Inspection review');
    const maintenance = node('div');
    maintenance.append(head, scroll, node('p', 'No matching maintenance recommendations.', 'wqa-empty'));
    for (const [name,panel] of [['maintenance',maintenance],['tech',findings]]) {
      panel.id = 'wqa-' + name;
      const tab = button('', () => {
        switchPanel(name === 'tech');
        if (name === 'tech') reviewDisplayed();
      });
      tab.id = panel.id + '-tab';
      tab.setAttribute('role','tab');
      tab.setAttribute('aria-controls',panel.id);
      panel.setAttribute('role','tabpanel');
      panel.setAttribute('aria-labelledby',tab.id);
      tab.onkeydown = WT.guard(event => {
        if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
        event.preventDefault();
        const next = tab === tablist.firstChild ? tablist.lastChild : tablist.firstChild;
        next.focus();
        (WT.active() && next.click());
      });
      tablist.append(tab);
    }
    const toggle = button('', () => {
      switchPanel(techOpen, !collapsed);
      if (techOpen && !collapsed) reviewDisplayed();
    });
    toggle.classList.add('wqa-collapse');
    toggle.setAttribute('aria-controls','wqa-maintenance wqa-tech');
    tabs.append(tablist, toggle);
    dashboard.append(tabs, findings, maintenance);
    switchPanel(techOpen, collapsed);
    section.prepend(dashboard);
  }

  function detailsButton(e, spec, oilFilters) {
    const info = node('button', 'ⓘ', 'wqa-info');
    info.type = 'button';
    info.setAttribute('aria-label', e.label + ' details');
    const panel = node('div', '', 'wqa-pop');
    panel.id = 'wqa-detail-' + (++detailSequence);
    panel.setAttribute('popover','auto');
    panel.setAttribute('role','dialog');
    panel.setAttribute('aria-label',e.label + ' details');
    info.popoverTargetElement = panel;
    const title = node('header');
    const close = button('×', () => { panel.hidePopover(); info.focus(); });
    close.setAttribute('aria-label','Close details');
    title.append(node('strong', e.label), close);
    panel.append(title, node('p', e.label + ' ' + e.detail));
    for (const row of spec?.rows || []) {
      const group = node('dl');
      for (const [label, value] of [['Application',[row.component,row.variant].filter(Boolean).join(' · ')],
        ['OEM fluid',row.oem],['BG fluid',row.bg],['Capacity',row.capacity]]) {
        if (value) group.append(node('dt',label), node('dd',value));
      }
      panel.append(group);
    }
    if (oilFilters) panel.append(node('p',oilFilters));
    panel.addEventListener('beforetoggle', WT.guard(event => {
      if (event.newState !== 'open') return;
      const rect = info.getBoundingClientRect();
      panel.style.left = Math.max(8, Math.min(rect.left, innerWidth - Math.min(420,innerWidth-16) - 8)) + 'px';
      const below = innerHeight - rect.bottom - 12;
      const above = rect.top - 12;
      panel.style.top = below >= above ? rect.bottom + 4 + 'px' : 'auto';
      panel.style.bottom = below >= above ? 'auto' : innerHeight - rect.top + 4 + 'px';
      panel.style.maxHeight = Math.max(90, Math.max(above,below)) + 'px';
    }));
    return [info,panel];
  }

  function updateDashboard(sections, items) {
    const section = sections[0];
    if (dashboardRO !== location.pathname) {
      dashboardRO = location.pathname; selectedStatus = 'Due'; query = '';
      dashboard?.remove();
    }
    if (dashboard?.parentElement !== section) makeDashboard(section);
    const tally = new Map(), pending = attempts();
    const visibleItems = [];
    const dueCount = items.filter(e => e.due).length;
    const maintenanceTab = $('#wqa-maintenance-tab', dashboard);
    const maintenanceTitle = 'Maintenance Recommendations (' + dueCount + ')';
    if (maintenanceTab.textContent !== maintenanceTitle) maintenanceTab.textContent = maintenanceTitle;
    const counts = {All:items.length, Due:dueCount, 'Not due':items.length-dueCount};
    for (const btn of dashboard.querySelectorAll('[data-filter]')) {
      const key = btn.dataset.filter, label = key + ' (' + counts[key] + ')';
      if (btn.textContent !== label) btn.textContent = label;
      btn.setAttribute('aria-pressed',String(key === selectedStatus));
    }
    const oilNumbers = $$('#woody-prime-guard-oil-filter .wof-results li strong').map(n => n.textContent).join(', ');
    for (const e of items) {
      const occurrence = (tally.get(e.key) || 0) + 1;
      tally.set(e.key, occurrence);
      if ((selectedStatus === 'Due' && !e.due) || (selectedStatus === 'Not due' && e.due)) continue;
      const id = e.key + '#' + occurrence;
      let spec;
      try { spec = JSON.parse(e.span.dataset.bgSpecs || 'null'); } catch { /* Companion data is optional. */ }
      const oilFilters = oilNumbers && /oil change|engine oil/i.test(e.label) ? 'Oil filter: ' + oilNumbers : '';
      if (query.trim() && ![e.label,e.detail,oilFilters,...(spec?.rows || []).flatMap(row => Object.values(row))].join(' ').toLowerCase().includes(query.trim().toLowerCase())) continue;
      visibleItems.push({ e, id, spec, oilFilters });
    }
    const count = $('.wqa-count', dashboard);
    const total = visibleItems.length;
    const unread = [...inspectionsByControl.values()].some(state => state.unread && !state.readLive);
    const problem = updateFindings(sections, unread);
    const load = $('.wqa-load-findings', dashboard);
    load.hidden = listLoading || (items.length > 0 && !unread) || !expandFindingButtons().length;
    const loading = $('.wqa-loading', dashboard);
    const loadingText = [...inspectionsByControl.values()].some(state => state.cached) ?
      'Showing saved results · Checking for updates' : 'Loading recommendations';
    if (loading.textContent !== loadingText) loading.textContent = loadingText;
    loading.hidden = !reader && !listLoading;
    const suffix = problem ? ' · ' + problem : '';
    const countText = listLoading && !total ? '' : total + (total === 1 ? ' item' : ' items') + suffix;
    if (count.textContent !== countText) count.textContent = countText;
    const groups = $$('tbody', dashboard), positions = [1, 1], keep = new Set();
    for (const { e, id, spec, oilFilters } of visibleItems) {
      const groupIndex = spec?.rows.some(application => bgProduct(application.bg)) ? 0 : 1;
      const list = groups[groupIndex], index = positions[groupIndex]++;
      keep.add(id);
      const action = e.due && (e.trigger || e.source) ? actionFor(e, pending) : null;
      const version = JSON.stringify([e.label, e.detail, e.status, spec, oilFilters, action]);
      let card = cards.get(id);
      if (!card) {
        card = { row: node('tr', '', 'wqa-card') };
        cards.set(id, card);
      }
      card.entry = e; // Shop-Ware can replace the source finding between renders.
      const row = card.row;
      if (card.version !== version) {
        card.version = version;
        const focused = row.contains(document.activeElement) ? document.activeElement.className : '';
        row.replaceChildren();
        row.dataset.status = e.status;
        const status = row.insertCell();
        const mark = node('span', e.due ? '×' : '✓', 'wqa-mark');
        mark.setAttribute('aria-label',e.status);
        mark.setAttribute('role','img');
        mark.title = e.status;
        status.append(mark);
        const service = row.insertCell(), title = node('span',e.label);
        title.title = e.label;
        service.append(title,...detailsButton(e,spec,oilFilters));
        const {history, interval} = e.detail.match(serviceSchedule)?.groups || {};
        const timing = e.detail.replace(serviceSchedule, history ? '(' + history + ')' : '').replace(/^is\s+/i,'').trim();
        for (const value of [interval, timing]) {
          const cell = row.insertCell();
          cell.textContent = value || '—';
          cell.title = value || '';
        }
        const fluidCell = row.insertCell();
        for (const application of spec?.rows || []) {
          const product = bgProduct(application.bg);
          const line = node('div', '', 'wqa-fluid');
          if (product) line.append(node('strong', product));
          const details = [[application.component, application.variant].filter(Boolean).join(' · '),
            application.oem, application.capacity].filter(Boolean).join(' | ');
          if (details) line.append(node('span', details));
          if (line.childElementCount) fluidCell.append(line);
        }
        if (oilFilters) fluidCell.append(node('div', oilFilters));
        if (!fluidCell.childElementCount) fluidCell.textContent = '—';
        const controls = row.insertCell();
        if (action) {
          const addButton = button(action.label, () => add(card.entry));
          addButton.classList.add('wqa-add');
          addButton.setAttribute('aria-label', (action.label === 'Added' ? 'Already added' : action.label) + ': ' + e.label);
          addButton.disabled = action.disabled;
          addButton.title = action.title;
          controls.append(addButton);
          const lookup = laborLookup(e.key);
          if (lookup) {
            const labor = button('Look up labor', () => openJobSearch(card.entry, 'estimator'));
            labor.classList.add('wqa-add');
            labor.title = 'Review ' + e.label + ' labor for this vehicle in Shop-Ware Estimator';
            labor.disabled = action.disabled;
            controls.prepend(labor);
          }
          if (action.label === 'Assign job' && !lookup) {
            const manual = button('+ Add', () => openJobSearch(card.entry, 'manual'));
            manual.classList.add('wqa-add', 'wqa-manual');
            manual.setAttribute('aria-label', '+ Add: ' + e.label);
            manual.title = 'Open job search for this recommendation';
            manual.disabled = action.disabled;
            controls.prepend(manual);
          }
        }
        if (focused) [...row.querySelectorAll('button')].find(b => b.className === focused)?.focus();
      }
      if (list.children[index] !== row) list.insertBefore(row, list.children[index] || null);
    }
    for (const [id, card] of cards) {
      if (!keep.has(id)) { card.row.remove(); cards.delete(id); }
    }
    groups.forEach((group, i) => { group.hidden = positions[i] === 1; });
    $('.wqa-empty', dashboard).hidden = !!total || !!reader || listLoading;
  }

  function bgProduct(value) {
    const name = clean(value);
    return /^(?:[-–—]+|n\/?a|none|not (?:applicable|available|listed))$/i.test(name) ? '' : name;
  }

  function render() {
    queued = false;

    if (!/^\/work_orders\/\d+(?:\/|$)/.test(location.pathname)) return;

    watchRecommendations();

    for (const [key, job] of Object.entries(attempts())) {
      if (duplicate(job, key)) release(key);
    }

    if (
      (operation?.mode === 'choose' || operation?.mode === 'manual') &&
      operation.modal &&
      !visible(operation.modal)
    ) {
      finish(operation, false);
    }

    const sections = inspectionSections();
    sections.forEach(prepareLines);
    if (scanPath !== location.pathname) {
      hidePhotoPreview();
      $('.wqa-gallery')?.close();
      dismissNotice();
      cancelScan();
      snapshot = null;
      manualCheck = '';
      scanFailed = techOpen = collapsed = closePaused = false;
      failedRows = [];
      reviewed = read(localStorage, reviewKey());
      try { collapsed = sessionStorage.getItem(reviewKey() + '.collapsed') === 'true'; } catch {}
      alertButton?.remove();
      stopReader();
      for (const state of inspectionsByControl.values()) state.snapshot?.remove();
      inspectionsByControl.clear();
      initializedInspections.clear();
      requestedFindings = new WeakSet();
      finishListLoad();
      scanPath = location.pathname;
      loadRows();
    }

    prepareInspectionLists(sections);
    if (listLoading && sections.some(s => $('.inspection-note .attachment img',s) || $$('.inspection-note .note-text',s).some(n => clean(n.textContent)))) finishListLoad();
    for (const section of sections) trackInspectionRows(section);
    restoreRows();
    const items = entries(sections);
    const section = sections[0];
    if (section) {
      readClosedRows();
      if (!section.classList.contains('wqa-present')) section.classList.add('wqa-present');
      updateDashboard(sections, items);
    } else {
      stopReader();
      cancelScan();
      hidePhotoPreview();
      $('.wqa-gallery')?.close();
      dismissNotice();
      alertButton?.remove();
      dashboard?.remove();
    }
  }

  function schedule() {
    if (queued) return;
    queued = true;
    setTimeout(WT.guard(render), 180);
  }

  const style = node('style');
  style.id = 'wqa-style';

  style.textContent = `
    .wqa-folded-list{position:absolute!important;visibility:hidden!important;pointer-events:none!important;height:0!important;overflow:hidden!important;margin:0!important;padding:0!important;border:0!important}
    .service-section-header.wqa-folded-header{position:relative}
    .service-section-header.wqa-folded-header::after{content:'';position:absolute;right:12px;top:50%;width:40px;height:20px;transform:translateY(-50%);background:#c7c8c9 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='9'%3E%3Cpath d='M1 2L6 7L11 2' stroke='white' stroke-width='2.5' fill='none'/%3E%3C/svg%3E") center no-repeat}
    .wqa-button{font:inherit;cursor:pointer;padding:4px 9px;border:1px solid #bac8d4;border-radius:4px;background:#f2f6fa;color:#244969}
    .wqa-button:disabled{opacity:.6;cursor:default}
    .wqa-board{box-sizing:border-box;max-width:100%;min-width:0;margin:8px 0;border:1px solid #c3cfdb;border-radius:7px;background:white;color:#17283b;font:13px/1.25 system-ui,sans-serif;container-type:inline-size}
    .wqa-board [role=tabpanel][hidden]{display:none!important}
    .wqa-tabs,.wqa-tabs [role=tablist]{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
    .wqa-tabs{justify-content:space-between;background:#c7c8c9;padding:6px 10px 6px 6px;border-radius:6px;flex-wrap:nowrap}
    .wqa-board .wqa-tabs .wqa-collapse{display:grid;place-items:center;flex:0 0 44px;height:32px;padding:0;border:0;background:transparent;color:white}
    .wqa-tabs .wqa-collapse::before{content:'';width:8px;height:8px;box-sizing:border-box;border:solid currentColor;border-width:0 3px 3px 0;transform:translateY(-2px) rotate(45deg)}
    .wqa-tabs .wqa-collapse[aria-expanded=true]::before{transform:translateY(2px) rotate(225deg)}
    .wqa-board .wqa-tabs .wqa-collapse:hover{background:#667785}
    .wqa-tabs .wqa-collapse:focus-visible{outline:2px solid #135b92}
    .wqa-board .wqa-tabs [role=tab]{font:650 14px/1.4 system-ui;padding:5px 10px}
    .wqa-board .wqa-tabs [aria-selected=true]{background:#135b92;color:white}
    .wqa-board .wqa-tabs .wqa-attention,.wqa-alert.wqa-button{background:#b42318;color:white;border-color:#921a12;font-weight:700}
    .wqa-board .wqa-tabs .wqa-attention[aria-selected=true]{box-shadow:inset 0 -3px #ffbc7b}
    .wqa-alert.wqa-button{white-space:normal;padding:6px 10px;margin:3px;font:650 13px/1.3 system-ui}
    .wqa-board{scroll-margin-top:90px}
    dialog.wqa-close-notice{position:fixed;inset:0;margin:auto;width:min(480px,calc(100vw - 32px));height:fit-content;max-height:calc(100dvh - 36px);overflow:auto;box-sizing:border-box;padding:0;background:white;color:#182e45;border:1px solid #bacbdd;border-radius:14px;box-shadow:0 18px 65px #12294340;font:15px/1.5 system-ui,sans-serif}
    .wqa-close-notice::backdrop{background:rgb(16 35 53 / 48%);backdrop-filter:blur(5px)}
    .wqa-close-notice strong{display:block;padding:18px 22px;background:#f1f6fc;border-bottom:1px solid #d5e0ed;color:#183b5c;font:650 20px/1.25 system-ui}
    .wqa-close-notice p{margin:0;padding:20px 22px}
    .wqa-close-notice div{display:grid;gap:8px;padding:0 22px 20px}
    .wqa-close-notice .wqa-button{padding:8px 14px;border-radius:6px;font-weight:600}
    .wqa-close-notice .wqa-button:first-of-type{background:#135b92;border-color:#135b92;color:white}
    .wqa-new{display:inline-block;background:#fee4e2;color:#921a12;padding:1px 6px;margin-right:7px;border-radius:4px;font-size:12px}
    .wqa-findings{border-bottom:1px solid #c3cfdb;white-space:normal;overflow-wrap:anywhere}
    .wqa-findings p{margin:0;padding:6px 10px;color:#714200}
    .wqa-findings dl{display:block;margin:0}
    .wqa-findings dt,.wqa-findings dd{margin:0;line-height:1.45;float:none;width:auto}
    .wqa-findings dt{display:flex;align-items:center;gap:10px;padding:5px 10px;background:#edf2f6;border-top:1px solid #d5dfe8;font:700 14px/1.4 system-ui;color:#142330}
    .wqa-findings dt[data-color=red]{background:#ffdddd;--mark:#f04f50;--symbol:"×"}
    .wqa-findings dt[data-color=yellow]{background:#fff6d8;--mark:#ffcc36;--symbol:"!"}
    .wqa-findings dt[data-color=green]{background:#e4f5e6;--mark:#55b957;--symbol:"✓"}
    .wqa-findings dt::before{content:var(--symbol,"–");display:grid;place-items:center;flex:0 0 21px;height:21px;border-radius:3px;color:white;background:var(--mark,#8495a5);font:800 17px/1 system-ui}
    .wqa-findings dt[data-color=yellow]::before{color:#604600}
    .wqa-findings dd{white-space:pre-wrap;padding:9px 12px 12px 41px;font-size:14px}
    .wqa-findings .wqa-tech-add{margin-left:auto;min-width:62px;flex-shrink:0}
    .wqa-photos{display:flex;gap:8px;flex-wrap:wrap;width:fit-content;max-width:100%}
    .wqa-board .wqa-photos .wqa-button{width:122px;height:88px;overflow:hidden;padding:0;border-radius:6px;background:#eef3f7}
    .wqa-photos img{display:block;width:100%;height:100%;object-fit:cover}
    .wqa-photos button:hover{outline:2px solid #135b92;cursor:zoom-in}
    .wqa-photo-preview{position:fixed;z-index:2147483646;pointer-events:none;overflow:hidden;border-radius:8px;background:white;box-shadow:0 0 0 4px white,0 8px 32px #10243b55}
    .wqa-photo-preview img{display:block;width:100%;height:100%;object-fit:contain}
    dialog.wqa-gallery{position:fixed;inset:0;margin:auto;box-sizing:border-box;width:fit-content;max-width:94vw;max-height:94dvh;padding:14px;border:0;border-radius:12px;color:#17283b;background:white;font:15px/1.4 system-ui;overflow:auto}
    .wqa-gallery::backdrop{background:rgb(10 24 39 / 70%);backdrop-filter:blur(5px)}
    .wqa-gallery img:not([hidden]){display:block;margin:12px auto;max-width:88vw;max-height:72dvh;object-fit:contain}
    .wqa-gallery div{display:flex;justify-content:center;gap:8px;margin-top:10px}
    .wqa-board .wqa-findings .wqa-review{background:#086243;color:white;border:1px solid #064c35;border-radius:6px;padding:9px 18px;font:700 15px/1.35 system-ui}
    .wqa-findings .wqa-review:hover{background:#054831}
    .wqa-findings .wqa-review+strong{color:#a32017}
    .wqa-findings .wqa-reviewed{color:#086243;padding:5px 0;font-size:14px}
    .wqa-findings dd div+div{margin-top:4px;padding-top:4px;border-top:1px dashed #d4dde6}
    @container(max-width:480px){.wqa-findings dd{padding-left:10px}.wqa-board .wqa-photos .wqa-button{width:96px;height:72px}}
    .wqa-loading{font-weight:600;color:#125887}.wqa-loading::after{content:'…';display:inline-block;vertical-align:bottom;animation:wqa-ellipsis 1.2s steps(1,end) infinite}
    @keyframes wqa-ellipsis{0%{clip-path:inset(0 65% 0 0)}33%{clip-path:inset(0 32% 0 0)}66%,100%{clip-path:inset(0)}}
    @media(prefers-reduced-motion:reduce){.wqa-loading::after{animation:none}}
    .wqa-board *{box-sizing:border-box}.wqa-board-head,.wqa-filters{display:flex;align-items:center;gap:6px}.wqa-board-head{padding:6px 9px;flex-wrap:wrap}.wqa-board-head h3{margin:0;font:700 17px/1.3 system-ui}.wqa-count{border-radius:12px;padding:2px 8px;background:#e6eef8;white-space:nowrap}
    .wqa-filters{gap:0;margin-left:auto}.wqa-board .wqa-button,.wqa-board input{font:600 12px/16px system-ui;border:1px solid #b5c6d7;border-radius:4px;background:white;color:#235574;padding:2px 8px}.wqa-board input{font-weight:400;min-width:0;max-width:100%}.wqa-filters button+button{margin-left:-1px}.wqa-filters [aria-pressed=true]{background:#1268ad;color:white}
    .wqa-scroll{overflow-x:auto}.wqa-board table{width:100%;min-width:780px;border-spacing:0;table-layout:fixed;font:inherit;color:inherit}.wqa-board th,.wqa-board td{text-align:left;vertical-align:middle;border:0;border-top:1px solid #d4dde6;padding:3px 7px;height:29px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wqa-board th{background:#eaf0f5;font-weight:600;height:27px}
    .wqa-board th:first-child,.wqa-board td:first-child{width:54px;text-align:center}.wqa-board th:nth-child(2){width:24%}.wqa-board th:nth-child(3){width:16%}.wqa-board th:nth-child(4){width:17%}.wqa-board th:last-child{width:156px}.wqa-card:nth-child(even){background:#f7f9fc}.wqa-card:hover{background:#eef5fb}
    .wqa-card td:nth-child(2)>span{display:inline-block;max-width:calc(100% - 24px);vertical-align:middle;overflow:hidden;text-overflow:ellipsis;font-weight:650}
    .wqa-mark{display:inline-grid;place-items:center;width:16px;height:16px;border-radius:50%;background:#c52d34;color:white;font:bold 13px/1 system-ui}.wqa-card[data-status="Not due"] .wqa-mark{background:#328044}
    .wqa-board tbody[hidden]{display:none}.wqa-board tbody th[scope=rowgroup]{width:auto;text-align:left;background:#edf3f7;padding-left:10px}
    .wqa-board td:nth-child(5){white-space:normal;overflow-wrap:anywhere}.wqa-fluid strong{color:#174c72}.wqa-fluid strong+span::before{content:' · '}.wqa-fluid+.wqa-fluid{border-top:1px solid #d4dde6;margin-top:2px}
    .wqa-info{font:600 15px/20px system-ui;vertical-align:middle;color:#0864b2;border:0;background:transparent;padding:0 4px;cursor:pointer}
    .wqa-manual{margin-right:4px}.wqa-board .wqa-add{color:#085a9e;border-color:#84add1}.wqa-empty{padding:6px 10px;margin:0}.wqa-pop{position:fixed;inset:auto;margin:0;box-sizing:border-box;width:min(420px,calc(100vw - 16px));overflow:auto;border:1px solid #bccbd9;border-radius:7px;box-shadow:0 4px 18px #19324833;background:white;color:#17283b;padding:10px;white-space:normal;overflow-wrap:anywhere;font:13px/1.4 system-ui}
    .wqa-pop header{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #d2dce5;padding-bottom:4px}.wqa-pop p{margin:5px 0}.wqa-pop dl{display:grid;grid-template-columns:auto 1fr;gap:3px 8px;margin:6px 0;border-top:1px solid #e3e9ef;padding-top:4px}.wqa-pop dd{margin:0}.wqa-pop dt{color:#48617a}
    @container(max-width:680px){.wqa-filters{margin-left:0}.wqa-board-head{gap:4px}.wqa-board-head h3{font-size:15px}}
    @container(max-width:680px){.wqa-board table{min-width:0}.wqa-board th,.wqa-board td{padding:2px 4px}.wqa-board th:nth-child(3),.wqa-board td:nth-child(3),.wqa-board th:nth-child(4),.wqa-board td:nth-child(4){display:none}.wqa-board th:first-child,.wqa-board td:first-child{width:38px;font-size:10px}.wqa-board th:nth-child(2){width:38%}.wqa-board th:last-child{width:142px}.wqa-board .wqa-add{max-width:100%;overflow:hidden;text-overflow:ellipsis}.wqa-board table{font-size:12px}}
    .wqa-dialog{box-sizing:border-box;width:min(850px,94vw);max-height:85vh;overflow:auto;padding:18px;border:1px solid #bac8d4;border-radius:8px;color:#203247;background:white;box-shadow:0 12px 50px #0005}
    .wqa-dialog details{border-block:1px solid #cfdae3;padding:8px 0;margin:8px 0}
    .wqa-dialog summary{cursor:pointer;font-weight:650}.wqa-dialog details label{display:block;margin:6px 0}
    .wqa-dialog details select,.wqa-dialog details input,.wqa-picker-message select{max-width:100%}
    .wqa-dialog details button{margin-right:6px}
    .wqa-dialog::backdrop{background:#0006}
    .wqa-heading{display:flex;justify-content:space-between;align-items:center;gap:12px}
    .wqa-heading h3{margin:0 0 10px;font-size:20px}
    .wqa-setting{display:flex;align-items:center;gap:8px;border-top:1px solid #e0e7ed;padding:10px 0}
    .wqa-setting>div{flex:1;min-width:0}.wqa-setting button{flex:none}
    .wqa-detail{color:#5b6b79;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .wqa-unverified{margin:12px 0;padding:10px;background:#fff5d9}
    .wqa-picker-message{background:#eaf3fb;color:#203247;padding:8px;font-size:14px;line-height:20px;margin-top:8px}
    .wqa-applications{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding:6px 8px;overflow-wrap:anywhere}
    .wqa-applications>select{appearance:auto;flex:1 1 360px;min-width:0;box-sizing:border-box;height:32px;margin:0;padding:4px 8px;border:1px solid #84add1;border-radius:4px;background:white;color:#174c72;font:600 14px/20px system-ui;text-overflow:ellipsis;cursor:pointer}
    .wqa-applications>select:focus-visible{outline:2px solid #0967b8}
    .wqa-applications>select:disabled{opacity:1;cursor:default}
    .wqa-applications>span:empty{display:none}
    .wqa-applications>details{width:100%}
    @supports (appearance:base-select) and selector(::picker(select)){
      .wqa-applications>select,.wqa-applications>select::picker(select){appearance:base-select}
      .wqa-applications>select{align-items:center;gap:8px}
      .wqa-applications>select>button{all:unset;display:block;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;text-align:left}
      .wqa-applications>select::picker(select){box-sizing:border-box;width:anchor-size(width);max-width:calc(100vw - 16px);max-height:clamp(130px,50vh - 24px,460px);overflow:auto;overscroll-behavior:contain;margin-block:4px;padding:6px;border:1px solid #aac6df;border-radius:10px;background:white;box-shadow:0 6px 22px #14335233}
      .wqa-applications>select>option:not([hidden]){display:block;container-type:inline-size;box-sizing:border-box;padding:0;background:transparent;border-radius:9px;white-space:normal;cursor:pointer}
      .wqa-applications>select>option::checkmark{display:none}
      .wqa-applications>select>option:not([hidden])+option{margin-top:5px}
      .wqa-fluid-card{display:grid;grid-template-columns:1.2fr 1.8fr 1fr 1.1fr;gap:10px;align-items:center;padding:7px 10px;border:1px solid #87b9eb;border-radius:9px;background:#eff6fd;color:#203247;font:14px/1.35 system-ui;overflow-wrap:anywhere}
      .wqa-applications option:is(:hover,:focus-visible,:checked) .wqa-fluid-card{background:#dceeff;border-color:#0967b8;box-shadow:inset 0 0 0 1px #0967b8}
      .wqa-fluid-card strong span,.wqa-fluid-card small{display:block;color:#405d7b}
      .wqa-fluid-card small{font-size:10px;text-transform:uppercase;font-weight:700;margin-bottom:3px}
      .wqa-fluid-card>span{border-left:1px solid #ccd9ea;padding-left:10px}
      .wqa-fluid-card b{color:#0967b8;font-weight:700}
      .wqa-fluid-card>span:last-child{background:white;border:1px solid #dce8f5;border-radius:8px;padding:5px 8px}
      .wqa-fluid-card>span:last-child span{display:block}
      .wqa-fluid-card>span:last-child b{font-size:18px}
      @container(max-width:650px){.wqa-fluid-card{grid-template-columns:1fr 1fr;gap:6px}.wqa-fluid-card>span{border:0;padding:0}}
    }
    .wqa-picking .action .js-action-btn{font-size:0}
    .wqa-picking .action .js-action-btn::after{content:'Use this job';font-size:14px}
    .wqa-picking .blank-service-btn,.wqa-picking .canned-job-preview-icon,
    .wqa-picking .search-options-container button,.wqa-picking .nav-tabs li:not(:first-child){display:none!important}
  `;

  document.head.append(style);

  WT.track(new MutationObserver(WT.guard(schedule))).observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: [
      'class',
      'style',
      'aria-hidden',
      'aria-expanded',
      'src',
      'href',
      'data-src',
      'hidden',
      'data-bg-specs',
      'data-woodys-maintenance'
    ]
  });

  window.addEventListener('popstate', WT.guard(schedule));

  window.addEventListener('storage', WT.guard(event => {
    if (event.key === reviewKey()) {
      reviewed = read(localStorage, reviewKey());
      schedule();
    }
    if (event.key === storeKey) {
      mappings = WT.mapping('jobs',storeKey);
      schedule();
    }
  }));

  setInterval(WT.guard(watchRecommendations), 1500);
  render();
})();

},
sections:function(WT){


(() => {
  'use strict';

  const ID = 'sw-ro-expand-collapse-all';
  const STYLE_ID = `${ID}-style`;
  const headerSelector = '.job-header-section [data-action="toggle"][data-target]';
  const headerButtons = new Map();

  const pause = ms =>
    new Promise(resolve => setTimeout(WT.guard(resolve), ms));

  const isRO = () =>
    /^\/work_orders\/\d+(?:\/|$)/.test(location.pathname);

  let running = false;

  function targetFor(control) {
    const selector = control.getAttribute('data-target');

    if (!selector) return null;

    try {
      return document.querySelector(selector);
    } catch {
      return null;
    }
  }

  function depth(element) {
    let value = 0;

    for (
      let node = element;
      node;
      node = node.parentElement
    ) {
      value++;
    }

    return value;
  }

  function sections(includeDetails) {
    const result = [];
    const seen = new Set();

    const selectors = [
      '.service-header[data-action="toggle"][data-target]',
      headerSelector
    ];

    if (includeDetails) {
      selectors.push(
        '.service-section-header[data-action="toggle"][data-target]',
        '.inspection-wrapper [data-action="toggle"][data-target]'
      );
    }

    for (
      const control of document.querySelectorAll(
        selectors.join(',')
      )
    ) {
      if (
        control.closest(
          '.modal, [role="dialog"], .dropdown-menu'
        )
      ) {
        continue;
      }

      const target = targetFor(control);

      if (!target || seen.has(target)) continue;

      seen.add(target);

      result.push({
        control,
        depth: depth(control),

        // Check the section itself, even inside a collapsed job.
        open: () =>
          isOpen(target),

        toggle: () => (WT.active() && control.click())
      });
    }

    // Newer Shop-Ware Recommendations component.
    for (
      const host of document.querySelectorAll(
        'recommendations-component'
      )
    ) {
      const root = host.shadowRoot || host;

      for (
        const control of root.querySelectorAll(
          '.ant-collapse-header[aria-expanded]'
        )
      ) {
        if (
          control.getAttribute('aria-disabled') === 'true'
        ) {
          continue;
        }

        result.push({
          control,
          depth: depth(host) + depth(control),

          open: () =>
            control.getAttribute('aria-expanded') === 'true',

          toggle: () => (WT.active() && control.click())
        });
      }
    }

    // Include the custom RO Notes section when installed.
    for (
      const control of document.querySelectorAll(
        '.wrn-toggle[aria-controls][aria-expanded]'
      )
    ) {
      result.push({
        control,
        depth: depth(control),

        open: () =>
          control.getAttribute('aria-expanded') === 'true',

        toggle: () => (WT.active() && control.click())
      });
    }

    return result;
  }

  function isOpen(target) {
    return !target.hidden && getComputedStyle(target).display !== 'none';
  }

  function syncHeaderButtons() {
    const active = new Set();
    for (const control of document.querySelectorAll(headerSelector)) {
      if (control.closest('.modal, [role="dialog"], .dropdown-menu')) continue;
      const target = targetFor(control);
      if (!target || active.has(target)) continue;
      active.add(target);

      let button = headerButtons.get(target);
      if (!button) {
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'sw-ro-header-toggle';
        headerButtons.set(target, button);
      }

      // Keep the arrow outside the body it opens and outside native click targets.
      const card = target.parentElement;
      const headings = card.querySelectorAll('.job-header-item-heading-main');
      const heading = headings.length === 1 ? headings[0] : null;
      const anchor = heading?.closest('button, a, [data-action="toggle"], [role="button"]') || heading;
      if (anchor && card.contains(anchor) && anchor !== target &&
          !target.contains(anchor) && !anchor.contains(target)) {
        if (anchor.nextElementSibling !== button) anchor.after(button);
      } else if (target.previousElementSibling !== button) {
        target.before(button);
      }

      const refresh = () => {
        const open = isOpen(target);
        button.setAttribute('aria-expanded', String(open));
        button.title = `${open ? 'Collapse' : 'Expand'} ${heading?.textContent.trim() || 'section details'}`;
        button.setAttribute('aria-label', button.title);
      };
      if (target.id) button.setAttribute('aria-controls', target.id);
      else button.removeAttribute('aria-controls');
      button.disabled = running;
      button.onclick = WT.guard(event => {
        event.preventDefault();
        event.stopPropagation();
        if (running) return;
        (WT.active() && control.click());
        refresh();
      });
      refresh();
    }

    for (const [target, button] of headerButtons) {
      if (active.has(target)) continue;
      button.remove();
      headerButtons.delete(target);
    }
  }

  function report(panel, message) {
    panel.querySelector('[role="status"]').textContent =
      message;

    panel.title = message;
  }

  async function setAll(expanded, panel) {
    if (running || !isRO()) return;

    running = true;

    const route = location.pathname;
    const includeDetails =
      panel.querySelector('input').checked;

    const controls =
      panel.querySelectorAll('button, input');

    controls.forEach(control => {
      control.disabled = true;
    });

    report(
      panel,
      expanded ? 'Expanding sections…' : 'Collapsing sections…'
    );

    try {
      const attempts = new WeakMap();

      for (let pass = 0; pass < 3; pass++) {
        if (location.pathname !== route) return;

        const pending = sections(includeDetails)
          .filter(section => section.open() !== expanded)
          .sort((a, b) =>
            expanded
              ? a.depth - b.depth
              : b.depth - a.depth
          );

        if (!pending.length) break;

        for (const section of pending) {
          if (location.pathname !== route) return;

          const count =
            attempts.get(section.control) || 0;

          if (
            !section.control.isConnected ||
            count >= 2 ||
            section.open() === expanded
          ) {
            continue;
          }

          attempts.set(section.control, count + 1);

          section.toggle();

          await pause(30);
        }

        // Allow Shop-Ware animations to finish.
        await pause(500);
      }

      const current = sections(includeDetails);

      const remaining = current.filter(
        section => section.open() !== expanded
      ).length;

      if (!current.length) {
        report(panel, 'No RO sections found.');
      } else if (remaining) {
        report(
          panel,
          `${remaining} section(s) could not ${
            expanded ? 'expand' : 'collapse'
          }. Try again.`
        );
      } else {
        report(
          panel,
          `All ${
            expanded ? 'expanded' : 'collapsed'
          } (${current.length} sections).`
        );
      }
    } catch (error) {
      console.warn('[Shop-Ware RO sections]', error);

      report(
        panel,
        'Could not finish. Please try again.'
      );
    } finally {
      running = false;

      controls.forEach(control => {
        control.disabled = false;
      });
    }
  }

  function addStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement('style');
    style.id = STYLE_ID;

    style.textContent = `
      .sw-ro-header-toggle {
        display: inline-grid;
        place-items: center;
        width: 26px;
        height: 26px;
        margin: 0 4px;
        padding: 0;
        border: 0;
        background: transparent;
        color: #172b40;
        cursor: pointer;
        vertical-align: middle;
      }
      .sw-ro-header-toggle::before {
        content: '';
        width: 8px;
        height: 8px;
        border: solid currentColor;
        border-width: 0 2px 2px 0;
        transform: rotate(-45deg);
      }
      .sw-ro-header-toggle[aria-expanded="true"]::before {
        transform: rotate(45deg);
      }
      #${ID} {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        position: static;
        width: auto;
        height: 34px;
        margin: 0 8px;
        padding: 0;
        border: 0;
        border-radius: 0;
        background: transparent;
        box-shadow: none;
        vertical-align: middle;
        white-space: nowrap;
        box-sizing: border-box;
        color: #333;
        font: 12px/1.4 Arial, sans-serif;
      }

      #${ID} .sw-ro-section-button {
        display: inline-block;
        position: static;
        width: auto;
        height: 34px;
        margin: 0;
        padding: 6px 10px;
        border: 1px solid #b8c4ce;
        border-radius: 3px;
        background: #fff;
        color: #172b40;
        box-sizing: border-box;
        cursor: pointer;
        white-space: nowrap;
        font: bold 12px/20px Arial, sans-serif;
        text-shadow: none;
        box-shadow: none;
      }

      #${ID} .sw-ro-section-button:hover {
        background: #e0edf8;
        border-color: #7b9db9;
      }

      #${ID} .sw-ro-section-button:focus-visible {
        outline: 2px solid #3999c3;
        outline-offset: 2px;
      }

      #${ID} .sw-ro-section-button:disabled {
        opacity: .6;
        cursor: wait;
      }

      #${ID} .sw-ro-details {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 34px;
        margin: 0 0 0 2px;
        padding: 0;
        color: #333;
        white-space: nowrap;
        cursor: pointer;
        font: 12px/1.4 Arial, sans-serif;
      }

      #${ID} .sw-ro-details input {
        position: static;
        appearance: auto;
        opacity: 1;
        display: inline-block;
        width: 13px;
        height: 13px;
        margin: 0;
        padding: 0;
        vertical-align: middle;
        cursor: pointer;
      }

      #${ID} .sw-ro-status {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }

      @media print {
        #${ID}, .sw-ro-header-toggle {
          display: none !important;
        }
      }
    `;

    (document.head || document.documentElement)
      .appendChild(style);
  }

  function createPanel() {
    const panel = document.createElement('span');

    panel.id = ID;
    panel.setAttribute('role', 'group');
    panel.setAttribute(
      'aria-label',
      'Expand or collapse RO sections'
    );

    panel.innerHTML = `
      <button
        type="button"
        class="sw-ro-section-button"
        data-expand="false"
      >Collapse all</button>

      <button
        type="button"
        class="sw-ro-section-button"
        data-expand="true"
      >Expand all</button>

      <label
        class="sw-ro-details"
        title="Include nested Labor, Parts, Fees, Sublet, Inspections, and inspection findings."
      >
        <input
          type="checkbox"
          checked
          aria-label="Include nested job details"
        >
        Details
      </label>

      <span
        class="sw-ro-status"
        role="status"
        aria-live="polite"
      ></span>
    `;

    panel.querySelectorAll('button').forEach(button => {
      button.addEventListener('click', WT.guard(event => {
        event.preventDefault();
        event.stopPropagation();

        setAll(
          button.dataset.expand === 'true',
          panel
        );
      }));
    });

    return panel;
  }

  function mount() {
    let panel = document.getElementById(ID);

    if (!isRO()) {
      panel?.remove();
      for (const button of headerButtons.values()) button.remove();
      headerButtons.clear();
      return;
    }

    addStyles();
    syncHeaderButtons();

    // Shop-Ware's actual bottom action bar.
    const bar = document.querySelector('.bottom-btn-row');

    if (!bar) {
      panel?.remove();
      return;
    }

    if (!panel) {
      panel = createPanel();
    }

    // Place controls in the bar immediately before Share / Close RO.
    const rightButtons =
      bar.querySelector('.bottom-row-right');

    if (rightButtons?.parentElement === bar) {
      if (
        panel.parentElement !== bar ||
        panel.nextElementSibling !== rightButtons
      ) {
        bar.insertBefore(panel, rightButtons);
      }
    } else if (panel.parentElement !== bar) {
      bar.appendChild(panel);
    }
  }

  mount();

  // Reattach when Shop-Ware rebuilds its bottom bar.
  setInterval(WT.guard(mount), 1000);
})();

},
follow:function(WT){


(() => {
  'use strict';

  const person = typeof WT !== 'undefined' && WT.person;
  const KEY = person ? 'woodys.tech.v1.'+WT.shopPath+'.'+person : 'woodys.frontdesk.v1';
  const POSITION_KEY = 'woodys.frontdesk.buttonPosition';
  const MIN = 60000;
  const read = () => GM_getValue(KEY, { items: [], desktop: false });
  let sharing = null;
  const stamp = time => new Date(time).toLocaleString([], {
    month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit'
  });
  const localInput = time => {
    const d = new Date(time);
    const pad = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate()) +
      'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  };
  const safeLink = link => {
    try { return new URL(link).origin === location.origin && !!link; }
    catch { return false; }
  };
  function record(link) {
    if (!safeLink(link)) return null;
    const url = new URL(link);
    const match = /(?:^|[/#])((?:work|repair)[-_]?orders?|estimates?|customers?)\/([\w-]+)(?=[/?#]|$)/i.exec(url.hash) ||
      /^.*?\/((?:work|repair)[-_]?orders?|estimates?|customers?)\/([\w-]+)(?=\/|$)/i.exec(url.pathname);
    if (!match || !/^\d+$/.test(match[2])) return null;
    const kind = /^customer/i.test(match[1]) ? 'Customer' : /^estimate/i.test(match[1]) ? 'Estimate' : 'Repair order';
    return { kind, id: match[2], key: kind + '/' + match[2] };
  }
  function recordLabel(link) {
    const r = record(link);
    return r ? r.kind + ' ' + r.id : 'Shop-Ware page';
  }
  function captureLabel(link) {
    const r = record(link);
    if (!r) return recordLabel(link);
    const parts = document.title.split('|').map(part => part.trim());
    if (r.kind === 'Customer' && parts.length > 1 && parts[0] && !/shop-ware/i.test(parts[0])) return parts[0];
    if (r.kind === 'Repair order' && /^RO\s*#\s*\d+$/i.test(parts[1]) && parts[0]) return parts[1] + ' · ' + parts[0];
    const heading = orderHeading()?.textContent || '';
    const number = r.kind === 'Repair order' && (heading + ' ' + document.title).match(/\b(?:RO|(?:repair|work) order)\s*#\s*([\w-]+)/i);
    return number ? 'RO #' + number[1] : recordLabel(link);
  }
  function parsePhone(value, label = '') {
    const display = value.trim();
    const match = display.match(/^(\+?[\d ().-]+?)(?:\s*(?:;ext=|ext\.?\s*|x)(\d+))?$/i);
    if (!match) return null;
    const digits = match[1].replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) return null;
    const dial = (display.startsWith('+') ? '+' : '') + digits + (match[2] ? ';ext=' + match[2] : '');
    return { dial, display, label };
  }
  function profileInfo(doc) {
    const phones = [];
    let email = '';
    for (const row of doc.querySelectorAll('.customer-profile-basic-info .customer-profile-attr-row')) {
      const label = row.querySelector('.attr-name-medium')?.textContent.trim() || '';
      const value = row.children[1]?.textContent.trim() || '';
      if (/email address/i.test(label) && /^[^\s@]+@[^\s@]+$/.test(value)) email = value;
      for (const entry of row.querySelectorAll('.phone-dsp p')) {
        const number = [...entry.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
        const phone = parsePhone(number, entry.querySelector('i')?.textContent.trim() || '');
        if (phone) {
          phone.preferred = entry.dataset.specPreferred === 'true' || !!entry.querySelector('.preferred-tag');
          phones.push(phone);
        }
      }
    }
    return { phones, email };
  }
  function captureContact(link, doc = document) {
    const attached = record(link);
    if (!attached || (doc === document && attached.key !== record(location.href)?.key)) return null;
    const customerPage = attached.kind === 'Customer';
    const title = doc.title.split('|').map(s => s.trim());
    const titleName = title.length > 1 && (customerPage || /^RO\s*#\s*\d+$/i.test(title[1])) &&
      !/shop-ware/i.test(title[0]) ? title[0] : '';
    const region = '[itemtype$="/Person"], .js-workorder-customer, .js-customer-box, [data-customer-id], [data-customer-details], .customer-info, .customer-details, .js-customer-info, .js-customer-details, .customer-contact, .js-customer-contact';
    const visible = element => (!doc.defaultView || element.getClientRects().length) && !element.closest('nav,footer,[role="navigation"],[hidden]');
    const candidates = [...doc.querySelectorAll('a[href]')].filter(a =>
      visible(a) && record(a.href)?.kind === 'Customer');
    const matches = candidates.filter(a => a.closest(region) || (titleName && a.textContent.trim().toLowerCase() === titleName.toLowerCase()));
    const customer = customerPage ? link : new Set(matches.map(a => record(a.href).key)).size === 1 ? matches[0].href : '';
    const anchor = matches.find(a => record(a.href)?.key === record(customer)?.key);
    const sections = [...doc.querySelectorAll(region)].filter(visible).filter(s =>
      (!s.dataset.customerId || !customer || s.dataset.customerId === record(customer)?.id) &&
      !candidates.some(a => s.contains(a) && record(a.href)?.key !== record(customer)?.key));
    let section = sections.find(s => anchor && s.contains(anchor)) || (sections.length === 1 ? sections[0] : null);
    if (!section && anchor && !customerPage) {
      section = anchor.closest('section,article,dl,li,.panel,.card') || anchor.parentElement;
      if (section?.matches('main,body,html') || candidates.some(a => section?.contains(a) && record(a.href)?.key !== record(customer)?.key)) section = null;
    }
    if (!section && customerPage) {
      const main = doc.querySelector('main,[role="main"]');
      if (!candidates.some(a => main?.contains(a) && record(a.href)?.key !== attached.key)) section = main;
    }
    const profile = customerPage ? profileInfo(doc) : { phones: [], email: '' };
    const phones = profile.phones;
    function addPhone(value, label) {
      const phone = parsePhone(value, label);
      if (phone && !phones.some(p => p.dial === phone.dial)) phones.push(phone);
    }
    if (section) {
      for (const a of section.querySelectorAll('a[href^="tel:" i]')) {
        if (!visible(a)) continue;
        const value = a.getAttribute('href').slice(4);
        const label = (a.getAttribute('aria-label') || a.previousSibling?.textContent?.trim() || a.parentElement.innerText || '').match(/\b(mobile|cell|home|work|office|primary|main)\b/i)?.[0] || '';
        const shown = a.textContent.trim();
        const matchesDial = /^[+\d ().-]+$/.test(shown) && shown.replace(/\D/g, '') === value.replace(/\D/g, '');
        addPhone(matchesDial ? shown : value, label);
      }
      const content = section.cloneNode(true);
      for (const unrelated of content.querySelectorAll('nav,footer,[role="navigation"],[hidden],script,style')) unrelated.remove();
      const lines = section.querySelector('nav,footer,[role="navigation"],[hidden],script,style') ? content.textContent : section.innerText;
      for (const m of lines.matchAll(/\b(mobile|cell|home|work|office|primary|phone|telephone)\s*(?:phone|number)?\s*[:#-]?\s*((?:\+?1[ .-]?)?\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}(?:\s*(?:ext\.?|x)\s*\d+)?)/gi)) addPhone(m[2], m[1]);
    }
    const mail = section && [...section.querySelectorAll('a[href^="mailto:" i]')].find(visible);
    const sectionId = section?.dataset.customerId;
    const nameNode = section?.querySelector('[itemprop="name"],.customer-name,.js-customer-name') ||
      (customerPage && doc.querySelector('.customer-profile-name'));
    return { name: titleName || anchor?.textContent.trim() || nameNode?.textContent?.trim() || '',
      url: customer || (/^\d+$/.test(sectionId) ? location.origin + '/customers/' + sectionId : ''), phones,
      email: profile.email || mail?.getAttribute('href').slice(7).split('?')[0] || '' };
  }
  function orderHeading() {
    return [...document.querySelectorAll('h1,h2,h3,h4,h5,h6,[role="heading"]')].find(
      h => /\b(?:RO|(?:repair|work) order)\s*#\s*\d+/i.test(h.textContent) && h.getClientRects().length
    );
  }
  const clockTime = time => new Date(time).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  function timing(due, now) {
    const minutes = Math.ceil(Math.abs(due - now) / MIN);
    if (minutes < 1) return 'Due now';
    if (minutes < 60) return due < now ? minutes + ' min overdue' : 'In ' + minutes + ' min';
    if (due < now) return (minutes < 1440 ? Math.floor(minutes / 60) + ' hr' : Math.floor(minutes / 1440) + ' d') + ' overdue';
    if (new Date(due).toDateString() === new Date(now).toDateString()) return 'Today';
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return new Date(due).toDateString() === tomorrow.toDateString() ? 'Tomorrow' :
      new Date(due).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
  }
  // Serialize both advisor edits and reminder claims across tabs on this origin.
  const change = fn => navigator.locks.request(KEY, () => {
    const state = read();
    const before = sharing && structuredClone(state);
    if (fn(state)) {
      sharing?.track(state,before);
      (WT.active() && GM_setValue(KEY, state));
    }
  });

  const host = document.createElement('div');
  host.id=person?'woodys-tech-follow':'woodys-follow';
  if(person&&WT.besideOffice)host.setAttribute('data-beside-office','');
  document.documentElement.append(host);
  const root = host.attachShadow({ mode: 'open' });
  const paths = {
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 10h18"/>',
    search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    trash: '<path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 9v9m4-9v9"/>',
    plus: '<path d="M12 3v18M3 12h18"/>', check: '<path d="m3 12 6 6L21 5"/>',
    close: '<path d="m4 4 16 16M20 4 4 20"/>', chevron: '<path d="m5 15 7-7 7 7"/>'
  };
  function icon(name) {
    const shape = name === 'checkedCalendar' ? paths.calendar + '<path d="m8 15 3 3 5-6"/>' : paths[name];
    return '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + shape + '</svg>';
  }
  root.innerHTML = `
    <style>
      :host{all:initial;position:fixed;right:16px;bottom:min(72px,10vh);z-index:2147483647;font:14px/1.45 system-ui,sans-serif;color:#172e36;color-scheme:light;max-width:calc(100vw - 24px);max-height:86vh;overflow:auto}
      :host([data-vendor-page][data-position="auto"]),:host([data-position^="top-"]){top:8px;bottom:auto;display:flex;flex-direction:column}
      :host([data-vendor-page][data-position="auto"]) #dock,:host([data-position^="top-"]) #dock{order:-1}
      :host([data-position$="-left"]){left:16px;right:auto}
      :host([data-position$="-left"]) #dock{margin-left:0;margin-right:auto}
      :host([data-beside-office][data-position="auto"]){left:16px;right:auto;top:auto;bottom:min(72px,10vh)}
      :host([data-beside-office][data-position="auto"]) #dock{order:0;margin-left:0;margin-right:auto}
      :host([data-beside-office]) #dock:not(:has(.late)){background:#34495d}
      @media(max-width:720px){:host([data-beside-office][data-position="auto"]){bottom:calc(min(72px,10vh) + 66px);max-height:calc(88vh - 66px)}}
      :host([data-position="custom"]){left:clamp(8px,var(--dock-x),calc(100vw - min(620px,100vw - 32px) - 8px));right:auto;top:var(--popup-top);bottom:var(--popup-bottom);max-height:var(--popup-room)}
      :host([data-position="custom"]) #dock{position:fixed;left:var(--dock-x);top:var(--dock-y);max-width:calc(100vw - 16px)}
      *{box-sizing:border-box} [hidden]{display:none!important}
      button,input,textarea{font:inherit;color:inherit}button{cursor:pointer;background:#fff;border:1px solid #a7b8bb;border-radius:6px;padding:6px 10px}
      button:hover{background:#edf4f3}button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #2676a4;outline-offset:2px}
      .main,#launch{background:#105854;color:white;border-color:#105854;font-weight:650}
      #dock{width:fit-content;margin-left:auto;border-radius:24px;background:#105854;color:white}
      #dock:has(.late){background:#923415}
      #dock button{background:transparent;color:inherit;border:0;font-weight:650;min-height:40px}
      #dock button:hover{background:#ffffff20}#dock button:focus-visible{outline-offset:-4px}
      #dock #add{border-radius:24px 0 0 24px;border-right:1px solid #ffffff80;font-size:23px;line-height:1;padding:6px 13px}
      #dock #launch{border-radius:0 24px 24px 0;padding:8px 16px}
      #dock:has(#friends) #launch{border-radius:0;padding-right:12px}
      #dock #friends{border-radius:0 24px 24px 0;border-left:1px solid #ffffff70;display:flex;gap:6px;align-items:center;padding:8px 14px 8px 10px}
      #friends b{background:#fff;color:#923415;font-size:12px;border-radius:16px;padding:1px 6px}
      @media(max-width:360px){#dock #friends span{display:none}}
      #launch::after{content:'';display:inline-block;width:7px;height:7px;margin:0 1px 3px 10px;border:solid currentColor;border-width:2px 2px 0 0;transform:rotate(-45deg)}
      #launch[aria-expanded=true]::after{transform:rotate(135deg)}
      aside,#notice,#error{width:min(400px,calc(100vw - 28px));background:white;border:1px solid #acbcbe;border-radius:10px;padding:15px;box-shadow:0 5px 25px #102e3830;margin-bottom:8px}
      aside{max-height:65vh;overflow:auto} #notice{max-height:38vh;overflow:auto;background:#fff4d7;border-color:#b7872c}#error{background:#fff0e8}
      .row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.head{justify-content:space-between}h2,h3,p{margin:0}h2{font-size:19px}h3{font-size:14px;margin-top:14px}
      article{border-top:1px solid #d8e2e3;padding:9px 0}strong,p,a{overflow-wrap:anywhere}article p,#preview{color:#48616a}
      .row + .row,article .row,#notice .row{margin-top:6px}a{color:#00676a}label.field{display:block;font-weight:600;margin:10px 0 4px}
      textarea,input[type=datetime-local]{width:100%;padding:7px;border:1px solid #a7b8bb;border-radius:5px;background:white}textarea{resize:vertical}
      form p{margin:6px 0}#tools{margin:10px 0}footer{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;border-top:1px solid #d8e2e3;padding-top:10px}
      #desktop{accent-color:#105854}#new,#close{border:0;color:#105854;font-weight:650}#close{font-size:23px;line-height:1}
      #tools{gap:0}#upcoming{border-radius:6px 0 0 6px}#history{border-radius:0 6px 6px 0;margin-left:-1px}#all{margin-left:auto}
      #tools [aria-pressed=true]{background:#deefed;color:#123d3e;font-weight:650}
      #list>p:only-child{display:grid;justify-items:center;align-content:center;gap:8px;min-height:140px;color:#48616a}
      #list>p:only-child::before{content:'✓';display:grid;place-items:center;width:30px;height:27px;border:2px solid #879ba1;border-top-width:5px;border-radius:5px;color:#768e95}
      #dock{display:flex;align-items:center;justify-content:flex-end;gap:0;touch-action:none;user-select:none}#dock>*{min-width:0}
      #dock[data-dragging] button{cursor:grabbing}
      article{padding:12px 0}article strong{display:block;margin:3px 0;font-size:15px}article .late{color:#943e22}
      #undo{background:#e8f4ef;padding:7px 10px;border:1px solid #adc8be;border-radius:8px;margin-bottom:6px}
      select{font:inherit;padding:6px}details{margin:6px 0}summary{cursor:pointer}
      #panel{width:min(620px,calc(100vw - 32px))}
      #panel:has(#queue:not([hidden])){display:flex;flex-direction:column}
      #queue{display:flex;flex-direction:column;min-height:0}
      #list{overflow:auto;min-height:56px}
      #query input,#query select{background:white;border:1px solid #acbcbe;border-radius:6px;padding:7px}
      #query input{flex:1 1 160px;min-width:0}
      #total{margin:8px 0;color:#48616a;font-size:13px}
      #sharing{margin:6px 0;color:#105854;font-size:13px;max-height:25vh;overflow:auto;flex-shrink:0}
      #sharing button{padding:3px 7px;font-size:12px}
      #sharing .attention,.syncIssue{color:#923415;font-weight:600}
      #shareReview{max-height:19vh;overflow:auto;padding:6px 10px;background:#eff6f5;border-radius:7px}
      #shareReview label{display:block;padding:4px 0;overflow-wrap:anywhere}
      .claimed{color:#105854;font-weight:650;background:#e4eeed;border-radius:5px;padding:3px 7px}
      .badge{display:inline-block;border-radius:12px;background:#105854;color:#fff;font-size:12px;min-width:20px;padding:1px 5px}.badge:empty{display:none}
      #list h3{background:#e4eeed;padding:6px 10px;border-radius:6px;margin:8px 0 4px}
      #list article{border:1px solid #dae3e4;border-radius:7px;padding:9px 12px;margin-bottom:4px}
      #dock #add{align-self:stretch;display:grid;place-items:center;width:44px;padding:0}
      #add::before,#add::after{content:'';grid-area:1/1;width:14px;height:2px;background:currentColor;border-radius:1px}
      #add::after{transform:rotate(90deg)}
      #contactFields{margin:10px 0;padding:8px 12px;min-width:0;border:1px solid #acbcbe;border-radius:6px}
      #contactFields input{max-width:100%;padding:5px;border:1px solid #acbcbe;border-radius:4px}
      #contactFields label{min-width:0}#lookup{width:100%}
      #phones .row,#addPhone{margin-top:6px}#results{max-height:140px;overflow:auto}
      #results button{display:block;width:100%;text-align:left}#profile button{margin-left:8px}
      .glyph,.createHead,#contactToggle,.requiredMark,.preferredCaption{display:none}
      #createDialog{font:clamp(14px,min(1.79vw,1.43vh),20px)/1.3 "Segoe UI",system-ui,sans-serif;color:#0b1425;
        width:min(49.4em,calc(100vw - 2rem));max-width:none;max-height:none;margin:auto;padding:0;overflow:hidden;
        background:#fff;border:1px solid #dce1e9;border-radius:1.05em;box-shadow:0 1.3em 3em #0f172a45}
      #createDialog::backdrop{background:rgba(38,53,76,.42);backdrop-filter:blur(3px)}
      #createDialog #form{display:flex;flex-direction:column;margin:0;max-height:calc(100dvh - 2rem)}
      @media(min-height:960px){#createDialog{top:min(3.2vh,max(0px,calc(100dvh - 65em)))}}
      #createDialog .glyph{display:inline-block;width:1.2em;height:1.2em;flex:none;vertical-align:middle}
      #createDialog .createHead{display:flex;align-items:flex-start;gap:1em;padding:1.5em 1.4em 1.95em}
      #createDialog .createHead h2{font-size:1.95em;letter-spacing:-.035em;line-height:1.15}
      #createDialog .createHead p{margin:.2em 0 0;color:#525e70}
      .calendarTile{display:grid;place-items:center;width:3.25em;height:3.2em;margin:.15em 0 0 .1em;flex:none;border-radius:.65em;background:#d4f3e9;color:#00694f}
      #createDialog .calendarTile svg{width:1.75em;height:1.75em}
      #createDialog button{display:inline-flex;align-items:center;justify-content:center;gap:.58em;padding:.46em 1.05em;line-height:1.25;border:1px solid #a7b1c1;border-radius:.52em;background:linear-gradient(#fff,#f1f3f6)}
      #createDialog button:hover{background:#e9edf2}
      #createDialog #dismiss{margin-left:auto;border:0;background:transparent;padding:.1em .22em}
      #dismiss .glyph{font-size:1.16em}
      #createDialog .formBody{overflow:auto;overscroll-behavior:contain;padding:0 1.35em 1.55em;min-height:0}
      #createDialog #formTitle,#createDialog legend,#createDialog :is(#profile,#preview,#lookupStatus):empty{display:none}
      #createDialog :is(#taskFields,#contactFields,.scheduleBox){border:1px solid #c8d1df;border-radius:.72em;background:#fafbfd;min-width:0;margin:0;overflow:hidden}
      #createDialog #taskFields{padding:1em 1.05em 1em}
      #createDialog label.field{margin:0 0 .55em;font-weight:700}
      #createDialog #taskFields label,#createDialog .scheduleBox label{font-size:1.2em;letter-spacing:-.025em}
      #createDialog .requiredMark{display:inline;color:#db342c}
      #createDialog :is(textarea,input:not([type=checkbox],[type=radio])),#createDialog #contactFields input:not([type=radio]){
        display:block;width:100%;min-width:0;background:#fff;border:1px solid #9ca8ba;border-radius:.5em;color:#101827;font:inherit;padding:.45em .9em}
      #createDialog :is(textarea,input)::placeholder{color:#737e90;opacity:1}
      #createDialog input:focus-visible,#createDialog textarea:focus{outline:2px solid #0876fb;outline-offset:-1px}
      #createDialog #task{height:6.2em;min-height:4em}
      #createDialog #contactFields{margin:1.3em 0;padding:0}
      #createDialog .scheduleBox label{width:100%;border:0;border-radius:0;display:flex;align-items:center;justify-content:flex-start;gap:.8em;background:#edf0f5;padding:.73em 1.1em}
      #createDialog #contactFields{border:none;background:transparent;overflow:visible}
      #createDialog #contactToggle{padding:.45em .8em;gap:.4em;color:#105854;border-color:#adc9c1;background:#f0f7f4;font-weight:600}
      #createDialog #contactToggle:hover{background:#e2f0ea}
      #contactToggle[aria-expanded=false] svg:last-child{transform:rotate(180deg)}
      #createDialog #contactBody{display:grid;margin-top:.55em;padding:.9em 1.3em 1.1em;border:1px solid #c8d1df;border-radius:.72em;background:#fafbfd}
      #createDialog #contactBody label{font-weight:650}
      #createDialog label[for=lookup]{display:none}
      #createDialog .lookupBox{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.55em}
      #createDialog .customerSearch{position:relative}
      #contactSummary{display:none}
      #createDialog #contactSummary{display:flex;align-items:center;justify-content:space-between;gap:.65em;margin:.5em 0 0;color:#214c42}
      #createDialog #clearContact{flex:none;font-size:.92em}
      #createDialog .customerSearch > svg{position:absolute;left:.9em;top:50%;transform:translateY(-50%);pointer-events:none}
      #createDialog #contactFields #lookup{padding:0 .7em 0 2.9em;height:2.65em}
      @media(max-width:480px){
        #createDialog .lookupBox{grid-template-columns:1fr;gap:.3em}
        #createDialog #contactToggle{justify-self:start}
      }
      #createDialog .identity{display:grid;grid-template-columns:1fr 1.07fr;gap:1.3em}
      #createDialog #contactFields .row input:not([type=radio]){font-weight:400;margin-top:.25em;height:2.35em}
      #createDialog #phones{grid-column:1;grid-row:phones}
      #createDialog #contactBody{grid-template-rows:auto auto [phones] auto}
      #createDialog #phones .row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.04fr) 7.8em;align-items:start;gap:1em 1.1em;margin-top:.8em}
      #createDialog #phones label:has([type=radio]){display:grid;grid-template-columns:auto 1fr;column-gap:.45em;align-items:center}
      #createDialog #phones label:has([type=radio])::before{content:'Preferred';grid-column:1/-1}
      #createDialog #phones input[type=radio]{width:1.25em;height:1.25em;margin:.6em 0}
      #createDialog .preferredCaption{display:inline;font-weight:400;padding-right:.85em}
      #createDialog #phones button{grid-column:1/-1;justify-self:start;width:7.55em}
      #createDialog #addPhone{grid-row:phones;grid-column:1;align-self:end;justify-self:start;margin:0 0 0 8.45em}
      #createDialog #phones:empty + #addPhone{margin:.85em 0 0}
      #createDialog .scheduleBox{padding-bottom:1.05em}
      #createDialog .scheduleBox label{padding:.53em 1.1em;margin-bottom:.55em}
      #createDialog #when{width:calc(100% - 2.6em);height:2.7em;margin:0 1.3em}
      #createDialog #presets{margin:.9em 1.3em 0;gap:.7em}
      #createDialog #preview{margin:.55em 1.3em 0}
      #createDialog #attachField{margin:1.3em .75em 0}
      #attachField label{cursor:pointer}
      #createDialog #attachField label{display:flex;align-items:center;gap:.75em}
      #createDialog #attach{width:1.25em;height:1.25em;margin:0;accent-color:#0876fb}
      #createDialog .formActions{border-top:1px solid #cbd2dc;padding:1.2em 1.25em 1.3em;justify-content:flex-end;gap:.75em}
      #createDialog .formActions button{padding:.73em 1.5em;font-weight:650;background:white}
      #createDialog #save{order:2;background:#006653;border-color:#006653;color:white}
      #createDialog #save:hover{background:#005344}
      #modalError{color:#812b1a;background:#fff0e8;padding:.7em;border-radius:.5em}
      @media(max-width:560px){
        #createDialog{width:calc(100vw - 16px)}
        #createDialog #form{max-height:calc(100dvh - 16px)}
        #createDialog .createHead{padding:1em;gap:.65em}
        #createDialog .formBody{padding:0 .8em 1em}
        #createDialog #contactBody{padding:.75em}
        #createDialog .identity{grid-template-columns:1fr;gap:.55em}
        #createDialog #phones .row{grid-template-columns:1fr 1fr;gap:.5em}
        #createDialog #phones label:has([type=radio]){grid-column:1/-1;justify-self:start}
        #createDialog .formActions{padding:.8em}
      }
      @media(max-width:350px){#createDialog #addPhone{grid-row:auto;margin:.5em 0 0}}
      :host([data-today]){position:static!important;inset:auto!important;width:100%;max-width:none!important;max-height:none!important;display:block!important;background:white;overflow:visible;z-index:auto}
      :host([data-today]) #panel{width:min(1240px,100%);max-height:none;margin:0 auto;padding:clamp(14px,3vw,36px);border:0;border-radius:0;box-shadow:none}
      :host([data-today]) #dock,:host([data-today]) #tools,:host([data-today]) #query{display:none}
      :host([data-today]) #queue{display:block} :host([data-today]) #undo{position:sticky;top:0;margin:auto;z-index:1}
      #dashboard section{padding:16px 0;border-bottom:1px solid #cedbd8}
      #dashboard h3{font-size:18px;margin:0 0 8px}#hoursRange{font-size:27px;color:#105854}
      .loadTrack{display:flex;height:18px;background:#e3e9e8;border-radius:8px;overflow:hidden;margin:8px 0}
      .loadTrack i:nth-child(1){background:#075447}.loadTrack i:nth-child(2){background:#49a594}.loadTrack i:nth-child(3){background:repeating-linear-gradient(135deg,#daebe6 0 6px,#b9d8d0 6px 10px)}
      .goalGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:9px}
      .goalGrid article{border:1px solid #cedbd8;border-radius:8px;padding:10px}.goalGrid strong{display:block;font-size:19px}
      .goalGrid progress{width:100%;height:8px;accent-color:#117868}.goalGrid .miss{color:#964221}
      #dashboard table{border-collapse:collapse;margin:6px 0;width:100%}#dashboard td,#dashboard th{text-align:left;padding:4px}
      #openTickets{overflow-x:auto}#openTickets tbody tr{border-top:1px solid #d8e2e3}
      #openTickets :is(th,td):last-child{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
      #deadlines article{display:flex;align-items:center;gap:8px;flex-wrap:wrap}#deadlines strong{margin-left:auto}
      #dashboard section[aria-busy=true] > :not(h3):not(.refreshNote){opacity:.65}
      .refreshNote{font-size:12px;color:#48616a;margin-top:6px}
      #dashboard section[aria-busy=true] #goals article,#incomingCard[aria-busy=true] > strong{opacity:.65}
      #dashboard [aria-busy=true] > .refreshNote::after{content:'…'}
      @media(prefers-reduced-motion:no-preference){[aria-busy=true] > .refreshNote::after{animation:dots 1.4s ease-in-out infinite}@keyframes dots{50%{opacity:.25}}}
    </style>
    <div id="error" role="alert" hidden></div>
    <div id="notice" role="status" hidden></div>
    <div id="undo" role="status" hidden></div>
    <aside id="panel" aria-label="Follow-ups" hidden>
      <div class="row head"><h2 id="panelTitle">Follow-ups</h2><div><button id="today">Today dashboard</button> <button id="close" aria-label="Close follow-ups">×</button></div></div>
      <div id="queue">
        <div id="dashboard" hidden>
          <div class="row head"><span id="dashStatus" role="status"></span><button id="dashRefresh">Refresh dashboard</button></div>
          <section><h3>Labor hours</h3><strong id="hoursRange"></strong><div id="loadBar" class="loadTrack" aria-hidden="true"><i></i><i></i><i></i></div><p id="loadLabel"></p></section>
          <section><h3>Goals</h3><details id="goalSettings"><summary>Edit goals</summary><form id="goalForm"><div id="goalFields" class="row"></div><button type="submit">Save goals</button> <span id="goalMessage" role="status"></span></form></details><div class="goalGrid" style="opacity:1"><article id="incomingCard"><span>Still coming in today</span><strong id="incomingHours">—</strong><small>Scheduled labor on appointments awaiting check-in</small></article><div style="display:contents" id="goals"></div></div><details><summary>Daily results this week</summary><div id="days"></div></details></section>
          <section><h3>Open repair orders</h3><div id="openTickets"></div></section>
          <section><h3 id="deadlineTitle">RO deadlines</h3><div id="deadlines"></div></section>
          <section class="row head"><h3 id="callbackTitle">Follow-ups</h3><button id="dashNew">New follow-up</button></section>
        </div>
        <div id="sharing" hidden>
          <div class="row head"><span id="shareStatus" role="status"></span><button id="syncNow">Sync now</button></div>
          <details id="shareReview" hidden><summary></summary><div id="shareChoices"></div>
            <button id="shareSelected" class="main">Share selected</button> <button id="keepLocal">Keep all local</button>
          </details>
          <div id="conflicts"></div>
        </div>
        <div id="tools" class="row"><button id="upcoming">Upcoming <span class="badge" id="openCount"></span></button><button id="history">Completed <span class="badge" id="doneCount"></span></button><button id="all" hidden>All orders</button></div>
        <strong id="scope" hidden></strong>
        <div class="row" id="query">
          <input type="search" id="search" aria-label="Search follow-ups" placeholder="Search follow-ups…">
          <select id="filter" aria-label="Filter follow-ups"><option value="">Filter: All</option><option value="order">Repair orders</option><option value="unlinked">Unlinked</option><option value="attempt">With call attempts</option></select>
          <select id="sort" aria-label="Sort follow-ups"><option value="default"></option><option value="reverse"></option></select>
        </div>
        <p id="total" role="status"></p>
        <div id="list"></div>
        <footer><label id="desktopLabel"><input type="checkbox" id="desktop"> Desktop notifications</label>
          <label>Button position <select id="buttonPosition"><option value="auto">Automatic</option><option value="custom" disabled>Custom (dragged)</option><option value="top-left">Top left</option><option value="top-right">Top right</option><option value="bottom-left">Bottom left</option><option value="bottom-right">Bottom right</option></select></label>
          <button id="new">+ New follow-up</button></footer>
      </div>
      <form id="form" hidden>
        <div class="createHead"><span class="calendarTile">${icon('checkedCalendar')}</span><div><h2 id="addTitle">Add follow-up</h2><p>Create a follow-up task to keep work moving forward.</p></div><button type="button" id="dismiss" aria-label="Close add follow-up">${icon('close')}</button></div>
        <div class="formBody"><p id="modalError" role="alert" hidden></p>
        <h3 id="formTitle"></h3>
        <fieldset id="audience" hidden><legend>Who is this reminder for?</legend>
          <label><input type="radio" name="audience" id="mine" checked> Just me</label>
          <label><input type="radio" name="audience" id="shopWide"> Everyone in the shop · Technicians only</label></fieldset>
        <div id="taskFields"><label class="field" for="task">What needs doing?<span class="requiredMark" aria-hidden="true"> *</span></label><textarea id="task" rows="2" maxlength="500" required></textarea></div>
        <fieldset id="contactFields"><legend>Customer or contact (optional)</legend>
          <label class="field" for="lookup">Find a Shop-Ware customer</label>
          <div class="lookupBox"><div class="customerSearch">${icon('search')}<input id="lookup" type="search" aria-label="Find a Shop-Ware customer by name or phone" placeholder="Search customers by name or phone" autocomplete="off"></div>
          <button id="contactToggle" type="button" aria-expanded="false" aria-controls="contactBody"><span id="detailsLabel">Add contact details</span>${icon('chevron')}</button></div>
          <div id="lookupStatus" role="status"></div><div id="results"></div>
          <div id="contactSummary" hidden><strong id="selectedName"></strong><button id="clearContact" type="button" title="Clear contact and uncheck the current page attachment">Clear contact</button></div>
          <div id="contactBody"><p id="profile"></p>
          <div class="row identity"><label>Contact name <input id="contactName"></label>
          <label>Email <input id="contactEmail" type="email"></label></div>
          <div id="phones"></div><button type="button" id="addPhone">${icon('plus')}Add another phone</button></div>
        </fieldset>
        <div id="attemptFields" hidden>
          <label class="field" for="outcome">Call outcome</label><select id="outcome"><option>Left voicemail</option><option>No answer</option><option>Spoke with customer</option><option>Other</option></select>
          <label class="field" for="memo">Attempt note (optional)</label><textarea id="memo" rows="2" maxlength="1000"></textarea>
          <label id="reviewLabel"><input id="review" type="checkbox"> Review in RO Notes after saving</label>
        </div>
        <div class="scheduleBox"><label class="field" for="when">${icon('calendar')}<span id="whenLabel">When?</span></label><input type="datetime-local" id="when" required>
        <div class="row" id="presets"></div>
        <p id="preview"></p></div>
        <p id="attachField"><label><input type="checkbox" id="attach"> <span id="linkLabel"></span></label></p>
        </div><div class="row formActions"><button class="main" id="save">${icon('check')}<span id="saveLabel">Save follow-up</span></button><button type="button" id="cancel">Cancel</button></div>
      </form>
    </aside>
    <dialog id="createDialog" aria-labelledby="addTitle"></dialog>
    <div id="dock" role="group" aria-label="Follow-up actions"><button id="add" aria-label="Schedule follow-up" title="Schedule follow-up"></button><button id="launch" aria-controls="panel" aria-expanded="false">Follow-ups</button></div>`;
  const el = id => root.getElementById(id);
  const positionSelect = el('buttonPosition');
  const dock = el('dock');
  const queueName=person?'Tech follow-ups':'Follow-ups';
  if(person){
    el('panelTitle').textContent=queueName;
    el('panel').setAttribute('aria-label',queueName);
    el('add').setAttribute('aria-label','Schedule technician follow-up');
  }
  if(typeof WT!=='undefined'&&WT.setFollowDock){
    WT.setFollowDock(dock);
    WT.onStop('follow',()=>WT.setFollowDock(null));
  }
  dock.title = 'Drag to move the follow-up buttons';
  el('add').title = 'Schedule follow-up · Drag to move';
  let customPosition = null;
  function layoutCustomPosition() {
    if (!customPosition) return;
    const { width, height } = dock.getBoundingClientRect();
    const x = Math.max(8, Math.min(customPosition.x, innerWidth - width - 8));
    const y = Math.max(8, Math.min(customPosition.y, innerHeight - height - 8));
    const above = y - 8;
    const below = innerHeight - y - height - 8;
    host.style.setProperty('--dock-x', x + 'px');
    host.style.setProperty('--dock-y', y + 'px');
    host.style.setProperty('--popup-top', below >= above ? (y + height + 4) + 'px' : 'auto');
    host.style.setProperty('--popup-bottom', above > below ? (innerHeight - y + 4) + 'px' : 'auto');
    host.style.setProperty('--popup-room', Math.max(0, Math.max(above, below) - 4) + 'px');
  }
  function applyPosition(value) {
    customPosition = Number.isFinite(value?.x) && Number.isFinite(value?.y) ? value : null;
    positionSelect.value = customPosition ? 'custom' : value === 'custom' ? 'auto' : value;
    if (!positionSelect.value) positionSelect.value = 'auto';
    host.dataset.position = positionSelect.value;
    layoutCustomPosition();
  }
  applyPosition(GM_getValue(POSITION_KEY, 'auto'));
  positionSelect.onchange = WT.guard(() => {
    (WT.active() && GM_setValue(POSITION_KEY, positionSelect.value));
    applyPosition(positionSelect.value);
  });
  GM_addValueChangeListener(POSITION_KEY, WT.guard(() => applyPosition(GM_getValue(POSITION_KEY, 'auto'))));
  WT.track(new ResizeObserver(WT.guard(layoutCustomPosition))).observe(dock);
  window.addEventListener('resize', WT.guard(layoutCustomPosition));
  let gesture = null;
  let suppressClick = false;
  dock.addEventListener('pointerdown', WT.guard(event => {
    if (!event.isPrimary || event.button !== 0 || gesture) return;
    const box = dock.getBoundingClientRect();
    gesture = { id: event.pointerId, startX: event.clientX, startY: event.clientY,
      offsetX: event.clientX - box.left, offsetY: event.clientY - box.top, moved: false };
    suppressClick = false;
    event.target.setPointerCapture(event.pointerId);
  }));
  dock.addEventListener('pointermove', WT.guard(event => {
    if (gesture?.id !== event.pointerId) return;
    if (!gesture.moved && Math.hypot(event.clientX - gesture.startX, event.clientY - gesture.startY) < 7) return;
    gesture.moved = true;
    dock.toggleAttribute('data-dragging', true);
    applyPosition({ x: event.clientX - gesture.offsetX, y: event.clientY - gesture.offsetY });
  }));
  function finishDrag(event) {
    if (gesture?.id !== event.pointerId) return;
    suppressClick = gesture.moved;
    gesture = null;
    dock.removeAttribute('data-dragging');
    if (!suppressClick) return;
    if (event.type === 'pointerup') {
      const { x, y } = dock.getBoundingClientRect();
      (WT.active() && GM_setValue(POSITION_KEY, { x, y }));
    } else {
      applyPosition(GM_getValue(POSITION_KEY, 'auto'));
    }
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) dock.addEventListener(type, WT.guard(finishDrag));
  dock.addEventListener('click', WT.guard(event => {
    if (suppressClick && event.detail > 0) {
      event.preventDefault();
      event.stopImmediatePropagation();
      suppressClick = false;
    }
  }), true);
  let history = false, draft = null, alerts = [], fingerprint = '';
  let scope = '', undoTimer;
  function error(message) {
    const target = el('createDialog').open ? el('modalError') : el('error');
    target.textContent = message;
    target.hidden = !message;
    if (message && target === el('modalError')) target.scrollIntoView({ block: 'nearest' });
  }
  function run(fn) {
    Promise.resolve().then(fn).catch(e => error(e.message || 'Follow-up operation failed. Please try again.'));
  }
  function button(parent, label, fn) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.onclick = WT.guard(() => run(fn));
    parent.append(b);
    return b;
  }
  function node(parent, tag, value) {
    const n = document.createElement(tag);
    n.textContent = value;
    parent.append(n);
    return n;
  }
  function panel(open) {
    if (!open && todayView) setToday(false);
    if (!open) resetLookup();
    el('panel').hidden = !open;
    el('launch').setAttribute('aria-expanded', String(open));
    if (!open) el('launch').focus();
  }
  function queue(completed = false, orderKey = '') {
    closeCreate();
    resetLookup();
    error('');
    draft = null;
    history = completed;
    scope = orderKey;
    el('form').hidden = true;
    el('queue').hidden = false;
    panel(true);
    render();
  }
  let createOpener;
  function closeCreate() {
    if (!el('createDialog').open) return;
    el('createDialog').close();
    el('form').hidden = true;
    el('panel').append(el('form'));
    el('save').after(el('cancel'));
    el('contactBody').hidden = false;
    el('modalError').hidden = true;
    el('task').removeAttribute('placeholder');
    el('contactEmail').removeAttribute('placeholder');
    createOpener?.focus();
  }
  function dismissCreate() {
    if (el('form').dataset.saving) return;
    resetLookup();
    draft = null;
    closeCreate();
  }
  el('dismiss').onclick = WT.guard(dismissCreate);
  el('createDialog').oncancel = WT.guard(event => { event.preventDefault(); dismissCreate(); });
  el('createDialog').onkeydown = WT.guard(event => {
    if (event.key !== 'Tab') return;
    const first = el('dismiss'), last = el('save');
    if (event.shiftKey && root.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && root.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  function expandContact(expanded) {
    el('contactToggle').setAttribute('aria-expanded', String(expanded));
    el('contactBody').hidden = !expanded;
    updateDetailsLabel();
  }
  function updateDetailsLabel() {
    el('detailsLabel').textContent = !el('contactBody').hidden ? 'Hide contact details' :
      el('contactSummary').hidden ? 'Add contact details' : 'Edit contact details';
  }
  el('contactToggle').onclick = WT.guard(() => expandContact(el('contactBody').hidden));
  el('form').addEventListener('invalid', WT.guard(event => {
    if (el('createDialog').open && el('contactBody').contains(event.target)) expandContact(true);
  }), true);
  function edit(item, mode = 'edit', opener) {
    error('');
    const page = location.href;
    const link = item?.link || page;
    resetLookup();
    draft = { id: item?.id, version: item?.version, link, label: item?.link ? item.label || recordLabel(link) : captureLabel(link),
      contact: item ? item.contact || (!item.contactEdited && item.link && captureContact(item.link)) : captureContact(link), mode };
    const attempt = mode === 'attempt';
    el('audience').hidden = !person || !!item;
    el('mine').checked = true;
    el('contactFields').hidden = el('contactFields').disabled = attempt;
    fillContact(draft.contact);
    el('formTitle').textContent = attempt ? 'Log attempt · ' + item.task : item ? 'Reschedule or edit follow-up' : 'Schedule follow-up';
    el('taskFields').hidden = attempt;
    el('task').disabled = attempt;
    el('attemptFields').hidden = !attempt;
    el('attachField').hidden = attempt;
    el('memo').value = '';
    el('outcome').selectedIndex = 0;
    el('reviewLabel').hidden = !attempt || !onNotesOrder(item);
    el('review').checked = !el('reviewLabel').hidden && !!document.getElementById('woodys-ro-notes');
    el('saveLabel').textContent = attempt ? 'Save attempt' : item ? 'Save follow-up' : 'Create follow-up';
    el('whenLabel').textContent = attempt ? 'Next callback' : 'When?';
    el('task').value = item?.task || '';
    el('when').value = item && !attempt ? localInput(item.due) : '';
    el('attach').checked = item ? !!item.link : !!record(link);
    el('linkLabel').textContent = item?.link ? 'Keep saved Shop-Ware link' : 'Attach this Shop-Ware page';
    el('linkLabel').title = link;
    preview();
    el('form').hidden = false;
    if (item) {
      el('queue').hidden = true;
      panel(true);
    } else {
      createOpener = opener;
      expandContact(false);
      el('task').placeholder = 'e.g., Call customer to confirm parts, send estimate, etc.';
      el('contactEmail').placeholder = 'name@domain.com';
      el('createDialog').append(el('form'));
      el('save').before(el('cancel'));
      el('queue').hidden = false;
      el('createDialog').showModal();
      if (draft.contact?.name && ['Repair order', 'Customer'].includes(record(link)?.kind)) {
        enrichPageContact(draft, lookupGeneration);
      }
    }
    el(attempt ? 'outcome' : item ? 'when' : 'task').focus();
  }
  function phoneRow(phone = {}) {
    const row = node(el('phones'), 'div', '');
    row.className = 'row';
    for (const [label, value, type] of [['Phone', phone.display, 'tel'], ['Label', phone.label, 'text']]) {
      const field = node(node(row, 'label', label + ' '), 'input', '');
      field.type = type;
      field.value = value || '';
      if (!draft.id) field.placeholder = type === 'tel' ? '(###) ###-####' : 'e.g., Mobile, Work';
    }
    const preferredLabel = node(row, 'label', draft.id ? 'Preferred ' : '');
    const preferred = node(preferredLabel, 'input', '');
    if (!draft.id) {
      preferred.setAttribute('aria-label', 'Preferred');
      node(preferredLabel, 'span', 'Preferred').className = 'preferredCaption';
    }
    preferred.type = 'radio';
    preferred.name = 'preferredPhone';
    preferred.checked = !!phone.preferred;
    const remove = button(row, 'Remove', () => { resetLookup(); draft.contactEdited = true; row.remove(); updateContactSummary(); });
    remove.insertAdjacentHTML('afterbegin', icon('trash'));
  }
  function fillContact(contact) {
    draft.customerUrl = contact?.url || '';
    el('contactName').value = contact?.name || '';
    el('contactEmail').value = contact?.email || '';
    el('phones').replaceChildren();
    (contact?.phones?.length ? contact.phones : [{}]).forEach(phoneRow);
    showProfileLink();
    updateContactSummary();
  }
  function updateContactSummary() {
    const phone = [...el('phones').querySelectorAll('input[type=tel]')].find(input => input.value.trim());
    const summary = el('contactName').value.trim() || el('contactEmail').value.trim() ||
      phone?.value.trim() || (draft.customerUrl && 'Linked Shop-Ware customer');
    el('selectedName').textContent = summary || '';
    el('contactSummary').hidden = !summary;
    updateDetailsLabel();
  }
  el('clearContact').onclick = WT.guard(() => {
    resetLookup();
    draft.contactEdited = true;
    draft.contact = null;
    fillContact(null);
    el('attach').checked = false;
    expandContact(false);
    el('lookup').focus();
  });
  function showProfileLink() {
    const profile = el('profile');
    profile.replaceChildren();
    if (record(draft.customerUrl)?.kind === 'Customer') {
      node(profile, 'a', 'Linked Shop-Ware customer').href = draft.customerUrl;
      profile.firstChild.target = '_blank';
      button(profile, 'Unlink customer', () => {
        draft.customerUrl = '';
        draft.contactEdited = true;
        profile.replaceChildren();
        updateContactSummary();
      });
    }
  }
  function readContact() {
    const name = el('contactName').value.trim(), email = el('contactEmail').value.trim(), phones = [];
    for (const row of el('phones').children) {
      const [number, label, preferred] = row.querySelectorAll('input');
      if (!number.value.trim() && !label.value.trim()) continue;
      const phone = parsePhone(number.value, label.value.trim());
      if (!phone) throw new Error('Enter a valid callback number or remove the phone row.');
      phone.preferred = preferred.checked;
      phones.push(phone);
    }
    const url = draft.customerUrl;
    return name || email || url || phones.length ? { name, url, phones, email } : null;
  }
  let lookupTimer, lookupRequest, lookupGeneration = 0;
  function resetLookup(clear = true) {
    lookupGeneration++;
    clearTimeout(lookupTimer);
    lookupRequest?.abort();
    lookupRequest = null;
    el('results').replaceChildren();
    el('lookupStatus').textContent = '';
    if (clear) el('lookup').value = '';
  }
  function directoryContact(customer) {
    const phones = [];
    const entries = customer.phones?.length ? customer.phones : [customer.primary_phone];
    for (const entry of entries) {
      if (!entry) continue;
      const phone = parsePhone(entry.international || entry.number || entry.e164 || '', entry.label || '');
      if (phone) phones.push({ ...phone, preferred: entry.preferred === true });
    }
    if (!phones.length && customer.phone) {
      const phone = parsePhone(customer.phone, customer.phone_label || '');
      if (phone) phones.push(phone);
    }
    return { name: customer.full_name || [customer.first_name, customer.last_name].filter(Boolean).join(' '),
      email: customer.contact_email || '', phones,
      url: /^\d+$/.test(customer.id) ? location.origin + '/customers/' + customer.id : '' };
  }
  async function directoryResults(query) {
    const request = new AbortController();
    lookupRequest = request;
    const timeout = setTimeout(WT.guard(() => request.abort()), 12000);
    try {
      const url = new URL('/customers.json', location.origin);
      url.searchParams.set('term', query);
      const response = await fetch(url, { signal: request.signal, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Directory unavailable');
      const { results } = await response.json();
      if (!Array.isArray(results)) throw new Error('Invalid directory response');
      return results.map(directoryContact);
    } finally {
      clearTimeout(timeout);
      if (lookupRequest === request) lookupRequest = null;
    }
  }
  async function enrichPageContact(editing, generation) {
    const captured = editing.contact;
    try {
      const results = await directoryResults(captured.name);
      if (draft !== editing || generation !== lookupGeneration || editing.contactEdited ||
          el('form').dataset.saving || record(location.href)?.key !== record(editing.link)?.key) return;
      const id = record(captured.url)?.id;
      const normalize = name => (name || '').trim().replace(/\s+/g, ' ').toLowerCase();
      const matches = results.filter(contact => id ? record(contact.url)?.id === id :
        normalize(contact.name) === normalize(captured.name));
      if (matches.length !== 1) return;
      const match = matches[0];
      const phones = [...match.phones];
      for (const phone of captured.phones) {
        const existing = phones.find(p => p.dial.replace(/^\+?1(?=\d{10}$)/, '') === phone.dial.replace(/^\+?1(?=\d{10}$)/, ''));
        if (!existing) phones.push(phone);
        else if (!existing.label) existing.label = phone.label;
      }
      fillContact({ ...mergeContact(captured, match), phones });
      editing.contactEdited = true;
    } catch { /* The contact captured from the current page remains available offline. */ }
  }
  async function directorySearch(query, generation) {
    if (generation !== lookupGeneration) return;
    try {
      const results = await directoryResults(query);
      if (generation !== lookupGeneration) return;
      el('lookupStatus').textContent = results.length ? 'Select a customer' : 'No customers found';
      for (const contact of results) {
        const primary = contact.phones.find(phone => phone.preferred) || contact.phones[0];
        button(el('results'), [contact.name, primary?.display, contact.email].filter(Boolean).join(' · '), () => {
          fillContact(contact);
          draft.contactEdited = true;
          resetLookup();
          if (el('createDialog').open) {
            expandContact(true);
            el('contactName').focus();
          }
        });
      }
    } catch {
      if (generation !== lookupGeneration) return;
      resetLookup(false);
      el('lookupStatus').textContent = 'Customer search unavailable. You can enter contact details below.';
    }
  }
  el('lookup').oninput = WT.guard(() => {
    resetLookup(false);
    const query = el('lookup').value.trim(), generation = lookupGeneration;
    if (query.length < 2) return;
    el('lookupStatus').textContent = 'Searching…';
    lookupTimer = setTimeout(WT.guard(() => directorySearch(query, generation)), 350);
  });
  el('contactFields').oninput = WT.guard(event => {
    if (event.target !== el('lookup')) {
      draft.contactEdited = true;
      resetLookup();
      updateContactSummary();
    }
  });
  el('addPhone').onclick = WT.guard(() => { resetLookup(); phoneRow(); });
  function preview() {
    const time = new Date(el('when').value).getTime();
    el('preview').textContent = Number.isFinite(time) ? 'Due ' + stamp(time) : '';
  }
  function schedule(item, due) {
    Object.assign(item, { due, done: 0, warned: false, alerted: false, dismissedDue: null, dismissedWarning: null, claim: '' });
  }
  function update(item, fn) {
    return change(state => {
      const current = state.items.find(i => i.id === item.id);
      if (!current || current.version !== item.version) throw Error('This follow-up changed in another tab or workstation. Reopen it to use the latest details.');
      fn(current);
      current.version++;
      return true;
    });
  }
  async function act(item, action) {
    await update(item, current => {
      if (action === 'Done') { current.done = Date.now(); current.claim = ''; }
      else schedule(current, current.due);
    });
    if (action === 'Done') {
      const box = el('undo');
      clearTimeout(undoTimer);
      box.textContent = 'Completed · ' + item.task + ' ';
      box.hidden = false;
      button(box, 'Undo', async () => {
        await act({ ...item, version: item.version + 1 }, 'Reopen');
        box.hidden = true;
      });
      undoTimer = setTimeout(WT.guard(() => { box.hidden = true; }), 10000);
    }
    render();
    poll();
  }
  function actions(row, item) {
    if(person)node(row,'span',item.audience==='shop'?'Shop-wide':'Just me').className='claimed';
    if (sharing && item.shared?.conflict) {
      node(row,'span','Review changes in Follow-ups').className = 'syncIssue';
      return;
    }
    if (item.done) {
      button(row, 'Reopen', () => act(item, 'Reopen'));
      return;
    }
    button(row, 'Done', () => act(item, 'Done')).className = 'main';
    button(row, 'Reschedule', () => edit(item));
    button(row, 'Log attempt', () => edit(item, 'attempt'));
    if(person&&item.audience!=='shop'){
      button(row,'Share with shop',()=>{
        if(confirm('Share this reminder and its history with all technicians at this location? This cannot be undone.'))
          return update(item,i=>{i.audience='shop';});
      });
    }else if (sharing && item.shared) {
      if (item.claim) node(row,'span','Claimed by '+item.claim).className = 'claimed';
      button(row,item.claim?'Release':'Claim',()=>update(item,i=>{i.claim=item.claim?'':sharing.label;}));
    } else if (sharing) {
      button(row,'Share with shop',()=>reviewLocal([item],new Set([item.id])));
    }
  }
  function onNotesOrder(item) {
    if(person)return false;
    const order = /^\/work_orders\/(\d+)\/?$/.exec(location.pathname)?.[1];
    const linked = record(item?.link);
    return !!order && linked?.kind === 'Repair order' && linked.id === order;
  }
  function reviewNote(attempt) {
    if (!onNotesOrder(attempt)) throw Error('Open the linked repair order to add this attempt to RO Notes.');
    const body = [
      'Follow-up · ' + attempt.task, stamp(attempt.at) + ' · ' + attempt.outcome,
      attempt.note, 'Next callback scheduled for ' + stamp(attempt.next)
    ].filter(Boolean).join('\n');
    const request = new CustomEvent('woodys:followup-note', { cancelable: true,
      detail: JSON.stringify({ order: record(attempt.link).id, attemptId: attempt.id, body }) });
    if ((WT.active() && document.dispatchEvent(request))) throw Error('Attempt saved in Follow-ups. To add it to RO Notes, close any note editor and check that RO Notes 1.5 or later is available on this order.');
  }
  function showAttempts(card, item) {
    if (!item.attempts?.length) return;
    const details = node(card, 'details', '');
    const latest = item.attempts[item.attempts.length - 1];
    node(details, 'summary', 'Last attempt · ' + latest.outcome + ' · ' + stamp(latest.at));
    for (const attempt of [...item.attempts].reverse()) {
      node(details, 'strong', attempt.outcome + ' · ' + stamp(attempt.at));
      if (attempt.note) node(details, 'p', attempt.note);
      node(details, 'p', 'Next callback · ' + stamp(attempt.next));
      if (attempt.posted) node(details, 'p', 'Saved to RO Notes');
      else if (onNotesOrder(attempt)) button(details, 'Add to RO Notes', () => reviewNote(attempt));
    }
  }
  let reviewItems=[],conflictKey='';
  async function reviewLocal(items,selected) {
    const ids=new Map();
    for(const i of items) if(selected.has(i.id)) ids.set(i.id,await sharing.importId(i));
    await change(state=>{
      for(const item of items){
        const current=state.items.find(i=>i.id===item.id);
        if(!current||current.version!==item.version||current.shared||current.done)
          throw Error('The list changed. Review the latest open callbacks.');
        if(ids.has(item.id)){
          if(state.items.some(i=>i.shared?.id===ids.get(item.id)))throw Error('This callback is already shared.');
          sharing.attach(current,ids.get(item.id));
        }else current.localOnly=true;
        current.version++;
      }
      return true;
    });
    render();
  }
  el('shareSelected').onclick=WT.guard(()=>run(()=>{
    const selected=new Set([...el('shareChoices').querySelectorAll('input:checked')].map(i=>i.value));
    if(!selected.size)throw Error('Select the follow-ups you want to share.');
    return reviewLocal(reviewItems,selected);
  }));
  el('keepLocal').onclick=WT.guard(()=>run(()=>reviewLocal(reviewItems,new Set())));
  el('syncNow').onclick=WT.guard(()=>run(()=>sharing.sync(true)));
  function renderSharing(state) {
    const s=sharing.status(),queued=state.items.filter(i=>i.shared?.pending&&!i.shared.blocked).length;
    const issues=state.items.filter(i=>i.shared?.conflict||i.shared?.blocked);
    const ready=sharing.ready();
    el('sharing').hidden=false;
    el('syncNow').disabled=!ready;
    const status=el('shareStatus');
    el('launch').dataset.message=issues.length?' · Review':s.failures>=3?' · Offline':'';
    status.classList.toggle('attention',!!(issues.length||s.failures||!ready));
    status.textContent=(!ready?'Saved locally · waiting for shop sync':s.failures?'Offline · retrying automatically':
      !s.last?'Connecting to shop…':'Shop synced · '+clockTime(s.last))+
      (queued?' · '+queued+' pending':'')+(issues.length?' · Review changes':'');
    const local=state.items.filter(i=>!i.shared&&!i.localOnly&&!i.done);
    if(JSON.stringify(local)!==JSON.stringify(reviewItems)){
      reviewItems=local;
      const details=el('shareReview'),box=el('shareChoices');
      details.hidden=!local.length;
      details.querySelector('summary').textContent='Review '+local.length+' existing follow-up'+(local.length===1?'':'s')+' on this computer';
      box.replaceChildren();
      node(box,'p','Choose open callbacks to share with this shop. The rest stay on this computer.');
      for(const i of local){
        const line=node(box,'label',''),check=node(line,'input','');
        check.type='checkbox';check.value=i.id;
        line.append(' '+i.task+' · '+stamp(i.due)+(i.contact?.name?' · '+i.contact.name:''));
      }
    }
    const next=JSON.stringify(issues);
    if(next===conflictKey)return;
    conflictKey=next;
    const box=el('conflicts');
    box.replaceChildren();
    for(const item of issues){
      const detail=node(box,'details','');
      node(detail,'summary',(item.shared.blocked?'Too large to sync · ':'Review · ')+item.task);
      if(item.shared.blocked){node(detail,'p','This callback is saved locally. Shorten it before retrying.');continue;}
      const expired=item.shared.conflict==='expired';
      const describe=(name,i)=>{
        node(detail,'strong',name+' · '+(i.done?'Completed ':'Due ')+stamp(i.done||i.due));
        node(detail,'p',i.task);contactDetails(detail,i);
        if(i.claim)node(detail,'p','Claimed by '+i.claim);
        showAttempts(detail,i);
      };
      describe('This computer',item);
      if(expired)node(detail,'p','The shared copy expired after 90 days.');
      else describe('Shop',sharing.unpack(item.shared.base));
      for(const [local,title] of [[false,expired?'Discard local edit':'Use shop version'],[true,expired?'Share as new':'Keep my changes']])
        button(detail,title,()=>change(q=>sharing.resolve(q,item,local)));
    }
  }

  // Fetch only linked records used by the open queue and due reminders.
  // Resolved names and phones live in this tab's memory, never the sync record.
  const contacts=new Map(),contactRequests=new AbortController(),pendingContacts=[];
  let readingContacts=0;
  async function lookupRecord(url) {
    const signal=AbortSignal.any([contactRequests.signal,AbortSignal.timeout(15000)]);
    const path=new URL(url).pathname;
    const response=await fetch(path,{signal,credentials:'same-origin'});
    if(!response.ok||new URL(response.url).origin!==location.origin||new URL(response.url).pathname!==path)throw Error('Unavailable');
    const doc=new DOMParser().parseFromString(await response.text(),'text/html');
    if(doc.querySelector('input[type=password]'))throw Error('Sign in');
    const customer=record(url)?.kind==='Customer';
    const extract=d=>{
      const info=captureContact(url,d);
      if(customer&&!d.querySelector('.customer-profile-basic-info,.customer-profile-name,.customer-info,[data-customer-id],a[href^="tel:"]'))return;
      if(info?.phones.length||info?.email||(!customer&&info?.url)||info?.name)return info;
    };
    let info=extract(doc);
    if(!info&&customer)info=await withPage(path,signal,d=>waitFor(()=>extract(d),signal,'Customer'));
    if(!customer&&record(info?.url)?.kind==='Customer')return lookupRecord(info.url);
    return info;
  }
  function pumpContacts(){
    while(readingContacts<2&&pendingContacts.length&&!contactRequests.signal.aborted&&sharing.ready()){
      const url=pendingContacts.shift();
      readingContacts++;
      lookupRecord(url).catch(()=>null).then(contact=>{
        if(contactRequests.signal.aborted||!sharing.ready())return;
        contacts.set(url,{contact,until:Date.now()+(contact?5:1)*MIN});
        render();
      }).finally(()=>{readingContacts--;pumpContacts();});
    }
  }
  function displayItem(item,now) {
    if(!item.shared||item.manualContact||!sharing.ready())return item;
    const url=item.contact?.url||item.link;
    if(!record(url))return item;
    const visible=(!el('panel').hidden&&history===!!item.done&&(!scope||record(item.link)?.key===scope)&&
      (!todayView||item.due<new Date(now).setHours(24,0,0,0)))||
      (!item.done&&item.due<=now+10*MIN&&item.dismissedDue!==item.due);
    let cached=contacts.get(url);
    if(visible&&(!cached||cached.until<=now)){
      const here=record(location.href)?.key===record(url)?.key&&captureContact(url);
      if(here&&(here.phones.length||here.email)){
        cached={contact:here,until:now+MIN};contacts.set(url,cached);
      }else{
        contacts.set(url,{until:Infinity,contact:cached?.contact});
        pendingContacts.push(url);pumpContacts();
      }
    }
    return cached?.contact?{...item,contact:cached.contact}:item;
  }
  function render() {
    host.toggleAttribute('data-vendor-page', /^\/integrated_vendors(?:\/|$)/.test(location.pathname));
    const state = read(), now = Date.now();
    if (sharing) {
      renderSharing(state);
      state.items=state.items.map(i=>displayItem(i,now));
    }
    const open = state.items.filter(i => !i.done).sort((a,b) => a.due - b.due);

    const currentKey = record(location.href)?.key || '';
    if (scope && scope !== currentKey) scope = '';
    el('scope').hidden = el('all').hidden = !scope;
    if (scope) el('scope').textContent = captureLabel(location.href);
    const late = open.filter(i => i.due <= now).length;
    el('launch').textContent = queueName+(late ? ' · ' + late + ' overdue' : '')+(el('launch').dataset.message||'');
    el('launch').classList.toggle('late', !!late);
    el('desktop').checked = state.desktop;
    const list = el('list');
    const groups = new Map();
    const scoped = state.items.filter(item => !scope || record(item.link)?.key === scope);
    const pending = scoped.filter(item => !item.done).length;
    el('openCount').textContent = pending || '';
    el('doneCount').textContent = scoped.length - pending || '';
    const query = el('search').value.trim().toLowerCase();
    const filter = el('filter').value;
    const sort = el('sort');
    sort.options[0].textContent = history ? 'Sort: Newest' : 'Sort: Due soon';
    sort.options[1].textContent = history ? 'Sort: Oldest' : 'Sort: Due latest';
    const field = history ? 'done' : 'due';
    const direction = (history ? -1 : 1) * (sort.value === 'reverse' ? -1 : 1);
    const matches = scoped.filter(item => {
      if (Boolean(item.done) !== history) return false;
      if (todayView && new Date(item.due).setHours(0,0,0,0) > new Date(now).setHours(0,0,0,0)) return false;
      if (filter === 'order' && record(item.link)?.kind !== 'Repair order') return false;
      if (filter === 'unlinked' && item.link) return false;
      if (filter === 'attempt' && !item.attempts?.length) return false;
      if (!query) return true;
      return [item.task, item.label, item.link, item.link && recordLabel(item.link), item.contact?.name,
        item.contact?.email, ...(item.contact?.phones || []).flatMap(phone => [phone.display, phone.dial]),
        ...(item.attempts || []).map(attempt => [attempt.outcome, attempt.note].join(' '))]
        .join(' ').toLowerCase().includes(query);
    }).sort((a,b) => direction * (a[field] - b[field]));
    el('total').textContent = matches.length + (history ? ' completed' : ' upcoming') + (matches.length === 1 ? ' follow-up' : ' follow-ups');
    const today = new Date(now);
    const adjacent = new Date(now);
    adjacent.setDate(today.getDate() + (history ? -1 : 1));
    for (const item of matches) {
      const date = new Date(item[field]);
      const prefix = !history && item.due <= now ? 'Overdue' : date.toDateString() === today.toDateString() ? 'Today' :
        date.toDateString() === adjacent.toDateString() ? (history ? 'Yesterday' : 'Tomorrow') : '';
      const group = (prefix ? prefix + ' · ' : '') + date.toLocaleDateString([], { weekday:'short', month:'short', day:'numeric', year:'numeric' });
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(item);
    }
    if (todayView) el('callbackTitle').textContent = 'Follow-ups · ' + late + ' overdue';
    const key = JSON.stringify([todayView, history, scope, currentKey, query, filter, [...groups]],(k,v)=>k==='shared'&&v?{pending:!!v.pending,conflict:v.conflict}:v);
    if (key !== fingerprint) {
      fingerprint = key;
      list.replaceChildren();
      el('history').setAttribute('aria-pressed', String(history));
      el('upcoming').setAttribute('aria-pressed', String(!history));
      if (!groups.size) node(list, 'p', todayView ? 'No follow-ups due today.' : query || filter ? 'No matching follow-ups.' : history ? 'No completed follow-ups.' : 'No upcoming follow-ups.');
      for (const [label, items] of groups) {
        node(list, 'h3', label + ' (' + items.length + ')');
        for (const item of items) {
          const card = node(list, 'article', '');
          card.dataset.item = item.id;
          if(sharing&&!item.shared)node(card,'small','Only on this computer');
          if(sharing&&item.shared?.pending)node(card,'small','Waiting to sync');
          contactDetails(card, item);
          node(card, 'strong', item.task);
          const time = node(card, 'p', 'Due ' + stamp(item.due));
          time.title = stamp(item.due);
          if (!item.done) time.dataset.due = item.due;
          if (item.done) node(card, 'p', 'Completed ' + stamp(item.done));
          showAttempts(card, item);
          const row = node(card, 'div', '');
          row.className = 'row';
          actions(row, item);
        }
      }
    }
    for (const time of list.querySelectorAll('[data-due]')) {
      const due = Number(time.dataset.due);
      const label = timing(due, now) + ' · ' + (due < now ? stamp(due) : clockTime(due));
      if (time.textContent !== label) time.textContent = label;
      time.classList.toggle('late', due <= now);
    }
    drawAlerts(open);
  }
  function contactDetails(card, item) {
    const { name, url, email, phones = [] } = item.contact || {};
    const kind = record(item.link)?.kind;
    const customer = url || (!item.contactEdited && kind === 'Customer' ? item.link : '');
    const label = item.label || (safeLink(item.link) ? recordLabel(item.link) : '');
    const description = [label, name && !label.includes(name) && name].filter(Boolean).join(' · ');
    if (description) node(card, 'p', description);
    const row = node(card, 'div', '');
    row.className = 'row';
    if (safeLink(item.link) && (!customer || record(item.link)?.key !== record(customer)?.key || kind !== 'Customer')) {
      node(row, 'a', kind === 'Repair order' ? 'Open RO' : 'Open linked page').href = item.link;
    }
    if (record(customer)?.kind === 'Customer') node(row, 'a', 'Open customer').href = customer;
    if (email) node(row, 'a', email).href = 'mailto:' + encodeURIComponent(email);
    for (const phone of phones) {
      if (/^\+?\d{7,15}(?:;ext=\d+)?$/.test(phone.dial)) {
        node(row, 'a', [phone.preferred && 'Preferred', phone.label, phone.display].filter(Boolean).join(' ')).href = 'tel:' + phone.dial;
      }
    }
  }
  function mergeContact(previous, captured) {
    if (!captured) return previous;
    if (previous?.url && captured.url && record(previous.url)?.key !== record(captured.url)?.key) return captured;
    return { name: captured.name || previous?.name || '', url: captured.url || previous?.url || '',
      phones: captured.phones.length ? captured.phones : previous?.phones || [], email: captured.email || previous?.email || '' };
  }
  function drawAlerts(open) {
    const now = Date.now();
    alerts = alerts.filter(a => open.some(i => i.id === a.id && i.due === a.due && i.due > now));
    const visible = open.filter(i => i.due <= now ? i.dismissedDue !== i.due : i.dismissedWarning !== i.due && alerts.some(a => a.id === i.id));
    const box = el('notice');
    box.hidden = !visible.length;
    const key = JSON.stringify([visible, visible.filter(i => i.due <= now).length],(k,v)=>k==='shared'&&v?{conflict:v.conflict}:v);
    if (box.dataset.key === key) return;
    box.dataset.key = key;
    box.replaceChildren();
    for (const item of visible) {
      const overdue = item.due <= now;
      const card = node(box, 'article', '');
      node(card, 'strong', overdue ? 'Overdue follow-up' : 'Upcoming follow-up');
      node(card, 'p', item.task + ' · ' + stamp(item.due));
      contactDetails(card, item);
      const row = node(card, 'div', '');
      row.className = 'row';
      button(row, '✓ Dismiss', async () => {
        if (overdue) await update(item, current => { current.dismissedDue = item.due; });
        else {
          if (sharing && item.shared) await update(item,current=>{current.dismissedWarning=item.due;});
          alerts = alerts.filter(a => a.id !== item.id);
        }
        render();
      });
      actions(row, item);
      const later = node(card, 'details', '');
      node(later, 'summary', 'Remind me later');
      const choices = node(later, 'div', '');
      choices.className = 'row';
      for (const [label, minutes] of presets.filter(([, n]) => n !== 30)) {
        button(choices, label, async () => {
          await update(item, current => schedule(current, presetTime(minutes)));
          render();
          poll();
        });
      }
    }
    if (visible.length) button(box, 'View queue', () => queue());
  }
  function desktopNotice(item) {
    const { name, email, phones = [] } = item.contact || {};
    const text = ['Due ' + stamp(item.due), item.label || (item.link && recordLabel(item.link)),
      name && !item.label?.includes(name) && name, email,
      ...phones.map(p => [p.preferred && 'Preferred', p.label, p.display].filter(Boolean).join(' '))].filter(Boolean).join(' · ');
    if(person&&!WT.active())return;
    (WT.active() && GM_notification({ title: person?'Technician follow-up':(item.stage === 'alerted' ? 'Overdue' : 'Upcoming') + ' · ' + item.task, text:person?'Open your queue in Woody’s Tools.':text,
      onclick: () => {
        if(person&&!WT.active())return;
        window.focus();
        queue(!!read().items.find(i => i.id === item.id)?.done);
        const card = [...el('list').querySelectorAll('article')].find(c => c.dataset.item === item.id);
        if (card) {
          card.tabIndex = -1;
          card.focus();
          card.scrollIntoView({ block: 'nearest' });
        }
      } }));
  }
  const stage = (i, now) => i.done ? null : i.due <= now ? (i.alerted || i.dismissedDue === i.due ? null : 'alerted') :
    i.due <= now + 10 * MIN && !i.warned && i.dismissedWarning !== i.due ? 'warned' : null;
  let checking = false;
  async function check() {
    render();
    const snapshot = read();
    if (checking) return;
    const currentKey = record(location.href)?.key;
    const matches = currentKey ? snapshot.items.filter(i => record(i.link)?.key === currentKey) : [];
    const contact = matches.length ? captureContact(location.href) : null;
    const pageLabel = matches.length ? captureLabel(location.href) : '';
    const needsLabel = i => !i.shared && pageLabel && pageLabel !== recordLabel(i.link) && (!i.label || i.label === recordLabel(i.link));
    const needsContact = i => !i.shared && !i.contactEdited && JSON.stringify(i.contact) !== JSON.stringify(mergeContact(i.contact, contact));
    if (!matches.some(i => needsContact(i) || needsLabel(i)) && ((document.hidden && !snapshot.desktop) ||
        !snapshot.items.some(i => stage(i, Date.now())))) return;
    checking = true;
    try {
      const claimed = [];
      await change(state => {
        const now = Date.now();
        let enriched = false;
        for (const i of state.items) {
          if (contact && record(i.link)?.key === currentKey && needsLabel(i)) {
            i.label = pageLabel;
            enriched = true;
          }
          if (contact && record(i.link)?.key === currentKey && needsContact(i)) {
            i.contact = mergeContact(i.contact, contact);
            enriched = true;
          }
          const next = (!document.hidden || state.desktop) && stage(i, now);
          if (!next) continue;
          i[next] = true;
          claimed.push({ ...i, stage: next });
        }
        return enriched || claimed.length > 0;
      });
      alerts.push(...claimed.filter(i => i.stage === 'warned'));
      render();
      if (read().desktop) for (const item of claimed) desktopNotice(sharing?displayItem(item,Date.now()):item);
    } finally { checking = false; }
  }
  // Dashboard readers operate on the same Shop-Ware screens available to the advisor.
  // Each frame lives only for one read. Closing Today cancels queued detail reads.
  let todayView = false, dashboardRun, dashboardTimer, lastAttempt = 0;
  const fmt = value => Number(value.toFixed(2)).toLocaleString('en-US', {maximumFractionDigits:2});
  const dayKey = date => localInput(date).slice(0, 10);
  const textOf = element => element?.textContent.trim() || '';
  let serverRendersServices;

  async function waitFor(readValue, signal, label) {
    const until = Date.now() + 25000;
    do {
      signal.throwIfAborted();
      const value = readValue();
      if (value != null && value !== false) return value;
      await new Promise(resolve => setTimeout(WT.guard(resolve), 150));
    } while (Date.now() < until);
    throw Error(label + ' unavailable');
  }
  async function withPage(path, signal, readPage) {
    signal.throwIfAborted();
    const frame = document.createElement('iframe');
    frame.tabIndex = -1;
    frame.setAttribute('aria-hidden','true');
    frame.style.cssText = 'position:fixed;left:-20000px;top:0;width:1440px;height:900px;visibility:hidden;pointer-events:none';
    frame.src = path;
    document.body.append(frame);
    try {
      const doc = await waitFor(() => {
        const d = frame.contentDocument;
        return d?.location.pathname === path.split('?')[0] && d.readyState !== 'loading' && d;
      }, signal, path);
      return await readPage(doc);
    } finally { frame.remove(); }
  }
  async function openOrders(signal) {
    return withPage('/work_orders/open_jobs', signal, async doc => {
      const orders = new Map();
      const seen = new Set();
      let last = '';
      for (;;) {
        const root = await waitFor(() => {
          const r = doc.querySelector('work-orders-index-page')?.shadowRoot;
          if (!r || r.querySelector('.ant-spin-spinning')) return;
          const keys = [...r.querySelectorAll('tr[data-row-key]')].map(row => row.dataset.rowKey).join(',');
          if (keys && keys !== last || !last && r.querySelector('.ant-empty')) return r;
        }, signal, 'Open Jobs');
        const rows = [...root.querySelectorAll('tr[data-row-key]')];
        if (!rows.length) return [];
        last = rows.map(row => row.dataset.rowKey).join(',');
        if (seen.has(last)) throw Error('Open Jobs pagination repeated');
        seen.add(last);
        const headers = [...rows[0].closest('table').querySelectorAll('thead th')].map(textOf);
        for (const required of ['Due','RO Number','Billed Hours']) {
          if (!headers.includes(required)) throw Error('Enable the ' + required + ' column in Open Jobs');
        }
        for (const row of rows) {
          const cell = name => row.cells[headers.indexOf(name)];
          const id = row.dataset.rowKey;
          if (!/^\d+$/.test(id)) throw Error('Unreadable open RO');
          const raw = textOf(cell('Billed Hours'));
          const due = cell('Due')?.innerText.replace(/\s+/g,' ').trim();
          const timestamp = due && !/^[-–—]$/.test(due) ? Date.parse(due) : null;
          orders.set(id,{id, ro:textOf(cell('RO Number')), customer:textOf(cell('Customer Name')), grandTotal:readCents(textOf(cell('Grand Total'))),
            vehicle:textOf(cell('Vehicle')), advisor:textOf(cell('Service Advisor')), status:textOf(cell('Status')),
            hours:/^\d+(?:\.\d+)?$/.test(raw) ? Number(raw) : null, due:timestamp});
        }
        const next = root.querySelector('[title="Next Page"]:not([aria-disabled="true"]) button:not(:disabled)');
        if (!next) return [...orders.values()];
        (WT.active() && next.click());
      }
    });
  }
  async function todayAppointments(signal) {
    return withPage('/estimates?filter=near_term', signal, async doc => {
      return waitFor(() => {
        const tab = doc.querySelector('[data-tab="near_term"]');
        const groups = [...doc.querySelectorAll('.work-order-table-container')];
        const heading = g => g.querySelector('h1,h2,h3,h4,h5,h6,[role="heading"]');
        const today = groups.find(g => /^today\b/i.test(textOf(heading(g))));
        const summary = today && [...today.querySelectorAll('h1,h2,h3,h4,h5,h6,[role="heading"],.muted,.text-muted')]
          .filter(e => !e.closest('tbody')).map(textOf).join(' ');
        const match = summary?.match(/(\d[\d,]*(?:\.\d+)?)\s*(?:hours?|hrs?)\b/i);
        if (match) {
          const count = summary.match(/([\d,]+)\s*(?:appts?|appointments?)\b/i);
          const ids = [...today.querySelectorAll('tr[data-link-to]')].map(row =>
            /^\/work_orders\/(\d+)$/.exec(row.dataset.linkTo)?.[1]);
          const complete = count && ids.length === Number(count[1].replaceAll(',','')) && ids.every(Boolean);
          return {hours:Number(match[1].replaceAll(',','')), ids:complete ? ids : null};
        }
        if (!today && (textOf(tab?.querySelector('.badge')) === '0' ||
          groups.some(g => /^tomorrow\b/i.test(textOf(heading(g)))))) return {hours:0,ids:[]};
      }, signal, 'Today’s appointment hours');
    });
  }
  function readServices(doc) {
    const container = doc.querySelector('#workorder-services');
    if (!container) return;
    const services = [...container.querySelectorAll('.service')];
    if (!services.length) {
      const empty = doc.querySelector('#workorder-services-empty');
      if (empty && empty.getClientRects().length && /no services/i.test(empty.innerText)) return [];
      return;
    }
    const result = [];
    for (const service of services) {
      const box = service.querySelector('input.service-complete');
      const title = textOf(service.querySelector('[data-name="title"]'));
      const raw = textOf(service.querySelector('.js-labors-total-hours'));
      const match = raw.match(/^(\d+(?:\.\d+)?)\s*hours?$/i);
      if (!box || !title || (!match && service.querySelector('.labor-service-item'))) return;
      const parts = [...service.querySelectorAll('.parts-items-body .service-item-name')].map(textOf);
      const bg = /\bBG\b/i.test(title) || parts.some(name => /\bBG(?:\b|[- ]?\d)/i.test(name));
      result.push({title, bg, done:box.checked, hours:match ? Number(match[1]) : 0});
    }
    return result;
  }
  async function loadServices(id,signal) {
    const path = '/work_orders/'+id;
    // Prefer inert HTML when available so reading a service does not run the RO UI.
    if (serverRendersServices !== false) {
      const response = await fetch(path,{signal:AbortSignal.any([signal,AbortSignal.timeout(25000)]),credentials:'same-origin'});
      if (!response.ok || new URL(response.url).pathname !== path) throw Error('RO unavailable');
      const parsed = new DOMParser().parseFromString(await response.text(),'text/html');
      const services = readServices(parsed);
      if (services?.length) { serverRendersServices = true; return services; }
      if (serverRendersServices == null) serverRendersServices = false;
    }
    return withPage(path,signal,doc => waitFor(() => readServices(doc),signal,'RO services'));
  }
  async function detailTotals(orders, signal, closedDetails) {
    let at = 0;
    async function worker() {
      while (at < orders.length) {
        signal.throwIfAborted();
        const order = orders[at++];
        const cacheKey = closedDetails && order.date + '/' + order.id;
        let data = cacheKey && closedDetails[cacheKey];
        if (!data) {
          try {
            const services = await loadServices(order.id,signal);
            data = {hours:0, complete:0, align:0, pm:0};
            for (const s of services) {
              data.hours += s.hours;
              if (!s.done) continue;
              data.complete += s.hours;
              if (/\balignment\b/i.test(s.title) && !/\b(check only|check|inspection only)\b/i.test(s.title)) data.align++;
              if (s.bg) data.pm++;
            }
            if (cacheKey) closedDetails[cacheKey] = data;
          } catch (err) { signal.throwIfAborted(); data = null; }
        }
        order.detail = data;
      }
    }
    await Promise.all([worker(),worker()]);
  }
  const exclusionPrefix = 'woodys.pipeline.exclude.';
  const excluded = key => localStorage.getItem(exclusionPrefix+key) === '1';
  function setExcluded(key,omit) {
    if (omit) localStorage.setItem(exclusionPrefix+key,'1');
    else localStorage.removeItem(exclusionPrefix+key);
    syncPipelineControls();
    if (todayView) redrawPipeline?.();
  }
  const serviceId = service => service.querySelector('input.service-complete')?.id.match(/^service-complete-(\d+)$/)?.[1];
  function syncPipelineControls() { if(!WT.enabled('today')) return;
    const ro = location.pathname.match(/^\/work_orders\/(\d+)\/?$/)?.[1];
    const list = ro && document.querySelector('#workorder-services');
    if (!list) return;
    function control(host,key,text,disabled,before = null) {
      let label = host.querySelector(':scope > label[data-pipeline-key]');
      if (label && label.dataset.pipelineKey !== key) { label.remove(); label = null; }
      if (!label) {
        label = document.createElement('label');
        label.dataset.pipelineKey = key;
        label.style.cssText = 'display:block;margin:4px 10px;font-size:13px;cursor:pointer';
        const input = document.createElement('input');
        input.type = 'checkbox';
        label.append(input,' '+text);
        label.onclick = WT.guard(event => event.stopPropagation());
        input.onchange = WT.guard(event => {
          event.stopPropagation();
          setExcluded(key,input.checked);
        });
        host.insertBefore(label,before || host.firstChild);
      }
      if (before && label.nextElementSibling !== before) before.before(label);
      label.firstChild.checked = excluded(key);
      label.firstChild.disabled = disabled;
    }
    control(list.parentElement,ro,'Exclude this RO from pipeline dollars',false,list);
    for (const service of list.querySelectorAll('.service')) {
      const id = serviceId(service);
      if (id) control(service,ro+'.'+id,'Exclude this job from pipeline dollars',excluded(ro));
    }
  }
  function readCents(value) {
    const raw = value.replaceAll(',','');
    return /^-?\$\d+\.\d{2}$/.test(raw) ? Number(raw.replace(/[$.]/g,'')) : null;
  }
  function orderSales(doc) {
    const amounts = new Map();
    for (const row of doc.querySelectorAll('#grand-total tr')) {
      const label = textOf(row.cells[0]).replace(/:$/,'').trim().toLowerCase();
      const cents = readCents(textOf(row.cells[1]));
      if (cents != null) amounts.set(label,cents);
    }
    if (!['subtotal','shop supplies','total fees'].every(key=>amounts.has(key))) return;
    const net = amounts.get('subtotal')-amounts.get('shop supplies')-amounts.get('total fees');
    const jobs = {};
    for (const service of doc.querySelectorAll('#workorder-services .service')) {
      const id = serviceId(service);
      if (!id) continue;
      const prices = {};
      for (const item of service.querySelectorAll('.service-financial-item')) {
        const match = textOf(item).replaceAll(',','').match(/^(Total|Fees)\s*(-?)\$(\d+\.\d{2})$/);
        if (match) prices[match[1]] = Number(match[2]+match[3].replace('.',''));
      }
      jobs[id] = prices.Total != null && prices.Fees != null ? prices.Total-prices.Fees : null;
    }
    return {net,jobs,grandTotal:amounts.get('grand total') ?? amounts.get('total') ?? null};
  }
  function drawOpenTickets(orders,records) {
    const box = el('openTickets');
    box.replaceChildren();
    if (!orders?.length) {
      box.textContent = orders ? 'No open repair orders.' : 'Reading Open Jobs…';
      return;
    }
    const table = node(box,'table','');
    table.setAttribute('aria-label','Open repair orders');
    const header = table.createTHead().insertRow();
    for (const title of ['In pipeline','Customer','RO #','Year / make / model','Grand total']) node(header,'th',title).scope = 'col';
    const body = table.createTBody();
    for (const order of orders) {
      const row = body.insertRow();
      const input = node(row.insertCell(),'input','');
      input.type = 'checkbox';
      input.dataset.ro = order.id;
      input.checked = !excluded(order.id);
      input.setAttribute('aria-label','Include RO #'+order.ro+' in pipeline');
      input.onchange = WT.guard(() => setExcluded(order.id,!input.checked));
      row.insertCell().textContent = order.customer || '—';
      node(row.insertCell(),'a',order.ro).href = '/work_orders/'+order.id;
      row.insertCell().textContent = order.vehicle || '—';
      const total = order.grandTotal ?? records?.[order.id]?.grandTotal;
      row.insertCell().textContent = total == null ? '—' : dollars(total/100);
    }
  }
  const dollars = value => value.toLocaleString('en-US',{style:'currency',currency:'USD'});
  function includedSales(records) {
    if (!records) return null;
    let cents = 0;
    for (const [ro,{net,jobs}] of Object.entries(records)) {
      if (excluded(ro)) continue;
      const lines = Object.entries(jobs);
      const omitted = lines.filter(([id])=>excluded(ro+'.'+id));
      if (!omitted.length) { cents += net; continue; }
      if (lines.some(([,amount])=>amount == null)) return null;
      const gross = lines.reduce((sum,[,value])=>sum+value,0);
      const removed = omitted.reduce((sum,[,value])=>sum+value,0);
      // Allocate any RO-wide discount in proportion to fee-free job prices.
      cents += gross ? Math.round(net*(gross-removed)/gross) : net;
    }
    return cents/100;
  }
  async function pipelineSales(ids,signal) {
    const records = {};
    let index = 0;
    async function worker() {
      while (index < ids.length) {
        const id = ids[index++];
        const path = '/work_orders/'+id;
        const response = await fetch(path,{signal:AbortSignal.any([signal,AbortSignal.timeout(25000)])});
        if (!response.ok || new URL(response.url).pathname !== path) throw Error('RO sales unavailable');
        const doc = new DOMParser().parseFromString(await response.text(),'text/html');
        const parsed = orderSales(doc);
        records[id] = parsed && Object.keys(parsed.jobs).length ? parsed :
          await withPage(path,signal,page => waitFor(() => {
            const sales = orderSales(page);
            return sales && (Object.keys(sales.jobs).length || page.querySelector('#workorder-services-empty') || !page.querySelector('#workorder-services')) ? sales : null;
          },signal,'RO sales'));
      }
    }
    await Promise.all([worker(),worker()]);
    return records;
  }
  async function dailyProduction(now,signal) {
    const date = now.toLocaleDateString('en-US',{month:'2-digit',day:'2-digit',year:'numeric'});
    const start = new Date(now), end = new Date(now);
    start.setHours(0,0,0,0); end.setHours(23,59,59,0);
    const timestamp = d => {
      const offset = -d.getTimezoneOffset();
      return localInput(d)+':'+String(d.getSeconds()).padStart(2,'0')+(offset < 0 ? '-' : '+')+
        String(Math.floor(Math.abs(offset)/60)).padStart(2,'0')+':'+String(Math.abs(offset)%60).padStart(2,'0');
    };
    const query = new URLSearchParams({timeframe:'custom',startdate:timestamp(start),enddate:timestamp(end)});
    return withPage('/reports/sales?'+query,signal,doc => waitFor(() => {
      const body = doc.body.innerText;
      const dates = body.match(/Results?\s+for\s+(\S+)\s+through\s+(\S+)/i);
      if (dates?.[1] !== date || dates[2] !== date || !/All Staff Selected/i.test(body)) return;
      const value = body.match(/(?:^|\n)Production\s*\n\s*([\d,.]+)\s*hours?\b/i);
      return value ? Number(value[1].replaceAll(',','')) : null;
    },signal,'Daily production'));
  }
  async function weeklyReport(now,signal,onSummary) {
    return withPage('/reports/sales?timeframe=thisweek',signal,async doc => {
      const week = new Date(now);
      week.setDate(week.getDate()-week.getDay());
      const date = d => d.toLocaleDateString('en-US',{month:'2-digit',day:'2-digit',year:'numeric'});
      const snapshot = await waitFor(() => {
        const text = doc.body.innerText;
        const match = text.match(/([\d,]+)\s+Results?\s+for\s+(\S+)\s+through\s+(\S+)/i);
        if (match && match[2] === date(week) && match[3] === date(now)) return {text,count:Number(match[1].replaceAll(',',''))};
      },signal,'This Week report');
      const lines = snapshot.text.split(/\n/).map(s => s.trim()).filter(Boolean);
      const metric = label => {
        const index = lines.indexOf(label);
        const value = index >= 0 && lines[index+1]?.match(/^(-?)\$?([\d,]+(?:\.\d+)?)%?$/);
        return value ? Number(value[1]+value[2].replaceAll(',','')) : null;
      };
      const sales = metric('Closed Sales'), laborDiscount = metric('Labor Discount'), partsDiscount = metric('Parts Discount');
      const discounts = laborDiscount == null || partsDiscount == null ? null : laborDiscount + partsDiscount;
      const supplies = metric('Shop Supplies'), fees = metric('Haz/Fees');
      const netClosed = [sales,supplies,fees].every(Number.isFinite) ? sales-supplies-fees : null;
      onSummary({sales, netClosed, aro:sales != null && snapshot.count ? sales/snapshot.count : null,
        margin:metric('Parts') > 0 ? metric('Parts GP %') : null,
        discount:sales != null && discounts != null && sales+discounts > 0 ? 100*discounts/(sales+discounts) : null});
      const orders = new Map();
      if (!snapshot.count) return [];
      (WT.active() && doc.querySelector('.js-reports-sales-table-btn')?.click());
      let previous = '';
      while (orders.size < snapshot.count) {
        const rows = await waitFor(() => {
          const list = [...doc.querySelectorAll('.js-reports-sales-table tr[data-link-to]')];
          if (list.length && list[0].dataset.linkTo !== previous) return list;
        },signal,'Weekly invoice list');
        previous = rows[0].dataset.linkTo;
        const before = orders.size;
        for (const row of rows) {
          const id = /^\/work_orders\/(\d+)$/.exec(row.dataset.linkTo)?.[1];
          const closedDay = new Date(textOf(row.cells[0]));
          if (!id || !Number.isFinite(+closedDay)) throw Error('Unreadable invoice date or RO');
          orders.set(id,{id,date:dayKey(closedDay)});
        }
        if (orders.size === snapshot.count) break;
        const next = doc.querySelector('.js-reports-sales-table .paginate_button.next:not(.disabled) a, #workorders_table_next:not(.disabled) a');
        if (!next || orders.size === before) throw Error('Weekly invoice list is incomplete');
        (WT.active() && next.click());
      }
      return [...orders.values()];
    });
  }
  const todayPath = '/work_orders/open_jobs?woodys=today';
  const onTodayPage = () => location.pathname === '/work_orders/open_jobs' && new URL(location.href).searchParams.get('woodys') === 'today';
  const pageStyle = document.createElement('style');
  pageStyle.textContent = `
    [data-woodys-today-content] > :not([data-today]){display:none!important}
    #woodys-today-menu > a{display:flex;align-items:center;gap:4px;height:48px;box-sizing:border-box;padding-top:0;padding-bottom:0}
    #woodys-today-menu .dashboard-icon{width:39px;flex:none;display:grid;place-items:center}
    #woodys-today-menu svg{width:30px;height:30px;display:block}
  `;
  document.head.append(pageStyle);
  let suppressedJobs, watchedJobs;
  const selectionObserver = WT.track(new MutationObserver(WT.guard(scheduleMenuSync)));
  function syncShopMenu() { if(!WT.enabled('today')) return;
    const jobs = document.querySelector('nav a[href="/work_orders"]')?.closest('li');
    let entry = document.getElementById('woodys-today-menu');
    if (jobs && !entry) {
      entry = document.createElement('li');
      entry.id = 'woodys-today-menu';
      entry.title = 'Today dashboard';
      const link = document.createElement('a');
      link.href = todayPath;
      link.setAttribute('aria-label','Today dashboard');
      link.innerHTML = '<span class="dashboard-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.4 18.5a10 10 0 1 1 17.2 0Z"/><path d="M5.5 12H7m1-5 1 1.4M12 5v1.5m6.5 5.5H17m-5 3 4-6"/><circle cx="12" cy="15" r="1.2" fill="currentColor"/></svg></span><span class="menu-text">Today dashboard</span>';
      // Other links in this menu may be handled by Shop-Ware's client-side router.
      link.addEventListener('click',WT.guard(event => event.stopPropagation()));
      entry.append(link);
      jobs.after(document.createElement('hr'),entry);
    }
    if (jobs !== watchedJobs) {
      selectionObserver.disconnect();
      if (jobs) selectionObserver.observe(jobs,{attributes:true,attributeFilter:['class']});
      if (entry) selectionObserver.observe(entry,{attributes:true,attributeFilter:['class']});
      watchedJobs = jobs;
    }
    const content = document.querySelector('.main-container > .content');
    if (onTodayPage() && content) {
      content.setAttribute('data-woodys-today-content','');
      if (host.parentElement !== content) content.append(host);
      if (!todayView) showToday();
      if (jobs?.classList.contains('active')) {
        suppressedJobs = jobs;
        jobs.classList.remove('active');
      }
      entry?.classList.toggle('active',true);
      entry?.firstElementChild.setAttribute('aria-current','page');
    } else {
      if (todayView && !onTodayPage()) panel(false);
      entry?.classList.toggle('active',false);
      entry?.firstElementChild.removeAttribute('aria-current');
      if (suppressedJobs === jobs && jobs && /^\/work_orders(?:\/|$)/.test(location.pathname)) jobs.classList.add('active');
      suppressedJobs = null;
    }
  }
  function setToday(open) {
    todayView = open;
    host.toggleAttribute('data-today',open);
    el('dashboard').hidden = !open;
    el('panelTitle').textContent = open ? 'Today · Woody’s Automotive' : 'Follow-ups';
    el('today').textContent = open ? 'All follow-ups' : 'Today dashboard';
    if (!open) {
      host.parentElement?.removeAttribute('data-woodys-today-content');
      document.documentElement.append(host);
      const entry = document.getElementById('woodys-today-menu');
      entry?.classList.remove('active');
      entry?.firstElementChild.removeAttribute('aria-current');
      if (onTodayPage()) {
        const url = new URL(location.href);
        url.searchParams.delete('woodys');
        window.history.replaceState(window.history.state,'',url);
      }
      dashboardRun?.abort();
      dashboardRun = null;
      el('dashRefresh').disabled = false;
      clearTimeout(dashboardTimer);
    }
  }
  function showToday() { if(!WT.enabled('today')) return;
    if (!onTodayPage()) {location.assign(todayPath); return;}
    setToday(true);
    el('filter').value = el('search').value = '';
    el('sort').selectedIndex = 0;
    queue();
    refreshDashboard();
  }
  function inShopHours(orders) {
    return orders?.every(o => Number.isFinite(o.hours)) ? orders.reduce((n,o) => n+o.hours,0) : null;
  }
  function drawLoad(orders,expected) {
    const total = inShopHours(orders);
    const known = total != null && expected != null;
    el('hoursRange').textContent = known ? fmt(total)+'-'+fmt(total+expected)+'hrs' : total != null ? fmt(total)+'hrs checked in' : '—';
    // Only split checked-in hours after all service rows reconcile to Open Jobs.
    const reconciled = total != null && orders.every(o => o.hours === 0 || o.detail && Math.abs(o.detail.hours-o.hours)<0.011);
    const complete = reconciled ? orders.reduce((n,o) => n+(o.detail?.complete || 0),0) : null;
    const pieces = [complete || 0,Math.max(0,(total || 0)-(complete || 0)),expected || 0];
    el('loadBar').hidden = !known || total+expected === 0;
    [...el('loadBar').children].forEach((bar,i) => { bar.style.flex = String(pieces[i])+' 1 0%'; });
    el('loadLabel').textContent = [
      complete == null ? 'Service completion unavailable or loading' : fmt(complete)+' hrs complete'+(total ? ' ('+fmt(100*complete/total)+'%)' : ''),
      complete != null ? fmt(Math.max(0,total-complete))+' hrs still open' : null,
      expected != null ? fmt(expected)+' hrs expected' : 'Appointment hours unavailable or loading'
    ].filter(Boolean).join(' · ');
  }
  function drawDeadlines(orders,now) {
    const end = new Date(now);
    end.setHours(24,0,0,0);
    const due = orders.filter(o => Number.isFinite(o.due) && o.due < +end).sort((a,b) => a.due-b.due);
    el('deadlineTitle').textContent = 'RO deadlines · '+due.filter(o => o.due < +now).length+' overdue';
    const box = el('deadlines');
    box.replaceChildren();
    const tasks = read().items.filter(i => !i.done).sort((a,b) => a.due-b.due);
    for (const o of due) {
      const line = node(box,'article','');
      const link = node(line,'a','RO #'+o.ro);
      link.href = '/work_orders/'+o.id;
      node(line,'span',[o.customer,o.vehicle,o.status,o.advisor].filter(Boolean).join(' · '));
      node(line,'strong',(o.due < +now ? 'Overdue · ' : '')+stamp(o.due));
      const task = tasks.find(i => safeLink(i.link) && record(i.link)?.key === record(link.href)?.key);
      if (task) button(line,'Open follow-up',() => {
        setToday(false); queue();
        const card = [...el('list').querySelectorAll('[data-item]')].find(c=>c.dataset.item===task.id);
        card?.scrollIntoView({block:'center'}); card?.querySelector('button')?.focus();
      });
    }
    if (orders.some(o => Number.isNaN(o.due))) node(box,'p','Some RO deadlines could not be read.');
    else if (!due.length) node(box,'p','No ROs due today.');
  }
  const goalFields = Object.entries({hours:'Daily labor hours',align:'Daily alignments',pm:'Daily BG services',sales:'Weekly sales ($)',aro:'Average RO ($)',margin:'Parts margin (%)',discount:'Discount limit (%)'}).map(([key,label])=>[key,label,WT.shop?.[key]]);
  const goalsKey = () => WT.profileKey('woodys.shop.goals.' + WT.shopPath);
  function shopGoals() {
    let saved;
    try { saved = JSON.parse(localStorage.getItem(goalsKey())); } catch {}
    return Object.fromEntries(goalFields.map(([key,,fallback]) => [key,
      Number.isFinite(saved?.[key]) && saved[key] > 0 ? saved[key] : fallback]));
  }
  function fillGoalForm() {
    const values = shopGoals();
    for (const [key] of goalFields) el('goalForm').elements[key].value = values[key];
  }
  for (const [key,label] of goalFields) {
    const field = node(el('goalFields'),'label',label+' ');
    const input = node(field,'input','');
    input.type = 'number'; input.required = true; input.name = key;
    input.min = input.step = ['pm','align'].includes(key) ? '1' : '0.01';
    if (['discount','margin'].includes(key)) input.max = '100';
    input.style.width = '7em';
  }
  el('goalSettings').addEventListener('toggle',WT.guard(() => {
    if (el('goalSettings').open) { fillGoalForm(); el('goalMessage').textContent = ''; }
  }));
  el('goalSettings').hidden=!WT.canEdit('goals');
  el('goalForm').addEventListener('submit',WT.guard(event => { if(!WT.canEdit('goals')){event.preventDefault();return;}
    event.preventDefault();
    const values = Object.fromEntries(goalFields.map(([key]) => [key,el('goalForm').elements[key].valueAsNumber]));
    try { localStorage.setItem(goalsKey(),JSON.stringify(values)); }
    catch { el('goalMessage').textContent = 'Could not save goals in this browser.'; return; }
    redrawPipeline?.();
    el('goalMessage').textContent = 'Saved locally. Use Woody’s Tools → Settings to publish these goals.';
  }));

  function drawGoals(finance,days,now,orders,expected,pipeline) {
    const targets = shopGoals();
    const box = el('goals');
    box.replaceChildren();
    const day = days?.get(dayKey(now));
    function goal(label,value,target,unit,strict=false) {
      const card = node(box,'article','');
      node(card,'span',label);
      const format = n => unit === '$' ? '$'+fmt(n) : fmt(n)+unit;
      node(card,'strong',value == null ? '—' : format(value));
      const met = value != null && (strict ? value < target : value >= target);
      const info = node(card,'p',(strict ? 'Under ' : 'Goal ')+format(target)+(value == null ? '' : met ? ' · Met' : strict ? ' · Over limit' : ''));
      if (value == null) return;
      if (strict && !met) info.className = 'miss';
      if (!strict) {
        const bar = node(card,'progress','');
        bar.max = target; bar.value = Math.max(0,value); bar.setAttribute('aria-label',label);
      }
    }
    goal('Alignments today',day?.align,targets.align,'');
    goal('BG services today',day?.pm,targets.pm,'');
    const target = targets.hours, inShop = inShopHours(orders);
    const remaining = inShop == null ? null : Math.max(0,target-inShop);
    const card = node(box,'article','');
    node(card,'span','Billed hours today');
    function hoursBar(label,value,limit,suffix) {
      const hours = n => n == null ? '—' : fmt(n);
      node(card,'p',label+' · '+hours(value)+' / '+hours(limit)+' hrs '+suffix);
      const bar = node(card,'progress','');
      bar.setAttribute('aria-label',label);
      bar.max = limit || 1;
      if (limit === 0) bar.value = bar.max;
      else if (value != null && limit != null) bar.value = Math.min(value,limit);
    }
    hoursBar('ROs in shop',inShop,target,'goal');
    hoursBar('Scheduled arrivals',expected,remaining,'remaining');
    const left = remaining === 0 ? 0 : remaining != null && expected != null ? Math.max(0,remaining-expected) : null;
    node(card,'strong',left == null ? 'Hours left to schedule unavailable' : fmt(left)+' hrs left to schedule');
    const salesCard = node(box,'article','');
    node(salesCard,'span','Weekly sales');
    const closed = finance?.netClosed;
    const shop = pipeline?.shopRecords ? includedSales(pipeline.shopRecords) : pipeline?.shop;
    const scheduled = pipeline?.scheduledRecords ? includedSales(pipeline.scheduledRecords) : pipeline?.scheduled;
    const checkedIn = closed != null && shop != null ? closed+shop : null;
    const projected = checkedIn != null && scheduled != null ? checkedIn+scheduled : null;
    for (const [label,value] of [['Closed this week',closed],['Closed + in shop',checkedIn],['Including today’s arrivals',projected]]) {
      node(salesCard,'p',label);
      node(salesCard,'strong',value == null ? '—' : dollars(value));
      if (value != null) {
        const bar = node(salesCard,'progress','');
        bar.max = targets.sales; bar.value = Math.max(0,value); bar.setAttribute('aria-label',label);
      }
    }
    node(salesCard,'small','Goal '+dollars(targets.sales)+' · Excludes shop supplies and hazard fees');
    if (closed != null) node(salesCard,'p',closed >= targets.sales ? 'Closed sales goal met' : dollars(targets.sales-closed)+' to go on closed sales');
    goal('Average RO',finance?.aro,targets.aro,'$');
    goal('Parts margin',finance?.margin,targets.margin,'%');
    goal('Discounts',finance?.discount,targets.discount,'%',true);
    el('days').replaceChildren();
    if (!days) { node(el('days'),'p','Waiting for weekly invoices.'); return; }
    const table = node(el('days'),'table','');
    const header = node(table,'tr','');
    ['Day','Alignments / '+targets.align,'BG services / '+targets.pm,'Billed hours / '+targets.hours].forEach(s=>node(header,'th',s));
    for (const [date,d] of days) {
      const row = node(table,'tr','');
      node(row,'th',new Date(date+'T12:00').toLocaleDateString([],{weekday:'short',month:'short',day:'numeric'}));
      for (const k of ['align','pm','hours']) {
        const value = d?.[k];
        node(row,'td',value == null ? 'Unavailable' : fmt(value));
      }
    }
  }
  async function refreshDashboard(force = false) { if(!WT.enabled('today')) return;
    if (dashboardRun || !todayView) return;
    const now = new Date(), today = dayKey(now);
    const shop = WT.shopPath;
    const legacyKey = 'woodys.today.v3.' + shop;
    const key = 'woodys.today.v4.' + location.host + '.' + shop;
    const start = new Date(now);
    start.setDate(start.getDate()-start.getDay());
    let cache = {};
    try {
      const saved = GM_getValue(key,null) || JSON.parse(sessionStorage.getItem(legacyKey));
      if (saved?.date === today) cache = saved;
      else if (saved?.date >= dayKey(start) && saved.date < today) {
        cache = {days:saved.days, closedDetails:saved.closedDetails};
      }
    } catch {}
    cache.date = today;
    const save = () => {
      if (!signal.aborted && !(GM_getValue(key,null)?.startedAt > +now)) {
        cache.startedAt = +now;
        (WT.active() && GM_setValue(key,cache));
      }
    };
    const days = new Map();
    for (const d = new Date(start); dayKey(d)<=today; d.setDate(d.getDate()+1)) {
      const date = dayKey(d);
      days.set(date,cache.days?.[date] || {});
    }
    cache.expected ??= cache.labor?.expected;
    const goals = () => drawGoals(cache.finance,days,now,cache.orders ?? cache.labor?.orders,cache.expected,cache.pipeline);
    const tickets = () => drawOpenTickets(cache.orders,cache.pipeline?.shopRecords);
    redrawPipeline = () => {
      goals();
      for (const input of el('openTickets').querySelectorAll('input[data-ro]')) input.checked = !excluded(input.dataset.ro);
    };
    tickets();
    goals();
    const drawIncoming = () => { el('incomingHours').textContent = cache.expected == null ? '—' : fmt(cache.expected)+' hrs'; };
    drawIncoming();
    drawLoad(cache.labor?.orders ?? cache.orders,cache.expected);
    if (cache.orders) drawDeadlines(cache.orders,now);
    else el('deadlines').textContent = 'Reading Open Jobs…';
    function mark(id,busy,message) {
      const section = id === 'incomingHours' ? el('incomingCard') : el(id).closest('section');
      section.setAttribute('aria-busy',String(busy));
      const note = section.querySelector(':scope > .refreshNote') || node(section,'p','');
      note.className = 'refreshNote';
      note.textContent = message;
    }
    const sections = ['loadLabel','deadlines','goals','incomingHours'];
    clearTimeout(dashboardTimer);
    const fresh = id => !force && !cache[id+'Failed'] && cache[id+'At'] && +now-cache[id+'At'] < 5*MIN;
    const nextRefreshDelay = () => Math.max(50,Math.min(...sections.map(id=>cache[id+'At'] || 0))+5*MIN-Date.now()+50);
    if (cache.updated && sections.every(fresh)) {
      el('dashStatus').textContent = 'Updated '+clockTime(cache.updated);
      sections.forEach(id=>mark(id,false,''));
      dashboardTimer = setTimeout(WT.guard(() => {if (!document.hidden) refreshDashboard();}),nextRefreshDelay());
      return;
    }
    lastAttempt = +now;
    dashboardRun = new AbortController();
    const {signal} = dashboardRun;
    const errors = [];
    el('dashRefresh').disabled = true;
    el('dashStatus').textContent = 'Reading Shop-Ware…';
    sections.forEach(id=>mark(id,!fresh(id),cache[id+'At'] ? 'Updated '+clockTime(cache[id+'At'])+(fresh(id) ? '' : ' · Refreshing') : 'Loading'));
    async function section(id,fn) {
      if (fresh(id)) return;
      try {
        await fn(); signal.throwIfAborted();
        cache[id+'At'] = Date.now();
        delete cache[id+'Failed'];
        mark(id,false,'Updated '+clockTime(cache[id+'At']));
      } catch (err) {
        if (signal.aborted) return;
        errors.push(err.message);
        cache[id+'Failed'] = true;
        mark(id,false,'Refresh incomplete · '+err.message+(cache[id+'At'] ? ' · Previous update '+clockTime(cache[id+'At']) : ''));
      }
      save();
    }
    let openRead, appointmentRead;
    const open = () => openRead ??= openOrders(signal);
    const appointments = () => appointmentRead ??= todayAppointments(signal);
    await Promise.all([
      section('incomingHours',async () => {
        const {hours:expected} = await appointments();
        signal.throwIfAborted();
        cache.expected = expected;
        goals();
        drawIncoming();
        drawLoad(cache.labor?.orders ?? cache.orders,expected);
      }),
      section('deadlines',async () => {
        const orders = await open(); signal.throwIfAborted();
        cache.orders = orders.map(({detail,...order})=>order);
        tickets();
        goals();
        drawDeadlines(orders,now);
      }),
      section('loadLabel',async () => {
        const orders = await open();
        signal.throwIfAborted();
        if (!cache.labor) drawLoad(orders,cache.expected);
        await detailTotals(orders.filter(o=>o.hours !== 0),signal,false);
        signal.throwIfAborted();
        if (orders.some(o => o.hours == null || o.hours && (!o.detail || Math.abs(o.detail.hours-o.hours)>=0.011))) {
          throw Error('Service hours could not be reconciled with Open Jobs');
        }
        cache.labor = {orders:orders.map(({hours,detail})=>({hours,detail}))};
        drawLoad(orders,cache.expected);
      }),
      section('goals',async () => {
        const dates = [...days.keys()].reverse();
        const issues = [];
        const persistDays = () => { cache.days = Object.fromEntries(days); goals(); save(); };
        async function production() {
          for (const date of dates) {
            const day = days.get(date);
            if (!force && date !== today && day.productionReadOn === today) continue;
            try {
              const hours = await dailyProduction(new Date(date+'T12:00'),signal);
              signal.throwIfAborted();
              day.hours = hours;
              day.productionReadOn = today;
              persistDays();
            } catch { signal.throwIfAborted(); issues.push('All-staff production unavailable for '+date); }
          }
        }
        async function weekly() {
          const invoices = await weeklyReport(now,signal,result => {
            signal.throwIfAborted(); cache.finance = result; cache.pipeline ??= {}; goals(); save();
            if (result.netClosed == null) issues.push('Closed sales fee breakdown unavailable');
          });
          async function forecast() {
            const orders = await open();
            const closedIds = new Set(invoices.map(i=>i.id));
            const shopIds = new Set(orders.map(o=>o.id).filter(id=>!closedIds.has(id)));
            const shop = await pipelineSales([...shopIds],signal);
            signal.throwIfAborted(); cache.pipeline.shopRecords = shop; tickets(); goals(); save();
            const {ids} = await appointments();
            if (!ids) throw Error('Today’s appointment sales list is incomplete');
            const incoming = [...new Set(ids)].filter(id=>!closedIds.has(id) && !shopIds.has(id));
            const scheduled = await pipelineSales(incoming,signal);
            signal.throwIfAborted(); cache.pipeline.scheduledRecords = scheduled; goals(); save();
          }
          async function serviceCounts() {
            if (force || !cache.closedDetails) cache.closedDetails = {};
            for (const date of dates) {
              const list = invoices.filter(i => i.date === date);
              await detailTotals(list,signal,cache.closedDetails);
              signal.throwIfAborted();
              if (list.some(i=>!i.detail)) {
                issues.push('Incomplete service counts for '+date);
                save();
                continue;
              }
              const day = days.get(date);
              day.align = list.reduce((n,i)=>n+i.detail.align,0);
              day.pm = list.reduce((n,i)=>n+i.detail.pm,0);
              persistDays();
            }
          }
          await Promise.all([serviceCounts(),forecast().catch(err=>issues.push(err.message))]);
        }
        const results = await Promise.allSettled([production(),weekly()]);
        signal.throwIfAborted();
        for (const result of results) if (result.status === 'rejected') issues.push(result.reason.message);
        if (issues.length) throw Error(issues.join(' / '));
      })
    ]);
    if (signal.aborted) return;
    dashboardRun = null;
    el('dashRefresh').disabled = false;
    if (!errors.length) cache.updated = Date.now();
    else delete cache.updated;
    save();
    el('dashStatus').textContent = errors.length ? 'Refresh incomplete · '+errors.join(' / ') : 'Updated '+clockTime(cache.updated);
    dashboardTimer = setTimeout(WT.guard(() => {if (todayView && !document.hidden) refreshDashboard();}),errors.length ? 5*MIN : nextRefreshDelay());
  }
  el('today').onclick = WT.guard(() => { if (todayView) {setToday(false);queue();} else showToday(); });
  el('dashRefresh').onclick = WT.guard(() => refreshDashboard(true));
  el('dashNew').onclick = WT.guard(() => edit(null,'edit',el('dashNew')));
  if(WT.enabled('today')){ GM_registerMenuCommand('Open Shop-Ware Today dashboard',WT.guard(showToday));
  WT.onStop('today',()=>{dashboardRun?.abort?.();clearTimeout(dashboardTimer);if(todayView)setToday(false);document.getElementById('woodys-today-menu')?.remove();el('today').hidden=true;}); }else el('today').hidden=true;
  document.addEventListener('visibilitychange',WT.guard(() => {
    if (todayView && !document.hidden && Date.now()-lastAttempt >= 5*MIN) refreshDashboard();
  }));
  const poll = () => run(check);
  el('launch').onclick = WT.guard(() => el('panel').hidden ? queue() : panel(false));
  const followMenu=GM_registerMenuCommand(person?'Open Technician Follow-ups':'Open Shop-Ware Follow-ups', WT.guard(() => queue()));
  el('close').onclick = WT.guard(() => panel(false));
  el('new').onclick = WT.guard(() => edit(null, 'edit', el('new')));
  el('history').onclick = WT.guard(() => queue(true, scope));
  el('search').oninput = WT.guard(render);
  el('filter').onchange = WT.guard(el('sort').onchange = WT.guard(render));
  el('upcoming').onclick = WT.guard(() => queue(false, scope));
  el('add').onclick = WT.guard(() => {
    const current = record(location.href);
    edit(null, 'edit', el('add'));
    draft.queueScope = current?.kind === 'Repair order' ? current.key : '';
  });
  el('all').onclick = WT.guard(() => queue(history));
  el('cancel').onclick = WT.guard(() => el('createDialog').open ? dismissCreate() : queue(false, scope));
  el('when').oninput = WT.guard(preview);
  const presets = [['In 15 min', 15], ['In 30 min', 30], ['In 1 hour', 60], ['Tomorrow at 9 AM', null]];
  function presetTime(minutes) {
    if (minutes) return Date.now() + minutes * MIN;
    const date = new Date();
    date.setDate(date.getDate() + 1);
    date.setHours(9, 0, 0, 0);
    return date.getTime();
  }
  for (const [label, minutes] of presets) {
    const preset = button(el('presets'), label, () => {
      el('when').value = localInput(presetTime(minutes));
      preview();
    });
    preset.insertAdjacentHTML('afterbegin', icon(minutes ? 'clock' : 'calendar'));
  }
  el('desktop').onchange = WT.guard(() => {
    const enabled = el('desktop').checked;
    run(async () => { await change(s => { s.desktop = enabled; return true; }); render(); });
  });
  el('form').onsubmit = WT.guard(event => {
    event.preventDefault();
    const editing = draft;
    if (!editing || el('form').dataset.saving) return;
    const task = el('task').value.trim(), due = new Date(el('when').value).getTime();
    if (!task || !Number.isFinite(due) || localInput(due) !== el('when').value) {
      error('Enter a task and a valid local date and time.'); return;
    }
    const link = el('attach').checked && safeLink(editing.link) ? editing.link : '';
    const attempt = editing.mode === 'attempt' ? {
      id: crypto.randomUUID(), at: Date.now(), task, link, outcome: el('outcome').value, note: el('memo').value.trim(), next: due
    } : null;
    if (attempt && due <= attempt.at) { error('Choose a future time for the next callback.'); return; }
    const review = attempt && el('review').checked;
    let contact;
    if (!attempt) {
      try { contact = readContact(); } catch (err) {
        if (el('createDialog').open) expandContact(true);
        error(err.message); return;
      }
    }
    el('form').dataset.saving = 'true';
    run(async () => {
      try {
        if (editing.id) await update(editing, current => {
          if (attempt) {
            (current.attempts ??= []).push(attempt);
            schedule(current, due);
          } else {
            if (editing.contactEdited) current.manualContact = !!contact && !contact.url;
            Object.assign(current, { task, link, label: link ? current.label || editing.label : '',
              contact: editing.contactEdited ? contact : current.contact || contact,
              contactEdited: !!(editing.contactEdited || current.contactEdited) });
            if (localInput(current.due) !== localInput(due)) schedule(current, due);
          }
        });
        else await change(s => {
          const item = { id: crypto.randomUUID(), task, link, label: link ? editing.label : '', contact, contactEdited: !!editing.contactEdited, version: 1 };
          item.manualContact = !!(editing.contactEdited && contact && !contact.url);
          if(person)item.audience=el('shopWide').checked?'shop':'mine';
          schedule(item, due); s.items.push(item); return true;
        });
        queue(false, !editing.id && !link ? '' : editing.queueScope ?? scope); poll();
        if (review) reviewNote(attempt);
      } finally { delete el('form').dataset.saving; }
    });
  });
  // Checking the live URL when opening the form also works after in-app navigation.
  const queueChanges=GM_addValueChangeListener(KEY, WT.guard(() => run(render)));
  document.addEventListener('woodys:followup-note-saved', WT.guard(event => {
    const id = event.detail;
    if (typeof id !== 'string') return;
    run(async () => {
      await change(state => {
        for (const item of state.items) {
          const attempt = item.attempts?.find(a => a.id === id);
          if (attempt && onNotesOrder(attempt) && !attempt.posted) {
            attempt.posted = true;
            return true;
          }
        }
        return false;
      });
      render();
    });
  }));
  window.navigation?.addEventListener('currententrychange', WT.guard(() => requestAnimationFrame(WT.guard(render))));
  window.addEventListener('popstate', WT.guard(() => requestAnimationFrame(WT.guard(render))));
  window.addEventListener('hashchange', WT.guard(() => requestAnimationFrame(WT.guard(render))));
  window.addEventListener('focus', WT.guard(poll));
  window.addEventListener('pageshow', WT.guard(poll));
  let menuFrame, redrawPipeline;
  window.addEventListener('storage',WT.guard(event => {
    if (event.key === goalsKey() && todayView) redrawPipeline?.();
    if (!event.key?.startsWith(exclusionPrefix)) return;
    syncPipelineControls();
    if (todayView) redrawPipeline?.();
  }));
  function scheduleMenuSync() {
    if (menuFrame) return;
    menuFrame = requestAnimationFrame(WT.guard(() => { menuFrame = 0; syncShopMenu(); syncPipelineControls(); }));
  }
  WT.track(new MutationObserver(WT.guard(scheduleMenuSync))).observe(document.documentElement,{childList:true,subtree:true});
  window.navigation?.addEventListener('currententrychange',WT.guard(scheduleMenuSync));
  window.addEventListener('popstate',WT.guard(scheduleMenuSync));
  window.addEventListener('pageshow',WT.guard(scheduleMenuSync));
  scheduleMenuSync();
  document.addEventListener('visibilitychange', WT.guard(() => { if (!document.hidden) poll(); }));
  if (typeof WT !== 'undefined' && WT.followSync) {
    sharing=WT.followSync({KEY,read,record,render,poll,onStop:WT.onStop});
    WT.onStop('follow',()=>{
      if(typeof GM_unregisterMenuCommand==='function')GM_unregisterMenuCommand(followMenu);
      GM_removeValueChangeListener(queueChanges);
      clearInterval(pollTimer);contactRequests.abort();contacts.clear();host.remove();});
    sharing.startSync();
  }
  const pollTimer=setInterval(WT.guard(poll), 15000);
  poll();
})();

},
messenger:function(WT){
// Shared browser state contains summaries and a sealed outbox. History and room keys
// stay in memory. Web Locks serialize both tab polling and durable outbox changes.
function startMessenger(api,update){
  const prefix='woody-tools.v1.messenger.',scope=prefix+api.scope,outKey=prefix+'out.'+api.scope;
  const pollKey=scope+'.sync',fastKey=scope+'.fast';
  const now=()=>Date.now(),active=()=>WT.active()&&api.ready();
  const state=()=>GM_getValue(scope,null)||{rooms:[],users:[],presence:{},cursor:''};
  const out=()=>GM_getValue(outKey,null)||[];
  const find=id=>state().rooms.find(r=>r.id===id);
  const serial=(fn)=>navigator.locks.request(scope,()=>active()?fn():undefined);
  const encode=new TextEncoder(),decode=new TextDecoder();
  const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  const cipher=k=>crypto.subtle.importKey('raw',k,'AES-GCM',false,['encrypt','decrypt']);
  const local=api.localKey().then(cipher),keys=new Map();
  const aad=(id,epoch,op,author)=>encode.encode(JSON.stringify([epoch?find(id)?.scope||api.shopId:api.shopId,id,epoch,op,author]));
  async function seal(key,extra,value){
    const iv=crypto.getRandomValues(new Uint8Array(12));
    const box=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:extra},await key,encode.encode(JSON.stringify(value)));
    return 'v1.'+btoa(String.fromCharCode(...iv,...new Uint8Array(box)));
  }
  async function unseal(key,extra,box){
    const b=bytes(box.slice(3));
    const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12),additionalData:extra},await key,b.slice(12));
    return JSON.parse(decode.decode(raw));
  }
  const keyId=(id,epoch)=>id+'/'+epoch;
  let timer,stopped=false,busy=false,again=false,lastInput=0;
  function fast(){
    if(active()&&GM_getValue(fastKey,0)<now()+89000)(WT.active() && GM_setValue(fastKey,now()+90000));
  }
  function roomUpdate(room){
    const s=state();
    if(!s.me||!room.members.includes(s.me))return;
    const i=s.rooms.findIndex(r=>r.id===room.id),prev=s.rooms[i];
    if(prev&&(prev.count>room.count||prev.epoch>room.epoch||prev.read>room.read))return;
    if(JSON.stringify(prev)===JSON.stringify(room))return;
    if(i<0)s.rooms.push(room);else s.rooms[i]=room;
    s.cursor='';(WT.active() && GM_setValue(scope,s));
  }
  function clean(s){
    const allowed=new Set(s.rooms.map(r=>r.id));
    for(const id of keys.keys())if(!allowed.has(id.split('/')[0]))keys.delete(id);
    const q=out(),keep=q.filter(m=>m.me===s.me&&allowed.has(m.id));
    if(q.length!==keep.length)(WT.active() && GM_setValue(outKey,keep));
  }
  async function history(id,before=0,after=0){
    const r=await api.request({cmd:'history',id,before,after});
    if(r.removed){wake(true);throw Error('Conversation unavailable');}
    if(!active())throw Error('Unavailable');
    for(const [epoch,k] of Object.entries(r.keys))keys.set(keyId(id,epoch),cipher(bytes(k)));
    const messages=await Promise.all(r.messages.map(async m=>{
      try{
        const data=await unseal(keys.get(keyId(id,m.epoch)),aad(id,m.epoch,m.id,m.sender),m.box);
        return {...m,text:typeof data.text==='string'?data.text:'',ro:/^\d+$/.test(data.ro)?data.ro:''};
      }catch{return {...m,text:'Unable to decrypt this message.'};}
    }));
    return {messages,room:r.room};
  }
  // Unsubmitted text is separate from the durable delivery outbox.
  const draftId=id=>scope+'.draft.'+id;
  const changes=new Map();
  async function compose(id,text,ro){
    const seq=crypto.randomUUID(),key=draftId(id),me=state().me;
    changes.set(id,seq);
    if(!text&&!ro){(WT.active() && GM_setValue(key,null));return;}
    const box=await seal(local,aad(id,0,'compose',me),{text,ro});
    if(active()&&changes.get(id)===seq&&find(id))(WT.active() && GM_setValue(key,box));
  }
  async function restore(id){
    const box=GM_getValue(draftId(id),null);
    return box?unseal(local,aad(id,0,'compose',state().me),box):null;
  }
  const pendingText=m=>unseal(local,aad(m.id,0,m.op,m.me),m.draft);
  async function enqueue(id,text,ro){
    const me=state().me,room=find(id),op=crypto.randomUUID();
    if(!me||!room||!active()||ro&&room.cross)throw Error('Unavailable');
    const draft=await seal(local,aad(id,0,op,me),{text,ro});
    await navigator.locks.request(outKey,()=>{
      if(!active()||me!==state().me||!find(id))throw Error('Unavailable');
      (WT.active() && GM_setValue(outKey,[...out(),{id,me,op,epoch:room.epoch,draft}]));
    });
    fast();wake(true);
  }
  async function changeOut(op,patch){
    return navigator.locks.request(outKey,()=>{
      if(!active())return;
      const q=out(),i=q.findIndex(m=>m.op===op);
      if(i<0)return;
      if(patch)Object.assign(q[i],patch);else q.splice(i,1);
      (WT.active() && GM_setValue(outKey,q));
      return true;
    });
  }
  async function sendOne(m){
    const room=find(m.id);
    if(!room||m.me!==state().me){await changeOut(m.op,null);return;}
    if(!m.box){
      if(room.epoch!==m.epoch||room.cross&&(await pendingText(m)).ro){await changeOut(m.op,{review:true});return;}
      const k=keyId(m.id,m.epoch);
      if(!keys.has(k)){
        const page=await history(m.id,0,room.count);
        if(page.room.epoch!==m.epoch){await changeOut(m.op,{review:true});return;}
      }
      m.box=await seal(keys.get(k),aad(m.id,m.epoch,m.op,m.me),await pendingText(m));
      m.base=room.count;
      if(!await changeOut(m.op,{box:m.box,base:m.base}))return;
    }
    const {id,epoch,op,base,box}=m;
    const r=await api.request({cmd:'send',id,epoch,op,base,box});
    if(r.removed){await changeOut(op,null);return;}
    roomUpdate(r.room);
    if(r.ack===op)await changeOut(op,null);
    else if(r.conflict)await changeOut(op,r.room.epoch===epoch?{base:r.room.count}:{review:true});
    else throw Error('Send failed');
  }
  function lockUI(command){
    return serial(async()=>{
      const r=await api.request(command);
      if(r.removed||r.conflict){wake(true);throw Error('Conversation changed. Reopen and try again.');}
      roomUpdate(r.room);return r.room;
    });
  }
  function nextDelay(){
    if(document.hidden)return 60000;
    return now()<GM_getValue(fastKey,0)?3000:10000;
  }
  async function poll(force=false){
    if(busy){again=again||force;return;}
    if(!active()||stopped)return;
    busy=true;
    try{
      await serial(async()=>{
        const s=state(),p=GM_getValue(pollKey,{}),t=now();
        const pending=out().find(m=>!m.review);
        if(!force&&p.retry>t)return;
        if(!pending&&t-(p.last||0)<(force?1250:nextDelay())-30)return;
        try{
          if(pending){
            await sendOne(pending);
            if(!active())return;
            (WT.active() && GM_setValue(pollKey,{last:p.last||0}));
            again=out().some(m=>!m.review);
            return;
          }
          const r=await api.request({cmd:'sync',cursor:s.cursor,
            active:document.hasFocus()&&!document.hidden&&t-lastInput<120000});
          if(!active())return;
          if(!r.rooms&&r.cursor!==s.cursor)throw Error('Invalid cursor');
          if(r.rooms){
            const old=new Map(s.rooms.map(x=>[x.id,x.count]));
            if(s.me&&r.rooms.some(x=>x.count>(old.get(x.id)||0)&&x.count>x.read))fast();
            s.rooms=r.rooms;s.users=r.users;s.me=r.me;s.cursor=r.cursor;
            await navigator.locks.request(outKey,()=>{if(active())clean(s);});
          }
          const changed=!!r.rooms||JSON.stringify(s.presence)!==JSON.stringify(r.presence);
          s.presence=r.presence;
          if(changed)(WT.active() && GM_setValue(scope,s));
          (WT.active() && GM_setValue(pollKey,{last:t}));
        }catch{
          if(!active())return;
          const failures=(p.failures||0)+1;
          (WT.active() && GM_setValue(pollKey,{last:t,failures,retry:now()+Math.min(120000,3000*2**Math.min(6,failures-1))}));
        }
      });
    }finally{
      busy=false;
      if(again){again=false;wake(true);}
      else schedule();
    }
  }
  function schedule(){
    if(stopped||!active())return;
    clearTimeout(timer);
    const p=GM_getValue(pollKey,{});
    const delay=p.retry?p.retry-now():(p.last||0)+nextDelay()-now();
    timer=setTimeout(WT.guard(()=>poll()),Math.max(140,delay));
  }
  function wake(force=false){
    if(stopped||!active())return;
    clearTimeout(timer);timer=setTimeout(WT.guard(()=>poll(force)),35);
  }
  const listeners=[scope,outKey,pollKey,fastKey].map(k=>GM_addValueChangeListener(k,WT.guard((_k,a,b,remote)=>{
    if(!active()||stopped)return;
    if(k===scope&&remote&&b){
      const allowed=new Set(b.rooms.map(r=>r.id));
      for(const id of keys.keys())if(!allowed.has(id.split('/')[0]))keys.delete(id);
    }
    if(k===scope||k===outKey||k===pollKey&&!!a?.failures!==!!b?.failures)update();
    if(k===outKey&&remote&&b?.some(m=>!m.review)&&!a?.some(m=>!m.review))wake(true);
    if(k===fastKey||k===pollKey)schedule();
  })));
  const opened=now();
  function resume(event){
    if(document.hidden){schedule();return;}
    update();
    // Loading a second page should reuse the poll that just ran in its sibling.
    wake(event.type==='online'||event.persisted||now()-opened>1000);
  }
  function input(){lastInput=now();}
  const events=[[window,'focus',resume],[window,'online',resume],[window,'pageshow',resume],[document,'visibilitychange',resume],
    ...['keydown','pointerdown','wheel','pointermove'].map(type=>[document,type,input])];
  for(const [target,type,fn] of events)target.addEventListener(type,WT.guard(fn),{passive:true,capture:true});
  WT.onStop('messenger',()=>{
    stopped=true;clearTimeout(timer);keys.clear();
    for(const l of listeners)GM_removeValueChangeListener(l);
    for(const [target,type,fn] of events)target.removeEventListener(type,WT.guard(fn),true);
  });
  wake();
  return {state,find,history,enqueue,out,compose,restore,pendingText,fast,wake,discard:op=>changeOut(op,null),
    offline:()=>!!GM_getValue(pollKey,{}).failures,
    direct:peer=>lockUI({cmd:'direct',peer}),group:fields=>lockUI({cmd:'group',...fields}),
    read:(id,through)=>lockUI({cmd:'read',id,through})};
}



(()=>{
  const api=WT.messenger;
  if(!api?.ready())return;
  const host=document.createElement('div');
  const caption=WT.person?'Tech messages':'Messages';
  host.id=WT.person?'woodys-tech-messenger':'woodys-messenger';
  if(WT.besideOffice)host.setAttribute('data-beside-office','');
  document.documentElement.append(host);
  const root=host.attachShadow({mode:'closed'});
  function el(parent,tag,cls='',label=''){
    const n=document.createElement(tag);
    if(cls)n.className=cls;
    if(label)n.textContent=label;
    parent.append(n);return n;
  }
  function button(parent,text,title,fn,cls=''){
    const b=el(parent,'button',cls,text);
    b.type='button';b.title=title;b.setAttribute('aria-label',title);
    b.onclick=WT.guard(fn);return b;
  }
  el(root,'style','',":host{all:initial;font:14px/1.4 system-ui,sans-serif;color:#172e36;color-scheme:light;position:fixed;inset:0;z-index:2147483647;pointer-events:none}\n*{box-sizing:border-box} [hidden],:host([hidden]),.error:empty,.status:empty{display:none!important}\n.anchor,.chat,.panel{position:fixed;pointer-events:auto}\nbutton,input,textarea{color:inherit;font:inherit}\nbutton{cursor:pointer;border:none;background:none;border-radius:7px;padding:6px 10px}\nbutton:disabled{cursor:default;opacity:.55}\nbutton:hover{background:#eaf3f2} :focus-visible{outline:2px solid #2283bc;outline-offset:-2px}\n.anchor{right:16px;bottom:min(72px,10vh);z-index:11000}\n:host([data-beside-office]) .anchor{left:16px;right:auto}\n:host([data-beside-office]) :is(.friends,header){background:#34495d}\n@media(max-width:720px){:host([data-beside-office]) .anchor{bottom:calc(min(72px,10vh) + 66px)}}\n.friends{display:flex;align-items:center;gap:6px;border-radius:22px;padding:10px 15px;color:white;background:#105854;font-weight:650}\n.friends:hover,.primary:hover,.send:hover{background:#0c4541}\n.panel,.chat{display:flex;flex-direction:column;width:min(332px,100vw - 16px);box-shadow:0 8px 32px #092f3940,0 1px 4px #092f3926;background:white;border:1px solid #bacdcc;border-radius:14px;overflow:hidden}\n.panel{z-index:12000;width:min(306px,100vw - 16px)}\nheader{flex:none;display:flex;align-items:center;gap:3px;background:#105854;color:white;padding:7px 8px 7px 15px}\nheader strong{font-weight:650;font-size:15px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\nheader button{padding:2px 4px;width:30px;height:30px;font-size:20px;line-height:1}\nheader button:hover{background:#ffffff21}\nheader :focus-visible{outline-color:white}\n.info,.hint,.error,.empty,.status{color:#52696f;font-size:12px;padding:10px 14px 0;margin:0}\n.error,.status{color:#953810;padding:8px 14px}\n.status{background:#fff3db}\n.search{display:block;border:1px solid #c2d2d4;border-radius:9px;padding:8px 10px;margin:9px 12px;min-width:0;background:#f6f9f9}\n.list,.log,.choices,.editor{overflow:auto;overscroll-behavior:contain;min-height:0}\n.list{max-height:380px;padding:0 6px 6px}\n.entry{display:flex;gap:10px;align-items:center;text-align:left;width:100%;padding:8px}\n.avatar{position:relative;display:grid;place-items:center;flex:none;background:#e2f0ed;color:#105854;font-weight:700;font-size:15px;width:36px;height:36px;border-radius:50%}\n.avatar i{position:absolute;right:-2px;bottom:-1px;width:13px;height:13px;background:#899c9f;border-radius:50%;border:2px solid white}\n.avatar .active{background:#16a361}.avatar .away{background:#efaa2e}\n.col{display:flex;flex:1;min-width:0;flex-direction:column}\n.col strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}\nsmall{font-size:12px;color:#5a7075}\n.badge,.friends b{color:white;background:#b74323;border-radius:15px;padding:2px 7px;font-size:12px}\nheader .badge,.friends b{color:#922e15;background:white}\nh3{font-size:11px;text-transform:uppercase;letter-spacing:.09em;color:#597177;margin:12px 8px 4px}\n.new{border-top:1px solid #dce7e8;border-radius:0;color:#105854;padding:12px;font-weight:650}\n.actions{display:flex;gap:6px;align-items:center;justify-content:flex-end}\n.editor{padding:14px}.editor .search{margin:8px 0;width:100%}.hint{padding:0}\n.choices{max-height:230px;margin:10px 0}.choices label{display:flex;align-items:center;gap:6px;padding:6px 0;cursor:pointer}\n.primary,.send{color:white;background:#105854;font-weight:600}\n.chat{height:min(432px,74vh)}.chat header{cursor:grab;user-select:none;touch-action:none}\n.chat header:active{cursor:grabbing}\n.chat.mini{height:auto;width:min(234px,100vw - 16px)}.mini>:not(header){display:none}\n.log{flex:1;display:block;padding:12px;background:#f9fbfb;overflow-anchor:none}\n.earlier{display:block;font-size:12px;color:#105854;margin:auto;text-decoration:underline}\n.empty{text-align:center;padding:16px 0}\narticle{margin:0 0 12px;display:flex;flex-direction:column;align-items:flex-start;gap:3px}\narticle.mine{align-items:flex-end}\narticle small{font-size:11px;margin:0 4px}\n.bubble{padding:8px 12px;border-radius:14px 14px 14px 3px;background:#e5eeee;max-width:90%;white-space:pre-wrap;overflow-wrap:anywhere}\n.mine .bubble{background:#105854;color:white;border-radius:14px 14px 3px 14px}\n.bubble a{display:block;color:inherit;font-weight:650;padding:2px 0}\n.compose{padding:8px 10px;border-top:1px solid #dce7e8}\ntextarea{resize:none;flex:1;min-width:0;border:1px solid #c3d2d2;border-radius:16px;padding:8px 12px;line-height:20px}\n.send{border-radius:50%;width:36px;height:36px;flex:none}\n.attach{color:#105854;font-size:12px;padding:4px 6px;margin-bottom:6px}\n.attach.selected{background:#e2f0ed;font-weight:650}\n");
  const anchor=el(root,'div','anchor');
  const toggle=button(anchor,'',caption,()=>showList(panel.hidden),'friends');
  toggle.id='friends';
  toggle.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9l-6 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M6 9h12M6 13h8"/></svg>';
  const total=el(toggle,'b');
  const panel=el(root,'aside','panel');
  panel.hidden=true;panel.setAttribute('aria-label',caption);
  const head=el(panel,'header');
  el(head,'strong','',caption);
  button(head,'×','Close messages',()=>showList(false));
  const info=el(panel,'div','info');
  const search=el(panel,'input','search');
  search.placeholder='Search people and groups';search.type='search';search.setAttribute('aria-label',search.placeholder);
  const list=el(panel,'div','list');
  const addGroup=button(panel,'＋  New group','New group',()=>editGroup(),'new');
  const editor=el(panel,'form','editor');editor.hidden=true;
  const error=el(panel,'div','error');error.setAttribute('role','alert');
  const windows=new Map(),storage='woody-tools.v1.chat-layout.'+api.scope;
  let restoredFor;
  let z=2,renderQueued=false,watch,lastList='',lastState=null;
  const sync=startMessenger(api,queueUpdate);
  const getName=(s,id)=>s.users.find(u=>u.id===id)?.label||'Former coworker';
  const other=(s,r)=>r.members.find(id=>id!==s.me);
  const title=(s,r)=>r.id==='all'?'All at Location':r.name||getName(s,other(s,r))+(r.cross?' · '+(s.users.find(u=>u.id===other(s,r))?.location||''):'');
  function grouped(s){
    const groups=new Map();
    for(const u of s.users.filter(x=>x.id!==s.me).sort((a,b)=>Number(b.shopId===api.shopId)-Number(a.shopId===api.shopId)||
      (a.location||'').localeCompare(b.location||'')||a.label.localeCompare(b.label))){
      const key=u.location||'Coworkers';
      if(!groups.has(key))groups.set(key,[]);
      groups.get(key).push(u);
    }
    return groups;
  }
  const clamp=(x,end)=>Math.max(8,Math.min(x,end-8));
  const unread=r=>Math.max(0,r.count-r.read);
  function queueUpdate(){
    if(renderQueued)return;
    renderQueued=true;queueMicrotask(WT.guard(()=>{renderQueued=false;update();}));
  }
  function layout(){
    const dock=api.dock(),attached=dock&&dock.isConnected&&dock.getBoundingClientRect().height;
    const parent=attached?dock:anchor;
    if(toggle.parentElement!==parent)parent.append(toggle);
    const box=toggle.getBoundingClientRect();
    const up=box.top>innerHeight-box.bottom;
    const space=up?box.top:innerHeight-box.bottom;
    panel.style.left=clamp(box.right-panel.offsetWidth,innerWidth-panel.offsetWidth)+'px';
    panel.style.maxHeight=Math.max(130,space-16)+'px';
    panel.style.top=up?'auto':(box.bottom+7)+'px';
    panel.style.bottom=up?(innerHeight-box.top+7)+'px':'auto';
    let edge=innerWidth-10;
    const rect=parent.getBoundingClientRect();
    const bottom=Math.min(72,innerHeight*.1);
    if(rect.right>innerWidth/2&&rect.bottom>innerHeight-bottom-405)edge=rect.left-10;
    if(!panel.hidden&&box.right>innerWidth/2)edge=Math.min(edge,panel.offsetLeft-10);
    // On a dual workstation start Tech conversations at the left edge.
    let left=10;
    for(const w of windows.values()){
      const width=w.card.offsetWidth;
      if(edge<width+8)edge=innerWidth-10;
      if(left+width>innerWidth-8)left=10;
      const x=clamp(w.x??(WT.besideOffice?left:edge-width),innerWidth-width);
      left=x+width+10;
      const over=x<rect.right&&x+width>rect.left&&rect.bottom>innerHeight-bottom-405;
      const gap=over&&rect.top>innerHeight/2?Math.max(bottom,innerHeight-rect.top+8):bottom;
      w.card.style.left=x+'px';w.card.style.bottom=gap+'px';
      w.card.style.maxHeight=Math.max(110,innerHeight-gap-8)+'px';
      edge=x-10;
    }
  }
  const resize=WT.track(new ResizeObserver(WT.guard(layout)));
  api.watchDock(()=>{
    resize.disconnect();watch?.disconnect();
    const d=api.dock();
    if(d){
      resize.observe(d);
      watch=WT.track(new MutationObserver(WT.guard(layout)));
      watch.observe(d.getRootNode().host,{attributes:true,attributeFilter:['style','data-position','data-today']});
    }
    layout();
  });
  window.addEventListener('resize',WT.guard(layout));
  function showList(show){
    panel.hidden=!show;
    toggle.setAttribute('aria-expanded',String(show));
    editor.hidden=true;search.hidden=list.hidden=addGroup.hidden=false;
    error.textContent='';search.value='';lastList='';
    if(show){renderList(sync.state());layout();search.focus();sync.wake(true);}
  }
  function renderList(s){
    if(panel.hidden)return;
    info.textContent=sync.offline()?'Offline · Retrying automatically':s.me?'Signed in as '+getName(s,s.me):'Connecting…';
    addGroup.disabled=!s.me||s.users.length<2;
    if(!editor.hidden)return;
    const q=search.value.trim().toLowerCase();
    const fingerprint=JSON.stringify([q,s.users,s.presence,s.rooms]);
    if(fingerprint===lastList)return;
    lastList=fingerprint;
    const scroll=list.scrollTop;
    list.replaceChildren();
    function row(label,r,peer){
      if(!peer&&!label.toLowerCase().includes(q))return;
      const b=button(list,'',label,async()=>{
        error.textContent='';b.disabled=true;
        try{
          const room=r||await sync.direct(peer);
          if(!room)return;
          showList(false);openChat(room,true);
        }catch{error.textContent='Could not start chat. Check your connection.';}
        finally{b.disabled=false;}
      },'entry');
      const av=el(b,'span','avatar',peer?label[0].toUpperCase():r.id==='all'?'W':'#');
      const col=el(b,'div','col');
      el(col,'strong','',label);
      if(peer){
        const presence=sync.offline()?'unknown':s.presence?.[peer]||'inactive';
        el(av,'i',presence);
        el(col,'small','',({active:'Active now',away:'Away',inactive:'Inactive',unknown:'Status unavailable'})[presence]);
      }else el(col,'small','',r.members.length+' members');
      if(r&&unread(r))el(b,'b','badge',String(unread(r)));
    }
    const all=s.rooms.find(r=>r.id==='all');
    const company=s.rooms.find(r=>r.id==='company');
    if(company)row('All',company);
    if(all)row('All at Location',all);
    const groups=s.rooms.filter(r=>r.id.startsWith('g:')).sort((a,b)=>b.last-a.last);
    for(const r of groups)row(r.name,r);
    for(const [place,users] of grouped(s)){
      const matches=users.filter(u=>(u.label+' '+place).toLowerCase().includes(q));
      if(!matches.length)continue;
      el(list,'h3','',place);
      for(const u of matches)row(u.label,s.rooms.find(r=>r.id.startsWith('d:')&&r.members.includes(u.id)),u.id);
    }
    if(!list.childElementCount&&s.me)el(list,'p','empty','No matching conversations');
    list.scrollTop=scroll;
  }
  search.oninput=WT.guard(()=>renderList(sync.state()));
  function editGroup(r){
    const s=sync.state();
    showList(true);search.hidden=list.hidden=addGroup.hidden=true;editor.hidden=false;editor.replaceChildren();
    el(editor,'strong','',r?'Edit group':'New group');
    const name=el(editor,'input','search');
    name.placeholder='Group name';name.setAttribute('aria-label','Group name');name.required=true;name.maxLength=48;name.value=r?.name||'';
    el(editor,'p','hint','You’re included. New members see only future messages.');
    const fields=el(editor,'div','choices');
    for(const [place,people] of grouped(s)){
      el(fields,'h3','',place);
      for(const u of people){
      const l=el(fields,'label'),box=el(l,'input');
      box.type='checkbox';box.value=u.id;box.checked=!!r?.members.includes(u.id);l.append(u.label);
      }
    }
    const actions=el(editor,'div','actions');
    button(actions,'Cancel','Cancel',()=>showList(true));
    const submit=el(actions,'button','primary',r?'Save changes':'Create group');
    const op=crypto.randomUUID();
    editor.onsubmit=WT.guard(async e=>{
      e.preventDefault();
      const members=[s.me,...Array.from(fields.querySelectorAll(':checked'),c=>c.value)];
      if(!name.value.trim()||members.length<2){error.textContent='Enter a name and select at least one coworker.';return;}
      submit.disabled=true;error.textContent='';
      try{
        const room=await sync.group({id:r?.id,epoch:r?.epoch,op,members,name:name.value.trim()});
        if(room){showList(false);openChat(room,true);}
      }catch{error.textContent='Could not save. Check your connection and reopen the group.';}
      finally{submit.disabled=false;}
    });
    name.focus();layout();
  }
  function saveLayout(w,open=true){
    if(!WT.active())return;
    const prefs=GM_getValue(storage,{});
    prefs[w.id]={x:w.x??null,min:w.min,open,z:Number(w.card.style.zIndex),me:sync.state().me};(WT.active() && GM_setValue(storage,prefs));
  }
  function drag(w,bar){
    let start=null;
    bar.onpointerdown=WT.guard(e=>{
      if(!e.isPrimary||e.button!==0||e.target.closest('button'))return;
      start={id:e.pointerId,left:w.card.offsetLeft,x:e.clientX};
      bar.setPointerCapture(e.pointerId);
    });
    bar.onpointermove=WT.guard(e=>{
      if(start?.id!==e.pointerId||Math.abs(e.clientX-start.x)<4&&!start.dragging)return;
      start.dragging=true;w.x=clamp(start.left+e.clientX-start.x,innerWidth-w.card.offsetWidth);layout();
    });
    bar.onpointerup=WT.guard(e=>{
      if(start?.id!==e.pointerId)return;
      if(start.dragging)saveLayout(w);else if(w.min)minimize(w,false);
      start=null;
    });
    bar.onlostpointercapture=WT.guard(()=>{start=null;});
    bar.onkeydown=WT.guard(e=>{
      if(e.target!==bar||!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();w.x=w.card.offsetLeft+(e.key==='ArrowLeft'?-32:32);layout();saveLayout(w);
    });
  }
  function minimize(w,min){
    w.min=min;w.card.classList.toggle('mini',min);
    w.fold.textContent=min?'□':'−';
    w.fold.setAttribute('aria-label',min?'Restore chat':'Minimize chat');
    w.fold.title=min?'Restore chat':'Minimize chat';
    saveLayout(w);layout();
    if(!min){w.input.focus();refresh(w);mark(w);}
  }
  function close(w){
    saveLayout(w,false);w.card.remove();windows.delete(w.id);layout();
  }
  function bottom(w){return w.log.scrollHeight-w.log.scrollTop-w.log.clientHeight<30;}
  function mark(w){
    const r=sync.find(w.id);
    if(!r||w.min||!w.card.isConnected||!document.hasFocus()||document.hidden||w.reading||
      !bottom(w)||!unread(r)||w.latest!==r.count||!w.card.matches(':focus-within'))return;
    w.reading=true;
    sync.read(w.id,w.latest).catch(()=>{}).finally(()=>{w.reading=false;});
  }
  function paint(w,prepend=false){
    const s=sync.state(),delta=w.log.scrollHeight-w.log.scrollTop,stick=bottom(w);
    w.log.replaceChildren();
    const first=w.items[0]?.seq;
    if(first>sync.find(w.id)?.from)button(w.log,'Load earlier messages','Load earlier messages',()=>refresh(w,true),'earlier');
    if(!w.items.length&&!w.pending.length)el(w.log,'p','empty','Start the conversation');
    const seen=new Set(w.items.map(m=>m.id));
    for(const m of [...w.items,...w.pending.filter(m=>!seen.has(m.id))]){
      const mine=m.sender===s.me;
      const article=el(w.log,'article',mine?'mine':'');
      const stamp=m.pending?m.review?'Membership changed':'Sending…':new Date(m.at).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
      el(article,'small','',(mine?'You':m.label)+' · '+stamp);
      const body=el(article,'div','bubble',m.text);
      if(m.ro&&!sync.find(w.id)?.cross){
        const a=el(body,'a','','Open repair order ↗');a.href=location.origin+'/work_orders/'+m.ro;a.target='_blank';a.rel='noopener noreferrer';
      }
      if(m.review){
        button(article,'Review draft','Review draft',async()=>{
          if(w.input.value||w.ro){w.status.textContent='Finish your current draft first.';return;}
          w.input.value=m.text;w.ro=sync.find(w.id)?.cross?'':m.ro;attachment(w);remember(w);await sync.discard(m.id);w.input.focus();
        },'earlier');
      }
    }
    if(prepend)w.log.scrollTop=w.log.scrollHeight-delta;
    else if(stick||w.stick){w.log.scrollTop=w.log.scrollHeight;w.stick=false;}
    mark(w);
  }
  async function pending(w){
    const drafts=sync.out().filter(m=>m.id===w.id);
    const sig=JSON.stringify(drafts.map(m=>[m.op,!!m.review]));
    if(w.sig===sig)return;
    w.sig=sig;
    const messages=await Promise.all(drafts.map(async m=>({
      ...await sync.pendingText(m),sender:m.me,id:m.op,review:m.review,pending:true
    })));
    if(w.sig===sig&&w.card.isConnected){w.pending=messages;paint(w);}
  }
  async function refresh(w,older=false){
    const r=sync.find(w.id);
    if(!r||w.min||w.loading||!w.card.isConnected)return;
    if(!older&&w.latest===r.count&&w.epoch===r.epoch&&!w.failed)return;
    w.loading=true;w.status.textContent=w.latest==null?'Loading…':'';
    try{
      const before=older?w.items[0]?.seq:0;
      const page=await sync.history(w.id,before,older?0:w.latest||0);
      if(!w.card.isConnected||!api.ready())return;
      if(older)w.items=[...page.messages,...w.items];
      else{
        if(page.messages[0]?.seq>w.latest+1||page.room.from>w.items[0]?.seq)w.items=[];
        w.items.push(...page.messages);
        w.latest=page.room.count;w.epoch=page.room.epoch;
      }
      w.failed=false;w.status.textContent='';paint(w,older);
    }catch{
      w.failed=true;w.status.textContent='Can’t load chat. Click to retry.';
    }finally{
      w.loading=false;
      if(!w.failed&&sync.find(w.id)?.count>w.latest)queueMicrotask(WT.guard(()=>refresh(w)));
    }
  }
  function remember(w){
    w.changed=true;
    sync.compose(w.id,w.input.value,w.ro).catch(()=>{w.status.textContent='Draft could not be saved.';});
  }
  function attachment(w){
    if(sync.find(w.id)?.cross){w.attach.hidden=true;if(w.ro){w.ro='';remember(w);}return;}
    w.attach.textContent=w.ro?'Remove RO ×':'＋ Attach current RO';
    w.attach.hidden=!w.ro&&!/^\/work_orders\/\d+\/?$/.test(location.pathname);
    w.attach.setAttribute('aria-label',w.ro?'Remove RO':'Attach current RO');
    w.attach.classList.toggle('selected',!!w.ro);
  }
  function openChat(r,manual){
    let w=windows.get(r.id);
    if(w){
      if(manual){minimize(w,false);w.card.style.zIndex=++z;saveLayout(w);}
      return;
    }
    const prefs=GM_getValue(storage,{})[r.id]||{};
    const card=el(root,'section','chat');
    w={id:r.id,card,min:!manual&&!!prefs.min,x:prefs.x,items:[],pending:[],sig:'[]',ro:'',stick:true};
    windows.set(r.id,w);
    card.style.zIndex=++z;card.classList.toggle('mini',w.min);
    const bar=el(card,'header');bar.tabIndex=0;bar.title='Drag horizontally or use the arrow keys';
    w.title=el(bar,'strong');
    w.badge=el(bar,'b','badge');
    w.edit=button(bar,'⋯','Edit group',()=>editGroup(sync.find(w.id)));
    w.fold=button(bar,w.min?'□':'−',w.min?'Restore chat':'Minimize chat',()=>minimize(w,!w.min));
    button(bar,'×','Close chat',()=>close(w));
    drag(w,bar);
    w.log=el(card,'div','log');w.log.setAttribute('role','log');
    w.status=button(card,'','Retry loading',()=>refresh(w),'status');
    const compose=el(card,'form','compose');
    w.attach=button(compose,'','Attach current RO',()=>{
      w.ro=w.ro?'':/^\/work_orders\/(\d+)\/?$/.exec(location.pathname)?.[1]||'';
      attachment(w);remember(w);w.input.focus();
    },'attach');
    attachment(w);
    const line=el(compose,'div','actions');
    w.input=el(line,'textarea');w.input.rows=1;w.input.maxLength=2000;
    w.input.placeholder='Write a message…';w.input.setAttribute('aria-label','Message');
    const send=el(line,'button','send','➤');send.setAttribute('aria-label','Send message');
    compose.onsubmit=WT.guard(async e=>{
      e.preventDefault();
      const text=w.input.value.trim(),ro=w.ro;
      if(send.disabled||!text&&!ro)return;
      send.disabled=true;w.input.value='';w.input.style.height='';w.ro='';attachment(w);w.stick=true;
      try{await sync.enqueue(w.id,text,ro);remember(w);w.input.focus();}
      catch{w.input.value=text;w.ro=ro;attachment(w);w.status.textContent='Could not queue. Please retry.';}
      finally{send.disabled=false;}
    });
    w.input.onkeydown=WT.guard(e=>{
      if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){
        e.preventDefault();(WT.active() && compose.requestSubmit());
      }
      e.stopPropagation();
    });
    w.input.oninput=WT.guard(()=>{
      remember(w);
      w.input.style.height='auto';w.input.style.height=Math.min(w.input.scrollHeight+2,94)+'px';
      sync.fast();mark(w);
    });
    w.log.onscroll=WT.guard(()=>{
      if(w.log.scrollTop<=1&&w.items[0]?.seq>sync.find(w.id)?.from&&!w.failed)refresh(w,true);
      mark(w);
    });
    card.onpointerdown=WT.guard(()=>{card.style.zIndex=++z;saveLayout(w);});
    saveLayout(w);
    sync.restore(w.id).then(draft=>{
      if(!draft||w.changed||!card.isConnected||!WT.active())return;
      w.input.value=draft.text;w.ro=draft.ro;attachment(w);
    }).catch(()=>{w.status.textContent='Draft unavailable.';});
    card.addEventListener('focusin',WT.guard(()=>queueMicrotask(WT.guard(()=>mark(w)))));
    renderChat(w,r,sync.state());layout();
    if(manual){w.input.focus();sync.fast();sync.wake();}
  }
  function renderChat(w,r,s){
    w.title.textContent=(WT.besideOffice?'Tech · ':'')+title(s,r);w.card.setAttribute('aria-label',w.title.textContent);
    w.edit.hidden=r.owner!==s.me;
    w.badge.hidden=!unread(r);w.badge.textContent=String(unread(r));
    attachment(w);
    pending(w).catch(()=>{w.status.textContent='Draft unavailable.';});
    refresh(w);
    mark(w);
  }
  function update(){
    if(!api.ready()){host.hidden=true;toggle.hidden=true;return;}
    const s=sync.state();
    const count=s.rooms.reduce((sum,r)=>sum+unread(r),0);
    total.hidden=!count;total.textContent=String(count);
    toggle.setAttribute('aria-label',count?caption+', '+count+' unread':caption);
    toggle.title=sync.offline()?caption+' · Offline, retrying':caption;
    renderList(s);
    if(s.me&&restoredFor!==s.me){
      restoredFor=s.me;
      const layouts=GM_getValue(storage,{});
      z=Math.max(z,...Object.values(layouts).map(v=>v.z||0));
      for(const [id,pref] of Object.entries(layouts).sort((a,b)=>a[1].z-b[1].z)){
        const room=s.rooms.find(r=>r.id===id);
        if(pref.me===s.me&&pref.open&&room)openChat(room,false);
      }
    }
    for(const w of windows.values()){
      const room=s.rooms.find(r=>r.id===w.id);
      if(!room||lastState?.me!==s.me&&lastState?.me)close(w);
      else renderChat(w,room,s);
    }
    // Only the foreground tab claims incoming windows. Keep unread counts until
    // the recipient actually focuses a conversation at its latest message.
    if(s.me&&document.hasFocus()&&!document.hidden){
      const ticket=storage+'.announced',announced=GM_getValue(ticket,{});
      let changed=false;
      for(const r of s.rooms){
        if(!unread(r)||r.count<=(announced[r.id]||0))continue;
        announced[r.id]=r.count;changed=true;
        if(r.sender!==s.me)openChat(r,false);
      }
      if(changed)(WT.active() && GM_setValue(ticket,announced));
    }
    lastState=s;layout();
  }
  root.addEventListener('keydown',WT.guard(e=>{
    if(e.key==='Escape'&&!panel.hidden)showList(false);
    e.stopPropagation();
  }));
  const menu=GM_registerMenuCommand(WT.person?'Open Technician Messenger':'Open Woody’s Messenger',WT.guard(()=>showList(true)));
  WT.onStop('messenger',()=>{
    if(typeof GM_unregisterMenuCommand==='function')GM_unregisterMenuCommand(menu);
    window.removeEventListener('resize',WT.guard(layout));
    resize.disconnect();watch?.disconnect();toggle.remove();host.remove();windows.clear();
  });
  update();
})();

},
fluids:function(WT){


(() => {
  'use strict';
  const guide = 'https://dashboard.bgprod.com/bg/tool/serviceguides';
  const lifetime = 30 * 60 * 1000;
  const waitingForVIN = 'Waiting for BG’s VIN lookup to load…';
  const lookingUpVIN = 'Looking up BG fluids…';
  const vinNotReady = 'BG’s VIN controls did not become ready. Retry the VIN lookup or select the vehicle manually.';
  const vinNoResult = 'BG has not returned a VIN result. Retry the VIN lookup or select the vehicle manually.';
  const vinDelayed = job => job.status === vinNotReady || /^BG has not returned a VIN result/.test(job.status);
  const clean = value => (value || '').replace(/\s+/g, ' ').trim();
  const norm = value => clean(value).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const txt = element => clean(element?.textContent);
  const $ = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  function el(tag, text = '') {
    const item = document.createElement(tag);
    item.textContent = text;
    return item;
  }
  function button(label, action) {
    const b = el('button', label);
    b.type = 'button';
    b.className = location.origin === new URL(guide).origin ? 'btn btn-default btn-sm' : 'wbg-button';
    b.addEventListener('click', WT.guard(action));
    return b;
  }
  function system(label) {
    const s = norm(label);
    if (/\bfront (?:axle |axle assembly )?diff(?:erential)?\b|\bdiff(?:erential)? front\b/.test(s)) return 'Front differential';
    if (/\brear (?:axle |axle assembly )?diff(?:erential)?\b|\bdiff(?:erential)? rear\b/.test(s)) return 'Rear differential';
    if (/\btransfer case\b/.test(s)) return 'Transfer case';
    if (/\bpower steering\b/.test(s)) return 'Power steering';
    if (/\btransmission\b/.test(s)) return 'Transmission';
    if (/\bbrake (?:fluid|service)\b/.test(s)) return 'Brakes';
    if (/\bcool(?:ant|ing system)\b/.test(s)) return 'Cooling system';
    if (/\b(?:engine oil|oil change)\b/.test(s)) return 'Engine oil';
    return '';
  }
  function readGuide(root) {
    const details = $('.vehicle-details', root);
    const vehicle = txt(details?.querySelector('h3'));
    const panels = all('.tab-content > .tab-pane', root);
    if (!vehicle || !panels.length) return null;
    const [engine, transmission] = all('p', details).map(txt);
    const share = details.querySelector('[data-clipboard-text]')?.dataset.clipboardText;
    let transmissionCode = '';
    if (share) {
      try { transmissionCode = new URL(share).searchParams.get('transmission') || ''; } catch {}
    }
    const groups = [];
    let transmissionGuide = '';
    for (const panel of panels) {
      const service = txt($('h2', panel));
      if (system(service) === 'Transmission' && share && /^\d+$/.test(panel.id)) {
        try {
          const link = new URL(share);
          if (link.origin + link.pathname === guide && link.searchParams.get('transmission') === transmissionCode) {
            link.searchParams.set('service', panel.id);
            transmissionGuide = link.href;
          }
        } catch {}
      }
      for (const container of all('.capacities-section .capacities-container', panel)) {
        const header = container.previousElementSibling;
        const component = header?.matches('h4.section-title') ? txt(header) : '';
        const target = /drive\s*line/i.test(service) ? system(component) : system(service);
        for (const row of all('.callout', container)) {
          const capacity = all('.capacities-item h2', row).map(txt).filter(Boolean).join(' / ');
          const variant = txt($('.badge', row));
          if (capacity) groups.push({ service, component, target, variant, capacity });
        }
      }
      for (const section of all('.fluids', panel)) {
        if (!all('h3', section).some(h => /^compatible fluids$/i.test(txt(h)))) continue;
        for (const row of all('.fluids-container .callout', section)) {
          const labeled = name => {
            const label = all('.spec-label', row).find(n => txt(n).toLowerCase() === name);
            return label?.nextElementSibling;
          };
          const oemNode = labeled('oem fluid') || $('.fluids-item h4.text-slate', row);
          const bgNode = labeled('bg fluid') || $('.fluids-item h4.text-blue', row);
          const oem = txt(oemNode), bg = txt(bgNode);
          if (!oem && !bg) continue;
          const note = oemNode ? all('p', oemNode.parentElement).map(txt).filter(Boolean).join(' ') : '';
          let component = '';
          const group = row.closest('.fluids-section');
          if (group) {
            let block = row;
            while (block.parentElement !== group) block = block.parentElement;
            for (let prev = block.previousElementSibling; prev; prev = prev.previousElementSibling) {
              const header = $('h4.section-title', prev);
              if (header) { component = txt(header); break; }
            }
          }
          const variant = txt($('.badge', row));
          const target = /drive\s*line/i.test(service) ? system(component) : system(service);
          const entry = { service, target, component, variant, oem, bg, note };
          if (!groups.some(g => JSON.stringify(g) === JSON.stringify(entry))) groups.push(entry);
        }
      }
    }
    return { vehicle, engine, transmission, transmissionCode, groups, transmissionGuide };
  }
  function fluidText(entry) {
    if (entry.capacity) return 'Capacity · ' + entry.capacity;
    return [entry.oem && 'OEM fluid · ' + [entry.oem, entry.note].filter(Boolean).join(' — '), entry.bg && 'BG fluid · ' + entry.bg].filter(Boolean).join('  |  ');
  }
  function shopFluid(entry) {
    if (entry.target === 'Transmission' && norm(entry.oem) === 'dexron hp automatic transmission fluid') {
      return { ...entry, bg: 'BG 315' };
    }
    return entry;
  }
  const jobKey = id => 'bg:job:' + id;
  const pendingKey = origin => 'bg:pending:' + origin;
  const active = job => job && Date.now() - job.started < lifetime &&
    GM_getValue(pendingKey(job.origin)) === job.id;

  const pingKey = id => 'bg:ping:' + id;
  const aliveKey = id => 'bg:alive:' + id;
  let respondingTo;
  function interrupt(job, message, offerSignIn = false) {
    const latest = job && GM_getValue(jobKey(job.id));
    if (!active(latest) || latest.done) return;
    (WT.active() && GM_setValue(jobKey(job.id), { ...latest, done:true, interrupted:true, offerSignIn, status:message,
      choices:null, reviewFit:null, manualForm:null, formCommand:null, draft:null }));
  }

  if (location.hostname === 'dashboard.bgprod.com') {
    startGuide();
  } else {
    startRO();
  }

  function fitmentText(result) {
    return [result.vehicle, result.engine, result.transmission, result.transmissionCode].filter(Boolean).join(' · ');
  }
  function confirmGuide(job, result) {
    if (!active(job) || GM_getValue(jobKey(job.id))?.done) return null;
    const done = { ...job, draft: null, done: true, status: 'BG lookup complete.' };
    if (result.groups.length) {
      const saved = { ...result, savedAt: Date.now(), started: job.started };
      const fitment = fitmentText(result);
      const key = job.cache + ':' + fitment;
      const existing = GM_getValue(key);
      if (!existing || existing.started <= job.started) (WT.active() && GM_setValue(key, saved));
      const previous = GM_getValue(job.cache);
      if (!previous || previous.started <= job.started) (WT.active() && GM_setValue(job.cache, { key, started: job.started }));
      done.result = saved;
    } else done.status = 'BG lists no compatible fluid or capacity entries for this configuration.';
    (WT.active() && GM_setValue(jobKey(job.id), done));
    return done;
  }

  function compatibleEngines(ro, decoded) {
    if (!ro) return true;
    // Shop-Ware may include an engine identifier that BG omits, e.g. "(LG8)".
    const code = value => value.match(/\(([a-z0-9-]*\d[a-z0-9-]*)\)/i)?.[1].toUpperCase();
    if (code(ro) && code(decoded) && code(ro) !== code(decoded)) return false;
    const simplify = value => norm(value.replace(/\([a-z0-9-]*\d[a-z0-9-]*\)/ig, ''))
      .replace(/\bi([3468])\b/g, 'l$1').replace(/\b(v|l) (\d)\b/g, '$1$2')
      .replace(/\b(?:gasoline|gas|fi|mfi|mpfi)\b/g, '').replace(/\s+/g, ' ').trim();
    const first = simplify(ro), second = simplify(decoded);
    if (first && first === second) return true;
    // A short RO entry such as "3.1L" can agree with a more detailed VIN result.
    for (const [shorter, longer] of [[first, second], [second, first]]) {
      if (/^\d+(?: \d+)?l(?: [vlh]\d+)?$/.test(shorter) &&
          (' ' + longer + ' ').includes(' ' + shorter + ' ') &&
          !/\b(?:diesel|hybrid|turbo|supercharged|electric|cng|lpg)\b/.test(longer)) return true;
    }
    return false;
  }

  function matchingTransmissions(options, description) {
    if (!description) return options;
    // Treat codes as whole tokens. For example, BG spells 4T65E as 4T65-E.
    const words = norm(description.replace(/-/g, '')).split(' ');
    const codes = options.filter(o => words.includes(norm(o.value.replace(/-/g, ''))));
    const speed = value => norm(value).match(/\b(\d+) ?(?:speed|spd)\b/)?.[1];
    const kind = value => norm(value).match(/\b(automatic|manual|cvt)\b/)?.[1];
    const speeds = speed(description), type = kind(description);
    if (!codes.length) {
      // Unrecognized codes or qualifiers require review, even for a single BG option.
      const remainder = norm(description).replace(/\b\d+ ?(?:speed|spd)\b/g, '')
        .replace(/\b(?:automatic|manual|transaxle|transmission|cvt|with|overdrive)\b/g, '').trim();
      if (remainder || (!speeds && !type)) return [];
    }
    return (codes.length ? codes : options).filter(o =>
      (!speeds || speeds === speed(txt(o))) && (!type || type === kind(txt(o))));
  }

  function startGuide() {
    const url = new URL(location.href);
    const launch = new URLSearchParams(url.hash.slice(1)).get('woodysLookup');
    const legacy = url.searchParams.get('woodysLookup');
    const token = launch || legacy || sessionStorage.getItem('woodys-bg-lookup');
    if (!token || !/^[\da-f-]{36}$/i.test(token)) return;
    const job = GM_getValue(jobKey(token));
    if (!active(job) || job.done) return;
    if (respondingTo !== token) {
      respondingTo = token;
      const reply = () => {
        if (active(job) && !GM_getValue(jobKey(token))?.done) (WT.active() && GM_setValue(aliveKey(token), Date.now()));
      };
      GM_addValueChangeListener(pingKey(token), WT.guard(reply));
      reply();
    }
    sessionStorage.setItem('woodys-bg-lookup', token);
    if (legacy) {
      url.searchParams.delete('woodysLookup');
      url.hash = '';
      location.replace(url.href);
      return;
    }
    if (launch) {
      url.hash = '';
      history.replaceState(history.state, '', url.href);
    }
    const box = el('aside');
    box.style.cssText = 'background:#f1f7fa;border:1px solid #a9b9c3;padding:12px;margin:8px;color:#21333d';
    const heading = el('strong', 'Woody’s RO ' + job.ro + ' · ' + job.title);
    const message = el('div');
    box.append(heading, message);
    document.body.prepend(box);
    function status(text) {
      message.textContent = text;
      if (active(job) && !GM_getValue(jobKey(token))?.done) (WT.active() && GM_setValue(jobKey(token), { ...GM_getValue(jobKey(token)), status: text, ready: true }));
    }
    const selectionKey = 'woodys-bg-selection-' + token;
    const result = readGuide(document);
    if (result) {
      const selected = JSON.parse(sessionStorage.getItem(selectionKey) || 'null');
      const submittedVin = sessionStorage.getItem('woodys-bg-submitted-' + token);
      if (selected && submittedVin === job.vin && url.searchParams.get('lookup') === 'vin' &&
          norm(result.vehicle) === norm(selected.vehicle) && norm(result.engine) === norm(selected.engine) &&
          norm(result.transmissionCode) === norm(selected.code)) {
        const done = confirmGuide(job, result);
        if (done) {
          sessionStorage.removeItem(selectionKey);
          sessionStorage.removeItem('woodys-bg-lookup');
          sessionStorage.removeItem('woodys-bg-submitted-' + token);
          message.textContent = done.status + ' Return to the repair order.';
          return;
        }
      }
      if (selected) {
        status('BG returned a different vehicle configuration. Select the vehicle by year, make and model on the repair order.');
        return;
      }
      const prompt = 'Review ' + fitmentText(result) + ' and select Use these BG specs here or on the RO.';
      message.textContent = prompt;
      (WT.active() && GM_setValue(jobKey(token), { ...job, draft: result, status: prompt }));
      const use = button('Use these BG specs for RO ' + job.ro, () => {
        if (!active(job)) { message.textContent = 'This lookup expired or was replaced. Start again from the RO.'; return; }
        const done = confirmGuide(job, result);
        if (!done) return;
        sessionStorage.removeItem('woodys-bg-lookup');
        use.disabled = true;
        message.textContent = done.status + ' Return to the repair order.';
      });
      box.append(use);
      return;
    }
    // BG can mount or replace its tabs after the manager starts at DOMContentLoaded.
    // Read the current form on each pass, including when validating the final search.
    const form = () => $('#serviceGuideForm') || $('form:has(select[name="service"])');
    const field = name => form()?.querySelector('select[name="' + name + '"]');
    function formButton(selector, label) {
      const root = form();
      return root && ($(selector, root) || all('button', root).find(b => txt(b) === label));
    }
    const vinTab = () => formButton('button[data-tab="vin"]', 'VIN');
    const manualTab = () => formButton('button[data-tab="makemodel"]', 'Make/Model');
    const lookupButton = () => formButton('button.sg-lookup-btn', 'Lookup');
    const vinInput = () => form()?.querySelector('input.sg-vin-input, input[placeholder*="17-digit VIN" i]');
    const vinValue = () => vinInput()?.value.trim().toUpperCase() || '';
    const openedAt = Date.now();
    let manual = !job.vin || job.manual;
    let timer, searching = false, lookupSent = false;
    let preparedInput, requestedTab, retryTabAt = 0, notifyAgainAt = 0;
    document.addEventListener('click', WT.guard(event => {
      if (event.target.closest('#vin-search-button')) {
        sessionStorage.setItem('woodys-bg-submitted-' + token, vinValue());
      }
      const clicked = event.target.closest('button');
      if (!clicked || !form()?.contains(clicked)) return;
      // BG may click its default Make/Model tab during setup.
      if (event.isTrusted && clicked === manualTab()) manual = true;
      if (event.isTrusted && clicked === vinTab()) manual = false;
      if (clicked === lookupButton()) lookupSent = true;
    }), true);
    function select(s, option) {
      if (!option || option.selected) return;
      s.value = option.value;
      (WT.active() && s.dispatchEvent(new Event('change', { bubbles: true })));
    }
    function selectService() {
      const service = field('service');
      if (!service) return true;
      const services = Array.from(service.options);
      select(service, services.find(o => txt(o) === 'Transmission Service') ||
        services.find(o => txt(o) === 'Brake Service'));
      return service.isConnected && !!service.value;
    }
    function beginVIN() {
      if (!selectService()) return;
      const tab = vinTab();
      const now = Date.now();
      if (tab?.disabled) return;
      if (tab && !tab.classList.contains('active') && (tab !== requestedTab ||
          (retryTabAt && now >= retryTabAt && !vinInput()?.getClientRects().length))) {
        retryTabAt = tab === requestedTab ? 0 : now + 2000;
        requestedTab = tab;
        (WT.active() && tab.click());
      }
      const input = vinInput();
      if (!input?.getClientRects().length || input.disabled || input.readOnly) return;
      if (vinValue() && vinValue() !== job.vin) return;
      if (input !== preparedInput || !vinValue()) {
        preparedInput = input;
        input.value = job.vin;
        notifyAgainAt = now + 2000;
        for (const type of ['input', 'keyup', 'change']) (WT.active() && input.dispatchEvent(new Event(type, { bubbles: true })));
      } else if (notifyAgainAt && now >= notifyAgainAt && lookupButton()?.disabled) {
        // Event handlers can attach after the input itself. Notify once more, never resubmit.
        notifyAgainAt = 0;
        (WT.active() && input.dispatchEvent(new Event('input', { bubbles: true })));
      }
      const lookup = lookupButton();
      if (lookupSent || !lookup?.getClientRects().length || lookup.disabled || vinValue() !== job.vin) return;
      lookupSent = true;
      status(lookingUpVIN);
      (WT.active() && lookup.click());
    }
    function advanceVIN() {
      if (manual || searching || !job.vin) return;
      if (!lookupSent) { beginVIN(); return; }
      if (vinValue() !== job.vin) return;
      const values = ['year', 'make', 'model', 'engine'].map(name => clean($('#' + name + '-result')?.value));
      if (!values.every(Boolean)) return;
      const [year, make, model, engine] = values;
      const vehicle = [year, make, model].join(' ');
      const latest = GM_getValue(jobKey(token));
      const fit = [vehicle, engine].join(' · ');
      if ((norm(vehicle) !== norm(job.title) || !compatibleEngines(job.engine, engine)) && latest.approvedFit !== fit) {
        if (latest.reviewFit !== fit) {
          (WT.active() && GM_setValue(jobKey(token), { ...latest, reviewFit:fit, approvedFit:null, choices:null, choice:null,
            status:'Compare the VIN result with this repair order before continuing.' }));
        }
        return;
      }
      const selectBox = $('#transmission-select');
      const search = $('#vin-search-button');
      if (!selectBox || !search) return;
      const options = Array.from(selectBox.options).filter(o => o.value && !o.disabled);
      if (!options.length) return;
      const candidates = matchingTransmissions(options, job.transmission);
      const offered = candidates.length ? candidates : options;
      const chosen = offered.find(o => o.value === latest.choice) ||
        (candidates.length === 1 ? candidates[0] : null);
      if (!chosen) {
        const choices = offered.map(o => ({value:o.value, label:txt(o)}));
        if (JSON.stringify(choices) !== JSON.stringify(latest.choices)) {
          const prompt = candidates.length ? 'Choose the vehicle’s transmission to finish the BG lookup.' :
            'BG could not match the RO transmission (' + job.transmission + '). Verify the code and select the installed transmission.';
          (WT.active() && GM_setValue(jobKey(token), { ...latest, choices, status:prompt }));
        }
        return;
      }
      select(selectBox, chosen);
      if (search.disabled || selectBox.value !== chosen.value) return;
      searching = true;
      sessionStorage.setItem(selectionKey, JSON.stringify({ vehicle, engine, code:chosen.value }));
      (WT.active() && GM_setValue(jobKey(token), { ...latest, choices:null, status:'Reading BG fluid specifications…' }));
      (WT.active() && search.click());
    }
    function readManualForm() {
      const fields = [];
      const names = ['language', 'service', 'year', 'make', 'model', 'engine', 'transmission'];
      for (const name of names) {
        const control = field(name);
        if (!control) continue;
        fields.push({ name, value:control.value, disabled:control.disabled,
          options:Array.from(control.options).filter(o => o.value && !o.disabled).map(o => ({value:o.value, label:txt(o)})) });
      }
      const search = $('#service-guide-search-button');
      return {fields, canSearch:!!search && !search.disabled};
    }
    function syncManualForm() {
      if (!manual || searching || !active(job)) return;
      const latest = GM_getValue(jobKey(token));
      const model = readManualForm();
      const state = JSON.stringify(model);
      const command = latest.formCommand;
      if (command && command.state === state && command.state === JSON.stringify(latest.manualForm)) {
        if (command.name === 'search' && model.canSearch) {
          searching = true;
          (WT.active() && GM_setValue(jobKey(token), { ...latest, formCommand:null, manualForm:null, status:'Reading BG fluid specifications…' }));
          (WT.active() && $('#service-guide-search-button').click());
        } else {
          const control = field(command.name);
          const option = model.fields.find(f => f.name === command.name && !f.disabled)?.options.find(o => o.value === command.value);
          if (option && control) select(control, Array.from(control.options).find(o => o.value === option.value));
          const updated = GM_getValue(jobKey(token));
          if (active(updated) && !updated.done && updated.formCommand?.state === state) {
            (WT.active() && GM_setValue(jobKey(token), { ...updated, manualForm:readManualForm(), formCommand:null }));
          }
        }
        return;
      }
      if (command || state !== JSON.stringify(latest.manualForm)) {
        (WT.active() && GM_setValue(jobKey(token), { ...latest, manualForm:model, formCommand:null,
          status:'Select the vehicle configuration on this repair order.' }));
      }
    }
    function manualLookup() {
      manual = true;
      sessionStorage.removeItem(selectionKey);
      if (!form()) return;
      selectService();
      (WT.active() && manualTab()?.click());
      status('Loading BG vehicle options…');
      syncManualForm();
    }
    if (!manual) {
      status(waitingForVIN);
      box.append(button('Use year / make / model', manualLookup));
    }
    // BG updates its selects asynchronously and can replace the form with the guide.
    function stopWatching() {
      clearInterval(timer);
      GM_removeValueChangeListener(commands);
    }
    function advance() {
      if (!active(job) || GM_getValue(jobKey(token))?.done) { stopWatching(); return; }
      if ($('.vehicle-details') && $('.tab-content > .tab-pane')) {
        stopWatching(); box.remove(); startGuide(); return;
      }
      if (searching) return;
      if (!form()) {
        if (Date.now() - openedAt >= 15000)
          interrupt(job, 'BG did not show the service guide. Check the BG sign-in session, then retry the lookup.', true);
        return;
      }
      if (manual && !GM_getValue(jobKey(token))?.manualForm) manualLookup();
      else if (manual) syncManualForm();
      else advanceVIN();
    }
    const commands = GM_addValueChangeListener(jobKey(token), WT.guard((_key, _old, next, remote) => {
      if (remote && (next?.formCommand || next?.approvedFit || next?.choice)) advance();
    }));
    timer = setInterval(WT.guard(advance), 600);
  }

  function serviceIcon(label) {
    const paths = [
      [/vehicle/i, 'M3 15V11L5 6h14l2 5v7h-3v-2H6v2H3z M4 11h16 M6 13h2m8 0h2'],
      [/filter/i, 'M5 5c0-3 14-3 14 0s-14 3-14 0v14c0 3 14 3 14 0V5 M9 9v9m3-9v10m3-10v9'],
      [/differential|axle/i, 'M2 7h3v10H2z M19 7h3v10h-3z M5 12h4m6 0h4 M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0'],
      [/transmission/i, 'M5 5v14m7-14v14m7-14v7H5 M3 4h4m3 0h4m3 0h4'],
      [/steering/i, 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0 M3 11h6l3 3 3-3h6 M12 14v7'],
      [/brake/i, 'M12 3a9 9 0 1 0 9 9h-4a5 5 0 0 0-5-5z M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0'],
      [/transfer|service/i, 'M9 3h6l1 3 3 1 2 4-2 2v3l-3 2-1 3H9l-1-3-3-2v-3l-2-2 2-4 3-1z M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0'],
    ];
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', paths.find(([pattern]) => pattern.test(label))?.[1] ||
      'M12 2C10 6 4 12 4 15a8 8 0 0 0 16 0c0-3-6-9-8-13z');
    for (const [key, value] of Object.entries({ viewBox: '0 0 24 24', width: 22, height: 22,
      fill: 'none', stroke: 'currentColor', 'stroke-width': 1.7, 'stroke-linejoin': 'round',
      'stroke-linecap': 'round', 'aria-hidden': 'true' })) svg.setAttribute(key, value);
    svg.append(path);
    return svg;
  }

  // BG can append a short code to the differential fluid badge but omit it on the capacity.
  function differentialVariant(variant) {
    const label = clean(variant);
    if (/^standard(?: std)?$/i.test(label)) return 'Standard';
    if (/^w\s*\/\s*lsd(?: lsd)?$/i.test(label)) return 'W/ LSD';
    return variant;
  }

  // Only combine specifications that BG identifies as the same component and variant.
  function specRows(groups) {
    const rows = new Map();
    for (const g of groups) {
      const differential = g.target === 'Front differential' || g.target === 'Rear differential';
      const component = differential ? clean(g.component).toLowerCase() : g.component;
      const variant = differential ? differentialVariant(g.variant) : g.variant;
      const key = JSON.stringify([component || '', variant || '']);
      if (!rows.has(key)) rows.set(key, { component: g.component, variant, fluids: [], capacities: [] });
      const row = rows.get(key);
      if (g.capacity) {
        if (!row.capacities.includes(g.capacity)) row.capacities.push(g.capacity);
      } else row.fluids.push(g);
    }
    return [...rows.values()].flatMap(row => (row.fluids.length ? row.fluids : [{}]).map(g => ({
      component: row.component, variant: row.variant, oem: [g.oem, g.note].filter(Boolean).join(' — '),
      bg: g.bg, capacity: row.capacities.join(' / '), capacities: row.capacities
    })));
  }

  function box(tag, cls, value) {
    const item = el(tag, value);
    item.className = cls;
    return item;
  }

  function specCard(name, row) {
    const card = box('div', 'wbg-row wbg-feature');
    const label = box('div', 'wbg-name'), tile = box('span', 'wbg-icon');
    tile.append(serviceIcon(name));
    const title = el('strong', name);
    const detail = [norm(row.component) !== norm(name) && row.component, row.variant].filter(Boolean).join(' · ');
    if (detail) title.append(el('small', detail));
    label.append(tile, title);
    card.append(label);
    for (const [heading, value] of [['OEM Fluid', row.oem], ['BG Fluid', row.bg], ['Capacity', row.capacity]]) {
      const cell = box('div', 'wbg-cell');
      const content = box('div', 'wbg-value', value || '—');
      if (heading === 'Capacity' && value) {
        content.replaceChildren();
        for (const part of value.split(' / ')) {
          const match = part.match(/^([\d.,]+)\s+(.+)$/);
          const amount = el('span', part);
          if (match) amount.replaceChildren(el('b', match[1]), document.createTextNode(' ' + match[2]));
          content.append(amount);
        }
      }
      cell.append(box('span', 'wbg-label', heading), content);
      card.append(cell);
    }
    return card;
  }

  function serviceTabs(v, groups) {
    const names = [...new Set(groups.map(g => g.target || g.service))];
    if (v.result.transmission && !names.includes('Transmission')) names.push('Transmission');
    if (!names.length) return;
    const tabs = box('div', 'wbg-services'), panel = box('div', 'wbg-selection');
    tabs.setAttribute('role', 'tablist');
    tabs.setAttribute('aria-label', 'Fluid service');
    panel.id = 'wbg-service-panel';
    panel.setAttribute('role', 'tabpanel');
    function select(name) {
      v.service = name;
      for (const tab of tabs.children) {
        const active = tab.dataset.service === name;
        tab.tabIndex = active ? 0 : -1;
        tab.setAttribute('aria-selected', String(active));
        if (active) panel.setAttribute('aria-labelledby', tab.id);
      }
      const rows = specRows(groups.filter(g => (g.target || g.service) === name));
      panel.replaceChildren(...rows.map(row => specCard(name, row)));
      if (!rows.length && name === 'Transmission') {
        if (v.result.transmissionGuide) {
          panel.append(el('div', 'BG lists no transmission fluid or capacity for this configuration.'));
          const link = el('a', 'Open BG Transmission Service guide');
          link.href = v.result.transmissionGuide;
          link.target = '_blank';
          link.rel = 'noopener';
          panel.append(link);
        } else {
          panel.append(el('div', 'This lookup contains no transmission specifications.' +
            (v.result.transmissionGuide === undefined ? ' Select Refresh from BG to check the current guide.' : '')));
        }
      }
    }
    for (const [index, name] of names.entries()) {
      const tab = button(name, () => select(name));
      tab.prepend(serviceIcon(name));
      tab.id = 'wbg-service-' + index;
      tab.dataset.service = name;
      tab.setAttribute('role','tab');
      tab.setAttribute('aria-controls',panel.id);
      tab.onkeydown = WT.guard(event => {
        const next = {ArrowRight:(index+1)%names.length, ArrowLeft:(index+names.length-1)%names.length, Home:0, End:names.length-1}[event.key];
        if (next === undefined) return;
        event.preventDefault();
        select(names[next]);
        tabs.children[next].focus();
      });
      tabs.append(tab);
    }
    v.details.append(tabs, panel);
    select(names.includes(v.service) ? v.service : names[0]);
  }

  function startRO() {
    const style = el('style');
    style.textContent = `
      [data-bg-fluid-text]::after{content:attr(data-bg-fluid-text);font-weight:normal;color:#354d58;margin:0 .45em;white-space:normal;overflow-wrap:anywhere}
      .wqa-present [data-bg-fluid-text]::after{display:none}
      [data-bg-active="fluids"] > #woody-prime-guard-oil-filter,.woodys-bg-details[hidden],.woodys-bg-tabs button[hidden],
      [data-bg-active] #woody-prime-guard-oil-filter > button:first-child{display:none!important}
      [data-bg-active]{container-type:inline-size}
      .wbg-head,.woodys-bg-tabs,.woodys-bg-details{font:14px/1.4 system-ui,sans-serif;color:#152841;box-sizing:border-box}
      .wbg-head,.woodys-bg-tabs{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 14px}
      .wbg-head{margin-top:12px;border:1px solid #d5e0ed;border-radius:12px 12px 0 0;background:#fafcff}
      .wbg-head strong{font-size:clamp(15px,2cqi,22px)}.wbg-head small,.wbg-row small{display:block;color:#526581;font-size:12px}
      .wbg-stamp{margin-left:auto;padding-left:12px;border-left:1px solid #cdd9e7;font-size:12px;font-weight:600}
      .woodys-bg-tabs{background:#edf4fb;gap:4px;border:1px solid #d5e0ed;border-top:0}
      [data-bg-active] .wbg-button{
        --wbg-ink:#164d77;--wbg-fill:#eef5fc;--wbg-border:#93afc9;
        display:inline-flex;align-items:center;gap:7px;padding:7px 11px;border-radius:8px;
        color:var(--wbg-ink)!important;background:var(--wbg-fill)!important;border:1px solid var(--wbg-border)!important;
        font:600 13px/1.4 system-ui;cursor:pointer
      }
      [data-bg-active] .wbg-button:hover:enabled{--wbg-fill:#dcebf8;--wbg-border:#5483aa}
      [data-bg-active] .wbg-button:is([aria-pressed=true],[aria-selected=true]),
      [data-bg-active] .wbg-button:is([aria-pressed=true],[aria-selected=true]):hover{--wbg-fill:#155d98;--wbg-ink:white;--wbg-border:#10558e}
      [data-bg-active] .wbg-button:focus-visible{outline:2px solid #10558e;outline-offset:1px}
      [data-bg-active] .wbg-button:disabled{--wbg-ink:#516174;--wbg-fill:#e8edf2;cursor:default}
      .woodys-bg-tabs .wbg-action{margin-left:auto}
      .woodys-bg-details{background:white;border:1px solid #d5e0ed;border-top:0;border-radius:0 0 12px 12px;padding:10px;display:grid;gap:8px}
      .wbg-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr) minmax(0,1.1fr) minmax(0,1fr);align-items:center;gap:12px;padding:12px;border:1px solid #d3ddeb;border-radius:10px;background:#fbfcfe;overflow-wrap:anywhere}
      .wbg-name,.wbg-icon{display:flex;align-items:center;gap:10px}.wbg-icon{flex:none;justify-content:center;width:38px;height:38px;background:#e7f0f8;color:#155882;border-radius:9px}
      .wbg-cell{padding-left:12px;border-left:1px solid #cbd7e5}.wbg-label{display:inline-block;background:#e7edf5;border-radius:9px;padding:1px 7px;text-transform:uppercase;color:#384e68;font-size:10px;font-weight:700;letter-spacing:.03em}
      .wbg-value{margin-top:4px}.wbg-feature{border-color:#74b0ef;background:#eff6fd}.wbg-feature .wbg-cell:nth-child(3){color:#0967b8;font-weight:650}
      .wbg-feature .wbg-cell:last-child{border:1px solid #dce8f5;background:white;border-radius:9px;padding:8px}.wbg-feature .wbg-cell:last-child .wbg-value{display:flex;flex-wrap:wrap;gap:8px;color:#405d7b}.wbg-value b{font-size:1.5em;color:#0767b7}
      .wbg-head>div:nth-child(2){flex:1 1 180px;min-width:0}
      .wbg-action::before{content:'↻' / '';font-size:17px;line-height:1}
      .wbg-feature .wbg-value span+span{border-left:1px solid #ccd9ea;padding-left:8px}
      @container(min-width:900px){.wbg-row{padding:16px;font-size:16px}.wbg-name strong{font-size:18px}.wbg-icon{width:46px;height:46px}.wbg-head{padding:15px}.woodys-bg-tabs button{font-size:15px}.wbg-feature .wbg-value b{font-size:1.8em}}
      .wbg-services{display:flex;gap:3px;overflow-x:auto;padding:3px}.woodys-bg-details .wbg-services button{white-space:nowrap;flex:none;border-radius:5px;font-size:12px;padding:4px 8px}.wbg-services svg{width:16px;height:16px}.wbg-selection{display:grid;gap:4px;min-width:0}.woodys-bg-details{grid-template-columns:minmax(0,1fr);gap:5px}
      .wbg-row.wbg-feature{padding:8px 10px}.wbg-feature .wbg-icon{width:34px;height:34px}
      .wbg-services{flex-wrap:wrap}
      .wbg-dialog{box-sizing:border-box;width:min(560px,calc(100vw - 32px));max-height:calc(100dvh - 36px);margin:auto;padding:0;border:1px solid #bacbdd;border-radius:14px;background:white;color:#182e45;box-shadow:0 18px 65px #12294340;font:14px/1.45 system-ui,sans-serif;overflow:auto}
      .wbg-dialog::backdrop{background:rgb(16 35 53 / 48%)}
      .wbg-dialog-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 22px;background:#f1f6fc;border-bottom:1px solid #d5e0ed}
      .wbg-dialog h2{margin:0;font:650 20px/1.25 system-ui;color:#183b5c}
      .wbg-dialog-body{padding:20px 22px;display:grid;gap:14px}
      .wbg-dialog-body p{margin:0}.wbg-dialog label{display:grid;gap:4px;font-weight:600}
      .wbg-dialog select{width:100%;min-width:0;height:38px;padding:4px 8px;color:#182e45;background:white;border:1px solid #93abc3;border-radius:6px;font:inherit}
      .wbg-dialog .wbg-button{padding:8px 12px;border-radius:7px;border:1px solid #92acc4;background:white;color:#194d79;font:600 14px/1.3 system-ui;cursor:pointer}
      .wbg-dialog .wbg-primary{background:#175989;color:white;border-color:#175989}
      .wbg-dialog button:disabled{opacity:.55;cursor:default}
      .wbg-dialog :focus-visible{outline:2px solid #1566a5;outline-offset:2px}
      .wbg-dialog-head button{flex:none}.wbg-compare,.wbg-manual{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
      .wbg-source{background:#f7f9fc;border:1px solid #d4dfeb;border-radius:9px;padding:12px;overflow-wrap:anywhere}
      .wbg-source:last-child{background:#eff6fc;border-color:#b5cee3}.wbg-source h3{margin:0 0 8px;color:#44627c;font:650 13px/1.3 system-ui}
      .wbg-source strong,.wbg-source span{display:block;margin:3px 0}.wbg-dialog-actions{display:flex;flex-wrap:wrap;gap:8px}
      @media(max-width:480px){.wbg-compare,.wbg-manual{grid-template-columns:1fr}.wbg-dialog-body,.wbg-dialog-head{padding:14px}}
      .wbg-loading{display:flex;align-items:center;gap:8px;padding:9px 12px;border-radius:6px;background:#eff6fc;color:#194d79}
      .wbg-action.wbg-working::before,.wbg-loading::before{content:'';width:4px;height:4px;border-radius:50%;margin:0 8px;background:currentColor;box-shadow:-6px 0 currentColor,6px 0 currentColor;animation:wbg-dots 1.15s infinite}
      @keyframes wbg-dots{0%,100%{background:#9daec0;box-shadow:-6px 0 #185982,6px 0 #9daec0}33%{background:#185982;box-shadow:-6px 0 #9daec0,6px 0 #9daec0}66%{background:#9daec0;box-shadow:-6px 0 #9daec0,6px 0 #185982}}
      @media(prefers-reduced-motion:reduce){.wbg-action.wbg-working::before,.wbg-loading::before{animation:none}}
      @container(max-width:720px){.wbg-row{grid-template-columns:repeat(3,minmax(0,1fr))}.wbg-name{grid-column:1/-1}}
      @container(max-width:460px){.wbg-row{grid-template-columns:1fr}.wbg-cell{border:0;padding:0}.wbg-stamp{margin-left:0}.woodys-bg-tabs{padding:7px;gap:4px}}
    `;
    document.head.append(style);
    const openedTabs = new Map();
    let view, queued = false;
    function readRO() {
      const card = $('.job-detail-vehicle-container .js-job-header-vehicle-toggle-section');
      const ro = location.pathname.match(/^\/work_orders\/(\d+)\/?$/)?.[1];
      if (!card || !ro) return null;
      const title = txt($('.job-header-item-heading-main', card.parentElement));
      if (!title) return null;
      const raw = txt($('.vin-box', card)).replace(/\s/g, '').toUpperCase();
      const vin = /^[A-HJ-NPR-Z0-9]{17}$/.test(raw) ? raw : '';
      const field = re => txt(all(':scope > .job-header-item > strong', card).find(s => re.test(txt(s)))?.nextElementSibling);
      const engine = field(/^engine\s*:/i), transmission = field(/^transmission\s*:/i);
      const signature = JSON.stringify([vin || 'RO ' + ro, norm(title), norm(engine), norm(transmission)]);
      return { card, ro, title, vin, engine, transmission, cache: 'bg:fit:' + signature, origin: ro + ':' + signature };
    }
    function showTab(v, fluids) {
      v.card.dataset.bgActive = fluids ? 'fluids' : 'oil';
      v.oil.setAttribute('aria-pressed', String(!fluids));
      v.fluids.setAttribute('aria-pressed', String(fluids));
      v.details.hidden = !fluids;
      syncHeader(v);
    }
    function syncHeader(v) {
      const fluids = v.card.dataset.bgActive === 'fluids';
      const panel = $('#woody-prime-guard-oil-filter', v.card);
      const source = fluids ? v.result : panel?.dataset;
      const values = [source?.vehicle || v.title,
        [source?.engine || v.engine, (fluids && source?.transmission) || v.transmission, fluids && source?.transmissionCode].filter(Boolean).join(' · '),
        source?.savedAt ? 'Looked up ' + new Date(Number(source.savedAt)).toLocaleString() : 'Awaiting lookup',
        fluids ? (v.question ? 'Review lookup' : v.busy ? 'Looking up BG fluids…' : source ? 'Refresh from BG' : 'Look up BG fluids') : panel?.querySelector('button')?.textContent || 'Look Up Oil Filter'];
      for (const [i, elem] of [v.titleNode, v.fitment, v.time, v.action].entries()) {
        if (elem.textContent !== values[i]) elem.textContent = values[i];
      }
      v.action.classList.toggle('wbg-working', Boolean(fluids && v.busy && !v.question));
      v.action.disabled = fluids ? !!v.busy && !v.question : !!panel?.querySelector('button')?.disabled;
    }
    function annotate(result) {
      // Quick Add and Maintenance Colors use this same wrapper. Create it when
      // both are absent so Fluid Specs can also run as a standalone userscript.
      if (result) {
        for (const note of all('.service-item .inspection-note .note-text')) {
          if (note.hasAttribute('data-woodys-quick-lines') || note.isContentEditable || $('textarea,input,[contenteditable="true"]', note)) continue;
          for (const node of Array.from(note.childNodes)) {
            if (node.nodeType !== Node.TEXT_NODE) continue;
            const parts = node.textContent.split(/(\r\n|\r|\n)/);
            const match = text => text.match(/^(.*?)\s+is\s+(not\s+(?:yet\s+)?due|over\s*due|past\s+due|due)\b/i);
            if (!parts.some(p => match(p) && system(match(p)[1]))) continue;
            node.replaceWith(...parts.map(p => {
              const m = match(p);
              if (!m || !system(m[1])) return p;
              const span = el('span', p);
              span.dataset.woodysMaintenance = /^not/i.test(m[2]) ? 'not-due' : 'due';
              return span;
            }));
          }
        }
      }
      for (const span of all('[data-woodys-maintenance], [data-bg-fluid-text], [data-bg-specs]')) {
        const label = txt(span).split(/\s+is\s+/i)[0];
        const target = /\b(?:service|flush|exchange|fluid change|oil change)\b/i.test(label) ? system(label) : '';
        const entries = target && result && span.matches('.inspection-note .note-text [data-woodys-maintenance]') &&
          !span.isContentEditable ? result.groups.filter(g => g.target === target) : [];
        const data = entries.length ? JSON.stringify({ name: target, rows: specRows(entries) }) : '';
        if (data && data !== span.dataset.bgSpecs) span.dataset.bgSpecs = data;
        if (!data && span.hasAttribute('data-bg-specs')) span.removeAttribute('data-bg-specs');
        const uniqueValue = rows => {
          const values = [...new Set(rows.map(fluidText))];
          return values.length === 1 ? values[0] : '';
        };
        const fluids = uniqueValue(entries.filter(g => !g.capacity));
        const capacity = uniqueValue(entries.filter(g => g.capacity && !g.variant));
        const text = [fluids, entries.some(g => g.capacity && g.variant) ? '' : capacity].filter(Boolean).join('  |  ');
        if (text && span.dataset.bgFluidText !== text) span.dataset.bgFluidText = text;
        if (!text && span.hasAttribute('data-bg-fluid-text')) span.removeAttribute('data-bg-fluid-text');
      }
    }
    function watchJob(v, id) {
      if (v.watched === id) return;
      if (v.jobListener != null) GM_removeValueChangeListener(v.jobListener);
      clearInterval(v.watchdog);
      clearTimeout(v.expiryTimer);
      v.watched = id;
      v.jobListener = id ? GM_addValueChangeListener(jobKey(id), WT.guard(schedule)) : null;
      const job = id && GM_getValue(jobKey(id));
      if (!job || job.done || !active(job)) return;
      v.expiryTimer = setTimeout(WT.guard(schedule), job.started + lifetime - Date.now() + 1);

      // Tab handles and onclose callbacks disappear when Shop-Ware reloads.
      // Probe the guide again from each new document, including for older pending jobs.
      let watchingSince = Date.now(), lastCheck = watchingSince;
      let stage = job.status, stageSince = watchingSince;
      (WT.active() && GM_setValue(pingKey(id), crypto.randomUUID()));
      v.watchdog = setInterval(WT.guard(() => {
        const current = GM_getValue(jobKey(id));
        if (!active(current) || current.done) { clearInterval(v.watchdog); return; }
        const now = Date.now();
        if (now - lastCheck > 15000) watchingSince = stageSince = now; // allow tabs to wake up
        lastCheck = now;
        if (current.status !== stage || questionTitle(current)) {
          stage = current.status;
          stageSince = now;
        }
        if (current.draft) return; // already delivered, can be accepted with BG closed
        const lastReply = GM_getValue(aliveKey(id)) || 0;
        if (now - Math.max(watchingSince, lastReply) >= 20000) {
          interrupt(current, current.ready || lastReply ?
            'BG stopped responding. Its tab may have closed or your session may have expired. Retry the lookup.' :
            'BG did not open the guide. Check the BG sign-in session, then retry the lookup.', true);
        } else if (now - stageSince >= 60000) {
          interrupt(current, 'BG stopped making progress. Retry the lookup or check your BG session.', true);
        } else if (now - stageSince >= 20000 && current.ready && [waitingForVIN, lookingUpVIN].includes(current.status)) {
          (WT.active() && GM_setValue(jobKey(id), { ...current, status:current.status === waitingForVIN ? vinNotReady : vinNoResult }));
        }
        if (!GM_getValue(jobKey(id))?.done) (WT.active() && GM_setValue(pingKey(id), crypto.randomUUID()));
        schedule();
      }), 5000);
    }
    function questionTitle(job) {
      if (job.draft) return 'Use these fluid specifications?';
      if (job.reviewFit) return 'Is this the same vehicle?';
      if (job.choices?.length) return 'Which transmission is installed?';
      if (job.manualForm) return 'Select the vehicle configuration';
      if (vinDelayed(job)) return 'BG VIN lookup delayed';
      if (/^BG returned a different vehicle configuration/.test(job.status)) return 'Select the vehicle manually';
      return '';
    }
    function vehicleCard(source, vehicle, ...details) {
      const card = box('section', 'wbg-source');
      card.append(el('h3', source), el('strong', vehicle));
      for (const detail of details.filter(Boolean)) card.append(el('span', detail));
      return card;
    }
    function showQuestion(v) {
      if (v.dialog?.isConnected && !v.dialog.open) v.dialog.showModal();
    }
    function update(v) {
      const id = GM_getValue(pendingKey(v.origin));
      watchJob(v, id);
      const job = id && GM_getValue(jobKey(id));
      const latest = GM_getValue(v.cache);
      const saved = latest && GM_getValue(latest.key);
      const result = job?.result && (!saved || job.result.started >= saved.started) ? job.result : saved;
      const expired = job && !job.done && Date.now() - job.started >= lifetime;
      v.busy = job && !job.done && !expired;
      const status = expired ? 'Lookup expired. Start a new lookup to retry.' : job?.status;
      v.question = v.busy ? questionTitle(job) : '';
      const version = JSON.stringify([id, result?.savedAt, status, job?.choices, job?.choice, job?.reviewFit, job?.manualForm, job?.formCommand]);
      if (v.version !== version) {
        v.version = version;
        const groups = (result?.groups || []).map(shopFluid);
        v.result = result && { ...result, groups };
        const products = [...new Set(groups.map(g => g.bg).filter(Boolean))];
        v.details.dataset.bgProducts = JSON.stringify({rows:products.map(bg => ({bg}))});
        const previousQuestion = v.questionKey;
        const wasOpen = v.dialog?.open;
        v.questionKey = v.question && id + ':' + v.question;
        const keepDialog = v.dialog && previousQuestion === v.questionKey && job?.manualForm;
        if (!keepDialog) {
          v.dialog?.remove();
          v.dialog = null;
        }
        v.details.replaceChildren();
        let content = v.details, actions = v.details;
        if (keepDialog) {
          content = v.dialog.querySelector('.wbg-dialog-body');
          content.replaceChildren();
          actions = box('div', 'wbg-dialog-actions');
        } else if (v.question) {
          const dialog = box('dialog', 'wbg-dialog');
          dialog.setAttribute('aria-labelledby', 'wbg-question-title');
          const head = box('div', 'wbg-dialog-head'), title = el('h2', v.question);
          title.id = 'wbg-question-title';
          head.append(title, button('Later', () => dialog.close()));
          content = box('div', 'wbg-dialog-body');
          actions = box('div', 'wbg-dialog-actions');
          dialog.append(head, content);
          document.body.append(dialog);
          v.dialog = dialog;
        }
        if (status && !v.question) {
          const live = el('div', status);
          live.setAttribute('role', job?.interrupted ? 'alert' : 'status');
          v.details.append(live);
        }
        if (job?.offerSignIn) {
          const signIn = el('a', 'Open BG to sign in');
          signIn.href = guide;
          signIn.target = '_blank';
          signIn.rel = 'noopener';
          v.details.append(signIn);
        }
        if (v.busy && !job.draft) {
          v.details.append(button('Cancel lookup', () => {
            interrupt(job, 'Lookup canceled. You can start a new lookup.');
            schedule();
          }));
        }
        if (v.busy && !job.draft) {
          function send(patch) {
            const latest = GM_getValue(jobKey(id));
            if (!active(latest) || latest.done || readRO()?.origin !== v.origin) return;
            (WT.active() && GM_setValue(jobKey(id), { ...latest, ...patch }));
            schedule();
          }
          if (job.reviewFit) {
            const comparison = box('div', 'wbg-compare');
            comparison.append(vehicleCard('Shop-Ware repair order', v.title, v.engine, v.transmission),
              vehicleCard('BG VIN result', ...job.reviewFit.split(' · ')));
            content.append(el('p', 'Compare the model, trim and engine before using the BG match.'), comparison);
            actions.append(button('Use this BG vehicle', () => {
                if (GM_getValue(jobKey(id))?.reviewFit === job.reviewFit)
                  send({approvedFit:job.reviewFit, reviewFit:null, status:'Checking BG transmissions…'});
              }));
          }
          if (job.manualForm) {
            if (!job.vin) content.append(el('p', 'Shop-Ware did not provide a complete 17-character VIN for this repair order.'));
            const state = JSON.stringify(job.manualForm);
            function change(name, value) {
              const current = GM_getValue(jobKey(id));
              if (!current?.formCommand && JSON.stringify(current?.manualForm) === state)
                send({formCommand:{state, name, value}});
            }
            const fields = box('div', 'wbg-manual');
            content.append(fields);
            for (const f of job.manualForm.fields) {
              const label = el('label', f.name[0].toUpperCase() + f.name.slice(1));
              const select = el('select');
              label.htmlFor = select.id = 'wbg-manual-' + f.name;
              select.style.maxWidth = '100%';
              select.append(new Option('Select ' + f.name + '…', ''));
              for (const opt of f.options) select.append(new Option(opt.label, opt.value));
              select.value = job.formCommand?.name === f.name ? job.formCommand.value : f.value;
              select.disabled = f.disabled || !f.options.length || !!job.formCommand;
              select.onchange = WT.guard(() => { if (select.value) change(f.name, select.value); });
              label.append(select);
              fields.append(label);
            }
            const search = button('Search BG for this vehicle', () => change('search', ''));
            search.disabled = !job.manualForm.canSearch || !!job.formCommand;
            const next = job.manualForm.fields.find(f => !['language','service'].includes(f.name) && !f.value);
            let loading = '';
            if (job.formCommand?.name === 'search') loading = 'Searching BG for this vehicle…';
            else if (job.formCommand) loading = 'Updating BG vehicle options…';
            else if (!job.manualForm.canSearch && next && (next.disabled || !next.options.length))
              loading = 'Waiting for BG to load ' + next.name + ' options…';
            if (loading) {
              const notice = box('div', 'wbg-loading', loading);
              notice.setAttribute('role', 'status');
              content.append(notice);
            }
            actions.append(search);
          }
          if (job.choices?.length) {
            const label = el('label', 'Transmission ');
            const select = el('select');
            select.id = 'wbg-transmission-choice';
            label.htmlFor = select.id;
            select.style.maxWidth = '100%';
            select.append(new Option('Select transmission…', ''));
            for (const option of job.choices) select.append(new Option(option.label, option.value));
            select.addEventListener('change', WT.guard(() => {
              const latest = GM_getValue(jobKey(id));
              if (active(latest) && !latest.done && readRO()?.origin === v.origin &&
                  latest.choices?.some(o => o.value === select.value)) {
                select.disabled = true;
                (WT.active() && GM_setValue(jobKey(id), { ...latest, choice:select.value, choices:null, status:'Reading BG fluid specifications…' }));
                schedule();
              }
            }));
            content.append(el('p', job.status), label, select);
          }
          if (vinDelayed(job)) {
            content.append(el('p', status));
            actions.append(button('Retry VIN lookup', () => launch(v, false, id)));
          }
          if (!job.manualForm) actions.append(button('Select by year, make and model', () => launch(v, true)));
        }
        if (job?.draft && !job.done && !expired) {
          const accept = button('Use these BG specs', () => {
            if (readRO()?.origin === job.origin) confirmGuide(job, job.draft);
            schedule();
          });
          content.append(vehicleCard('BG service guide', job.draft.vehicle, job.draft.engine, job.draft.transmission, job.draft.transmissionCode));
          actions.append(accept);
        }
        if (v.dialog) {
          if (v.question === 'Select the vehicle manually') content.append(el('p', status));
          if (actions.childElementCount) {
            actions.firstElementChild.classList.add('wbg-primary');
            content.append(actions);
          }
          if (wasOpen || previousQuestion !== v.questionKey) showQuestion(v);
        }
        if (result) {
          serviceTabs(v, groups);
        }
      }
      annotate(v.result);
    }
    function launch(v, manual = false, retryId = null) {
      if (readRO()?.origin !== v.origin) return;
      const id = crypto.randomUUID();
      const previous = GM_getValue(pendingKey(v.origin));
      const old = previous && GM_getValue(jobKey(previous));
      if (retryId && (previous !== retryId || !active(old) || old.done || !vinDelayed(old))) return;
      if (!manual && !retryId && active(old) && !old.done) return;
      const { ro, title, vin, engine, transmission, cache, origin } = v;
      const job = { id, ro, title, vin, engine, transmission, cache, origin, started: Date.now(),
        manual, status: vin && !manual ? lookingUpVIN : 'Loading BG vehicle options…' };
      (WT.active() && GM_setValue(jobKey(id), job));
      (WT.active() && GM_setValue(pendingKey(origin), id));
      if (previous) {
        GM_deleteValue(jobKey(previous));
        GM_deleteValue(pingKey(previous));
        GM_deleteValue(aliveKey(previous));
      }
      if (openedTabs.has(previous)) { openedTabs.get(previous).close?.(); openedTabs.delete(previous); }
      try {
        const tab = (WT.active() && GM_openInTab(guide + '#woodysLookup=' + encodeURIComponent(id), { active: false, setParent: true }));
        if (!tab) throw new Error('BG tab unavailable');
        openedTabs.set(id, tab);
        const completion = GM_addValueChangeListener(jobKey(id), WT.guard((_key, _old, latest) => {
          if (latest?.done && openedTabs.has(id)) tab.close?.();
        }));
        tab.onclose = WT.guard(() => {
          openedTabs.delete(id);
          GM_removeValueChangeListener(completion);
          const last = GM_getValue(jobKey(id));
          if (active(last) && !last.done && !last.draft) {
            interrupt(last, 'BG closed before confirmation. Retry the lookup.');
            schedule();
          }
        });
      } catch {
        (WT.active() && GM_setValue(jobKey(id), { ...job, done: true, status: 'Could not open BG. Retry the lookup.' }));
      }
      update(v);
    }
    function sync() {
      queued = false;
      const ro = readRO();
      if (view && (!ro || view.origin !== ro.origin || view.card !== ro.card || !view.tabs.isConnected || !view.details.isConnected)) {
        for (const listener of view.listeners) GM_removeValueChangeListener(listener);
        watchJob(view, null);
        view.dialog?.remove();
        view.header.remove(); view.tabs.remove(); view.details.remove(); delete view.card.dataset.bgActive;
        view = null; annotate(null);
      }
      if (!ro) return;
      const oilPanel = $('#woody-prime-guard-oil-filter', ro.card);
      if (!view) {
        const v = { ...ro, tabs: el('div'), details: el('section') };
        v.listeners = [pendingKey(v.origin), v.cache].map(key => GM_addValueChangeListener(key, WT.guard(schedule)));
        v.tabs.className = 'woodys-bg-tabs';
        v.details.className = 'woodys-bg-details';
        v.oil = button('Oil Filter', () => showTab(v, false));
        v.fluids = button('Fluid Specs', () => showTab(v, true));
        v.header = box('div', 'wbg-head');
        const tile = box('span', 'wbg-icon'), heading = el('div'), stamp = box('div', 'wbg-stamp', 'Service Lookup');
        tile.append(serviceIcon('vehicle'));
        v.titleNode = el('strong'); v.fitment = el('small'); v.time = el('small');
        heading.append(v.titleNode, v.fitment); stamp.append(v.time);
        v.header.append(tile, heading, stamp);
        v.action = button('', () => {
          if (v.card.dataset.bgActive === 'fluids' && v.question) showQuestion(v);
          else if (v.card.dataset.bgActive === 'fluids') launch(v);
          else (WT.active() && $('#woody-prime-guard-oil-filter > button', v.card)?.click());
        });
        v.action.classList.add('wbg-action');
        v.oil.prepend(serviceIcon('filter')); v.fluids.prepend(serviceIcon('fluid'));
        v.tabs.append(v.oil, v.fluids, v.action);
        ro.card.append(v.header, v.tabs, v.details);
        showTab(v, !oilPanel);
        view = v;
      }
      view.oil.hidden = !oilPanel;
      if (!oilPanel && view.card.dataset.bgActive === 'oil') showTab(view, true);
      if (oilPanel && (view.details.nextElementSibling !== oilPanel || view.tabs.nextElementSibling !== view.details)) {
        oilPanel.before(view.header, view.tabs, view.details);
      }
      update(view);
      syncHeader(view);
    }
    function schedule() {
      if (!queued) { queued = true; requestAnimationFrame(WT.guard(sync)); }
    }
    WT.track(new MutationObserver(WT.guard(schedule))).observe(document.body, { subtree: true, childList: true, characterData: true });
    window.addEventListener('popstate', WT.guard(schedule));
    window.navigation?.addEventListener('currententrychange', WT.guard(schedule));
    window.addEventListener('focus', WT.guard(schedule));
    sync();
  }
})();

},
workflow:function(WT){


(() => {
    'use strict';

    const groupSelector = '.technician-group, .non-technician-group';
    const cardSelector = 'li.technician-tile, li.non-technician-tile, .active-with-other-tech-tiles > li';
    const bar = document.createElement('section');
    bar.id = 'woodys-workflow-tools';
    bar.setAttribute('aria-label', 'Workflow tools');
    bar.innerHTML = `
        <input type="search" aria-label="Search jobs" placeholder="Search RO, customer, vehicle, plate…">
        <label>Group <select name="group"></select></label>
        <label>Status <select name="status"></select></label>
        <label>Service advisor <select name="advisor"></select></label>
        <label>Sort <select name="sort">
            <option value="">Board order</option><option value="due">Due soonest</option>
            <option value="customer">Customer A–Z</option><option value="ro">RO number, highest first</option>
        </select></label>
        <button type="button">Reset</button><output aria-live="polite"></output>
        <details><summary>Hour settings</summary><fieldset><legend>Count as active</legend>
        <div class="hour-options"></div></fieldset></details>
        <div class="shop-hours"><strong>Shop hours</strong> <span></span></div>`;
    const search = bar.querySelector('input');
    const [group, status, advisor, sort] = bar.querySelectorAll('select');
    const reset = bar.querySelector('button');
    const count = bar.querySelector('output');
    const shopHours = bar.querySelector('.shop-hours span');
    const style = document.createElement('style');
    style.textContent = `
        :is(#woodys-workflow-tools,#woodys-scheduling-tools) { display:flex; flex-wrap:wrap; align-items:center; gap:8px 14px;
            padding:8px 0; font:inherit; color:inherit; }
        #woodys-scheduling-tools { clear:both; box-sizing:border-box; width:100%; justify-content:flex-start; }
        :is(#woodys-workflow-tools,#woodys-scheduling-tools) label { display:inline-flex; align-items:center; gap:6px; margin:0; }
        :is(#woodys-workflow-tools,#woodys-scheduling-tools) :is(input,select,button) { box-sizing:border-box; width:auto; max-width:100%;
            margin:0; padding:5px 8px; height:32px; background:white; color:#273940;
            border:1px solid #b7c6cc; border-radius:4px; font:inherit; }
        :is(#woodys-workflow-tools,#woodys-scheduling-tools) input[type=search] { width:265px; }
        #woodys-workflow-tools .shop-hours {flex:0 0 100%;font-variant-numeric:tabular-nums;}
        #woodys-workflow-tools .shop-hours strong {margin-right:8px;}
        #woodys-workflow-tools details {position:relative;}
        #woodys-workflow-tools summary {cursor:pointer; color:#235f79; padding:6px;}
        #woodys-workflow-tools fieldset {position:absolute;z-index:10;top:100%;left:0;background:white;
            border:1px solid #b7c6cc;border-radius:4px;padding:8px;min-width:245px;}
        #woodys-workflow-tools .hour-options {max-height:45vh;overflow:auto;}
        #woodys-workflow-tools .hour-options label {display:flex;padding:3px;}
        #woodys-workflow-tools input[type=checkbox] {width:auto;height:auto;margin:0;}
        #workflow .woodys-hour-label {font:600 12px/1.5 system-ui,sans-serif; color:#234b3c;}
        #workflow .header > .woodys-hour-label {margin-left:auto;padding:0 6px;white-space:nowrap;}
        #workflow .header:has(.woodys-hour-label) .capacity-container,
        #workflow .capacity-grid-container:has(+ .woodys-hour-label) {display:none !important;}
        #woodys-scheduling-tools [hidden], [data-woodys-schedule-hidden], #workflow [data-woodys-hide] { display:none !important; }
        #workflow ul[data-woodys-sort] { display:flex !important; }
        #workflow .technician-group ul[data-woodys-sort] { flex-direction:column; }
        #workflow .non-technician-group ul[data-woodys-sort] { flex-flow:row wrap; align-content:flex-start; }
        #workflow ul[data-woodys-sort] > li { order:var(--woodys-order); flex-shrink:0; }
        #workflow[data-woodys-view] .drag-handle { cursor:default; }
        #workflow .header:has(> .woodys-advisor) { flex-wrap:wrap; height:auto; }

        #scheduler.woodys-board {width:100%;height:var(--board-height)!important;min-height:155px;position:relative;}
        #scheduler.woodys-board.filters-open {width:79%;}
        #scheduler.woodys-board:not(.filters-open) ~ #scheduler-addons {display:none;}
        #scheduler.woodys-board > :is(.dhx_cal_header,.dhx_cal_data,.dhx_cal_scale_placeholder,.dhx_multi_day) {visibility:hidden!important;pointer-events:none;}
        #scheduler.woodys-board .dhx_cal_navline {width:100%!important;}
        #woodys-arrivals {position:absolute;inset:var(--board-top,60px) 0 0;display:grid;align-items:stretch;
            grid-auto-flow:column;grid-auto-columns:minmax(var(--min-col,205px),1fr);overflow:auto;overscroll-behavior:contain;
            background:white;border:1px solid #d6e0e4;font:12px/1.25 system-ui,sans-serif;color:#193843;text-align:left;}
        #woodys-arrivals section {min-width:0;border-right:1px solid #d6e0e4;}
        #woodys-arrivals header {position:sticky;top:0;z-index:1;background:#f4f8fa;border-bottom:1px solid #c6d5db;padding:4px 7px;}
        #woodys-arrivals header strong {font-size:13px;}
        #woodys-arrivals header small {display:block;}
        #woodys-arrivals progress {width:100%;height:4px;display:block;accent-color:#25778a;}
        #woodys-arrivals article {margin:3px;padding:3px 5px;border:1px solid #d3dee1;border-left:3px solid var(--accent,#3894b3);
            background:white;border-radius:3px;overflow-wrap:anywhere;}
        #woodys-arrivals article > div:first-child {display:flex;align-items:center;gap:4px;font-size:11px;}
        #woodys-arrivals article strong,#woodys-arrivals article a {color:#183944;font-weight:650;}
        #woodys-arrivals button {font:inherit;color:inherit;background:white;border:1px solid #c7d7db;border-radius:3px;padding:2px 5px;cursor:pointer;}
        #woodys-arrivals .more {margin-left:auto;}
        #woodys-arrivals .actions {display:flex;flex-wrap:wrap;gap:3px;margin-top:4px;}
        #woodys-arrivals [hidden] {display:none!important;}
        #woodys-arrivals[data-density="ultra"] article {margin:2px;padding:1px 4px;font-size:11px;}
        #woodys-arrivals .drop {background:#e7f3f6;}
        #woodys-scheduling-tools .board-prefs {position:relative;}
        #woodys-scheduling-tools .board-prefs > div {position:absolute;z-index:32;background:white;border:1px solid #bccbd0;
            padding:8px;width:230px;box-shadow:0 3px 12px #0002;}
        #woodys-scheduling-tools .board-prefs label {display:flex;justify-content:space-between;}
        #woodys-scheduling-tools .board-prefs input {width:64px;}
        #woodys-scheduling-tools .board-prefs input[type=checkbox] {width:auto;height:auto;}
        #workflow .woodys-advisor { display:inline-block; box-sizing:border-box; max-width:100%;
            margin:2px 4px; padding:1px 6px; border-radius:8px; color:white;
            background:var(--advisor-color, #525c65); font:600 11px/1.4 system-ui,sans-serif;
            overflow-wrap:anywhere; vertical-align:middle; }
    `;
    document.head.append(style);

    const read = (node, selector) => node.querySelector(selector)?.textContent.trim() || '';
    const shopPath = WT.shopPath;
    const settingsKey = 'woodys.workflow.hours.' + shopPath;
    const catalogKey = settingsKey + '.statuses';
    const defaults = ['Checked In', 'In Queue - Diag/Inspect', 'In Queue - Approved',
        'In Progress - Diag/Inspect', 'In Progress - Approved'];
    const initialStatuses = [...defaults, 'No Status', 'In Queue - Need More Info From Customer',
        'In Queue - Needs Estimate', 'Foreman Review', 'Waiting For Approval', 'Waiting For Warranty Approval',
        'Hold - For Parts', 'Hold - Locating Parts', 'Hold - Needs Parts Ordered', 'Hold - For Deposit',
        'Needs Final Drive', 'Needs Tech Story Finished', 'Needs Advisor Story Finished', 'Ready for Pickup',
        'Declined - Needs Put Back Together', 'AC Service', 'Alignment', 'Sublet', 'Programming',
        'Fleet Net 30', 'Waiting for Payment', 'Making Payments', 'Awaiting Warranty Payment',
        'SNAP/Synchrony', 'Warranty', 'Labor Claim', 'NEEDS INTERLOCK DEACTIVATED',
        'NEED DOOR KEY TO UNLOCK', 'SHOP VEHICLE', 'COMEBACK/REWORK', 'Completed & Contacted'];
    function stored(key, fallback) {
        try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
        catch { return fallback; }
    }
    function activeStatus(name) {
        return settings[name] ?? defaults.includes(name);
    }
    let settings = stored(settingsKey, {});
    let catalog = stored(catalogKey, initialStatuses);
    let optionSignature;
    const hourOptions = bar.querySelector('.hour-options');
    function updateHourOptions(groups) {
        const names = [...new Set([...catalog, ...groups.flatMap(g => g.cards.map(c => c.status || 'No Status'))])]
            .sort((a,b) => a.localeCompare(b));
        const signature = JSON.stringify(names);
        if (signature !== optionSignature) {
            hourOptions.replaceChildren(...names.map(name => {
                const label = document.createElement('label');
                const input = document.createElement('input');
                input.type = 'checkbox';
                input.value = name;
                label.append(input, name);
                return label;
            }));
            optionSignature = signature;
        }
        for (const box of hourOptions.querySelectorAll('input')) box.checked = activeStatus(box.value);
    }
    hourOptions.addEventListener('change', WT.guard(event => {
        const box = event.target;
        settings = {...stored(settingsKey, {}), [box.value]:box.checked};
        localStorage.setItem(settingsKey, JSON.stringify(settings));
        update();
    }));
    window.addEventListener('storage', WT.guard(event => {
        if (event.key === settingsKey || event.key === catalogKey || event.key === null) {
            settings = stored(settingsKey, {});
            catalog = stored(catalogKey, initialStatuses);
            schedule();
        }
    }));
    function collectStatuses() {
        saveCatalog(document);
    }
    function saveCatalog(doc) {
        const select = doc?.querySelector('.status-select-box[name=status]');
        if (!select?.options.length) return;
        const names = [...select.options].map(option => option.text.trim()).filter(Boolean);
        if (!names.length || JSON.stringify(names) === JSON.stringify(catalog)) return;
        catalog = names;
        localStorage.setItem(catalogKey, JSON.stringify(catalog));
    }
    const hourMenu = bar.querySelector('details');
    let catalogFrame;
    hourMenu.addEventListener('toggle', WT.guard(async () => {
        catalogFrame?.remove();
        catalogFrame = null;
        const id = board?.querySelector?.('[data-work-order-id]')?.dataset.workOrderId;
        if (!hourMenu.open || !/^\d+$/.test(id)) return;
        const frame = document.createElement('iframe');
        frame.hidden = true;
        frame.src = '/work_orders/' + id;
        catalogFrame = frame;
        document.body.append(frame);
        let opened = false;
        try {
            const deadline = Date.now() + 15000;
            while (frame === catalogFrame && bar.isConnected && Date.now() < deadline) {
                const doc = frame.contentDocument;
                if (doc?.querySelector('.status-select-box[name=status]')?.options.length) {
                    saveCatalog(doc);
                    schedule();
                    break;
                }
                const field = doc?.querySelector('.job-header-item .status-field');
                if (field && !opened) {
                    opened = true;
                    (WT.active() && field.click());
                }
                await new Promise(resolve => setTimeout(WT.guard(resolve), 200));
            }
        } finally {
            frame.remove();
            if (frame === catalogFrame) catalogFrame = null;
        }
    }));
    function writeHourLabel(parent, anchor, value) {
        if (!parent) return;
        let label = parent.querySelector(':scope > .woodys-hour-label');
        if (!label) {
            label = document.createElement('span');
            label.className = 'woodys-hour-label';
            if (anchor) anchor.after(label);
            else parent.append(label);
        }
        if (label.textContent !== value) label.textContent = value;
    }
    const formatHours = value => Number(value.toFixed(4)) + ' h';
    function hourSummary(cards, includeTotal = false) {
        const totals = [0, 0], missing = [0, 0], seen = new Set();
        for (const {el, status, ro} of cards) {
            const id = el.dataset.workOrderId;
            const key = id || ro || el;
            if (seen.has(key)) continue;
            seen.add(key);
            const index = activeStatus(status || 'No Status') ? 0 : 1;
            const hours = billedHours.get(id);
            if (hours == null) missing[index]++;
            else totals[index] += hours;
        }
        if (includeTotal) {
            totals.push(totals[0] + totals[1]);
            missing.push(missing[0] + missing[1]);
        }
        return totals.map((value,i) => ['Active ', 'Inactive ', 'Total '][i] + formatHours(value)
            + (missing[i] ? ' (incomplete)' : '')).join(' · ');
    }
    function renderHours({node, cards}) {
        for (const {el} of cards) {
            const id = el.dataset.workOrderId;
            const hours = billedHours.get(id);
            const header = el.querySelector('.header');
            writeHourLabel(header, header?.querySelector('.capacity-container'),
                hours == null ? (lookupFinished ? 'Hours unavailable' : 'Loading hours…') : formatHours(hours));
        }
        if (!node.matches('.technician-group')) return;
        const grid = node.querySelector(':scope > .capacity-grid-container');
        const summary = hourSummary(cards.filter(card => !card.el.closest('.active-with-other-tech-tiles')));
        writeHourLabel(node, grid || node.querySelector('.section-title'), summary);
    }
    function dueMinutes(text) {
        if (/now/i.test(text)) return 0;
        const match = text.match(/(\d+(?:\.\d+)?)\s*(m|h|d|w)/i);
        if (!match) return Infinity;
        const minutes = Number(match[1]) * ({ m:1, h:60, d:1440, w:10080 })[match[2].toLowerCase()];
        return /late|overdue|ago|−|-\s*\d/i.test(text) ? -minutes : minutes;
    }

    function options(select, label, values) {
        const names = ['', ...new Set(values.filter(Boolean).sort((a,b) => a.localeCompare(b)))];
        if (names.length === select.length && names.every((name,i) => select.options[i].value === name)) return;
        const previous = select.value;
        select.replaceChildren(...names.map(name => new Option(name || label, name)));
        if (names.includes(previous)) select.value = previous;
    }

    let board;
    let lookupFrame;
    let refreshTimer;
    let assignments = new Map();
    let billedHours = new Map();
    let labels = new Map();
    let lookupFinished = false;

    function stopLookup() {
        clearTimeout(refreshTimer);
        lookupFrame?.remove();
        lookupFrame = null;
    }

    function readAdvisorPage(frame, previousKeys) {
        const root = frame.contentDocument?.querySelector('work-orders-index-page')?.shadowRoot;
        const rows = root?.querySelectorAll('tr[data-row-key]');
        if (!rows?.length || root.querySelector('.ant-spin-spinning')) return;
        const keys = Array.from(rows, row => row.dataset.rowKey).join(',');
        if (keys === previousKeys) return;
        const columns = rows[0].closest('table').querySelectorAll('thead th');
        const column = Array.from(columns).find(cell => cell.textContent.trim() === 'Service Advisor');
        const hours = Array.from(columns).find(cell => cell.textContent.trim() === 'Billed Hours');
        if (!column && !hours) return;
        const entries = Array.from(rows, row => [
            row.dataset.rowKey, row.cells[column?.cellIndex]?.textContent.trim() || '',
            row.cells[hours?.cellIndex]?.textContent.trim() || ''
        ]);
        const next = root.querySelector('[title="Next Page"]:not([aria-disabled="true"]) button:not(:disabled)');
        return {keys, entries, next};
    }

    function makeLabels(names) {
        const result = new Map();
        const groups = new Map();
        for (const name of new Set(names)) {
            if (!name || /^unassigned$/i.test(name)) continue;
            const first = name.split(/\s+/)[0];
            if (!groups.has(first)) groups.set(first, []);
            groups.get(first).push(name);
        }
        for (const [first, group] of groups) {
            const initials = group.map(name => name.split(/\s+/).at(-1)[0]);
            group.forEach((name, i) => {
                let label = first;
                if (group.length > 1) label = initials.indexOf(initials[i]) === initials.lastIndexOf(initials[i])
                    ? first + ' ' + initials[i] + '.' : name;
                result.set(name, label);
            });
        }
        return result;
    }

    async function refreshAdvisors() {
        if (!board || document.hidden || lookupFrame) return;
        if (!board.querySelector('[data-work-order-id]')) {
            lookupFinished = false;
            return;
        }
        clearTimeout(refreshTimer);
        const frame = document.createElement('iframe');
        frame.setAttribute('aria-hidden', 'true');
        frame.tabIndex = -1;
        // Give the responsive Open Jobs table a desktop viewport.
        frame.style.cssText = 'position:fixed;left:-20000px;top:0;width:1440px;height:900px;visibility:hidden;pointer-events:none';
        frame.src = '/work_orders/open_jobs';
        lookupFrame = frame;
        document.body.append(frame);
        const found = new Map();
        const foundHours = new Map();
        const seenPages = new Set();
        let previousKeys;
        let deadline = Date.now() + 20_000;
        try {
            while (frame === lookupFrame && Date.now() < deadline) {
                const page = readAdvisorPage(frame, previousKeys);
                if (page) {
                    if (seenPages.has(page.keys)) break;
                    seenPages.add(page.keys);
                    for (const [id, name, raw] of page.entries) {
                        found.set(id, name);
                        if (/^\d+(?:\.\d+)?$/.test(raw)) foundHours.set(id, Number(raw));
                    }
                    const cards = board.querySelectorAll('[data-work-order-id]');
                    if (!page.next || Array.from(cards).every(card => found.has(card.dataset.workOrderId))) break;
                    previousKeys = page.keys;
                    (WT.active() && page.next.click());
                    deadline = Date.now() + 20_000;
                }
                await new Promise(resolve => setTimeout(WT.guard(resolve), 200));
            }
        } catch (error) {
            console.warn('Workflow Tools could not read Open Jobs.', error);
        } finally {
            if (lookupFrame === frame) {
                stopLookup();
                assignments = found;
                billedHours = foundHours;
                labels = makeLabels(found.values());
                lookupFinished = true;
                refreshTimer = setTimeout(WT.guard(refreshAdvisors), 60_000);
                schedule();
            }
        }
    }

    function advisorName(card) {
        if (!lookupFinished) return '';
        const name = assignments.get(card.dataset.workOrderId);
        return /^unassigned$/i.test(name || '') ? 'Unassigned' : name || 'Unavailable';
    }

    function renderAdvisor(card) { if(!WT.enabled('badges'))return;
        const number = card.querySelector('.ro-number');
        if (!number || !lookupFinished) return;
        const name = advisorName(card);
        const label = labels.get(name);
        const text = label ?? name;
        const title = name;
        let badge = card.querySelector('.woodys-advisor');
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'woodys-advisor';
        }
        if (number.nextElementSibling !== badge) number.after(badge);
        if (badge.title === title && badge.textContent === text) return;
        badge.title = title;
        badge.setAttribute('role', 'img');
        badge.setAttribute('aria-label', title);
        badge.textContent = text;
        if (label) {
            let hash = 0;
            for (const char of name.toLowerCase()) hash = (Math.imul(hash, 31) + char.charCodeAt(0)) >>> 0;
            badge.style.setProperty('--advisor-color', 'hsl(' + hash % 360 + ' 57% 28%)');
        } else {
            badge.style.removeProperty('--advisor-color');
        }
    }
    const scheduleBar = document.createElement('section');
    scheduleBar.id = 'woodys-scheduling-tools';
    scheduleBar.setAttribute('aria-label', 'Scheduling tools');
    scheduleBar.innerHTML = `
        <input type="search" aria-label="Search scheduling" placeholder="Search this page…">
        <label>Label <select name="Label"></select></label>
        <label>Technician <select name="Tech"></select></label>
        <label>Advisor <select name="Advisor"></select></label>
        <label>Parts <select name="Parts"></select></label>
        <label>Sort <select name="sort"></select></label>
        <button type="button">Reset</button><output aria-live="polite"></output>`;
    const scheduleSearch = scheduleBar.querySelector('input');
    const scheduleFilters = [...scheduleBar.querySelectorAll('select')];
    const scheduleSort = scheduleFilters.pop();
    const scheduleReset = scheduleBar.querySelector('button');
    const scheduleCount = scheduleBar.querySelector('output');
    let scheduleTab = '';
    const originalRows = new Map();
    const normalize = text => (text || '').replace(/\s+/g, ' ').trim();

    const viewKey = 'woodys.schedule.enhanced.' + shopPath;
    const viewLabel = document.createElement('label');
    viewLabel.innerHTML = 'Day layout <select aria-label="Day layout"><option value="tech">Technician Board</option><option value="arrival">Arrival Board</option><option value="pickup">Pickup Board</option><option value="native">Native Calendar</option></select>';
    const viewSelect = viewLabel.querySelector('select');

    scheduleBar.append(viewLabel);
    const labor = document.createElement('div');
    labor.setAttribute('aria-label','Shop-wide scheduled labor');
    labor.innerHTML = '<strong>Scheduled labor</strong> <progress aria-label="Scheduled labor toward daily goal"></progress> <span role="status"></span> <button type="button" title="Refresh scheduled labor" aria-label="Refresh scheduled labor">↻</button>';
    scheduleBar.append(labor);
    const meter = labor.querySelector('progress');
    const laborStatus = labor.querySelector('span');
    const laborRefresh = labor.querySelector('button');
    const goalsKey = () => WT.profileKey('woodys.shop.goals.' + WT.shopPath);
    const fmtHours = new Intl.NumberFormat(undefined,{maximumFractionDigits:2});
    const dateKey = date => [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
    let laborDate = '', laborRequest, laborResult, lastRead = 0, laborEngine, laborTimer;
    let laborHooks = [];
    let laborPhase = 'loading';
    const hourSnapshots = new Map();
    function snapshotPrefix() {
        const shop = WT.shopPath;
        return shop && 'woodys.schedule.hours.v1.'+shop+'.';
    }
    function getSnapshot(key) {
        const snapshot = stored(key,null) || hourSnapshots.get(key);
        if (!snapshot || !Number.isFinite(snapshot.hours) || !snapshot.byRO ||
            typeof snapshot.byRO !== 'object' || !Number.isFinite(snapshot.at)) return null;
        return snapshot;
    }
    function saveSnapshot(prefix,key,snapshot) {
        hourSnapshots.set(key,snapshot);
        if (hourSnapshots.size > 30) hourSnapshots.delete(hourSnapshots.keys().next().value);
        if (!prefix) return;
        try {
            const keys = Object.keys(localStorage).filter(k=>k.startsWith(prefix) && k!==key);
            if (keys.length >= 30) {
                keys.sort((a,b)=>(stored(a,null)?.at || 0)-(stored(b,null)?.at || 0));
                keys.slice(0,keys.length-29).forEach(k=>localStorage.removeItem(k));
            }
            if ((stored(key,null)?.at || 0) <= snapshot.at) localStorage.setItem(key,JSON.stringify(snapshot));
        } catch { /* The in-memory snapshot still works when storage is unavailable. */ }
    }
    function showLabor() {
        const saved = stored(goalsKey(),{})?.hours;
        const goal = Number.isFinite(saved) && saved > 0 ? saved : WT.shop?.hours;
        if(!goal){meter.hidden=true;laborStatus.textContent=laborResult?.hours!=null ? fmtHours.format(laborResult.hours)+' h' : 'Loading hours…';return;} meter.hidden=false;meter.max=goal;
        if (!laborResult || laborResult.error) {
            meter.removeAttribute('value');
            laborStatus.textContent = laborResult?.error ? 'Hours unavailable · Refresh to retry' : 'Loading estimate hours…';
            return;
        }
        const {hours,missing,unlinked} = laborResult;
        const diff = Math.round((goal-hours)*100)/100;
        meter.value = hours;
        const message = [fmtHours.format(hours)+' / '+fmtHours.format(goal)+' h',
            missing || laborPhase === 'new' ? 'Partial total' : diff === 0 ? 'Goal met' : fmtHours.format(Math.abs(diff))+(diff > 0 ? ' h to goal' : ' h over goal')];
        if (missing) message.push(missing+' estimate'+(missing===1?'':'s')+' with unavailable hours');
        if (unlinked) message.push(unlinked+' appointment'+(unlinked===1?'':'s')+' without an estimate');
        if (laborPhase === 'loading') message.push('Cached · refreshing…');
        else if (laborPhase === 'new') message.push('Loading new estimates…');
        else if (laborPhase === 'verify') message.push('Verifying cached hours…');
        else if (laborPhase === 'failed') message.push('Cached · refresh failed');
        else if (laborResult.stale) message.push(laborResult.stale+' cached estimate'+(laborResult.stale===1?'':'s')+' · refresh to retry');
        laborStatus.textContent = message.join(' · ');
    }
    const roCache = new Map();
    async function readLabor(date) {
        laborRequest?.abort();
        const request = laborRequest = new AbortController();
        const signal = request.signal;
        const prefix = snapshotPrefix();
        const key = (prefix || 'woodys.schedule.hours.session.')+date;
        const previous = getSnapshot(key);
        laborResult = previous;
        laborPhase = 'loading';
        lastRead = Date.now();
        const started = lastRead;
        showLabor();
        async function json(path) {
            const res = await fetch(path,{signal:AbortSignal.any([signal,AbortSignal.timeout(45000)]),credentials:'same-origin',cache:'no-store',headers:{Accept:'application/json'}});
            if (!res.ok) throw Error('Schedule read failed');
            return res.json();
        }
        try {
            const next = new Date(date+'T12:00:00');
            next.setDate(next.getDate()+1);
            const query = new URLSearchParams({from:date,to:dateKey(next),timeshift:String(new Date().getTimezoneOffset())});
            const payload = await json('/appointments.json?'+query);
            const arrivals = Array.isArray(payload) ? payload : payload.data;
            if (!Array.isArray(arrivals)) throw Error('Unknown schedule response');
            const estimates = new Map();
            const byRO = {};
            let unlinked = 0;
            for (const event of arrivals) {
                if (String(event.start_date).slice(0,10) !== date) continue;
                const id = String(event.work_order_id || event.work_order?.id || '');
                if (!/^\d+$/.test(id)) { unlinked++; continue; }
                estimates.set(id,event.work_order?.services || estimates.get(id));
            }
            signal.throwIfAborted();
            const uncached = [], cached = [];
            const result = {hours:0,missing:0,unlinked,stale:0,byRO,at:started};
            for (const entry of estimates) {
                const id = entry[0];
                const prior = roCache.get(id)?.hours ?? previous?.byRO[id]?.hours;
                if (!Number.isFinite(prior)) { uncached.push(entry); continue; }
                cached.push(entry);
                byRO[id] = {hours:prior,stale:true};
                result.hours += prior;
                result.stale++;
            }
            laborResult = result;
            async function countEstimates(queue) {
                for (const [id,embedded] of queue) {
                    signal.throwIfAborted();
                    try {
                        const order = embedded ? {services:embedded} : await json('/work_orders/'+id+'.json');
                        const services = order.services;
                        if (!Array.isArray(services)) throw Error('Missing service list');
                        let subtotal = 0;
                        for (const service of services) {
                            const raw = service.hours_total;
                            if (raw == null || String(raw).trim() === '' || !Number.isFinite(Number(raw)) || Number(raw)<0)
                                throw Error('Missing job hours');
                            subtotal += Number(raw);
                        }
                        signal.throwIfAborted();
                        const prior = byRO[id];
                        result.hours += subtotal - (prior?.hours ?? 0);
                        if (prior) result.stale--;
                        byRO[id] = {hours:subtotal};
                        roCache.set(id,{order,hours:subtotal});
                        if (roCache.size > 250) roCache.delete(roCache.keys().next().value);
                    } catch (error) {
                        if (signal.aborted) throw error;
                        if (!byRO[id]) result.missing++;
                    }
                    showLabor();
                    schedule();
                }
            }
            for (const [phase,batch] of [['new',uncached],['verify',cached]]) {
                if (!batch.length) continue;
                signal.throwIfAborted();
                laborPhase = phase;
                showLabor();
                schedule();
                const queue = batch.values();
                await Promise.all(Array.from({length:Math.min(3,batch.length)},()=>countEstimates(queue)));
            }
            if (request.signal.aborted) return;
            laborPhase = 'ready';
            saveSnapshot(prefix,key,laborResult);
        } catch {
            if (request.signal.aborted) return;
            laborResult = previous || {error:true};
            laborPhase = 'failed';
        }
        showLabor();
        schedule();
    }
    function syncLabor(calendar) {
        const engine = calendar && WT.page.scheduler;
        const state = engine?.getState?.();
        const date = state?.mode === 'unit' && Number.isFinite(state.date?.getTime()) ? dateKey(state.date) : '';
        if (laborEngine !== engine) {
            laborHooks.forEach(id => laborEngine?.detachEvent(id));
            laborHooks = [];
            laborEngine = engine;
            if (engine?.attachEvent) {
                for (const name of ['onEventAdded','onEventChanged','onEventDeleted']) {
                    laborHooks.push(engine.attachEvent(name,WT.guard(() => {
                        clearTimeout(laborTimer);
                        laborTimer = setTimeout(WT.guard(() => { if (laborDate) readLabor(laborDate); }),1200);
                        return true;
                    })));
                }
            }
        }
        labor.hidden = !date;
        if (date === laborDate) return;
        laborDate = date;
        clearTimeout(laborTimer);
        laborRequest?.abort();
        if (date) readLabor(date);
    }
    laborRefresh.onclick = WT.guard(() => { if (laborDate) readLabor(laborDate); });
    window.addEventListener('storage',WT.guard(event => { if (laborDate && event.key === goalsKey()) showLabor(); }));
    window.addEventListener('focus',WT.guard(() => { if (laborDate && Date.now()-lastRead > 60000) readLabor(laborDate); }));
    const prefsKey = 'woodys.schedule.board.' + shopPath;
    const prefs = Object.assign({view:stored(viewKey,true) ? 'tech' : 'native',density:'compact',width:205,
        hideEmpty:false,showHours:true,showPickup:true,showAdvisor:false,filters:false,capacity:{}},stored(prefsKey,{}));
    viewSelect.value = prefs.view;
    if (!viewSelect.value) viewSelect.value = 'tech';
    const settingsPanel = document.createElement('details');
    settingsPanel.className = 'board-prefs';
    settingsPanel.innerHTML = '<summary>Board options</summary><div><label>Density <select name="density"><option value="ultra">Ultra Compact</option><option value="compact">Compact</option><option value="detailed">Detailed</option></select></label><label>Minimum width (px) <input name="width" type="number" min="150" max="450"></label><label>Hide empty columns <input name="hideEmpty" type="checkbox"></label><label>Show labor hours <input name="showHours" type="checkbox"></label><label>Show pickup times <input name="showPickup" type="checkbox"></label><label>Show advisor <input name="showAdvisor" type="checkbox"></label><label>Show filter sidebar <input name="filters" type="checkbox"></label><label>Technician <select name="staff"></select></label><label>Daily capacity (h) <input name="capacity" type="number" min="0.01" step="0.01" placeholder="Unset"></label></div>';
    const staffSelect = settingsPanel.querySelector('[name=staff]');
    const capacityInput = settingsPanel.querySelector('[name=capacity]');
    const changeNotice = document.createElement('span');
    changeNotice.setAttribute('role','status');
    const createButton = document.createElement('button');
    createButton.type = 'button';
    createButton.textContent = 'New appointment';
    scheduleBar.append(settingsPanel,createButton,changeNotice);
    for (const field of settingsPanel.querySelectorAll('[name]')) {
        if (field.name === 'capacity' || field.name === 'staff') continue;
        if (field.type === 'checkbox') field.checked = prefs[field.name];
        else field.value = prefs[field.name];
    }
    function savePrefs() {
        localStorage.setItem(prefsKey,JSON.stringify(prefs));
        schedule();
    }
    settingsPanel.onchange = WT.guard(({target}) => {
        if (target === staffSelect) { capacityInput.value = prefs.capacity[staffSelect.value] ?? ''; return; }
        if (!target.reportValidity()) return;
        if (target === capacityInput) {
            if (!staffSelect.value) return;
            if (target.value) prefs.capacity[staffSelect.value] = target.valueAsNumber;
            else delete prefs.capacity[staffSelect.value];
        } else prefs[target.name] = target.type === 'checkbox' ? target.checked :
            target.type === 'number' ? target.valueAsNumber || 205 : target.value;
        savePrefs();
    });
    viewSelect.onchange = WT.guard(() => { prefs.view = viewSelect.value; savePrefs(); });

    const arrivals = document.createElement('div');
    arrivals.id = 'woodys-arrivals';
    const saving = new Set();
    let boardRoot, signature, dragCard, openMenu, openInfo, techs = [];
    let renderedDay;
    const clock = new Intl.DateTimeFormat(undefined,{hour:'numeric',minute:'2-digit'});
    function element(parent,tag,text) {
        const node = document.createElement(tag);
        if (text != null) node.textContent = text;
        parent.append(node);
        return node;
    }
    function command(parent,label,action) {
        const button = element(parent,'button',label);
        button.type = 'button';
        button.dataset.action = action;
        return button;
    }
    function fitWorkspace() {
        if (!boardRoot) return;
        const top = boardRoot.getBoundingClientRect().top;
        const nav = boardRoot.querySelector('.dhx_cal_navline');
        boardRoot.style.setProperty('--board-height',Math.max(155,window.innerHeight-Math.max(0,top)-10)+'px');
        boardRoot.style.setProperty('--board-top',(nav?.offsetHeight || 60)+'px');
    }
    const boardResize = WT.track(new ResizeObserver(WT.guard(fitWorkspace)));
    WT.onStop('boards',()=>{viewLabel.hidden=true;clearDayLayout()});
    WT.onStop('badges',()=>document.querySelectorAll('.woodys-advisor').forEach(el=>el.remove()));
    function clearDayLayout() {
        settingsPanel.hidden = createButton.hidden = true;
        if (!boardRoot) return;
        boardResize.disconnect();
        window.removeEventListener('resize',WT.guard(fitWorkspace));
        boardRoot.classList.remove('woodys-board','filters-open');
        arrivals.remove();
        arrivals.replaceChildren();
        boardRoot.style.removeProperty('--board-height');
        boardRoot.style.removeProperty('--board-top');
        boardRoot = null;
        openMenu = openInfo = dragCard = renderedDay = signature = null;
        changeNotice.textContent = '';
        WT.page.scheduler?.updateView?.();
    }

    // Use DHTMLX's ID-specific native confirmation and Shop-Ware's appointment form.
    // Keep board inputs away from the scheduler's time-grid mouse handlers.
    for (const type of ['mousedown','mouseup','touchstart','touchend','dblclick','keydown']) {
        arrivals.addEventListener(type,WT.guard(e => e.stopPropagation()));
    }
    arrivals.addEventListener('click',WT.guard(e => {
        e.stopPropagation();
        const action = e.target.closest('button')?.dataset.action;
        const id = e.target.closest('article')?.dataset.appointment;
        const engine = WT.page.scheduler;
        if (!action || !id || !engine.getEvent(id) || saving.has(id)) return;
        if (action === 'edit') engine.showLightbox(id);
        else if (action === 'delete') engine._click.buttons.delete(id);
        else {
            if (action === 'menu') openMenu = openMenu === id ? null : id;
            if (action === 'info') openInfo = openInfo === id ? null : id;
            updateDayLayout(true);
            arrivals.querySelector('article[data-appointment="'+CSS.escape(id)+'"] button[data-action="'+action+'"]')?.focus();
        }
    }));
    createButton.onclick = WT.guard(() => {
        const engine = WT.page.scheduler;
        const start = new Date(engine.getState().date);
        start.setHours(engine.config.first_hour,0,0,0);
        engine.addEventNow({start_date:start,staff_id:0});
    });
    async function assign(id,staff) {
        const engine = WT.page.scheduler;
        const event = engine.getEvent(id);
        const target = techs.find(t => t.id === staff);
        if (!event || !target || String(event.staff_id || 0) === staff || saving.has(id) || event.readonly || engine.config.readonly) return;
        const model = WT.page.Shopware.Models.Appointment.findOrCreate({id:event.id});
        saving.add(id);
        changeNotice.textContent = 'Saving assignment…';
        try {
            // Use the same model, attributes and linked-RO update as Shop-Ware's
            // updateFromEvent, retaining the save promise for error handling.
            const linked = event.work_order_id && WT.page.Shopware.Models.WorkOrder.findOrCreate({id:event.work_order_id});
            const values = {title:event.title,description:event.description,start_at:event.start_date,end_at:event.end_date,
                staff_id:target.id === '0' ? null : target.key,work_order_id:event.work_order_id,shop_id:WT.page.Shopware.currentShop.get('id')};
            if (linked) values.work_order = linked;
            if(!WT.enabled('boards'))return; const request = (WT.active() && model.save(values,{wait:true}));
            if (!request) throw Error('Assignment validation failed');
            await request;
            const current = engine.getEvent(id);
            if (current && (current === event || String(current.staff_id || 0) === String(event.staff_id || 0))) {
                current.staff_id = target.key;
                engine.updateEvent(id);
            }
            if (linked) linked.updateWorkOrderDetails();
            changeNotice.textContent = 'Assigned to '+target.name+'.';
        } catch {
            changeNotice.textContent = 'Assignment could not be confirmed. Refresh the schedule to check.';
        } finally { saving.delete(id); schedule(); }
    }
    arrivals.addEventListener('change',WT.guard(event => {
        if (event.target.matches('select[data-assign]') && event.target.value) {
            assign(event.target.closest('article').dataset.appointment,event.target.value);
            event.target.selectedIndex = 0;
        }
    }));
    arrivals.addEventListener('dragstart',WT.guard(event => {
        dragCard = event.target.closest('article[draggable=true]')?.dataset.appointment;
        if (!dragCard) { event.preventDefault(); return; }
        event.dataTransfer.setData('text/plain',dragCard);
        event.dataTransfer.effectAllowed = 'move';
    }));
    arrivals.addEventListener('dragover',WT.guard(event => {
        const col = event.target.closest('section[data-staff]');
        if (!dragCard || !col) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
        col.classList.add('drop');
    }));
    arrivals.addEventListener('dragleave',WT.guard(event => {
        const col = event.target.closest('section');
        if (col && !col.contains(event.relatedTarget)) col.classList.remove('drop');
    }));
    function endDrag() {
        dragCard = null;
        arrivals.querySelectorAll('.drop').forEach(col => col.classList.remove('drop'));
    }
    arrivals.addEventListener('dragend',WT.guard(endDrag));
    arrivals.addEventListener('drop',WT.guard(event => {
        const dest = event.target.closest('section')?.dataset.staff;
        if (dragCard && dest !== undefined) { event.preventDefault(); assign(dragCard,dest); }
        endDrag();
    }));

    function boardCard(parent,row,engine) {
        const card = element(parent,'article');
        card.dataset.appointment = row.id;
        const editable = !engine.config.readonly && !row.readonly;
        card.draggable = editable && prefs.view === 'tech' && Boolean(WT.page.Shopware?.Models?.Appointment);
        if (row.color) card.style.setProperty('--accent',row.color);
        const top = element(card,'div');
        const times = clock.format(row.start) + (prefs.showPickup || prefs.view === 'pickup' ? ' → '+row.pickupText : '');
        element(top,'span',[times,row.number && '#'+row.number].filter(Boolean).join(' · '));
        const more = command(top,'•••','menu');
        more.className = 'more';
        more.setAttribute('aria-label','Actions for '+row.name);
        more.setAttribute('aria-expanded',String(openMenu === row.id));
        const name = element(card,row.ro ? 'a' : 'strong',row.name);
        if (row.ro) name.href = '/work_orders/'+row.ro;
        if (row.vehicle) element(card,'div',row.vehicle);
        const quick = [row.status,prefs.view !== 'tech' && row.techName,prefs.showAdvisor && row.advisor,
            prefs.density === 'detailed' && row.hours != null && fmtHours.format(row.hours)+' estimated h'].filter(Boolean);
        if (quick.length) element(card,'small',quick.join(' · '));
        if (openMenu === row.id) {
            const actions = element(card,'div'); actions.className = 'actions';
            if (row.ro) element(actions,'a','Open RO').href = name.href;
            command(actions,'Info','info');
            if (editable) {
                command(actions,'Edit / reschedule','edit');
                if (engine._click?.buttons?.delete && engine.config.icons_select?.includes('icon_delete')) command(actions,'Delete','delete');
                if (WT.page.Shopware?.Models?.Appointment) {
                    const select = element(actions,'select');
                    select.dataset.assign = '';
                    select.setAttribute('aria-label','Change assigned technician');
                    select.add(new Option('Assign to…',''));
                    techs.filter(t=>t.id !== row.staff).forEach(t=>select.add(new Option(t.name,t.id)));
                }
            }
        }
        if (openInfo === row.id) {
            const info = element(card,'div');
            element(info,'div',row.hours == null ? 'Estimated hours unavailable' : fmtHours.format(row.hours)+' estimated labor hours');
            for (const value of [row.advisor && 'Advisor · '+row.advisor,row.jobs,row.concern]) if (value) element(info,'div',value);
        }
    }
    function updateDayLayout(calendar) {
        const engine = WT.page.scheduler;
        const root = calendar && document.querySelector('#scheduler.dhx_scheduler_unit');
        const headers = root && [...root.querySelectorAll('.dhx_cal_header > .dhx_scale_bar')];
        const units = root && engine?.serverList?.('units');
        const ready = root && engine?._obj === root && units?.length && headers.length === units.length;
        viewLabel.hidden = !ready || !WT.enabled('boards');
        if (!WT.enabled('boards') || !ready || prefs.view === 'native') { clearDayLayout(); return; }
        if (boardRoot !== root) {
            clearDayLayout();
            boardRoot = root;
            root.classList.add('woodys-board');
            root.append(arrivals);
            boardResize.observe(scheduleBar);
            window.addEventListener('resize',WT.guard(fitWorkspace));
        }
        if (!arrivals.isConnected) root.append(arrivals);
        if (renderedDay !== laborDate) {
            openMenu = openInfo = dragCard = null;
            renderedDay = laborDate;
            arrivals.scrollTop = arrivals.scrollLeft = 0;
        }
        root.classList.toggle('filters-open',prefs.filters);
        root.classList.add('woodys-board');
        settingsPanel.hidden = false;
        createButton.hidden = Boolean(engine.config.readonly);
        fitWorkspace();
        techs = units.map((u,i)=>({key:u.key,id:String(u.key),name:headers[i].textContent.trim(),color:headers[i].querySelector('a')?.style.backgroundColor}));
        const staffList = techs.filter(t=>t.id !== '0');
        const staffSig = JSON.stringify(staffList);
        if (staffSelect.dataset.list !== staffSig) {
            const prior = staffSelect.value;
            staffSelect.replaceChildren(...staffList.map(t=>new Option(t.name,t.id)));
            if (staffList.some(t=>t.id===prior)) staffSelect.value = prior;
            capacityInput.value = prefs.capacity[staffSelect.value] ?? '';
            staffSelect.dataset.list = staffSig;
        }
        const techById = new Map(techs.map(t=>[t.id,t]));
        const terms = normalize(scheduleSearch.value).toLowerCase().split(' ').filter(Boolean);
        const label = document.getElementById('label_style')?.textContent.match(/\.label-(\d+)/)?.[1];
        const rows = [];
        const start = new Date(engine.getState().date); start.setHours(0,0,0,0);
        const end = new Date(start); end.setDate(end.getDate()+1);
        const byPickup = prefs.view === 'pickup';
        let dayCount = 0;
        for (const ev of byPickup ? engine.getEvents() : engine.getEvents(start,end)) {
            const wo = ev.work_order || {};
            const pickup = wo.due_out_at ? new Date(wo.due_out_at) : null;
            const hasPickup = Number.isFinite(pickup?.getTime());
            const dayTime = byPickup ? pickup : ev.start_date;
            if (!dayTime || !Number.isFinite(+dayTime) || dayTime < start || dayTime >= end) continue;
            const staff = String(ev.staff_id || 0), tech = techById.get(staff);
            if (!tech) continue;
            if (label && label !== '0' && String(wo.label?.id) !== label) continue;
            dayCount++;
            const ro = String(ev.work_order_id || wo.id || '');
            const cached = roCache.get(ro);
            const order = cached?.order || wo;
            const v = wo.vehicle;
            const row = {id:String(ev.id),staff,techName:tech.name,color:tech.color,readonly:ev.readonly,
                ro:/^\d+$/.test(ro) ? ro : '',number:wo.number,name:wo.customer?.full_name || ev.title || ev.text || 'Appointment',
                vehicle:[v?.year,v?.make,v?.model].filter(Boolean).join(' '),start:+ev.start_date,pickup:hasPickup ? +pickup : null,
                pickupText:hasPickup ? (dateKey(pickup)===laborDate ? '' : pickup.toLocaleDateString()+' ')+clock.format(pickup) : 'Unspecified',
                status:[wo.label?.text || wo.label?.name,wo.status?.text].filter(Boolean).join(' · '),
                advisor:order.advisor?.name || wo.service_advisor?.full_name,
                hours:laborResult?.byRO?.[ro]?.hours ?? cached?.hours,
                cachedHours:laborPhase === 'loading' || laborPhase === 'failed' || Boolean(laborResult?.byRO?.[ro]?.stale),
                jobs:order.services?.map(s=>s.title).filter(Boolean).join(' · '),concern:ev.description};
            const searchable = normalize([row.name,row.vehicle,v?.plate,row.number && '#'+row.number,row.techName,row.status,row.advisor,row.jobs,row.concern].join(' ')).toLowerCase();
            if (terms.every(t=>searchable.includes(t))) rows.push(row);
        }
        const countText = rows.length+' of '+dayCount+' appointments';
        if (scheduleCount.textContent !== countText) scheduleCount.textContent = countText;
        const next = JSON.stringify([prefs,techs,rows,openMenu,openInfo,engine.config.readonly]);
        if (signature === next) return;
        signature = next;
        arrivals.dataset.density = prefs.density;
        arrivals.style.setProperty('--min-col',prefs.width+'px');
        rows.sort((a,b)=>(byPickup ? (a.pickup ?? Infinity)-(b.pickup ?? Infinity) : 0) || a.start-b.start || a.id.localeCompare(b.id));
        const groups = prefs.view === 'tech' ? techs : [{id:null,name:byPickup ? 'Scheduled pickups' : 'Scheduled arrivals'}];
        const fragment = document.createDocumentFragment();
        for (const group of groups) {
            const list = group.id === null ? rows : rows.filter(r=>r.staff === group.id);
            if (group.id !== null && prefs.hideEmpty && !list.length) continue;
            const col = element(fragment,'section');
            if (group.id !== null) col.dataset.staff = group.id;
            const head = element(col,'header');
            element(head,'strong',group.name);
            element(head,'span',' · '+list.length);
            if (prefs.showHours && group.id !== null) {
                const orders = new Map(list.map(r=>[r.ro || '@'+r.id,r.hours]));
                const known = [...orders.values()].filter(Number.isFinite);
                const sum = known.reduce((a,b)=>a+b,0);
                const cap = prefs.capacity[group.id];
                const complete = known.length === orders.size;
                const summary = !complete && !known.length ? 'Hours unavailable' :
                    fmtHours.format(sum)+(cap ? ' / '+fmtHours.format(cap) : '')+' est. h'+(complete?'':' · partial');
                const cachedHours = list.some(r=>r.hours != null && r.cachedHours);
                element(head,'small',summary+(cachedHours ? ' · cached' : ''));
                if (cap && complete) { const p = element(head,'progress'); p.max = cap; p.value = sum; p.setAttribute('aria-label',group.name+' estimated hours'); }
            }
            list.forEach(row=>boardCard(col,row,engine));
        }
        if (!fragment.childElementCount) element(fragment,'p','No matching appointments');
        arrivals.replaceChildren(fragment);
    }
    function arrangeRows(body, rows) {
        // Move existing rows so Shop-Ware keeps its event handlers and checkbox state.
        rows.forEach((row, index) => {
            if (body.rows[index] !== row) body.insertBefore(row, body.rows[index] || null);
        });
    }

    function restoreRows() {
        for (const [body, rows] of originalRows) {
            if (body.isConnected) arrangeRows(body, rows.filter(row => row.parentNode === body));
        }
        originalRows.clear();
    }

    function clearScheduling() {
        restoreRows();
        document.querySelectorAll('[data-woodys-schedule-hidden]').forEach(el =>
            el.removeAttribute('data-woodys-schedule-hidden'));
        document.querySelectorAll('[data-woodys-all-disabled]').forEach(box => {
            box.disabled = false;
            box.removeAttribute('data-woodys-all-disabled');
        });
        scheduleSearch.value = scheduleSort.value = '';
        scheduleFilters.forEach(select => { select.value = ''; });
    }

    function sortKey(field, value) {
        if (field === 'Due In') {
            const time = value.match(/^(\d+):(\d+)\s*([AP])M/i);
            if (time) return (Number(time[1]) % 12 + (time[3].toUpperCase() === 'P' ? 12 : 0)) * 60 + Number(time[2]);
        }
        if (field.endsWith('Date')) {
            const date = value.match(/^(\d+)\/(\d+)\/(\d{4})$/);
            if (date) return Number(date[3] + date[1].padStart(2, '0') + date[2].padStart(2, '0'));
        }
        return value;
    }

    function updateScheduling() {
        const activeTab = /^\/estimates\/?$/.test(location.pathname) &&
            document.querySelector('.nav-tabs .estimates-tab.active');
        const tab = activeTab?.dataset?.tab || '';
        if (tab !== scheduleTab) {
            clearScheduling();
            scheduleTab = tab;
        }
        if (!tab) { syncLabor(false); clearDayLayout(); scheduleBar.remove(); return; }
        const nav = activeTab.parentElement;
        if (nav.nextElementSibling !== scheduleBar) nav.after(scheduleBar);
        const terms = normalize(scheduleSearch.value).toLowerCase().split(' ').filter(Boolean);
        const calendar = tab === 'schedule';
        syncLabor(calendar);
        const fields = new Set();
        const entries = [];
        const groups = [];
        if (calendar) {
            const events = document.querySelectorAll('#scheduler :is(.dhx_cal_event,.dhx_cal_event_line,.dhx_cal_event_clear)');
            for (const el of events) {
                const ro = el.className.match(/\bro-number-(\d+)/)?.[1] || '';
                entries.push({el, values:{}, text:[el.textContent, el.getAttribute('aria-label'), ro && '#' + ro].join(' ')});
            }
        } else {
            for (const table of document.querySelectorAll('.work-order-table-container table')) {
                const headers = [...(table.tHead?.rows[0]?.cells || [])].map(cell => normalize(cell.textContent));
                if (!headers.includes('Customer') || !headers.includes('Vehicle')) continue;
                headers.forEach(field => fields.add(field));
                for (const body of table.tBodies) {
                    const group = [];
                    for (const el of body.rows) {
                        if (el.cells.length !== headers.length) continue;
                        const cells = [...el.cells].map(cell => normalize(cell.textContent));
                        const entry = {el, values:Object.fromEntries(headers.map((field,i) => [field,cells[i]])), text:cells.join(' ')};
                        entries.push(entry);
                        group.push(entry);
                    }
                    groups.push({body, group});
                }
            }
        }
        for (const select of scheduleFilters) {
            select.parentElement.hidden = !fields.has(select.name);
            options(select, 'All', entries.map(entry => entry.values[select.name] || '(Blank)'));
        }
        const sortFields = ['Customer','Vehicle','Due In','Due In Date','Created Date','Tech','Advisor'].filter(field => fields.has(field));
        const choices = sortFields.flatMap(field => [field + ' ↑', field + ' ↓']);
        options(scheduleSort, 'Shop-Ware order', choices);
        scheduleSort.parentElement.hidden = calendar || !choices.length;
        let matched = 0;
        let hiddenSelections = 0;
        for (const {el, values, text} of entries) {
            const searchable = normalize(text).toLowerCase();
            const visible = terms.every(term => searchable.includes(term)) && scheduleFilters.every(select =>
                select.parentElement.hidden || !select.value || select.value === (values[select.name] || '(Blank)'));
            el.toggleAttribute('data-woodys-schedule-hidden', !visible);
            if (visible) matched++;
            else if (el.querySelector('input[type=checkbox]:checked')) hiddenSelections++;
        }
        for (const {body, group} of groups) {
            const box = body.parentElement.tHead?.querySelector('input[type=checkbox]');
            if (!box) continue;
            const filtered = group.some(entry => entry.el.hasAttribute('data-woodys-schedule-hidden'));
            if (filtered && !box.disabled) {
                box.disabled = true;
                box.setAttribute('data-woodys-all-disabled', '');
            } else if (!filtered && box.hasAttribute('data-woodys-all-disabled')) {
                box.disabled = false;
                box.removeAttribute('data-woodys-all-disabled');
            }
        }
        if (scheduleSort.value) {
            const field = scheduleSort.value.slice(0, -2);
            const direction = scheduleSort.value.endsWith('↑') ? 1 : -1;
            for (const body of originalRows.keys()) if (!body.isConnected) originalRows.delete(body);
            for (const {body, group} of groups) {
                if (group.length !== body.rows.length) continue;
                const prior = (originalRows.get(body) || []).filter(row => row.parentNode === body);
                const seen = new Set(prior);
                const original = [...prior, ...group.map(entry => entry.el).filter(row => !seen.has(row))];
                originalRows.set(body, original);
                const ranks = new Map(original.map((row,i) => [row,i]));
                group.sort((a,b) => {
                    const x = sortKey(field,a.values[field]), y = sortKey(field,b.values[field]);
                    const order = typeof x === 'number' && typeof y === 'number' ? x-y :
                        String(x).localeCompare(String(y), undefined, {numeric:true, sensitivity:'base'});
                    return Number(x === '') - Number(y === '') || direction * order || ranks.get(a.el)-ranks.get(b.el);
                });
                arrangeRows(body, group.map(entry => entry.el));
            }
        } else restoreRows();
        const message = matched + ' of ' + entries.length + (calendar ? ' calendar entries' : ' on this page') +
            (hiddenSelections ? ' · ' + hiddenSelections + ' selected outside this filter' : '');
        if (scheduleCount.textContent !== message) scheduleCount.textContent = message;
        updateDayLayout(calendar);
        scheduleReset.disabled = !terms.length && !scheduleSort.value && !scheduleFilters.some(select => select.value);
    }

    scheduleSearch.addEventListener('input', WT.guard(updateScheduling));
    scheduleBar.addEventListener('change', WT.guard(updateScheduling));
    scheduleReset.addEventListener('click', WT.guard(() => {
        clearScheduling();
        updateScheduling();
        scheduleSearch.focus();
    }));

    function update() {
        updateScheduling();
        const next = location.pathname.replace(/\/$/, '') === '/work_orders/workflow'
            && document.querySelector('#workflow');
        if (next !== board) {
            stopLookup();
            lookupFinished = false;
            assignments.clear();
            billedHours.clear();
            labels.clear();
            if (board) {
                board.querySelectorAll('.woodys-advisor,.woodys-hour-label').forEach(el => el.remove());
                board.querySelectorAll('[data-woodys-hide]').forEach(el => el.removeAttribute('data-woodys-hide'));
                board.querySelectorAll('[data-woodys-sort]').forEach(el => el.removeAttribute('data-woodys-sort'));
                board.querySelectorAll(cardSelector).forEach(el => el.style.removeProperty('--woodys-order'));
                board.removeAttribute('data-woodys-view');
            }
            if (!next) {
                bar.remove();
                search.value = group.value = status.value = advisor.value = sort.value = '';
            }
            board = next;
        }
        if (!board) {
            if (/^\/work_orders\/\d+\/?$/.test(location.pathname)) collectStatuses();
            return;
        }
        if (!lookupFinished) refreshAdvisors();
        board.querySelectorAll(cardSelector).forEach(renderAdvisor);
        if (board.previousElementSibling !== bar) board.before(bar);

        const groups = [...board.querySelectorAll(groupSelector)].map(node => {
            const title = node.querySelector('.section-title')?.cloneNode(true);
            title?.querySelector('.assigned-work-orders')?.remove();
            const name = title?.textContent.trim() || '';
            const cards = [...node.querySelectorAll(cardSelector)].map(el => ({
                el, advisor: advisorName(el), status: read(el,'.work-order-status'), customer: read(el,'.customer-info strong'),
                ro: Number(read(el,'.ro-number').replace(/\D/g,'')), due: dueMinutes(read(el,'.expeditor-datetime')),
                text: [name, el.textContent].join(' ').toLowerCase().replace(/\s+/g,' ')
            }));
            return {node, name, cards};
        });
        options(group, 'All groups', groups.map(g => g.name));
        updateHourOptions(groups);
        groups.forEach(renderHours);
        const summary = hourSummary(groups.flatMap(g => g.cards), true);
        if (shopHours.textContent !== summary) shopHours.textContent = summary;
        options(status, 'All statuses', groups.flatMap(g => g.cards.map(c => c.status)));
        options(advisor, 'All advisors', groups.flatMap(g => g.cards.map(c => c.advisor)));
        const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
        const active = Boolean(terms.length || group.value || status.value || advisor.value || sort.value);
        board.toggleAttribute('data-woodys-view', active);
        reset.disabled = !active;
        let matched = 0, total = 0;
        for (const {node, name, cards} of groups) {
            const skip = Boolean(group.value && name !== group.value);
            node.toggleAttribute('data-woodys-hide', skip);
            const sorted = cards.slice();
            if (sort.value === 'customer') sorted.sort((a,b) => a.customer.localeCompare(b.customer));
            if (sort.value === 'due') sorted.sort((a,b) => a.due - b.due);
            if (sort.value === 'ro') sorted.sort((a,b) => b.ro - a.ro);
            node.querySelectorAll('ul').forEach(list => list.toggleAttribute('data-woodys-sort',
                Boolean(sort.value && list.querySelector(cardSelector))));
            sorted.forEach((card, index) => {
                const visible = !skip && (!status.value || status.value === card.status)
                    && (!advisor.value || advisor.value === card.advisor)
                    && terms.every(term => card.text.includes(term));
                card.el.toggleAttribute('data-woodys-hide', !visible);
                if (sort.value) card.el.style.setProperty('--woodys-order', index);
                else card.el.style.removeProperty('--woodys-order');
                matched += Number(visible);
                total++;
            });
        }
        const message = matched === 0 && total ? `No matching jobs (0 of ${total})` : `${matched} of ${total} job cards`;
        if (count.textContent !== message) count.textContent = message;
    }

    // Native sortable indexes refer to board order. Restore the full view before dragging.
    function guardDrag(event) {
        if (board?.hasAttribute?.('data-woodys-view') && event.target.closest('#workflow .drag-handle')) {
            event.preventDefault();
            event.stopImmediatePropagation();
            count.textContent = 'Reset the view to drag jobs.';
        }
    }
    for (const type of ['mousedown','pointerdown','touchstart']) {
        document.addEventListener(type, WT.guard(guardDrag), {capture:true, passive:false});
    }
    bar.addEventListener('input', WT.guard(event => { if (!hourMenu.contains(event.target)) update(); }));
    bar.addEventListener('change', WT.guard(update));
    reset.addEventListener('click', WT.guard(() => {
        search.value = group.value = status.value = advisor.value = sort.value = '';
        update();
        search.focus();
    }));
    let pending = false;
    function schedule() {
        if (pending) return;
        pending = true;
        requestAnimationFrame(WT.guard(() => { pending = false; update(); }));
    }
    WT.track(new MutationObserver(WT.guard(records => {
        if (records.some(record => !bar.contains(record.target) && !scheduleBar.contains(record.target) && !arrivals.contains(record.target) &&
            !record.target.parentElement?.closest('.woodys-hour-label') &&
            !record.target.closest?.('.woodys-hour-label'))) schedule();
    }))).observe(document.body, {childList:true, subtree:true, characterData:true,
        attributes:true, attributeFilter:['data-work-order-id','data-id','aria-label']});
    document.addEventListener('visibilitychange', WT.guard(() => {
        if (document.hidden) stopLookup();
        else refreshAdvisors();
    }));
    window.addEventListener('pageshow', WT.guard(event => { if (event.persisted) refreshAdvisors(); }));
    window.addEventListener('popstate', WT.guard(schedule));
    update();
})();

},
hazard:function(WT){


(() => {
'use strict';
if (!/^\/work_orders\/\d+\/?$/.test(location.pathname)) return;
const page = location.pathname;
const key = id => 'woodys.prh1.v1:' + page + ':' + id;
const costs = new Map(), synced = new Map(), failures = new Map();
let running = false, typingAt = 0;

function cents(value) {
    const s = String(value ?? '').trim().replace(/^\$\s*/, '').replaceAll(',', '');
    if (!/^\d+(?:\.\d{1,2})?$/.test(s)) return NaN;
    const [whole, fraction = ''] = s.split('.');
    return Number(whole) * 100 + Number(fraction.padEnd(2,'0'));
}
const percent = (amount, rate) => Math.floor((amount * rate + 50) / 100);
const qty = r => Number(r?.querySelector('[data-name=quantity]')?.textContent.trim() || NaN);
function nameOf(row) {
    const label = (row.querySelector('.service-item-name') || row.querySelector('.part-edit-btn'))?.cloneNode(true);
    if (!label) return '';
    label.querySelectorAll('.part-location').forEach(el => el.remove());
    return label.textContent.replace(/\s+/g,' ').trim();
}
const isHazard = r => /(?:^|\s)PRH1(?:\s|$)/i.test(nameOf(r));
const isTire = r => !!r.querySelector('[data-name=tire_size_formation],[data-name=tire_dot]') ||
    /\b(?:P|LT|ST)?\d{3}\/\d{2,3}(?:ZR|R)\s?\d{2}\b/i.test(nameOf(r));
const rootFor = job => job.isConnected ? job : null;
const rows = job => [...(rootFor(job)?.querySelectorAll('.parts-section .part-wrapper[data-id],.parts-items-body .part-wrapper[data-id]') || [])]
    .filter(r => /^\d+$/.test(r.dataset.id)).sort((a,b) => Number(a.dataset.id)-Number(b.dataset.id));
const rowFor = (job,id) => rows(job).find(r => r.dataset.id === id);
const hazardIds = job => rows(job).filter(isHazard).map(r => r.dataset.id);

function tireRows(job) {
    return rows(job).filter(r => !isHazard(r) && isTire(r) && Number.isSafeInteger(qty(r)) && qty(r)>0);
}
function signature(r) {
    return JSON.stringify([r.dataset.id,nameOf(r),qty(r),r.querySelector('[data-name=quoted_price]')?.textContent.trim()]);
}
function eligible(job) {
    const title = job.querySelector('.service-header-title');
    const text = title?.querySelector('textarea,input')?.value || title?.textContent || '';
    return /^\W*mount\s*(?:and|&)\s*balance\s+(?:four|4)\s+tires\b/i.test(text)
        && !!job.querySelector('.parts-section .part-item-name-input,.parts-items-body .part-item-name-input');
}
function message(job,text) {
    const header = rootFor(job)?.querySelector('.service-header-title');
    if (!header) return;
    let badge = header.parentElement.querySelector('.woodys-prh-message');
    if (!text) { badge?.remove(); return; }
    if (!badge) {
        badge = document.createElement('small');
        badge.className = 'woodys-prh-message';
        badge.style.cssText = 'display:block;color:#854b00;font-weight:600';
        header.after(badge);
    }
    if (badge.textContent !== text) badge.textContent = text;
}

// Use complete, saved RO snapshots. IDs must be stable strings in creation order.
function planPairs(previous, tires, hazards, pendingTireId = null) {
    const oldTires = previous?.tires || [];
    const oldHazards = previous?.hazards || [];
    const oldPairs = previous?.pairs || [];
    const cold = !oldTires.length && !oldHazards.length;
    const shortage = tires.length > hazards.length && hazards.length > 0;
    const blocked = Boolean(previous?.blocked ||
        oldHazards.some(id => !hazards.includes(id)) || (!oldHazards.length && shortage));

    const pairs = oldPairs.filter(([t, h]) => tires.includes(t) && hazards.includes(h));
    const usedTires = new Set(pairs.map(pair => pair[0]));
    const usedHazards = new Set(pairs.map(pair => pair[1]));
    const orphans = new Set(previous?.extras || []);
    for (const [t, h] of oldPairs) {
        if (!tires.includes(t)) orphans.add(h);
    }
    function link(t, h) {
        pairs.push([t, h]);
        usedTires.add(t);
        usedHazards.add(h);
    }

    // Keep requests pending across rescans until the saved hazard actually appears.
    const freshTires = tires.filter(t => !oldTires.includes(t));
    const waiting = [...new Set([
        ...(pendingTireId ? [pendingTireId] : []), ...(previous?.waiting || []),
        ...(!cold && oldHazards.length ? freshTires : [])
    ])].filter(t => tires.includes(t));
    const pending = pendingTireId || previous?.waiting?.[0];
    const arrived = hazards.find(h => !usedHazards.has(h) && !oldHazards.includes(h));
    if (pending && tires.includes(pending) && !usedTires.has(pending) && arrived) {
        link(pending, arrived);
    }

    // Reuse an existing coverage slot when a tire part is replaced.
    for (const h of hazards.filter(h => orphans.has(h) && !usedHazards.has(h))) {
        const t = [...freshTires, ...waiting].find(t => !usedTires.has(t));
        if (t) link(t, h);
    }
    const looseTires = tires.filter(t => !usedTires.has(t));
    const looseHazards = hazards.filter(h => !usedHazards.has(h) && !orphans.has(h));
    // A shortage on first view may reflect a deletion made from another workstation.
    if (!blocked || looseTires.length === looseHazards.length) {
        for (let i = 0; i < Math.min(looseTires.length, looseHazards.length); i++) {
            link(looseTires[i], looseHazards[i]);
        }
    }
    const extras = hazards.filter(h => orphans.has(h) && !usedHazards.has(h));
    const queue = !blocked && hazards.length && pairs.length
        ? waiting.filter(t => !usedTires.has(t)) : [];
    const state = { tires: [...tires], hazards: [...hazards], pairs, extras, waiting: queue, blocked };
    return { state, pairs, addFor: queue[0] || null, extras };
}

const uiShown = e => !!e?.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
const uiAll = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const uiBusy = () => Object.assign(new Error('Waiting for the advisor to finish editing.'), {busy: true});

async function waitUI(find, label, timeout = 6500) {
    const end = Date.now() + timeout;
    do {
        const result = find();
        if (result) return result;
        await new Promise(resolve => setTimeout(WT.guard(resolve), 75));
    } while (Date.now() < end);
    throw new Error('Shop-Ware did not confirm ' + label + '.');
}

function recommendationEditor(job) {
    const modal = job.closest('.modal,[role="dialog"]');
    return modal && uiShown(modal) && /^Edit Recommendation$/i.test(modal.querySelector('h4')?.textContent.trim())
        ? modal : null;
}

function serviceKey(job) {
    if (/^service-\d+$/.test(job.id)) return job.id;
    // The recommendation modal can render parts without a service wrapper.
    const ids = new Set();
    for (const row of rows(job)) {
        const part = WT.page.Shopware?.Models?.Part?.find({id:Number(row.dataset.id)});
        const match = part?.url()?.match(/^\/work_order_services\/(\d+)\/parts\/(\d+)$/);
        if (!match || match[2] !== row.dataset.id) return null;
        ids.add('service-' + match[1]);
    }
    return ids.size === 1 ? [...ids][0] : null;
}

async function useEditor(job, run) {
    const parent = recommendationEditor(job);
    const selector = '.modal,[role="dialog"],.editable-popup.in,.ui-autocomplete';
    const editor = 'input:not([type=checkbox]):not([type=button]),textarea,select,[contenteditable=true]';
    if (uiAll(selector).some(el => el !== parent && uiShown(el)) || document.activeElement?.matches(editor)) throw uiBusy();
    let interrupted = false;
    const interrupt = event => { if (event.isTrusted) interrupted = true; };
    for (const event of ['pointerdown','keydown','paste']) document.addEventListener(event, WT.guard(interrupt), true);
    const check = () => {
        if (interrupted || document.hidden || !current(job) || (parent && recommendationEditor(job) !== parent)) throw uiBusy();
    };
    try { check(); return await run(check); }
    finally { for (const event of ['pointerdown','keydown','paste']) document.removeEventListener(event, WT.guard(interrupt), true); }
}

function enterValue(input, value) {
    if (!input || input.disabled || input.readOnly) throw new Error('The requested RO field is locked.');
    input.value = value;
    for (const name of ['input','keyup','change']) (WT.active() && input.dispatchEvent(new Event(name, {bubbles:true})));
}

function orderPart(job, id) {
    const part = WT.page.Shopware?.Models?.Part?.find({id: Number(id)});
    const serviceId = serviceKey(job)?.slice('service-'.length);
    if (!current(job) || !rowFor(job,id) || !part ||
        part.url() !== '/work_order_services/' + serviceId + '/parts/' + id) {
        throw new Error('Waiting for the repair-order part to load.');
    }
    return part;
}

async function readCost(job,id) {
    const part = orderPart(job,id);
    await part.fetch();
    const amount = cents(part.get('cost'));
    if (!Number.isFinite(amount)) throw new Error('The tire cost is unavailable.');
    return amount;
}

async function applyHazard(job,id,cost,price,quantity,valid) {
    const part = orderPart(job,id);
    const permissions = WT.page.Shopware.permissions;
    const matches = () => cents(part.get('cost')) === cost &&
        cents(part.get('quoted_price')) === price && Number(part.get('quantity')) === quantity;
    await part.fetch();
    if (!valid() || orderPart(job,id) !== part ||
        String(part.get('number')).trim().toUpperCase() !== 'PRH1') throw new Error('PRH1 pairing changed.');
    if (matches()) return;
    if (!permissions.hasAnyEditAllPartsPermission() || !permissions.canEditPartAndLaborFields() ||
        !permissions.canEditPartAndLaborPricing() || part.is_archived() ||
        part.dig('work_order_service.fixed_price_cents') || part.dig('work_order_service.work_order.is_invoice?') ||
        (Number(part.get('quantity')) !== quantity && part.hasDeletedInventory())) {
        throw new Error('This repair-order part is locked for pricing or quantity changes.');
    }
    if (Date.now() - typingAt < 900 || document.hidden ||
        uiAll('.modal,[role="dialog"],.editable-popup.in,.ui-autocomplete').some(el => el !== recommendationEditor(job) && uiShown(el))) throw uiBusy();
    const changes = {};
    if (cents(part.get('cost')) !== cost) changes.cost = cost / 100;
    if (cents(part.get('quoted_price')) !== price) changes.quoted_price = price / 100;
    if (Number(part.get('quantity')) !== quantity) changes.quantity = quantity;
    await (WT.active() && part.save({part:changes},{wait:true}));
    if (!valid()) return;
    await part.fetch();
    if (!matches()) throw new Error('Shop-Ware returned a different saved cost, sell price, or quantity.');
    if (part.hasFee()) part.get('work_order_service').get('hazmats').add(part.get('hazmat'), {merge:true});
}

async function addHazard(job,valid) {
    return useEditor(job, async check => {
        const input = job.querySelector('.parts-section .part-item-name-input,.parts-items-body .part-item-name-input');
        const before = new Set(hazardIds(job));
        if (!input || input.value || !valid() || !before.size) throw new Error('The service is not ready to add a second PRH1.');
        let submitted = false;
        try {
            input.focus({preventScroll:true}); enterValue(input,'PRH1');
            const choice = await waitUI(() => {
                check();
                const menus = uiAll('.ui-autocomplete').filter(uiShown);
                if (menus.length !== 1 || !job.contains(input)) return null;
                const options = uiAll('.ui-menu-item a',menus[0]).filter(a => /(?:^|\s)PRH1$/i.test(a.textContent.split('|')[0].trim()));
                if (options.length > 1) throw new Error('Multiple exact PRH1 inventory choices.');
                return options[0];
            },'one exact PRH1 inventory choice');
            check();
            if (!valid() || input.value !== 'PRH1' || ![...before].every(id => hazardIds(job).includes(id)) ||
                hazardIds(job).length !== before.size) throw new Error('Protection rows changed before selection.');
            submitted = true; (WT.active() && choice.click());
            return await waitUI(() => {
                const ids = hazardIds(job), added = ids.filter(id => !before.has(id));
                return added.length === 1 && ids.length === before.size + 1 && added[0];
            },'new PRH1 row',10000);
        } catch (error) {
            if (submitted) error.addUncertain = true;
            throw error;
        } finally {
            if (input.isConnected && document.activeElement === input) {
                let owned = true;
                try { check(); } catch { owned = false; }
                if (owned) {
                    if (input.value === 'PRH1') enterValue(input,'');
                    input.blur();
                }
            }
        }
    });
}

function load(job) { return JSON.parse(localStorage.getItem(key(serviceKey(job))) || '{}'); }
function store(job,record) {
    const json = JSON.stringify(record);
    const id = serviceKey(job);
    if (id && localStorage.getItem(key(id)) !== json) localStorage.setItem(key(id),json);
}
function current(job) {
    return location.pathname === page && job.isConnected && eligible(job) &&
        (!job.closest('.modal,[role="dialog"]') || !!recommendationEditor(job));
}
function invalidate(id) { costs.delete(id); synced.delete(id); failures.clear(); }
function manualEvent(e) {
    if (!e.isTrusted) return;
    typingAt = Date.now();
    const modal = e.target.closest?.('.js-part-edit-modal');
    if (modal) invalidate(modal.id);
    if (e.target.closest?.('.part-wrapper,.editable-popup,.part-item-name-input')) failures.clear();
}
for (const event of ['pointerdown','keydown','input','change','submit']) document.addEventListener(event,WT.guard(manualEvent),true);
window.addEventListener('focus',WT.guard(() => { costs.clear(); synced.clear(); failures.clear(); }));
window.addEventListener('storage',WT.guard(e => {
    if (e.key?.startsWith(key(''))) { costs.clear(); synced.clear(); }
}));

// Shop-Ware can refresh a part row without changing its displayed sell price.
WT.track(new MutationObserver(WT.guard(records => {
    for (const change of records) for (const node of change.addedNodes) {
        if (node.nodeType !== 1) continue;
        const added = node.matches('.part-wrapper') ? [node] : node.querySelectorAll('.part-wrapper');
        for (const row of added) invalidate(row.dataset.id);
    }
}))).observe(document.body,{childList:true,subtree:true});

async function syncJob(job) {
    // Incomplete DOMs during a page replacement are not deletion evidence.
    if (!current(job) || !job.querySelector('.parts-items-body .parts-items,.parts-items-body .part-wrapper[data-id]')) return;
    const tires = tireRows(job), ids = tires.map(r=>r.dataset.id), haz = hazardIds(job);
    if (!haz.length && !tires.length) return;
    const service = serviceKey(job);
    if (!service) { message(job,'PRH1: Waiting for saved recommendation parts.'); return; }
    const record = load(job);
    const result = planPairs(record.plan,ids,haz,record.attempt?.tire);
    if (record.attempt && haz.some(id => !record.attempt.before.includes(id))) record.attempt = null;
    if (!haz.length) record.attempt = null;
    record.plan = result.state;
    store(job,record);
    if (!haz.length) { message(job,''); return; }
    const tireCount = tires.reduce((sum, tire) => sum + qty(tire), 0);
    if (tireCount !== 4) {
        message(job, 'PRH1: Pricing paused (' + tireCount + ' of 4 tires). Review existing coverage before sending.');
        return;
    }
    const source = tires.map(signature).join('|');
    const valid = () => WT.active() && current(job) && serviceKey(job) === service && source === tireRows(job).map(signature).join('|');
    const stableHazards = () => haz.join() === hazardIds(job).join();
    const gap = ids.length > result.pairs.length && result.state.blocked;
    let note = gap ? 'PRH1: Some tires have no matching coverage. Add PRH1 manually if coverage is wanted.' : '';
    // Read every tire cost before writing or adding any coverage.
    const amounts = new Map();
    for (const tire of tires) {
        if (!valid() || !stableHazards()) return;
        const t = tire.dataset.id, sig = signature(tire);
        let cached = costs.get(t);
        if (!cached || cached.sig !== sig) {
            cached = {sig, amount:await readCost(job,t)};
            if (!valid() || !stableHazards()) return;
            costs.set(t,cached);
        }
        if (!(cached.amount > 0)) { message(job,'PRH1: Waiting for a tire purchase cost.'); return; }
        amounts.set(t, cached.amount);
    }

    // Clear obsolete coverage and reduce quantities before increasing any.
    if (result.pairs.length === tires.length) {
        for (const h of result.extras) {
            if (!valid() || !stableHazards()) return;
            if (qty(rowFor(job,h)) > 0) await applyHazard(job,h,0,0,0,() => valid() && stableHazards());
        }
    } else if (result.extras.length) note = 'PRH1: A covered tire was removed. Check the remaining coverage quantities.';

    const ordered = [...result.pairs].sort(([a, ah], [b, bh]) =>
        (qty(rowFor(job,a)) - qty(rowFor(job,ah))) - (qty(rowFor(job,b)) - qty(rowFor(job,bh))));
    for (const [t,h] of ordered) {
        if (!valid() || !stableHazards()) return;
        const tire = rowFor(job,t), hazard = rowFor(job,h);
        const amount = amounts.get(t), q = qty(tire);
        const c = percent(amount,WT.shop.cost), p = percent(amount,WT.shop.price);
        const target = [t,c,p,q].join('|');
        const shownPrice = cents(hazard.querySelector('[data-name=quoted_price]')?.textContent);
        if (synced.get(h) !== target || qty(hazard) !== q || shownPrice !== p) {
            await applyHazard(job,h,c,p,q,() => valid() && stableHazards());
            if (!valid() || !stableHazards()) return;
            synced.set(h,target);
        }
    }

    if (result.addFor && !record.attempt && valid() && stableHazards()) {
        const t = result.addFor;
        if (!amounts.has(t)) return;
        if (!valid() || !stableHazards()) return;
        record.attempt = {tire:t,before:haz};
        store(job,record);
        try {
            const added = await addHazard(job,() => valid() && stableHazards());
            const now = hazardIds(job);
            if (now.includes(added)) {
                record.plan = planPairs(record.plan,tireRows(job).map(r=>r.dataset.id),now,t).state;
                record.attempt = null;
                store(job,record);
                note = 'PRH1: Second coverage line added; waiting to verify its price and quantity.';
            }
        } catch (e) {
            if (!e.addUncertain) { record.attempt = null; store(job,record); }
            throw e;
        }
    } else if (record.attempt) note = 'PRH1: Additional row not confirmed. Check the service before adding coverage manually.';
    message(job,note);
}

async function scan() { if (!WT.active()) return;
    if (running || document.hidden || location.pathname !== page || Date.now()-typingAt < 900) return;
    const dialogs = uiAll('.modal,[role="dialog"]').filter(uiShown);
    if (dialogs.length > 1) return;
    const scope = dialogs.length ? recommendationEditor(dialogs[0]) : document;
    if (!scope) return;
    const jobs = uiAll('[id^="service-"]',scope).filter(job =>
        /^service-\d+$/.test(job.id) && current(job));
    if (!jobs.length && scope !== document && current(scope) &&
        scope.querySelectorAll('.service-header-title').length === 1) jobs.push(scope);
    if (!jobs.length) return;
    running=true;
    try {
        const work = async () => {
            for (const job of jobs) {
                if (document.hidden || Date.now()-typingAt < 900) break;
                const signatureNow = rows(job).map(signature).join('|');
                const failure = failures.get(job.id);
                if (failure?.signature === signatureNow && Date.now() < failure.until) continue;
                try { await syncJob(job); failures.delete(job.id); }
                catch (e) {
                    if (e.busy) break;
                    message(job,'PRH1: '+e.message);
                    failures.set(job.id,{signature:signatureNow,until:Date.now()+30000});
                    console.warn('[Road Hazard]',job.id,e.message);
                }
            }
        };
        if (navigator.locks) await navigator.locks.request(key('sync'),{ifAvailable:true},lock=>lock && work());
        else await work();
    } finally { running=false; }
}
setInterval(WT.guard(scan),1800);
scan();
})();

},
tabs:function(WT){


(() => {
  'use strict';

  const rowSelector = '.workorders-paginated-box tr.workorders_table_row';
  const linkSelector = 'a[data-woodys-ro-new-tab]';
  const controlSelector = 'a, button, input, select, textarea, label, summary, [contenteditable], [role="button"], [role="link"]';
  const isCustomerPage = () => /^\/customers\/\d+\/?$/.test(location.pathname);

  function orderHref(row) {
    const href = row.getAttribute('data-link-to');
    return /^\/work_orders\/\d+\/?(?:[?#].*)?$/.test(href) ? href : null;
  }

  function addOrderLinks() {
    for (const row of document.querySelectorAll(rowSelector)) {
      const cell = row.cells[2];
      if (!cell) continue;

      const href = orderHref(row);
      const existingLink = cell.querySelector(linkSelector);
      if (existingLink) {
        if (!href) existingLink.replaceWith(existingLink.textContent);
        else if (existingLink.getAttribute('href') !== href) existingLink.setAttribute('href', href);
        continue;
      }

      if (!href || cell.childElementCount || !/^\d+$/.test(cell.textContent.trim())) continue;

      const link = document.createElement('a');
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener';
      link.title = 'Open repair order in a new tab';
      link.setAttribute('data-woodys-ro-new-tab', '');
      link.textContent = cell.textContent.trim();
      cell.replaceChildren(link);
    }
  }

  function handleOrderClick(event) {
    const button = event.type === 'click' ? 0 : 1;
    if (event.button !== button || !isCustomerPage() || !(event.target instanceof Element)) return;

    const row = event.target.closest(rowSelector);
    if (!row) return;

    const href = orderHref(row);
    if (!href) return;

    // Let the actual link handle native gestures. Stop Shop-Ware's row handler.
    if (event.target.closest(linkSelector)) {
      if (event.type !== 'mousedown') event.stopPropagation();
      return;
    }
    if (event.target.closest(controlSelector)) return;

    event.preventDefault();
    event.stopPropagation();
    // Prevent middle-button autoscroll on the row before auxclick opens the tab.
    if (event.type !== 'mousedown') window.open(href, '_blank', 'noopener');
  }

  document.addEventListener('click', WT.guard(handleOrderClick), true);
  document.addEventListener('auxclick', WT.guard(handleOrderClick), true);
  document.addEventListener('mousedown', WT.guard(handleOrderClick), true);

  let linksQueued = false;
  function queueOrderLinks() {
    if (linksQueued || !isCustomerPage()) return;
    linksQueued = true;
    requestAnimationFrame(WT.guard(() => {
      linksQueued = false;
      if (isCustomerPage()) addOrderLinks();
    }));
  }

  WT.track(new MutationObserver(WT.guard(queueOrderLinks))).observe(document, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['data-link-to'],
  });
  queueOrderLinks();
})();
},
counts:function(WT){


(() => {
  'use strict';

  const isWorkflow = /^\/work_orders\/workflow\/?$/.test(location.pathname);
  const detailId = location.pathname.match(/^\/work_orders\/(\d+)\/?$/)?.[1];
  if (!isWorkflow && !detailId) return;

  const counts = new Map();
  const ageLimits = { current: 180000, past: 900000 };
  const fields = Object.keys(ageLimits);
  const active = { current: 0, past: 0 };
  const channel = typeof BroadcastChannel === 'function'
    ? WT.track(new BroadcastChannel('woodys-ro-recommendation-counts'))
    : null;
  const badgeClass = 'woodys-ro-rec-count';
  let scanQueued = false;

  function cacheKey(id, field) {
    return `woodys-ro-rec-count:${id}:${field}`;
  }

  function savedCount(id, field) {
    try {
      const saved = JSON.parse(sessionStorage.getItem(cacheKey(id, field)));
      if (Number.isSafeInteger(saved?.value) && saved.value >= 0 &&
          Number.isFinite(saved.checkedAt) && Date.now() - saved.checkedAt < 3600000) {
        return saved;
      }
    } catch {
      // Counts remain usable if session storage is unavailable.
    }
    return null;
  }

  function saveCount(id, field, value, checkedAt) {
    try {
      sessionStorage.setItem(cacheKey(id, field), JSON.stringify({ value, checkedAt }));
    } catch {
      // Keep displaying the in-memory count.
    }
  }

  function syncCount(id, field, state) {
    const saved = savedCount(id, field);
    if (saved && saved.checkedAt > state.checkedAt) Object.assign(state, saved, { retryAt: 0 });
  }

  function stateFor(id) {
    if (!counts.has(id)) {
      const order = {};
      for (const field of fields) {
        order[field] = { checkedAt: 0, retryAt: 0, pending: false };
        syncCount(id, field, order[field]);
      }
      counts.set(id, order);
    }
    return counts.get(id);
  }

  async function read(path, type) {
    const response = await fetch(path, {
      credentials: 'same-origin', mode: 'same-origin', redirect: 'error',
      cache: 'no-store', signal: AbortSignal.timeout(12000),
      headers: { Accept: type }
    });
    if (!response.ok) throw new Error(`Shop-Ware returned ${response.status}`);
    return type === 'application/json' ? response.json() : response.text();
  }

  function countRows(rows) {
    if (!Array.isArray(rows)) throw new Error('Recommendation list unavailable');
    const ids = rows.map(row => row?.id ?? row?.recommendation?.id);
    if (ids.some(id => !/^\d+$/.test(String(id)))) throw new Error('Unexpected recommendation data');
    return new Set(ids.map(String)).size;
  }

  async function currentCount(id) {
    const html = await read(`/work_orders/${id}`, 'text/html');
    const match = html.match(/^[ \t]*(?:(?:var|let|const)\s+)?workorderJson\s*=\s*(\{[^\r\n]+\});[ \t]*\r?$/m);
    if (!match) throw new Error('Order data unavailable');
    const order = JSON.parse(match[1]);
    if (String(order.id) !== id || !Array.isArray(order.notes)) {
      throw new Error('Unexpected order data');
    }

    // Inspection notes can also appear under services. Use the order's note list once.
    return countRows(order.notes.flatMap(note => {
      if (!Array.isArray(note?.recommendations)) throw new Error('Unexpected note data');
      return note.recommendations;
    }));
  }

  async function pastCount(id) {
    const payload = await read(`/work_orders/${id}/past_recommendations`, 'application/json');
    const data = payload?.data ?? payload;
    return countRows(data?.past_recommendations ?? data?.pastRecommendations ?? data?.recommendations ?? data);
  }

  async function refresh(id, field, state) {
    const previousCheck = state.checkedAt;
    state.pending = true;
    active[field] += 1;
    try {
      const value = await (field === 'current' ? currentCount(id) : pastCount(id));
      if (state.checkedAt === previousCheck) {
        Object.assign(state, { value, checkedAt: Date.now(), retryAt: 0 });
        saveCount(id, field, state.value, state.checkedAt);
      }
    } catch {
      if (state.checkedAt === previousCheck) {
        state.value ??= null;
        state.retryAt = Date.now() + 60000;
      }
    } finally {
      state.pending = false;
      active[field] -= 1;
      scheduleScan();
    }
  }

  function display(value) {
    return value === undefined ? '…' : value ?? '—';
  }

  function updateBadge(card, header, order) {
    let badge = card.querySelector(`:scope > .${badgeClass}`);
    if (!badge) {
      badge = document.createElement('div');
      badge.className = badgeClass;
      header.after(badge);
    }

    const current = order.current.value;
    const past = order.past.value;
    const label = `Current ${display(current)} · Past ${display(past)}`;
    if (badge.textContent !== label) badge.textContent = label;
    badge.dataset.currentZero = String(current === 0);
    badge.title = order.current.retryAt || order.past.retryAt
      ? 'Showing the last available counts. Shop-Ware will be checked again.'
      : Number.isInteger(current) && Number.isInteger(past)
        ? `${current + past} total recommendations in Shop-Ware`
        : 'Checking Shop-Ware recommendations';
  }

  function scan() {
    const jobs = new Map();
    const now = Date.now();
    for (const card of document.querySelectorAll('li[data-work-order-id]')) {
      const id = card.dataset.workOrderId;
      const header = card.querySelector(':scope > .header');
      if (!/^\d+$/.test(id) || !header?.querySelector('.ro-number')) continue;

      const order = stateFor(id);
      updateBadge(card, header, order);
      const rect = card.getBoundingClientRect();
      const visible = rect.width && rect.height && rect.bottom > 0 && rect.right > 0 &&
        rect.top < window.innerHeight && rect.left < window.innerWidth;

      for (const field of fields) {
        const state = order[field];
        if (state.pending || now < state.retryAt || now - state.checkedAt < ageLimits[field]) continue;
        const key = `${id}:${field}`;
        const priority = (visible ? 0 : 2) + (field === 'current' ? 0 : 1);
        if (!jobs.has(key) || priority < jobs.get(key).priority) {
          jobs.set(key, { id, field, state, priority });
        }
      }
    }

    for (const { id, field, state } of [...jobs.values()].sort((a, b) => a.priority - b.priority)) {
      if (active.current + active.past >= 6) break;
      if (field === 'current' && active.current >= 4) continue;
      void refresh(id, field, state);
    }
  }

  function scheduleScan() {
    if (scanQueued || document.hidden) return;
    scanQueued = true;
    requestAnimationFrame(WT.guard(() => {
      scanQueued = false;
      if (!document.hidden) scan();
    }));
  }

  function resume() {
    if (document.hidden) return;
    for (const [id, order] of counts) {
      for (const field of fields) syncCount(id, field, order[field]);
    }
    scheduleScan();
  }

  function watchDetail(id) {
    let lastCount;
    function publish() {
      const root = document.querySelector('recommendations-component')?.shadowRoot;
      if (!root) return;

      const headings = [...root.querySelectorAll('h3, h4')].map(node => node.textContent.trim());
      const total = headings.find(text => /^Recommendations \(\d+\)$/.test(text));
      const current = headings.find(text => /^Current Recommendations \(\d+\)$/.test(text));
      const past = headings.find(text => /^Past Recommendations \(\d+\)$/.test(text));
      let count;
      if (current) count = Number(current.match(/\d+/)[0]);
      else if (total === 'Recommendations (0)' || (total && past === `Past ${total}`)) count = 0;
      if (count === undefined || count === lastCount) return;

      lastCount = count;
      const checkedAt = Date.now();
      saveCount(id, 'current', count, checkedAt);
      channel?.postMessage({ id, count, checkedAt });
    }

    publish();
    window.setInterval(WT.guard(publish), 1000);
  }

  if (detailId) {
    watchDetail(detailId);
    return;
  }

  const style = document.createElement('style');
  style.textContent = `
    .${badgeClass} {
      background: #edf3f8; color: #27394d; padding: 3px 10px;
      font: 600 12px/1.4 system-ui, sans-serif; white-space: nowrap;
    }
    .${badgeClass}[data-current-zero="true"] {
      background: #fce8e6; color: #941d17;
    }
  `;
  document.head.append(style);

  channel?.addEventListener('message', WT.guard(({ data }) => {
    if (!/^\d+$/.test(data?.id) || !Number.isSafeInteger(data.count) || data.count < 0 ||
        !Number.isFinite(data.checkedAt)) return;
    const state = stateFor(data.id).current;
    if (data.checkedAt <= state.checkedAt) return;
    Object.assign(state, { value: data.count, checkedAt: data.checkedAt, retryAt: 0 });
    saveCount(data.id, 'current', data.count, data.checkedAt);
    scheduleScan();
  }));

  WT.track(new MutationObserver(WT.guard(scheduleScan))).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('visibilitychange', WT.guard(resume));
  document.addEventListener('scroll', WT.guard(scheduleScan), { capture: true, passive: true });
  window.addEventListener('focus', WT.guard(resume));
  window.addEventListener('pageshow', WT.guard(resume));
  window.addEventListener('resize', WT.guard(scheduleScan));
  window.setInterval(WT.guard(scheduleScan), 30000);
  scheduleScan();
})();
}
};
// Only read the two named storage files. Never extract scripts or settings to disk.
async function legacyArchive(bytes){
  if(bytes.byteLength>64*1024*1024) throw Error('Select a Tampermonkey ZIP under 64 MB.');
  const view=new DataView(bytes), short=i=>view.getUint16(i,true), word=i=>view.getUint32(i,true);
  const text=new TextDecoder('utf-8',{fatal:true});
  let end=bytes.byteLength-22;
  while(end>=0 && word(end)!==0x06054b50)end--;
  if(end<0)throw Error('Export a ZIP from Tampermonkey with Include script storage selected.');
  const values={};let found=false;
  for(let i=0,p=word(end+16);i<short(end+10);i++){
    if(word(p)!==0x02014b50)throw Error('Invalid ZIP.');
    const name=text.decode(new Uint8Array(bytes,p+46,short(p+28)));
    const local=word(p+42),len=word(p+20),size=word(p+24),method=short(p+10),crc=word(p+16);
    p+=46+short(p+28)+short(p+30)+short(p+32);
    const follow=name==='Shop-Ware Front Desk Follow-ups.storage.json';
    if(!follow && name!=="Woody's Shop-Ware RO Fluid Specs.storage.json")continue;
    if(word(local)!==0x04034b50||size>20*1024*1024||![0,8].includes(method))throw Error('Unsupported ZIP entry.');
    const offset=local+30+short(local+26)+short(local+28);
    let data=new Uint8Array(bytes,offset,len);
    if(method===8){
      const reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
      data=new Uint8Array(size);let cursor=0;
      for(;;){const {value,done}=await reader.read();if(done)break;data.set(value,cursor);cursor+=value.length;}
      if(cursor!==size)throw Error('Truncated export.');
    }
    let sum=-1;
    for(const b of data){sum^=b;for(let bit=0;bit<8;bit++)sum=(sum>>>1)^((sum&1)?0xedb88320:0);}
    if((~sum>>>0)!==crc)throw Error('Damaged backup. Export another copy.');
    const raw=JSON.parse(text.decode(data)).data;
    if(!raw||typeof raw!=='object')throw Error('Missing storage data.');
    if(follow)found=true;
    for(const [k,v] of Object.entries(raw)){
      if(follow?!/^woodys\.frontdesk\.(v1|buttonPosition)$/.test(k):!k.startsWith('bg:fit:'))continue;
      if(typeof v!=='string'||!['o','s'].includes(v[0]))throw Error('Unrecognized backup format.');
      values[k]=v[0]==='s'?v.slice(1):JSON.parse(v.slice(1));
    }
  }
  if(!found)throw Error('Follow-ups storage was missing. Export again with Include script storage selected.');
  const queue=values['woodys.frontdesk.v1'];
  if(queue!==undefined && !Array.isArray(queue?.items))throw Error('Invalid follow-up queue.');
  return values;
}
function importLegacy(values){
  const queue='woodys.frontdesk.v1';
  if(GM_getValue(queue)!=null && JSON.stringify(GM_getValue(queue))!==JSON.stringify(values[queue]))
    throw Error('This manager already has follow-ups. The current queue was left unchanged.');
  for(const [k,v] of Object.entries(values).sort(([a],[b])=>Number(a===queue)-Number(b===queue))){
    if(GM_getValue(k)===undefined)GM_setValue(k,v);
    if((k===queue||k==='woodys.frontdesk.buttonPosition') && JSON.stringify(GM_getValue(k))!==JSON.stringify(v))
      throw Error('Storage verification failed. Keep the backup and restore the original scripts.');
  }
  return values[queue]?.items.length||0;
}

// Manager only. The standalone script keeps its original browser-local queue.
// The GM record and its unsent edits are committed together under the tab lock.
function makeFollowSync({KEY,read,record,render,poll,onStop}){
  const {shopId,token}=initial,who=operator,label=who?.label||initial.label;
  const statusKey='followStatus'+(who?'.'+who.id:'');
  const current=()=>get('station',null);
  const allowed=()=>operator===who&&enabled('follow')&&shopPage&&currentShopId()===shopId&&
    current()?.token===token&&current()?.shopId===shopId&&current()?.approved;
  const ready=()=>allowed()&&current().follow;
  const paths={'Customer':'customers','Repair order':'work_orders','Estimate':'estimates'};
  const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const guid=s=>typeof s==='string'&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(s);
  const ref=url=>{
    const r=record(url);
    return r?{kind:r.kind,id:r.id}:null;
  };
  const link=r=>r&&Object.hasOwn(paths,r.kind)&&/^\d+$/.test(r.id)?location.origin+'/'+paths[r.kind]+'/'+r.id:'';
  // Explicit allowlist. A page title, arbitrary URL, automatic contact
  // enrichment, search result or local notification preference must never travel.
  function pack(item){
    const target=ref(item.link),customer=ref(item.contact?.url);
    const customerId=customer?.kind==='Customer'?customer.id:target?.kind==='Customer'?target.id:null;
    const c=item.contact;
    const manual=!customerId&&c&&(!target||item.manualContact)?{
      name:c.name||'',email:c.email||'',phones:(c.phones||[]).map(p=>({
        display:p.display,dial:p.dial,label:p.label||'',preferred:!!p.preferred
      }))
    }:null;
    return {...(who?{audience:item.audience==='shop'?'shop':'mine'}:{}),task:item.task,target,customerId,manual,due:item.due,done:item.done||0,
      claim:item.claim||'',dismissedDue:item.dismissedDue||null,dismissedWarning:item.dismissedWarning||null,
      attempts:(item.attempts||[]).map(a=>({id:a.id,at:a.at,task:a.task||item.task,target:ref(a.link),
        outcome:a.outcome,note:a.note||'',next:a.next,posted:!!a.posted}))};
  }
  function unpack(data){
    const {target,customerId,manual,attempts,...fields}=data;
    const url=link({kind:'Customer',id:customerId});
    if(typeof data.task!=='string'||!Number.isFinite(data.due)||!Number.isFinite(data.done)||
      (target&&!link(target))||(customerId&&!url)||(manual&&(url||!Array.isArray(manual.phones)))||!Array.isArray(attempts))
      throw Error('Invalid callback');
    return {...fields,link:link(target),label:'',contact:url?{url,phones:[]}:manual,
      contactEdited:!!(url||manual),manualContact:!!manual,
      attempts:attempts.map(({target,...a})=>({...a,link:link(target)}))};
  }
  function resetLocal(item,data){
    const same=item.due===data.due&&!!item.done===!!data.done;
    Object.assign(item,unpack(data));
    if(!same){item.warned=false;item.alerted=false;}
  }
  function queueEdit(item){
    const meta=item.shared;
    const data=pack(item);
    resetLocal(item,data);
    meta.pending=crypto.randomUUID();
    delete meta.blocked;
  }
  function attach(item,id=item.id){
    item.shared={id,rev:0,base:null};
    queueEdit(item);
  }
  async function importId(item){
    if(guid(item.id))return item.id;
    const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([shopId,item.id,item.task,item.due])));
    return hex(new Uint8Array(hash)).slice(0,32).replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/,'$1-$2-$3-$4-$5');
  }
  function track(state,before){
    if(!allowed()||(state.sync&&state.sync.shopId!==shopId))throw Error('Return to the registered shop first.');
    const old=new Map(before.items.map(i=>[i.id,i]));
    let send=false;
    for(const item of state.items){
      const previous=old.get(item.id);
      if(!previous&&!item.shared)attach(item);
      else if(item.shared&&previous?.shared&&!equal(pack(previous),pack(item))){
        if(previous.shared.conflict&&item.shared.conflict)throw Error('Review the two versions before editing this callback.');
        if(!previous.shared.conflict)queueEdit(item);
      }
      if(item.shared?.pending&&item.shared.pending!==previous?.shared?.pending)send=true;
    }
    if(send)defer();
  }

  // Three-way merge. Independent edits commute, attempts are identified by
  // UUID, and two competing dispositions for the same call need a decision.
  function merge(base,mine,theirs){
    if(!base){
      const attempts=new Map(theirs.attempts.map(a=>[a.id,a]));
      for(const a of mine.attempts)if(!attempts.has(a.id)||a.posted)attempts.set(a.id,a);
      return {data:{...mine,attempts:[...attempts.values()].sort((a,b)=>a.at-b.at)},conflict:!equal(mine,theirs)};
    }
    const data={...theirs};
    let conflict=false;
    if(who&&(mine.audience==='shop'||theirs.audience==='shop'))data.audience='shop';
    for(const fields of [['task'],['target','customerId','manual'],['due','done']]){
      const group=o=>fields.map(k=>o[k]);
      if(equal(group(base),group(mine)))continue;
      if(!equal(group(base),group(theirs))&&!equal(group(mine),group(theirs)))conflict=true;
      for(const k of fields)data[k]=mine[k];
    }
    const moved=data.due!==base.due||data.done!==base.done;
    if(moved){
      const source=mine.due===data.due&&mine.done===data.done?mine:theirs;
      for(const k of ['claim','dismissedDue','dismissedWarning'])data[k]=source[k];
    }else{
      // First acknowledged claim wins. Dismissals apply to one stage only.
      if(theirs.claim===base.claim)data.claim=mine.claim;
      data.dismissedDue=theirs.dismissedDue||mine.dismissedDue;
      data.dismissedWarning=theirs.dismissedWarning||mine.dismissedWarning;
    }
    const attempts=new Map(theirs.attempts.map(a=>[a.id,a]));
    for(const a of mine.attempts){
      const remote=attempts.get(a.id);
      if(!remote||a.posted)attempts.set(a.id,a);
    }
    data.attempts=[...attempts.values()].sort((a,b)=>a.at-b.at);
    return {data,conflict};
  }
  function integrate(state,row,sent){
    const item=state.items.find(i=>i.shared?.id===row.id||(!i.shared&&i.id===row.id));
    if(!item){
      if(!row.expired)state.items.push({id:row.id,version:1,...unpack(row.data),
        shared:{id:row.id,rev:row.rev,base:row.data}});
      return;
    }
    const meta=item.shared;
    if(meta&&row.rev<=meta.rev)return;
    if(row.expired){
      if(!meta)return;
      if(meta.pending||meta.conflict){
        meta.conflict='expired';meta.rev=row.rev;meta.base=null;delete meta.pending;
      }else state.items.splice(state.items.indexOf(item),1);
      return;
    }
    const mine=pack(item);
    const ack=sent&&sent.op===row.op&&sent.id===row.id;
    const result=(!meta||meta.pending||meta.conflict)?
      merge(ack?sent.data:meta?.base,mine,row.data):{data:row.data};
    item.shared={id:row.id,rev:row.rev,base:row.data};
    if((result.conflict||meta?.conflict)&&!equal(mine,row.data))item.shared.conflict='changed';
    else if(!equal(result.data,row.data))item.shared.pending=crypto.randomUUID();
    if(!equal(mine,result.data))item.version++;
    resetLocal(item,result.data);
  }
  function resolve(state,item,local){
    const i=state.items.find(i=>i.id===item.id);
    if(!i?.shared?.conflict||i.version!==item.version||i.shared.rev!==item.shared.rev)throw Error('Review the latest change.');
    if(!i.shared.base){
      if(local){i.id=crypto.randomUUID();attach(i);}
      else state.items.splice(state.items.indexOf(i),1);
    }else{
      delete i.shared.conflict;
      if(local)queueEdit(i);
      else{
        const merged=merge(i.shared.base,pack(i),i.shared.base).data;
        const data={...i.shared.base,attempts:merged.attempts};
        resetLocal(i,data);
        if(!equal(data,i.shared.base))queueEdit(i);
        else delete i.shared.pending;
      }
    }
    i.version++;
    defer();
    return true;
  }

  const hex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
  let cipher=null,privateCipher=null,stopped=false,timer;
  const keyFor=a=>who&&a==='mine'?privateCipher:cipher;
  const encoder=new TextEncoder();
  const params=(id,iv,a)=>({name:'AES-GCM',iv,additionalData:encoder.encode('woodys-follow-v1/'+shopId+'/'+(who?(a==='mine'?who.id:'tech')+'/':'')+id)});
  async function encrypt(id,data){
    const iv=crypto.getRandomValues(new Uint8Array(12));
    const bytes=new Uint8Array(await crypto.subtle.encrypt(params(id,iv,data.audience),keyFor(data.audience),encoder.encode(JSON.stringify(data))));
    let raw=String.fromCharCode(...iv);
    for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));
    return 'v1.'+btoa(raw);
  }
  async function decrypt(row){
    if(!row.box?.startsWith('v1.'))throw Error('Unknown format');
    const bytes=Uint8Array.from(atob(row.box.slice(3)),c=>c.charCodeAt(0));
    const plain=await crypto.subtle.decrypt(params(row.id,bytes.slice(0,12),row.audience),keyFor(row.audience),bytes.slice(12));
    const data=JSON.parse(new TextDecoder().decode(plain));
    if(who&&(!['mine','shop'].includes(row.audience)||data.audience!==row.audience)||!!data.done!==row.done||!equal(pack(unpack(data)),data))throw Error('Invalid payload');
    return data;
  }

  const status=()=>get(statusKey,{}),waiting=i=>i.shared?.pending&&!i.shared.conflict&&!i.shared.blocked;
  const active=()=>!stopped&&ready();
  function defer(){clearTimeout(timer);timer=setTimeout(()=>sync(true),80);}
  async function exchange(){
    const snapshot=read();
    if(snapshot.sync&&snapshot.sync.shopId!==shopId)throw Error('Location mismatch');
    const request={action:'follow',version,channel,shopId,token,...(who?{session:who.session}:{}),since:snapshot.sync?.since||0};
    let sent;
    const pending=snapshot.items.find(waiting);
    if(!cipher)request.seed=hex(crypto.getRandomValues(new Uint8Array(32)));
    else if(pending){
      const {id,rev:base,pending:op}=pending.shared;
      sent={id,op,data:pack(pending)};
      const box=await encrypt(id,sent.data);
      if(box.length>400000){
        await navigator.locks.request(KEY,()=>{
          if(!active())return;
          const q=read(),item=q.items.find(i=>i.shared?.pending===op);
          if(item){item.shared.blocked=true;GM_setValue(KEY,q);}
        });
        return true;
      }
      request.write={id,base,op,done:!!pending.done,box,...(who?{audience:sent.data.audience}:{})};
    }
    if(!active())return false;
    const result=await jsonRequest(registrationURL,request);
    if(!active())return false;
    if(result.locked&&who){endOperator(false);return false;}
    if(result.revoked){revokeStation(initial);return false;}
    if(!result.ok||result.shopId!==shopId||!Array.isArray(result.changed)||
      !Number.isSafeInteger(result.revision)||result.revision<request.since||
      (sent&&!result.changed.some(r=>r.id===sent.id&&(r.op===sent.op||result.conflict))))throw Error('Sync unavailable');
    if(request.seed){
      if(who){
        if(!/^[a-f0-9]{64}$/.test(result.personal))throw Error('Private key unavailable');
        privateCipher=await crypto.subtle.importKey('raw',Uint8Array.from(result.personal.match(/../g),b=>parseInt(b,16)),'AES-GCM',false,['encrypt','decrypt']);
      }
      if(!/^[a-f0-9]{64}$/.test(result.secret))throw Error('Key unavailable');
      cipher=await crypto.subtle.importKey('raw',Uint8Array.from(result.secret.match(/../g),b=>parseInt(b,16)),
        'AES-GCM',false,['encrypt','decrypt']);
    }
    for(const r of result.changed){
      if(!guid(r.id)||!Number.isSafeInteger(r.rev)||r.rev>result.revision||r.rev<1)throw Error('Invalid revision');
      if(!r.expired)r.data=await decrypt(r);
    }
    return navigator.locks.request(KEY,()=>{
      if(!active())return false;
      const state=read();
      if((state.sync?.since||0)!==request.since)return true;
      if(!state.sync||result.changed.length){
        for(const row of result.changed)integrate(state,row,sent);
        state.sync={since:result.revision,shopId};
        GM_setValue(KEY,state);
      }
      save(statusKey,{last:Date.now(),failures:0});
      render();
      if(result.changed.length)poll();
      return state.items.some(waiting);
    });
  }
  async function sync(force=false){
    if(!active())return;
    try{
      await lock('follow-sync',async()=>{
        if(!active())return;
        const s=status();
        if(!force&&(Date.now()<(s.retry||0)||(!read().items.some(waiting)&&Date.now()-(s.last||0)<44500)))return;
        let more=true;
        for(let n=0;n<8&&more&&active();n++)more=await exchange();
        if(more&&active())defer();
      });
    }catch{
      if(!active())return;
      const s=status(),failures=(s.failures||0)+1;
      save(statusKey,{last:s.last,failures,retry:Date.now()+Math.min(120000,5000*2**Math.min(failures-1,5))});
      render();
    }
  }
  const resume=()=>{if(!document.hidden&&Date.now()-(status().last||0)>2000)sync(true);};
  const online=()=>sync(true);
  function startSync(){
    const interval=setInterval(()=>sync(),5000);
    const listeners=[[statusKey,()=>{if(active())render();}],['station',()=>{if(active())defer();}]]
      .map(([name,fn])=>GM_addValueChangeListener(key(name),fn));
    const queueListener=GM_addValueChangeListener(KEY,(_k,_a,q,remote)=>{
      if(remote&&active()&&q?.items?.some(waiting))defer();
    });
    window.addEventListener('online',online);
    window.addEventListener('focus',resume);
    document.addEventListener('visibilitychange',resume);
    onStop('follow',()=>{
      stopped=true;privateCipher=null;cipher=null;clearInterval(interval);clearTimeout(timer);
      for(const id of [...listeners,queueListener])GM_removeValueChangeListener(id);
      window.removeEventListener('online',online);window.removeEventListener('focus',resume);
      document.removeEventListener('visibilitychange',resume);
    });
    // A new tab can immediately use the local queue from a sibling tab.
    // A pending write will acquire a key for this tab on its first exchange.
    sync();
  }
  return {track,attach,importId,resolve,unpack,ready,status,sync,startSync,label};
}

function node(tag,parent,text,cls){
  const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;parent.append(n);return n;
}
function button(parent,label,fn,cls){
  const b=node('button',parent,label,cls);b.type='button';
  b.onclick=async()=>{if(busy)return;notice='';busy=true;b.disabled=true;
    try{await fn();}catch(e){notice=e.message||'Please retry.';}
    finally{busy=false;b.disabled=false;showStatus();}
  };return b;
}
function mount(){
  const tech=edition==='tech',base=tech?'woodys-tech-tools':'woodys-tools';
  const title=tech?'Technician Tools':'Woody’s Tools',icon=tech?'T':'W';
  if(document.getElementById(base+'-host'))return;
  const host=node('div',document.documentElement);host.id=base+'-host';
  const shadow=host.attachShadow({mode:'closed'});
  node('style',shadow,STYLE);
  dialog=node('dialog',shadow);dialog.setAttribute('aria-label',tech?title:'Woody’s Shop-Ware Tools');
  const head=node('header',dialog);
  const mark=node('div',head,icon,'logo');mark.setAttribute('aria-hidden','true');
  const heading=node('div',head);node('strong',heading,title);node('small',heading,(edition==='tech'?'Technician':'Office')+' / '+channel+'  /  v'+version);
  button(head,'Close',()=>dialog.close(),'close');
  status=node('div',dialog,'','status');
  nav=node('nav',dialog);
  for(const label of ['Features','Updates','What’s new','Settings','Diagnostics']){
    button(nav,label,()=>{section=label;render();});
  }
  content=node('main',dialog);
  alertBox=node('footer',dialog);alertBox.setAttribute('role','status');
  const open=(page)=>{section=page||(!station?.approved||dirty?'Settings':'Features');notice='';render();if(!dialog.open)dialog.showModal();};
  GM_registerMenuCommand('Open '+title,()=>open());
  const launcher=button(shadow,title,()=>open(),'launch');
  function attach(){
    const anchor=document.querySelector('nav a[href="/work_orders"]')?.closest('li');
    const link=document.getElementById(base+'-link');
    launcher.hidden=!!anchor;
    if(!anchor||link)return;
    const item=document.createElement('li');item.id=base+'-link';item.title=title;
    const a=node('a',item);a.href='#'+base;a.setAttribute('aria-label',title);
    a.style.cssText='display:flex;align-items:center;gap:4px;height:48px;padding:0';
    node('span',a,icon).style.cssText='font:900 19px system-ui;width:39px;text-align:center';
    node('span',a,title,'menu-text');
    a.onclick=e=>{e.preventDefault();e.stopPropagation();open();};
    const officeLink=tech&&document.getElementById('woodys-tools-link');
    (officeLink||document.getElementById('woodys-today-menu')||anchor).after(item);
  }
  let frame=0;
  new MutationObserver(()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;attach();});}).observe(document.body,{childList:true,subtree:true});
  attach();showStatus();
  if((!started||!station?.approved)&&!document.querySelector('[data-woodys-setup]')){
    host.setAttribute('data-woodys-setup','');
    dialog.addEventListener('close',()=>host.removeAttribute('data-woodys-setup'),{once:true});
    open('Settings');
  }
}
function showStatus(){
  if(!status)return;
  const latest=get('release',{}).version;
  status.textContent=(!station?.token?'Register this computer':station.approved===false?'Pending approval':station.approved===undefined?'Updating registration':duplicateRole?'Both installers have the same role':!onSite()&&!dirty?'Check your Shop-Ware location':dirty?'Save your work and reload to apply changes':checking?'Checking for updates…':
    get('checkFailed',false)?'Update check unavailable':newer(latest,version)?'Version '+latest+' available':
    latest===version?'Up to date':latest?'Checking published version':'Waiting for the first update check')+
    '   ·   '+(station?.label||'Not registered')+(policy.disabled.length?'   ·   '+policy.disabled.length+' paused by admin':'');
  alertBox.textContent=notice||(duplicateRole?'Set one workstation to Office and the other to Technician, then reload.':'Preferences are stored in this browser profile.');
  if(nav)for(const b of nav.children)b.setAttribute('aria-pressed',String(section===b.textContent));
  if(content)for(const box of content.querySelectorAll('input[data-id]')){
    const id=box.dataset.id,f=names.get(id);
    box.disabled=locked(id)||!!(f.parent&&!wanted(f.parent));box.checked=wanted(id);
    box.closest('label').querySelector('small').textContent=stateOf(f);
  }
}
function stateOf(f){
  if(!station?.approved)return station?.token?'Awaiting approval':'Not registered';
  if(duplicateRole)return 'Already running in the other installer';
  if(!activeStation())return dirty?'Pending reload':'Different shop';
  if(paused(f.id))return 'Paused by admin';
  if(isTech()&&f.id!=='inspection'&&!operatorValid())return 'Sign in to unlock';
  if(requiresShop(f.id))return f.id==='messenger'?'Needs Messenger setup and check-in':'Needs shop settings';
  if(f.parent&&!wanted(f.parent))return 'Requires '+names.get(f.parent).label;
  if(errors.has(f.id))return 'Startup or runtime error';
  if(!wanted(f.id))return 'Off';
  if(!started||stopped.has(f.id))return 'Pending reload';
  return (running.has(f.parent||f.id)?'Active':'Ready on matching pages')+(f.version?'  ·  v'+f.version:'');
}
function line(label,value){
  const div=node('div',content,null,'row');node('span',div,label);node('b',div,value);return div;
}
function setPrefs(p){prefs=p;save('prefs',prefs);dirty=true;stopChanged();notice='Save your work and reload open tabs before continuing.';}
function support(){
  return {version,channel,latest:get('release',{}).version,checked:when(get('checked')),policy:policy.revision,
    updates:GM_info.scriptWillUpdate,modules:Object.fromEntries(features.map(f=>[f.id,stateOf(f)]))};
}
function upload(label,accept,fn){
  const input=node('input',content);input.type='file';input.accept=accept;input.hidden=true;
  button(content,label,()=>{input.value='';input.click();});
  input.onchange=async()=>{
    if(!input.files.length||busy)return;busy=true;
    try{await fn(input.files[0]);}catch(e){notice=e.message||'Import failed.';}
    finally{busy=false;showStatus();}
  };
}
function publisher(){
  const group=node('details',content);
  node('summary',group,'Publish shop settings');
  node('p',group,'Select what to share with approved computers here. Save job and fluid edits in Quick Add first. Publish before another editor changes this shop. Unselected groups stay unchanged.');
  const defs={hours:'Daily labor hours',align:'Daily alignments',pm:'Daily BG services',sales:'Weekly sales ($)',aro:'Average RO ($)',margin:'Parts margin (%)',discount:'Discount limit (%)',cost:'Road Hazard cost (%)',price:'Road Hazard price (%)'};
  let custom={};try{custom=localMap(profileKey(goalsBase(station.shopId)));}catch{}
  const inputs={},boxes={};
  for(const [area,label] of Object.entries(areaLabels)){
    if(!canEdit(area))continue;
    const row=node('label',group,null,'row'),caption=node('span',row,label);
    const toggle=boxes[area]=node('input',row);toggle.type='checkbox';toggle.setAttribute('aria-label',label);
    if(area==='jobs'||area==='fluids'){
      try{node('small',caption,Object.keys(collectMappings(area,station.shopId)).length+' local mappings');}
      catch{node('small',caption,'Check Quick Add settings');}
      continue;
    }
    const fields=node('div',group);fields.hidden=true;
    toggle.onchange=()=>{fields.hidden=!toggle.checked;};
    for(const k of area==='goals'?goalNames:['cost','price']){
      const line=node('label',fields,null,'row child');node('span',line,defs[k]);
      const field=inputs[k]=node('input',line);field.type='number';field.step='any';field.min='0.01';
      field.value=(area==='goals'?custom[k]:null)??station.shop?.[k]??'';
    }
  }
  button(group,'Publish selected settings',async()=>{
    const chosen=Object.keys(boxes).filter(k=>boxes[k].checked);
    await shareSettings(chosen,Object.fromEntries(Object.entries(inputs).map(([k,n])=>[k,n.valueAsNumber])));
  },'primary');
}
function registration(){
  const idField=line('Shop ID','').lastElementChild;
  const help=node('p',content,'Waiting for Shop-Ware to identify this location. If no number appears, go to ','registration-help');
  const jobs=node('a',help,'Open Jobs');jobs.href='/work_orders/open_jobs';jobs.target='_blank';jobs.rel='noopener noreferrer';
  help.append(' (new tab), check your location and register there.');
  const input=node('input',content);input.type='text';input.placeholder='Workstation name';input.maxLength=31;input.autocomplete='off';input.setAttribute('aria-label',input.placeholder);
  const register=button(content,'Register',async()=>{
    error.textContent='';input.disabled=true;register.textContent='Registering…';
    try{await enroll(input.value,idField.textContent);}
    catch(e){error.textContent=e.message||'Registration failed. Try again.';}
    finally{input.disabled=false;register.textContent='Register';}
  },'primary');
  const error=node('p',content,'','registration-error');error.setAttribute('role','alert');
  input.oninput=()=>{error.textContent='';};
  input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();register.click();}};
  function updateShop(){
    const id=currentShopId();
    const label=id||'Not detected';
    if(idField.textContent!==label)idField.textContent=label;
    help.hidden=!!id;register.disabled=!id;
  }
  updateShop();
  // Keep the typed name when Shop-Ware supplies its location after the dialog opens.
  const timer=setInterval(()=>{
    if(!dialog.open||!input.isConnected)clearInterval(timer);
    else if(!busy)updateShop();
  },500);
}
function settings(){
  node('h3',content,'Workstation');
  if(!station?.token){
    node('p',content,'Enter a name your administrator will recognize. Registration sends this label, your Shop-Ware shop ID, version and channel to the private dashboard. Each check-in records the time.');
    if(edition==='tech')node('p',content,'Use a separate name for this technician workstation, such as Bay 1 Tech. If you also use Office, keep its registration and permissions unchanged.');
    if(!started&&edition!=='tech')node('p',content,'Upgrading from individual scripts? Disable the old entries and import your backup below first. New computers can skip the import.');
    registration();
  }else{
    line('Computer',station.label);
    line('Workstation type',isTech()?'Technician · '+station.mode:'Office');
    line('Shop ID',station.shopId||'Checking…');
    if(station.approved===false){
      node('p',content,'Waiting for your administrator to approve this computer in the Workstations sheet. This page checks every minute. Reload after approval.');
    }else if(station.approved===undefined){
      node('p',content,'Updating this computer’s registration. Check in to finish setup.');
    }else if(station.shopId!==currentShopId()){
      node('p',content,'This workstation belongs to a different shop. Switch back to the registered shop or use a separate browser profile.');
    }else{
      line('Access','Approved');
      if(isTech()){
        button(content,operatorName(),switchOperator);
        if(operatorValid())button(content,'Change PIN',operatorUI.changePin);
      }else{
      line('Can edit',station.rights.map(k=>areaLabels[k]).join(', ')||'Use only');
      line('Shared mappings',Object.keys(station.jobs||{}).length+' jobs · '+Object.keys(station.fluids||{}).length+' fluids');
      if(!station.shop?.hours||!station.shop?.price)node('p',content,'Today requires published goals. Road Hazard requires published rates.');
      if(station.rights.some(canEdit))publisher();}
    }
    button(content,station.approved?'Check in now':'Check approval',async()=>{await report(true);render();},'primary');
  }
  if(isTech())return;
  node('h3',content,'Move existing follow-ups');
  node('p',content,'Read a local Tampermonkey ZIP. This transfers reminders, history, button position and saved BG results without uploading the file.');
  upload('Import Tampermonkey backup','.zip',async file=>{
    const v=await legacyArchive(await file.arrayBuffer());
    const count=v['woodys.frontdesk.v1']?.items.length||0;
    if(!confirm('Transfer '+count+' follow-ups from this backup? Existing manager reminders will never be replaced.'))return;
    const saved=importLegacy(v);notice='Verified '+saved+' follow-ups in manager storage.';dirty=true;
  });
  node('h3',content,'Personal preferences');
  node('p',content,'Export your feature switches and button position. Your reminders, credentials and private pricing are excluded. Templates and other shop preferences remain in this browser.');
  button(content,'Export preferences',()=>{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'woodys-prefs-v1',prefs,position:GM_getValue('woodys.frontdesk.buttonPosition','auto')},null,2)],{type:'application/json'}));
    a.download='woodys-preferences.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
  });
  upload('Import preferences','.json',async file=>{
    const v=JSON.parse(await file.text()),p=v?.position;
    if(v.format!=='woodys-prefs-v1'||!v.prefs||typeof v.prefs!=='object'||!Object.entries(v.prefs).every(([id,a])=>names.has(id)&&typeof a==='boolean')||
      !(typeof p==='string'&&/^[a-z-]{1,24}$/i.test(p)||Number.isFinite(p?.x)&&Number.isFinite(p?.y)))throw Error('Invalid preferences.');
    if(confirm('Replace the feature switches and button position?')){GM_setValue('woodys.frontdesk.buttonPosition',p);setPrefs(v.prefs);}
  });
  button(content,'Reset preferences',()=>{if(confirm('Reset the switches and button position?')){GM_setValue('woodys.frontdesk.buttonPosition','auto');setPrefs({});}});
}
const featureLabel=f=>isTech()&&f.id==='follow'?'Technician follow-ups':f.label;
function render(){
  content.replaceChildren();content.scrollTop=0;
  const release=get('release',{}),seen=get('seen',null);
  if(section==='Features'){
    node('p',content,'Choose which tools to use. Save any edits before reloading Shop-Ware.');
    for(const f of features.filter(f=>available(f.id))){
      const row=node('label',content,null,f.parent?'row child':'row');const label=node('span',row,featureLabel(f));node('small',label);
      const box=node('input',row);box.type='checkbox';box.dataset.id=f.id;box.setAttribute('aria-label',featureLabel(f));
      box.onchange=()=>setPrefs({...get('prefs',{}),[f.id]:box.checked});
    }
  }else if(section==='Settings')settings();
  else if(section==='Updates'){
    line('Installed',version);line('Release channel',channel);line('Published',release.version||'Unknown');
    line('Last successful check',when(get('checked')));line('Tampermonkey updates',GM_info.scriptWillUpdate===false?'Check script settings':GM_info.scriptWillUpdate?'Enabled':'Verify in Dashboard');
    node('p',content,'Tampermonkey installs updates. For immediate installation, open its Dashboard and choose Check for userscript updates. Reload Shop-Ware after saving your work.');
    button(content,'Check now',()=>check(true),'primary');
    const link=node('a',content,'Open official installer');link.href=releaseRoot+channel+'.user.js';link.target='_blank';link.rel='noopener noreferrer';
  }else if(section==='What’s new'){
    if(!release.history?.length)node('p',content,'Connect to GitHub and check for updates to retrieve release notes.');
    for(const h of release.history||[]){
      node('h3',content,'v'+h.version+(h.version===version?'  ·  Installed':newer(h.version,version)?'  ·  Available':seen&&newer(h.version,seen)?'  ·  New':''));
      node('p',content,h.note);
    }
    if(release.history?.length)save('seen',version);
  }else{
    line('Emergency settings',when(get('policyTime')));line('Configuration revision',String(policy.revision));
    line('Workstation reporting',station?.token?get('reportFailed')?'Retry pending':when(get('reported')):'Not registered');
    if(!isTech())line('Saved follow-ups',String(GM_getValue('woodys.frontdesk.v1',{})?.items?.length||0));
    if(station?.token)button(content,'Check in now',async()=>{await report(true);render();});
    button(content,'Copy support info',()=>{GM_setClipboard(JSON.stringify(support(),null,2),'text');notice='Copied without shop data or workstation credentials.';});
    for(const f of features.filter(f=>available(f.id)))line(featureLabel(f),stateOf(f));
  }
  showStatus();
}
const STYLE=":host {all:initial;color-scheme:light}\n*{box-sizing:border-box}\ndialog{border:0;border-radius:16px;padding:0;background:#fff;color:#172838;font:14px/1.45 system-ui,sans-serif;width:min(650px,94vw);max-height:91vh;box-shadow:0 18px 70px #05142c55;overflow:hidden}\ndialog[open]{display:flex;flex-direction:column}\ndialog::backdrop{background:#0e203878}\nheader,.row,nav{display:flex;align-items:center;gap:12px}\nheader{background:#122d44;color:#fff;padding:17px 21px;flex-shrink:0}\n.logo{display:grid;place-items:center;background:#ffbf56;color:#122d44;border-radius:10px;font:900 23px system-ui;width:42px;height:42px}\nstrong{font-size:20px;letter-spacing:-.5px}\nsmall{display:block;font-size:12px;color:#51667b;margin-top:2px;font-weight:400}\nheader small{color:#c7e0e9;text-transform:capitalize}\n.status,footer{padding:10px 22px;background:#e8f5f2;color:#0d594f;font-size:13px;font-weight:600}\nnav{gap:3px;padding:6px 12px 0;overflow:auto;border-bottom:1px solid #d8e0e8;flex-shrink:0}\nbutton,input,a{font:600 13px system-ui;cursor:pointer;border:1px solid #c6d4df;border-radius:7px;background:white;padding:9px 12px;color:#183e57;margin:3px}\nbutton:hover,a:hover{background:#edf5fa}\nbutton:disabled,input:disabled{cursor:default;opacity:.5}\nbutton.primary,.launch{background:#09695e;color:#fff;border-color:#09695e}\nbutton.primary:hover,.launch:hover{background:#075048}\n.close{margin-left:auto;background:transparent;color:#fff;border-color:#ffffff66}\n.close:hover{background:#ffffff20}\nnav button{border-radius:0;border:0;border-bottom:3px solid transparent;margin:0;white-space:nowrap;padding:10px}\nnav button[aria-pressed=true]{color:#08695b;border-color:#08695b}\nmain{overflow:auto;min-height:150px;padding:6px 22px 19px;overscroll-behavior:contain}\n.row{justify-content:space-between;border-bottom:1px solid #e5ebf1;padding:10px 2px;font-weight:600}\n.row.child{padding-left:24px;font-weight:500}\n.row b{text-align:right;font-size:13px}\nlabel{cursor:pointer}\ninput[type=checkbox]{appearance:none;flex:none;width:38px;height:22px;border-radius:22px;background:#a4b2c0;border:0;padding:3px}\ninput[type=checkbox]:checked{background:#087764}\ninput[type=checkbox]::before{content:\"\";display:block;background:white;width:16px;height:16px;border-radius:100%}\ninput[type=checkbox]:checked::before{transform:translateX(16px)}\nsummary{cursor:pointer;font-weight:600;padding:12px 0;color:#09695e}\ninput[type=number]{width:125px;cursor:text;font-weight:400}\ninput[type=text]{cursor:text;width:min(280px,93%);font-weight:400}\nh3{font-size:15px;margin:18px 0 6px}\np{color:#475e72;margin:8px 0 13px}\n.registration-help,.registration-error{background:#fff4dc;color:#733d09;border-radius:7px;padding:10px 12px}\n.registration-help a{color:inherit;font-size:inherit;padding:0;margin:0;border:none;background:none}\n.registration-error{background:#fff0eb;color:#8a2d12}\n.registration-error:empty{display:none}\nfooter{background:#f1f5f9;color:#344b60}\n:host(#woodys-tech-tools-host) .launch{left:auto;right:12px;background:#34495d}\n.launch{position:fixed;bottom:12px;left:12px;z-index:2147483000;box-shadow:0 3px 9px #10243230}\n";

// Credentials live only in Tampermonkey tab state. Persistent storage contains
// an invalidation generation, never a PIN, proof or reusable operator session.
let operator=null,operatorUI=null,restoreEpoch=0;
const opKey='operatorGeneration';
const operatorValid=()=>!!operator&&operator.expires>Date.now()&&operator.limit>Date.now()&&
  (!operator.guest||Date.now()-get('operatorInput',0)<600000)&&get(opKey,'')===operator.generation;
const ownerName=()=>station?.people?.find(p=>p.id===station.owner)?.label;
const operatorName=()=>operatorValid()?operator.label+(operator.guest&&ownerName()?' · Borrowing':' · Active'):
  (ownerName()?ownerName()+' · Locked':'Choose technician');
function roleChanged(){
  endOperator(false);
  stopChanged();
  operatorUI?.host.remove();
  dirty=true;notice='Workstation changed. Save your edits and reload Shop-Ware to switch tools.';
  if(dialog?.open)render();
}
function detachPersonalTools(){
  for(const id of ['messenger','follow']){
    if(!running.has(id))continue;
    stopped.add(id);
    for(const stop of cleanup.get(id)||[])try{stop();}catch{errors.add(id);}
    cleanup.delete(id);running.delete(id);
  }
}
function operatorRequest(cmd,fields){
  return jsonRequest(registrationURL,{action:'operator',cmd,shopId:initial.shopId,token:initial.token,version,channel,...fields});
}
async function pinProof(person,value){
  const enc=new TextEncoder();
  const key=await crypto.subtle.importKey('raw',enc.encode(value),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode('woody-pin-v1:'+person),iterations:600000,hash:'SHA-256'},key,256);
  return Array.from(new Uint8Array(bits),x=>x.toString(16).padStart(2,'0')).join('');
}
function endOperator(send=true,remote=false){
  const previous=operator;
  ++restoreEpoch;operator=null;
  if(previous){
    detachPersonalTools();
    if(!remote&&get(opKey,'')===previous.generation)save(opKey,crypto.randomUUID());
    if(send)operatorRequest('logout',{session:previous.session}).catch(()=>{});
  }
  if(operatorUI){
    GM_saveTab({});
    operatorUI.clearPins();operatorUI.dialog.close();operatorUI.refresh();
    showStatus();
  }
}
function switchOperator(){
  if(!operatorUI||!activeStation()||!isTech())return;
  if(dialog?.open)dialog.close();
  operatorUI.open();
}
function mountOperators(){
  if(operatorUI)return;
  const host=document.createElement('div');host.id='woodys-operator';
  const root=host.attachShadow({mode:'closed'});document.documentElement.append(host);
  node('style',root,':host{all:initial;color:#183337;font:14px/1.4 system-ui,sans-serif;color-scheme:light;position:fixed;right:14px;top:10px;z-index:2147483646}*{box-sizing:border-box}button,input{font:inherit;border:1px solid #bfd4d2;border-radius:9px;padding:10px;color:inherit;background:white}button{font-weight:600;cursor:pointer;min-height:42px}button:hover{background:#e4f3f1}button:focus-visible{outline:3px solid #328db6}button:disabled{opacity:.5;cursor:default}form .active{width:100%;min-height:46px;font-size:16px}[hidden]{display:none!important}.bar{display:flex;align-items:center;gap:3px;box-shadow:0 2px 9px #0003;background:white;border-radius:11px;padding:3px}.bar button{min-height:36px;padding:7px 12px;border:none}.bar button:first-child,.active{background:#0e625d;color:white}.bar.locked button:first-child{background:#34495d}.bar.borrow button:first-child{background:#a44412}dialog{border:0;border-radius:17px;width:min(405px,95vw);max-height:92vh;padding:20px;color:inherit;box-shadow:0 12px 48px #10283244}dialog::backdrop{background:#132b3466}header{display:flex;align-items:center;justify-content:space-between;font-size:18px}.grid,.keys{display:grid;grid-template-columns:repeat(2,1fr);gap:7px;margin:10px 0}.keys{grid-template-columns:repeat(3,1fr)}.keys button{font-size:19px;min-height:48px}input{width:100%;text-align:center;font-size:22px;letter-spacing:8px}p{color:#586c71;margin:8px 0}.error{color:#973309}.grid{max-height:32vh;overflow:auto}button.active:hover{background:#074e49}footer{display:flex;gap:6px;justify-content:space-between}@media(max-width:600px){:host{top:4px;right:5px}.bar button{font-size:12px;padding:6px}}');
  node('style',root,':host{max-width:calc(100vw - 20px)}.bar button,header strong{overflow-wrap:anywhere}.bar button:first-child{min-width:0}.bar .change{flex:none}.changing label{display:grid;grid-template-columns:9em minmax(0,1fr);align-items:center;font-weight:600;margin:6px 0}.changing input{padding:6px;letter-spacing:4px}.changing input:focus{outline:2px solid #0e625d}.error:empty{display:none}');
  function action(p,text,fn){const b=node('button',p,text);b.type='button';b.onclick=fn;return b;}
  const bar=node('div',root,'','bar'),user=action(bar,'',switchOperator);
  const change=action(bar,'Change PIN',changePin);change.className='change';
  const done=action(bar,'',()=>{endOperator();switchOperator();});
  const d=node('dialog',root);d.setAttribute('aria-label','Switch technician');
  const head=node('header',d),title=node('strong',head);
  const close=action(head,'×',()=>d.close());
  const tip=node('p',d),grid=node('div',d,'','grid'),form=node('form',d);
  const fields=['Current PIN','New PIN','Confirm new PIN'].map(text=>{
    const label=node('label',form);node('span',label,text);
    const field=node('input',label);field.type='password';field.inputMode='none';field.autocomplete='off';
    field.oninput=updatePin;field.onfocus=()=>target=field;
    return field;
  });
  const [pin,next,confirmPin]=fields;
  const pad=node('div',form,'','keys'),err=node('p',form,'','error');err.setAttribute('role','alert');
  const submit=node('button',form,'Unlock','active');submit.type='submit';
  const footer=node('footer',d);
  action(footer,'Other technician',()=>choose(''));
  action(footer,'Refresh names',async()=>{await report(true);if(d.open)choose('');});
  let selected='',changing=false,target=pin,pending=false,last=0,checkingSession=false;
  function refresh(){
    user.textContent=operatorName()+' ▾';done.hidden=change.hidden=!operator;
    done.textContent=ownerName()&&operator?.guest?'Return to '+ownerName():operator?.guest?'Done':'Lock';
    bar.className='bar '+(!operator?'locked':operator.guest?'borrow':'');
  }
  function clearPins(){
    for(const field of fields)field.value='';
    target=pin;
  }
  function updatePin(){
    const inputs=changing?fields:[pin];
    const valid=inputs.every(f=>/^\d{4,}$/.test(f.value));
    const error=inputs.some(f=>/\D/.test(f.value))?'Use numbers only.':
      changing&&next.value&&next.value===pin.value?'Choose a different new PIN.':
      changing&&valid&&next.value!==confirmPin.value?'The new PINs don’t match.':'';
    submit.disabled=pending||!valid||!!error;
    if(!pending)err.textContent=error;
  }
  function setMode(edit){
    changing=edit;clearPins();err.textContent='';
    d.setAttribute('aria-label',edit?'Change PIN':'Switch technician');
    close.setAttribute('aria-label',edit?'Cancel PIN change':'Close switcher');
    form.classList.toggle('changing',edit);
    pin.parentElement.firstChild.hidden=next.parentElement.hidden=confirmPin.parentElement.hidden=!edit;
    if(edit)pin.removeAttribute('aria-label');else pin.setAttribute('aria-label','PIN (4 or more digits)');
    submit.textContent=edit?'Save PIN':'Unlock';footer.hidden=edit;
    updatePin();
  }
  function changePin(){
    if(!activeStation()||!isTech()||!operatorValid()||pending)return;
    if(dialog?.open)dialog.close();
    setMode(true);
    title.textContent='Change PIN · '+operator.label;
    tip.textContent='Use 4 or more digits. Saving signs you out on all workstations.';
    grid.hidden=true;form.hidden=false;
    d.showModal();pin.focus();
  }
  function choose(id){
    selected=id;setMode(false);
    const people=station.people||[],name=people.find(u=>u.id===id)?.label;
    title.textContent=name?'Unlock '+name:'Choose technician';
    tip.textContent=name?'Enter your PIN (4 or more digits).':people.length?'Select your name to unlock messages and follow-ups.':'Ask the dashboard owner to add technicians at this location.';
    grid.hidden=!!name;form.hidden=!name;grid.replaceChildren();
    for(const u of people){
      const b=action(grid,u.label+(u.id===station.owner?' · Main':''),()=>choose(u.id));
      b.disabled=pending;
    }
    if(name)pin.focus();
  }
  function install(res,generation){
    if(!activeStation()||!isTech()||get(opKey,'')!==generation||!res.ok||res.shopId!==station.shopId||!res.id||!res.localSecret||res.expires<=Date.now())return;
    operator={...res,generation};
    GM_saveTab({woodyGeneration:generation,woodySession:res.session});
    d.close();refresh();showStatus();
    for(const id of ['follow','messenger']){stopped.delete(id);start(names.get(id));}
  }
  async function submitPin(){
    updatePin();
    if(submit.disabled||!activeStation())return;
    if(changing&&!operatorValid())return endOperator();
    const current=changing?operator:null,person=current?.id||selected;
    if(!person)return;
    const epoch=++restoreEpoch;
    const active=()=>d.open&&epoch===restoreEpoch&&activeStation()&&(!current||current===operator&&operatorValid());
    pending=true;close.disabled=changing;submit.disabled=true;
    for(const field of fields)field.readOnly=true;
    for(const b of footer.children)b.disabled=true;
    err.textContent=changing?'Saving PIN…':'Checking PIN…';
    try{
      const proofs=[pinProof(person,pin.value)];
      if(current)proofs.push(pinProof(person,next.value));
      clearPins();
      const [proof,newProof]=await Promise.all(proofs);
      if(!active())return;
      if(current){
        const res=await operatorRequest('changePin',{session:current.session,proof,newProof});
        if(!active())return;
        if(res.revoked)return revokeStation(initial);
        if((res.ok&&res.changed)||res.locked){
          endOperator(false);
          d.showModal();choose(person);
          tip.textContent=res.changed?'PIN changed. Unlock with your new PIN.':'Session ended. Unlock again before changing your PIN.';
        }else{
          err.textContent=res.retry?'Too many attempts. Wait before trying again.':
            res.wrongPin?'Current PIN not accepted. Try again.':res.unchanged?'Choose a different new PIN.':
            'Could not confirm the change. Check with your administrator.';
        }
        return;
      }
      const res=await operatorRequest('login',{person,proof});
      if(!active())return;
      if(!res.ok){err.textContent=res.retry?'Too many attempts. Wait before trying again.':'PIN not accepted. Try again.';return;}
      const generation=crypto.randomUUID();save('operatorInput',Date.now());
      GM_saveTab({woodyGeneration:generation,woodySession:res.session},()=>{
        if(epoch!==restoreEpoch||!d.open)return;
        save(opKey,generation);install(res,generation);
      });
    }catch{
      if(active())err.textContent=current?'Could not confirm the change. Check your connection and try unlocking with the new PIN.':'Could not sign in. Check your connection.';
    }
    finally{
      pending=false;close.disabled=false;submit.disabled=true;
      for(const field of fields)field.readOnly=false;
      for(const b of [...footer.children,...grid.children])b.disabled=false;
      if(d.open&&!form.hidden)pin.focus();
    }
  }
  form.onsubmit=e=>{e.preventDefault();submitPin();};
  for(const label of ['1','2','3','4','5','6','7','8','9','Clear','0','⌫'])action(pad,label,()=>{
    if(pending)return;
    target.value=label==='Clear'?'':label==='⌫'?target.value.slice(0,-1):target.value+label;
    updatePin();target.focus();
  });
  d.addEventListener('keydown',e=>e.stopPropagation());
  d.addEventListener('cancel',e=>{if(changing&&pending)e.preventDefault();});
  d.addEventListener('close',()=>{if(!d.open)clearPins();});
  operatorUI={host,dialog:d,clearPins,changePin,refresh,open(){
    const switching=!!operator;
    if(switching)endOperator();
    if(!d.open)d.showModal();
    choose(!switching&&ownerName()?station.owner:'');
  }};
  function restore(){
    const epoch=++restoreEpoch,generation=get(opKey,'');
    if(!generation||!activeStation())return;
    GM_getTabs(async tabs=>{
      const session=Object.values(tabs).find(t=>t?.woodyGeneration===generation)?.woodySession;
      if(!session)return;
      try{
        const res=await operatorRequest('resume',{session});
        if(epoch===restoreEpoch&&res.ok&&(!res.guest||Date.now()-get('operatorInput',0)<600000))install(res,generation);
      }catch{} // Offline pages remain locked.
    });
  }
  receive(opKey,()=>{endOperator(false,true);restore();});
  function activity(e){
    if(!operator||!e.isTrusted||!document.hasFocus()||document.hidden)return;
    if(!operatorValid())return endOperator();
    if(Date.now()-get('operatorInput',0)>1000)save('operatorInput',Date.now());
  }
  for(const type of ['pointerdown','keydown','wheel'])document.addEventListener(type,activity,{capture:true,passive:true});
  async function verify(){
    if(!operator)return;
    if(!activeStation()||!operatorValid())return endOperator();
    if(checkingSession||Date.now()-last<30000)return;
    const current=operator,input=get('operatorInput',0);
    const touch=current.guest&&input>last;
    last=Date.now();checkingSession=true;
    try{
      const r=await operatorRequest(touch?'touch':'resume',{session:current.session});
      if(current!==operator)return;
      if(!r.ok){endOperator(false);report(true);return;}
      current.expires=r.expires;
    }catch{}finally{checkingSession=false;}
  }
  setInterval(verify,1000);window.addEventListener('focus',verify);window.addEventListener('pageshow',verify);
  refresh();restore();
}

const topFrame=window.top===window,shopHost='woody-s-automotive.shop-ware.com';
const registrationURL='https://script.google.com/macros/s/AKfycbxuqUwvU1_Lhle9ePdaI6OqAiuR2yDLFz_A1Tkchud10SatUrDz8sh5LrBbg0gv6mNP/exec';
const shopPage=topFrame && location.hostname.endsWith('.shop-ware.com');
const validId=id=>typeof id==='string'&&/^[1-9]\d{0,11}$/.test(id);
function currentShopId(){
  try{
    const doc=topFrame?document:window.top.document;
    // Staff without a shop settings link can still have a current shop model.
    let active='';
    try{
      const page=typeof unsafeWindow==='undefined'?window:unsafeWindow;
      const model=(topFrame?page:page.top).Shopware?.currentShop;
      const id=model?.get?.('id')??model?.id??model?.attributes?.id;
      if(typeof id==='string'||Number.isSafeInteger(id))active=String(id);
    }catch{} // The model may still be initializing.
    const shops=new Set();
    for(const link of doc.querySelectorAll('nav a[href*="/shops/"],[role="navigation"] a[href*="/shops/"]')){
      if(link.origin!==doc.location.origin)continue;
      const id=link.pathname.match(/^\/shops\/([1-9]\d{0,11})\/?$/)?.[1];
      if(id)shops.add(id);
    }
    // Never guess from an order, a saved registration or the first shop in a list.
    if(validId(active))return !shops.size||shops.has(active)?active:'';
    return shops.size===1?shops.values().next().value:'';
  }catch{return '';}
}
const idKey='woody-tools.v1.',key=name=>idKey+name;
const get=(name,fallback)=>GM_getValue(key(name),fallback);
const save=(name,value)=>GM_setValue(key(name),value);
const {version,channel,root,edition}=BUILD;
const releaseRoot=root+'releases/'+(edition==='tech'?'technician/':'');
const names=new Map(features.map(f=>[f.id,f]));
const validVersion=v=>typeof v==='string'&&/^\d+\.\d+\.\d+$/.test(v);
const newer=(a,b)=>{if(!validVersion(a)||!validVersion(b))return false;
  const x=a.split('.'),y=b.split('.');for(let i=0;i<3;i++)if(+x[i]!==+y[i])return +x[i]>+y[i];return false;};
const matches=f=>f.matches?.some(m=>{
 const u=new URL(m), host=u.hostname;
 return location.protocol===u.protocol && (host===location.hostname || host===shopHost&&location.hostname.endsWith('.shop-ware.com') || host.startsWith('*.') && location.hostname.endsWith(host.slice(1))) &&
   location.pathname.startsWith(u.pathname.replace(/\*$/,'')) && (!f.top||topFrame);
});
let prefs=get('prefs',{}),policy=get('policy',{revision:0,disabled:[]}),station=get('station',null);
let initial=station;
let shop=null;
let followDock=null;
function setFollowDock(dock){
  followDock=dock;
  onDockChange?.();
}
let onDockChange=null;
const onSite=()=>location.hostname==='dashboard.bgprod.com'||(validId(initial?.shopId)&&initial.shopId===currentShopId());
const sameRole=()=>(initial?.role||'office')===(station?.role||'office')&&(initial?.mode||'shared')===(station?.mode||'shared')&&(initial?.owner||'')===(station?.owner||'');
let duplicateRole=false,claimedRole=false;
const activeStation=()=>!!(!duplicateRole&&sameRole()&&initial?.approved&&station?.approved&&initial.token===station.token&&initial.shopId===station.shopId&&onSite());
const started=get('started',false);
const isTech=()=>(station?.role||edition)==='tech';
const available=id=>isTech()?['inspection','follow','messenger'].includes(id):id!=='inspection';
const requiresShop=id=>!available(id)||(isTech()&&id!=='inspection'&&!operatorValid())||(id==='today'&&!shop?.hours)||(id==='hazard'&&!shop?.price)||
  (id==='messenger'&&(!station?.messenger||station.endpoint!==registrationURL));
const paused=id=>policy.disabled.includes(id)||policy.disabled.includes(edition+'.'+id);
const locked=id=>!activeStation()||paused(id)||requiresShop(id);
const wanted=id=>!locked(id)&&prefs[id]!==false&&(!names.get(id)?.parent||wanted(names.get(id).parent));
const stopped=new Set(),running=new Map(),errors=new Set(),cleanup=new Map();
const enabled=id=>started && !stopped.has(id)&&wanted(id);
let dirty=false,notice='',section='Features',dialog,content,nav,status,alertBox,busy=false,checking=false;
function stopChanged(){
  // A policy check can finish before the location loads. Only stop tools that
  // started. New tools still check the latest policy and profile in start().
  for(const f of features)if(running.has(f.parent||f.id)&&!wanted(f.id)&&!stopped.has(f.id)){
    stopped.add(f.id);
    for(const fn of cleanup.get(f.id)||[])try{fn();}catch{errors.add(f.id);}
    dirty=true;
  }
  showStatus();
}
function start(f){
  if(!matches(f)||!enabled(f.id)||running.has(f.id))return;
  const who=operator,privateTool=['follow','messenger'].includes(f.id);
  const active=()=>enabled(f.id)&&(!privateTool||who===operator),page=typeof unsafeWindow==='undefined'?window:unsafeWindow;
  const cache=new WeakMap(),id=f.id;
  const scope=initial.shopId+(who?'.'+who.id:'');
  const onStop=(name,fn)=>{if(!cleanup.has(name))cleanup.set(name,[]);cleanup.get(name).push(fn);};
  const guard=fn=>{
    if(typeof fn!=='function')return fn;
    if(!cache.has(fn))cache.set(fn,function(...args){
      if(!active())return;
      try{return fn.apply(this,args);}catch(e){errors.add(id);throw e;}
    });
    return cache.get(fn);
  };
  function track(o){onStop(id,()=>o.disconnect?o.disconnect():o.close());return o;}
  running.set(id,true);
  try{modules[id]({page,shop,shopPath:'/shops/'+initial.shopId,profileKey,mapping,canEdit,active,enabled,onStop,guard,track,
    person:who?.id,operatorName,switchOperator,
    besideOffice:!!who&&document.documentElement.hasAttribute('data-woodys-office'),
    setFollowDock:id==='follow'?setFollowDock:null,
    messenger:id==='messenger'&&initial.endpoint===registrationURL?{
      ready:()=>active()&&station.messenger,shopId:initial.shopId,scope,
      watchDock(fn){onDockChange=fn;onStop(id,()=>{onDockChange=null;});fn();},
      dock:()=>followDock,
      localKey:()=>crypto.subtle.digest('SHA-256',new TextEncoder().encode('messenger:v1:'+initial.token+(who?':'+who.localSecret:''))),
      async request(payload){
        if(!active()||!activeStation()||!station.messenger)throw Error('Unavailable');
        const res=await jsonRequest(registrationURL,{...payload,action:'messenger',token:initial.token,shopId:initial.shopId,channel,version,...(station.network===2?{network:2}:{}),...(who?{session:who.session}:{})});
        if(!active()||!activeStation()||!station.messenger)throw Error('Unavailable');
        if(res.revoked)revokeStation(initial);
        if(res.locked&&who===operator){endOperator(false);report(true);}
        if(!res.ok||res.shopId!==initial.shopId)throw Error('Unavailable');
        return res;
      }
    }:null,
    followSync:id==='follow'&&initial.endpoint===registrationURL?makeFollowSync:null});}
  catch{errors.add(id);stopped.add(id);console.warn('Woody’s Tools could not start '+f.label);}
}
function jsonRequest(url,body){
  return new Promise((resolve,reject)=>{
    const fail=()=>reject(Error('Connection failed. The saved settings are still in use.'));
    GM_xmlhttpRequest({method:body?'POST':'GET',url,anonymous:true,nocache:true,timeout:15000,
      ...(body?{headers:{'Content-Type':'text/plain;charset=utf-8'},data:JSON.stringify(body)}:{}),
      onload:r=>{try{if(r.status!==200)throw Error();resolve(JSON.parse(r.responseText));}catch{fail();}},
      onerror:fail,onabort:fail,ontimeout:fail});
  });
}
// GM storage is per userscript. Web Locks are shared by every script on the same origin.
const lock=(name,fn)=>navigator.locks?.request?navigator.locks.request(key(edition==='tech'?'tech.'+name:name),{ifAvailable:true},l=>l?fn():undefined):fn();
const when=ms=>ms?new Date(ms).toLocaleString():'Never';
async function check(force=false){
  if(checking)return;
  checking=true;showStatus();
  try{
    await lock('poll',async()=>{
      if(!force&&Date.now()-get('checked',0)<60000)return;
      const next=await jsonRequest(root+'config/features.json?t='+Math.floor(Date.now()/60000));
      if(!Number.isSafeInteger(next.revision)||next.revision<get('policy',policy).revision||
        !Array.isArray(next.disabled)||!next.disabled.every(x=>typeof x==='string'))throw Error('Invalid feature configuration');
      policy={revision:next.revision,disabled:next.disabled};save('policy',policy);stopChanged();
      save('policyTime',Date.now());
      const release=await jsonRequest(releaseRoot+channel+'.json?t='+Math.floor(Date.now()/60000));
      if(release.channel!==channel||!validVersion(release.version)||!Array.isArray(release.history)||
        !release.history.every(h=>validVersion(h.version)&&typeof h.note==='string'))throw Error('Invalid release');
      if(get('release',{}).channel!==channel||!newer(get('release',{}).version,release.version))save('release',release);
      save('checked',Date.now());save('checkFailed',false);
      if(force)notice='Checked the published release and emergency settings.';
    });
  }catch{save('checkFailed',true);if(force)notice='Check failed. The last verified settings remain in effect.';}
  finally{checking=false;showStatus();if(force&&dialog?.open)render();}
}
function storeRegistration(device,result){
  if(!result.ok||typeof result.approved!=='boolean'||!validId(result.shopId)||typeof result.label!=='string'||
    (device.shopId&&device.shopId!==result.shopId))throw Error('Unexpected workstation response.');
  const p=result.approved?result.profile:null;
  if(result.approved&&(!p||!Number.isSafeInteger(p.rev)||!p.jobs||!p.fluids||!Array.isArray(result.rights)||
    (p.goals&&!goalNames.every(k=>Number.isFinite(p.goals[k])&&p.goals[k]>0))||
    (p.rates&&!(p.rates.price>=p.rates.cost&&p.rates.cost>0&&p.rates.price<=100))))throw Error('Invalid shop settings.');
  if(edition==='tech'&&!result.role)throw Error('Technician setup requires the updated dashboard.');
  const next={role:result.role||device.role||'office',mode:result.mode||device.mode||'shared',owner:result.owner??device.owner??'',
    network:result.network||device.network,people:result.people||[],token:device.token,endpoint:device.endpoint,label:result.label,shopId:result.shopId,messenger:result.approved&&result.messenger===true,
    approved:result.approved,follow:result.approved&&result.follow===true,rights:result.approved?result.rights:[],shop:p?{...p.goals,...p.rates}:null,
    rev:p?.rev||0,revisions:p?.revisions||{},jobs:p?.jobs||{},fluids:p?.fluids||{}};
  const prev=get('station',null);
  if(next.approved&&!get('registeredShop',null))save('registeredShop',next.shopId);
  if(JSON.stringify(prev)!==JSON.stringify(next)){
    save('station',next);station=next;
    if(prev?.approved&&!sameRole())roleChanged();
    if(next.approved&&initial?.token===next.token&&initial?.approved===undefined&&started&&currentShopId()===next.shopId){
      initial=next;stopped.clear();activate();notice='Registration updated.';
    }else if(next.approved&&(!prev?.approved||next.rev!==prev.rev||JSON.stringify(next.rights)!==JSON.stringify(prev.rights))){
      dirty=true;notice='Shop settings received. Save your work and reload Shop-Ware.';
    }else if(!next.approved)notice='Registered. Waiting for your administrator to approve this workstation.';
    if(dialog?.open&&section==='Settings')render();
    if(!next.approved||prev?.messenger&&!next.messenger)stopChanged();
    operatorUI?.refresh();
    if(!prev?.messenger&&next.messenger)startMessengerAfterCheck();
  }
  save('reported',Date.now());save('reportFailed',false);
}
async function report(force=false){
  const device=get('station',null);
  if(!device?.token||device.endpoint!==registrationURL)return;
  await lock('heartbeat',async()=>{
    const delay=device.approved===false?60000:get('reportFailed',false)?300000:device.network===2?300000:1800000;
    if(!force&&device.approved!==undefined&&get('reportedVersion')===version&&get('reportedChannel')===channel&&Date.now()-get('attempt',0)<delay)return;
    save('attempt',Date.now());save('reportedVersion',version);save('reportedChannel',channel);
    try{
      const result=await jsonRequest(registrationURL,{action:'check',token:device.token,version,channel,edition});
      if(get('station',null)?.token!==device.token)return;
      if(result.revoked){
        revokeStation(device);
        notice='Access revoked. Register again to request approval.';if(dialog?.open)render();return;
      }
      storeRegistration(device,result);
      if(force)notice=station.approved?(dirty?'Approved. Save your work and reload Shop-Ware.':'Checked in successfully.'):'Waiting for administrator approval.';
    }catch{save('reportFailed',true);if(force)notice='Check-in failed. Try again in a moment.';}
    finally{showStatus();}
  });
}
function revokeStation(device){
  if(get('station',null)?.token!==device.token)return;
  GM_setValue(key('messenger.'+device.shopId),null);
  GM_setValue(key('messenger.out.'+device.shopId),null);
  endOperator(false);operatorUI?.host.remove();save('station',null);station=null;save('started',false);dirty=true;stopChanged();
  navigator.locks.request('woodys.frontdesk.v1',()=>{
    const q=GM_getValue('woodys.frontdesk.v1',null);
    if(!q?.sync||get('station',null)?.approved)return;
    q.items=q.items.filter(i=>!i.shared||i.shared.pending||i.shared.conflict);
    delete q.sync;
    GM_setValue('woodys.frontdesk.v1',q);
  });
}
async function enroll(name,displayedId){
  const label=name.trim(),shopId=currentShopId();
  if(!validId(shopId)||shopId!==displayedId)throw Error('The location changed. Check the Shop ID and try again.');
  if(!/^[\w][\w .-]{0,30}$/.test(label))throw Error('Enter a workstation name of up to 31 letters, numbers, spaces, periods, underscores or dashes.');
  if(get('registeredShop',shopId)!==shopId)throw Error('Use a separate Chrome profile for another shop to keep follow-ups and local records separate.');
  if(get('station',null)?.token)throw Error('Already registered. Reload this tab.');
  if(!get('started',false)&&!confirm('Register '+label+' for Shop '+shopId+'?'+(edition==='office'?' If you had old scripts, make sure they are disabled and your follow-ups have been imported.':'')))
    throw Error('Registration canceled. Click Register and choose OK to send your request.');
  if(currentShopId()!==shopId)throw Error('The location changed. Check the Shop ID and try again.');
  const token=get('registrationToken',null)||Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('');
  save('registrationToken',token);
  let result;
  try{result=await jsonRequest(registrationURL,{action:'register',label,shopId,token,version,channel,edition});}
  catch{throw Error('Could not confirm registration with Google. Check your connection and retry with the same name.');}
  if(result.duplicate)throw Error('That name is already registered at this shop. Choose another name or ask the administrator to revoke the old entry.');
  if(result.full)throw Error('The dashboard is full. Ask your administrator to remove old entries.');
  if(!result.ok)throw Error('Registration failed. Check the name and try again.');
  storeRegistration({shopId,token,endpoint:registrationURL},result);
  GM_deleteValue(key('registrationToken'));
  save('started',true);save('attempt',Date.now());save('reportedVersion',version);render();
}
function localMap(k){
  const raw=localStorage.getItem(k);if(!raw)return {};
  const v=JSON.parse(raw);if(!v||typeof v!=='object'||Array.isArray(v))throw Error('Invalid local settings.');
  return v;
}
const goalsBase=id=>'woodys.shop.goals./shops/'+id;
const quickBase=id=>'woodys.quick-add.v1./shops/'+id;
const areaLabels={jobs:'Canned jobs',fluids:'Fluid mappings',goals:'Goals',rates:'Road Hazard rates'};
const goalNames=['hours','align','pm','sales','aro','margin','discount'];
function canEdit(area){
  return !!(activeStation()&&initial.rev===station.rev&&initial.rights?.includes(area)&&station.rights?.includes(area));
}
function profileKey(base,area=base.startsWith('woodys.shop.goals.')?'goals':'jobs'){
  if(area==='goals'&&!canEdit('goals'))return base+'.managed';
  const rev=initial?.revisions?.[area]||0;
  return rev?base+'.shared.'+rev:base;
}
function mapping(kind,key){
  if(canEdit(kind)&&localStorage.getItem(key)!==null)return localMap(key);
  return JSON.parse(JSON.stringify(initial?.[kind]||{}));
}
function collectMappings(kind,id){
  const base=profileKey(quickBase(id),kind);
  const raw=mapping(kind,base+(kind==='fluids'?'.bg-fluids':''));
  const fields=kind==='jobs'?['title','scope','label']:['label','query','id','size','unit'];
  return Object.fromEntries(Object.entries(raw).map(([k,value])=>
    [k,Object.fromEntries(fields.map(f=>[f,value[f]]))]));
}
async function shareSettings(areas,values){
  const device=get('station',null),id=currentShopId();
  if(!areas.length)throw Error('Select at least one group to publish.');
  if(!device?.approved||device.shopId!==id||device.token!==station?.token||device.rev!==station.rev||
    !areas.every(k=>canEdit(k)&&device.rights.includes(k)))throw Error('Check in and reload to use the latest permissions and settings.');
  const profile={},summary=[];
  for(const area of areas){
    if(area==='jobs'||area==='fluids'){
      profile[area]=collectMappings(area,id);
      summary.push(Object.keys(profile[area]).length+' '+area);
    }else{
      const names=area==='goals'?goalNames:['cost','price'];
      if(!names.every(k=>Number.isFinite(values[k])&&values[k]>0&&values[k]<=100000000)||
        names.some(k=>['margin','discount','cost','price'].includes(k)&&values[k]>100)||
        (area==='rates'&&values.cost>values.price))throw Error('Check the positive values in '+areaLabels[area]+'. Rates must be at most 100% and cost cannot exceed price.');
      profile[area]=Object.fromEntries(names.map(k=>[k,values[k]]));
      summary.push(areaLabels[area]);
    }
  }
  if(!confirm('Publish '+summary.join(', ')+' to all approved computers in Shop '+id+'? This replaces the selected groups for this location.'))return;
  const body={action:'publish',shopId:id,token:device.token,version,channel,profile,revision:device.rev};
  if(JSON.stringify(body).length>=60000)throw Error('The mapping lists are too large to publish.');
  const result=await jsonRequest(registrationURL,body);
  if(result.stale)throw Error('Another editor published first. Check in, reload and review your changes before publishing.');
  if(!result.ok)throw Error('Could not publish. Review the mappings and check your editing permissions.');
  if(get('station',null)?.token!==device.token)return;
  storeRegistration(device,result);
  notice='Published for Shop '+id+'. Reload after saving your work.';
}
function startMessengerAfterCheck(){
  // First check-in on an upgraded installation. Do not restart a stopped feature.
  if(!started||!activeStation()||running.has('messenger')||!wanted('messenger'))return;
  stopped.delete('messenger');
  start(names.get('messenger'));
}
function receive(name,fn){GM_addValueChangeListener(key(name),(_k,_a,b,remote)=>{if(remote)fn(b);});}
receive('policy',p=>{if(p&&p.revision>=policy.revision){policy=p;stopChanged();}});
receive('prefs',p=>{prefs=p;dirty=true;stopChanged();});
receive('station',s=>{
  const prev=station;station=s;
  if(prev?.approved&&!sameRole())roleChanged();
  else operatorUI?.refresh();
  if(!s?.approved||!prev?.approved||prev.rev!==s.rev||prev.token!==s.token||JSON.stringify(prev.rights)!==JSON.stringify(s.rights))dirty=true;
  if(!s?.approved||!s.messenger||!activeStation())stopChanged();
  if(!prev?.messenger&&s?.messenger)startMessengerAfterCheck();
  if(dialog?.open&&section==='Settings'&&!busy)render();showStatus();
});
receive('started',()=>{dirty=true;showStatus();});
// A dashboard role change can leave both editions assigned the same role.
// Only start each role once per page. Both managers still check in independently.
function claimRole(){
  if(!started||!activeStation())return false;
  if(claimedRole||!document.documentElement)return true;
  const marker=isTech()?'data-woodys-tech':'data-woodys-office';
  if(document.documentElement.hasAttribute(marker)){
    duplicateRole=true;return false;
  }
  document.documentElement.setAttribute(marker,'');
  claimedRole=true;return true;
}
if(claimRole())for(const f of features)if(f.early)start(f);
function activate(){
  if(!claimRole())return;
  shop=initial.shop;
  if(isTech()&&shopPage)mountOperators();
  for(const f of features)start(f);
}
function ready(){
  activate();
  if(!shopPage)return;
  mount();
  check();report();
  if(initial?.approved&&!currentShopId()){
    // Shop-Ware can finish loading its model without changing the page markup.
    const wait=setInterval(()=>{if(currentShopId()){clearInterval(wait);activate();showStatus();}},500);
    setTimeout(()=>clearInterval(wait),60000);
  }
  setInterval(()=>{if(!document.hidden&&get('station',null)?.approved===false)report();},60000);
  setInterval(()=>{if(!document.hidden){check();report();}},300000);
  const resume=()=>{if(!document.hidden){check();report();}};
  document.addEventListener('visibilitychange',resume);window.addEventListener('focus',resume);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else queueMicrotask(ready);

})();

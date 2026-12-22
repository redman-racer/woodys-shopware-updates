// ==UserScript==
// @name         Woody's Shop-Ware Tools
// @namespace    woodys-automotive.tools
// @version      1.0.24
// @description  Development build. Manage Woody’s Shop-Ware features, updates and workstation preferences.
// @updateURL    https://raw.githubusercontent.com/redman-racer/woodys-shopware-updates/main/releases/development.meta.js
// @downloadURL  https://raw.githubusercontent.com/redman-racer/woodys-shopware-updates/main/releases/development.user.js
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
const BUILD={"channel":"development","version":"1.0.24","root":"https://raw.githubusercontent.com/redman-racer/woodys-shopware-updates/main/","edition":"office"};
const features=[{"id":"inspection","label":"Inspection Quick Adds","matches":["https://woody-s-automotive.shop-ware.com/*"],"version":"1.0.2","early":false,"top":true},{"id":"due","label":"Due In confirmation","matches":["https://woody-s-automotive.shop-ware.com/*"],"version":"1.2.0","early":true,"top":true},{"id":"titles","label":"Quick insert and resizable titles","matches":["https://woody-s-automotive.shop-ware.com/work_orders/*"],"version":"1.5.0","early":false,"top":false},{"id":"notes","label":"Quick notes and RO note manager","matches":["https://woody-s-automotive.shop-ware.com/*"],"version":"1.9.1","early":false,"top":true},{"id":"colors","label":"Maintenance colors","matches":["https://woody-s-automotive.shop-ware.com/*"],"version":"1.1.1","early":false,"top":false},{"id":"oil","label":"VIN and oil filter lookup","matches":["https://woody-s-automotive.shop-ware.com/work_orders/*"],"version":"1.2.0","early":false,"top":true},{"id":"quick","label":"Recommendation Quick Add","matches":["https://woody-s-automotive.shop-ware.com/work_orders/*"],"version":"1.21.3","early":false,"top":true},{"id":"sections","label":"Expand and collapse RO sections","matches":["https://*.shop-ware.com/work_orders/*"],"version":"1.2.0","early":false,"top":true},{"id":"follow","label":"Front desk follow-ups","matches":["https://app.shop-ware.com/*","https://woody-s-automotive.shop-ware.com/*"],"version":"1.22.1","early":false,"top":true},{"id":"messenger","label":"Woody’s Messenger","matches":["https://app.shop-ware.com/*","https://woody-s-automotive.shop-ware.com/*"],"version":"1.1.1","early":false,"top":true},{"id":"today","label":"Today dashboard","parent":"follow"},{"id":"fluids","label":"BG fluid specifications","matches":["https://woody-s-automotive.shop-ware.com/work_orders/*","https://dashboard.bgprod.com/bg/tool/serviceguides*"],"version":"2.8.7","early":false,"top":true},{"id":"workflow","label":"Workflow and scheduling tools","matches":["https://woody-s-automotive.shop-ware.com/*"],"version":"2.2.0","early":false,"top":true},{"id":"boards","label":"Schedule boards","parent":"workflow"},{"id":"badges","label":"Advisor badges","parent":"workflow"},{"id":"hazard","label":"Road Hazard automation","matches":["https://woody-s-automotive.shop-ware.com/work_orders/*"],"version":"1.0.4","early":false,"top":true},{"id":"tabs","label":"Open repair orders in new tabs","matches":["https://woody-s-automotive.shop-ware.com/*"],"version":"1.0.0","early":false,"top":false},{"id":"counts","label":"RO recommendation counts","matches":["https://woody-s-automotive.shop-ware.com/work_orders/*"],"version":"1.1.0","early":false,"top":true}];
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
  function attach(cat,ta,anchor){
    const host=document.createElement('div'),root=host.attachShadow({mode:'closed'});
    host.setAttribute('data-woodys-picker','');
    anchor.after(host);
    const el=(p,tag,txt='',cls='')=>{
      const n=document.createElement(tag);n.className=cls;n.textContent=txt;p.append(n);return n;
    };
    function btn(p,label,fn,cls=''){
      const b=el(p,'button',label,cls);b.type='button';b.onclick=WT.guard(fn);return b;
    }
    el(root,'style',':host{display:block;margin:-6px 0 16px;color:#17363b;font:14px/1.4 system-ui,sans-serif}*{box-sizing:border-box}section{padding:12px;background:#f3f8f7;border:1px solid #d1e3df;border-radius:9px}header,.row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}header{justify-content:space-between;margin-bottom:7px}.step{max-height:min(36vh,320px);overflow:auto;overscroll-behavior:contain}.row+div,.step:not(:empty){margin-top:9px}button,summary{font:inherit;font-weight:550;cursor:pointer;padding:9px 12px;background:white;color:#115b56;border:1px solid #aacbc6;border-radius:7px;min-height:40px;touch-action:manipulation}button:hover,summary:hover{border-color:#11685f;background:#dff2ef}button:focus-visible,summary:focus-visible{outline:2px solid #1476b7;outline-offset:-2px}.chosen,.main{background:#11655e;color:white;border-color:#11655e}.chosen:hover,.main:hover{background:#094e49}button:disabled{opacity:.45}.sub{background:transparent;border-color:transparent;font-size:13px;padding:5px;min-height:26px}.guide{margin:8px 0;font-weight:600}details{margin:8px 0}summary{padding:6px;min-height:32px;border:none;background:transparent}.status{color:#705115;margin-top:6px}.status:empty,[hidden]{display:none}output{font-size:19px;font-weight:600}.keys{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;max-width:300px}.exact{margin:6px 0}.readings button{min-width:50px;flex:1 0 auto}@media(max-width:560px){button{font-size:13px;padding:10px;min-height:44px}section{padding:8px}}');
    const wrap=el(root,'section'),head=el(wrap,'header');
    el(head,'strong','Quick Add');
    const person=btn(head,'',()=>WT.switchOperator(),'sub');
    const picks=el(wrap,'div','','row'),more=el(wrap,'div','','row'),step=el(wrap,'div','','step'),status=el(wrap,'div','','status');
    status.setAttribute('role','status');
    more.hidden=true;
    const reset=(msg='')=>{step.replaceChildren();status.textContent=msg;for(const b of wrap.querySelectorAll('button.chosen'))b.classList.remove('chosen');};
    const prior=new Map();
    function insert(r,text){
      if(!text)return;
      if(!host.isConnected||!ta.isConnected||ta.disabled||ta.readOnly||!WT.active())return;
      const k=r.kind,original=ta.value,lines=original.split('\n');
      const match=line=>line.trim().replace(/^\d+\.\s+/,'')===text;
      if(lines.some(match))return reset('Already in this note.');
      const measure=['psi','tread','pads'].includes(k);
      const replace=measure?prior.get(k):null;
      let idx=replace?lines.indexOf(replace):-1;
      if(measure&&idx<0)idx=lines.findIndex(l=>/^(I adjusted (the front|all four) tires|(?:Front|Rear) (?:tread depth|pad thickness|inner pads measure))\b/.test(l)&&
        (k==='psi'?l.startsWith('I adjusted'):k==='tread'?l.includes('tread depth'):l.includes('pad')));
      const conflict=k==='drums'?/pad (thickness|wear)|pads (measure|are|show)|brake pads|rust is visible on .*rotors/i:
        ['pads','padwear'].includes(k)?/drum brakes|shoe linings/i:null;
      const conflicts=cat.id===19&&conflict?lines.filter(l=>conflict.test(l)):[];
      if(conflicts.length){
        if(!confirm('Replace these conflicting rear brake findings?\n\n'+conflicts.join('\n')+'\n\nWith\n'+text))return;
        for(const line of conflicts)lines.splice(lines.indexOf(line),1);
        idx=replace?lines.indexOf(replace):-1;
      }
      if(idx>=0){
        if((lines[idx]!==replace||lines.lastIndexOf(replace)!==idx)&&!confirm('Replace this reading?\n\n'+lines[idx]+'\n\nWith\n'+text))return;
        lines[idx]=text;
      }else{
        if(replace&&!confirm('The earlier reading was edited or removed. Keep the current note and append this new reading?\n\n'+text))return;
        if(k==='priority')text=(1+lines.reduce((n,l)=>Math.max(n,Number(l.match(/^\s*(\d+)\./)?.[1]||0)),0))+'. '+text;
        if(lines.at(-1)==='')lines.pop();
        lines.push(text);
      }
      const value=lines.join('\n');
      if(ta.maxLength>=0&&value.length>ta.maxLength)return reset('This note would exceed the character limit.');
      Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(ta,value);
      (WT.active() && ta.dispatchEvent(new Event('input',{bubbles:true,composed:true})));
      (WT.active() && ta.dispatchEvent(new Event('change',{bubbles:true,composed:true})));
      if(measure)prior.set(k,text);
      reset('Added to Note. Edit the wording below.');
    }
    function exact(p,k,choose){
      const unit=k==='tread'?'/32':k==='pads'?' mm':' psi';
      const group=el(p,'details');el(group,'summary',k==='psi'?'Other pressures':'Exact readings');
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
    function start(r,b){
      reset();b.classList.add('chosen');
      let mode=0,answers=[];
      function draw(){
        step.replaceChildren();step.scrollTop=0;
        const tools=el(step,'header');el(tools,'strong',r.label);
        if(answers.length)btn(tools,'Back',()=>{answers.pop();draw();},'sub');
        btn(tools,'Cancel choices',()=>reset(),'sub');
        if(r.fields.length){
          const f=r.fields[answers.length];
          el(step,'div',[...answers,f.title].join('  ›  '),'guide');
          const row=el(step,'div','','row');
          for(const opt of f.options)btn(row,opt[0].toUpperCase()+opt.slice(1),()=>{
            answers.push(opt);
            if(answers.length<r.fields.length)return draw();
            let i=0;insert(r,r.msg.replace(/\[[^\]]+\]/g,()=>answers[i++]));
          });
        }else{
          const k=r.kind,psi=k==='psi';
          const modes=psi?['All four','Front / rear']:['Both sides','Left / right',...(k==='pads'?['Inner / outer']:[])];
          const row=el(step,'div','','row');
          modes.forEach((s,i)=>btn(row,s,()=>{mode=i;answers=[];draw();},mode===i?'chosen':''));
          const side=psi?['Front','Rear']:mode===2?['Inner','Outer']:['Left','Right'];
          el(step,'div',(answers.length?side[0]+' '+answers[0]+'  ›  ':'')+(mode?side[answers.length]+' · ':'')+(psi?'Adjusted pressure in psi':k==='tread'?'Tread depth in 32nds':'Pad thickness in mm'),'guide');
          const choose=x=>{answers.push(x);if(mode&&answers.length<2)return draw();insert(r,reading(cat,k,mode,answers));};
          const grid=el(step,'div','','row readings');
          for(const v of psi?Array.from({length:12},(_,i)=>String(29+i)):k==='tread'?tread:pads)btn(grid,v,()=>choose(v));
          exact(step,k,choose);
        }
      }
      if(!r.fields.length&&!['tread','pads','psi'].includes(r.kind))insert(r,r.msg);
      else draw();
    }
    for(const r of cat.items){
      const b=btn(r.tier==='Immediate'?picks:more,r.label,()=>start(r,b));
    }
    if(more.childElementCount){
      const toggle=btn(picks,'More ▾',()=>{more.hidden=!more.hidden;toggle.textContent=more.hidden?'More ▾':'Less ▴';toggle.setAttribute('aria-expanded',String(!more.hidden));},'sub');
      toggle.setAttribute('aria-expanded','false');
    }
    if(cat.id===23)el(wrap,'small','Add in priority order. Match the inspection color to the first item.');
    return {host,ta,cat,update(){person.textContent=WT.operatorName();}};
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
    if(current&&(!valid||current.ta!==ta||current.cat!==category||!current.host.isConnected)){
      current.host.remove();current=null;
    }
    if(valid&&!current)current=attach(category,ta,item);
    current?.update();
  }
  const observer=WT.track(new MutationObserver(WT.guard(scan)));
  const timer=setInterval(WT.guard(scan),600);
  scan();
  WT.onStop('inspection',()=>{clearInterval(timer);observer.disconnect();current?.host.remove();});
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
    // A period keeps a text-only finding valid after the last reminder is removed.
    if (text.trim() === '.') return '';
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

      if (op.entry.key === transmissionKey ? transmissionAdded() : duplicate(op.job, op.entry.key)) {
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

    op.assignmentObserver?.disconnect();
    if (op.mode === 'choose' && op.modal) {
      for (const btn of $$('.wqa-assign-job', op.modal)) btn.remove();
      if (op.heading) op.heading.textContent = op.oldHeading;
    }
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
      op.heading = $('.modal-header h4', m);
      if (op.heading) {
        op.oldHeading = op.heading.textContent;
        op.heading.textContent = 'Assign canned job';
      }
      // Shop-Ware replaces the result rows after each search or filter change.
      const refreshAssignments = () => {
        if (operation !== op) return;
        for (const row of rows(m)) {
          const native = $('.js-action-btn', row);
          if (!native || $('.wqa-assign-job', row)) continue;
          const assign = button('Assign job', () => assignJob(op, row));
          assign.classList.add('wqa-assign-job', 'btn', 'btn-primary');
          assign.title = 'Assign to ' + entry.label;
          native.after(assign);
        }
      };
      op.assignmentObserver = WT.track(new MutationObserver(WT.guard(refreshAssignments)));
      op.assignmentObserver.observe(m, {childList:true, subtree:true});
      refreshAssignments();

      const message = node(
        'div',
        'Assigning to “' + entry.label + '”. Select Assign job to save your choice. The repair order will stay unchanged.',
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

    const row = event.target.closest('#canned-jobs .search_results_row');
    const target = event.target.closest('button,a,.canned-job-preview-icon');
    const blocked = target && (target.matches('.js-action-btn,.blank-service-btn,.canned-job-preview-icon') ||
      (target.closest('.search-options-container') && !target.matches('a[href="#canned-jobs"]')));
    if (!row && !blocked) return;

    // Never let a result click reach Shop-Ware's delegated recommendation handler.
    event.preventDefault();
    event.stopImmediatePropagation();
    if (row && target?.matches('.wqa-assign-job')) assignJob(op, row);
  }), true);

  function assignJob(op, row) {
    const picker = op.modal;
    if (operation !== op || !picker?.contains(row) || !visible(picker)) return;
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
      setTimeout(WT.guard(() => {
        if (op.path !== location.pathname) return;
        openSettings();
        const saved = settings && $$('.wqa-setting', settings).find(el => $('strong', el)?.textContent === op.entry.label);
        if (saved) {
          saved.scrollIntoView({block:'center'});
          $('strong', saved).after(node('span', ' ✓ Saved', 'wqa-saved'));
        }
      }), 350);
    } catch (err) {
      alert('Could not save the assignment: ' + err.message);
    }
  }

  function findingEditor() {
    const root = $('inspection-note-modal')?.shadowRoot;
    return root && $$('[role="dialog"],.ant-modal', root).find(visible);
  }

  async function deleteReminder(entry) {
    if (operation || findingEditor()) return;
    const line = entry.span.textContent;
    const openedText = entry.span.closest('.note-text')?.textContent;
    const op = {mode:'delete', entry, path:location.pathname};
    operation = op;
    schedule();
    try {
      const source = entry.source;
      if (source && !isExpanded(source, detailTarget(source))) {
        op.openedInspection = source;
        (WT.active() && source.click());
      }
      const span = source ? await waitFor(op, () => {
        const sections = inspectionSections();
        sections.forEach(prepareLines);
        const owner = detailTarget(source) || inspectionsByControl.get(source)?.owner;
        const live = entries(sections).filter(e => !e.source && owner?.contains(e.span) && e.span.textContent === line);
        return live.length === 1 && live[0].span;
      }, 'Could not verify this line. Expand the inspection and try again.', 5000) : entry.span;
      check(op);
      const note = span.closest('.inspection-note');
      const text = span.closest('.note-text');
      const edit = note && $('.js-note-edit-btn', note);
      const status = clean(note && $('.signature-table .left-sig', note)?.textContent);
      const saveLabel = /^Published\b/i.test(status) ? 'Publish Finding' : /^Draft\b/i.test(status) ? 'Save As Draft' : '';
      if (!span.isConnected || !edit || !saveLabel || findingEditor()) {
        throw new Error('Could not verify the finding or its publication status. Review it in Shop-Ware.');
      }
      if (!source && text.textContent !== openedText) throw new Error('The finding changed. Review it and try again.');
      const original = text.textContent.replace(/\r\n?/g, '\n');
      const lines = original.split('\n');
      const index = lines.findIndex(value => value.trim() === line.trim());
      if (index < 0 || lines.filter(value => value.trim() === line.trim()).length !== 1) {
        throw new Error('This reminder shares a line or appears more than once. Edit the finding in Shop-Ware.');
      }
      lines.splice(index, 1);
      while (index < lines.length && !lines[index].trim()) lines.splice(index, 1);
      if (index === lines.length) while (lines.length && !lines.at(-1).trim()) lines.pop();
      const remaining = lines.join('\n');
      const placeholder = !remaining.trim() && !$('.attachment,img[alt="Image attachment"]', note);
      const next = placeholder ? '.' : remaining;
      if (!confirm('Remove this line from the ' + (saveLabel === 'Publish Finding' ? 'published' : 'draft') +
        ' inspection finding?\n\n' + line + '\n\nExisting jobs and other lines will stay in place.' +
        (placeholder ? ' The empty note will contain a single period.' : ''))) return;
      check(op);
      (WT.active() && edit.click());
      const field = await waitFor(op, () => {
        const dialog = findingEditor();
        if (!dialog || clean($('.ant-modal-title,[role=heading]', dialog)?.textContent) !== 'Edit Finding') return;
        const input = $('textarea[placeholder="Write a new note"]', dialog);
        return input && !input.disabled && !input.readOnly && input.value === original && input;
      }, 'The editor did not match this finding. No changes saved.', 5000);
      const unchanged = () => span.isConnected && text.textContent.replace(/\r\n?/g, '\n') === original &&
        clean($('.signature-table .left-sig', note)?.textContent) === status;
      if (!unchanged() || field.value !== original) throw new Error('The inspection changed. No changes saved.');
      Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set.call(field, next);
      (WT.active() && field.dispatchEvent(new Event('input', {bubbles:true})));
      await new Promise(resolve => setTimeout(WT.guard(resolve), 150));
      check(op);
      const dialog = findingEditor();
      const save = dialog && $$('button', dialog).find(btn => visible(btn) && clean(btn.textContent) === saveLabel);
      if (!save || save.disabled || !dialog.contains(field) || field.value !== next || !unchanged()) {
        throw new Error('Could not safely save this edit. Review the finding in Shop-Ware.');
      }
      op.submitted = true;
      (WT.active() && save.click());
      await waitFor(op, () => !findingEditor() && inspectionSections().some(section =>
        $$('.inspection-note', section).some(n => (note.id ? n.id === note.id : n === note) &&
          clean($('.note-text', n)?.textContent) === clean(next))),
        'Could not confirm the save. Check the finding in Shop-Ware before retrying.', 10000);
      render();
    } catch (err) {
      alert(err.message);
    } finally {
      if (findingEditor()) op.openedInspection = null;
      finish(op, false);
    }
  }

  const transmissionKey = 'transmission fluid service';
  const transmissionOptions = [
    {key:'automatic transmission flush', label:'Automatic transmission flush'},
    {key:'automatic transmission drain and fill', label:'Automatic transmission drain and fill'},
    {key:'manual transmission service', label:'Manual transmission service'},
    {key:'cvt transmission service', label:'CVT transmission service'},
    {key:'dual clutch transmission service', label:'Dual-clutch transmission service (DCT)'}
  ];

  function transmissionInfo() {
    const card = $('.job-detail-vehicle-container .js-job-header-vehicle-toggle-section');
    const label = card && $$('.job-header-item > strong', card).find(el => /^transmission\s*:/i.test(clean(el.textContent)));
    const type = clean(label?.nextElementSibling?.textContent);
    const raw = clean($('#work_order_odometer_in')?.textContent);
    const miles = /^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(raw) ? Number(raw.replaceAll(',', '')) : null;
    const manual = /\b(?:manual|m\/?t)\b/i.test(type);
    const automatic = /\b(?:automatic|auto|a\/?t)\b/i.test(type);
    const cvt = /\b(?:(?:e-?)?cvt|continuously variable)\b/i.test(type);
    let selected = -1;
    const dualClutch = /\b(?:(?:dual|twin)[\s‑–-]*clutch|(?:\d+)?(?:dct|dsg)\d*|pdk|s[\s-]*tronic)\b/i.test(type);
    if (dualClutch) selected = cvt ? -1 : 4;
    else if (cvt && !manual) selected = 3;
    else if (manual && !automatic && !cvt && !/automated/i.test(type)) selected = 2;
    else if (automatic && !manual && miles !== null) selected = miles < 100000 ? 0 : 1;
    return {type, miles, selected};
  }

  function transmissionAdded() {
    return [transmissionKey, ...transmissionOptions.map(option => option.key)]
      .some(key => mappings[key] && duplicate(mappings[key], transmissionKey));
  }

  function chooseTransmission(entry) {
    const path = location.pathname;
    const info = transmissionInfo();
    const canAssign = typeof WT === 'undefined' || WT.canEdit('jobs');
    const d = node('dialog', '', 'wqa-dialog wqa-transmission');
    d.setAttribute('aria-label', 'Confirm transmission service');
    d.append(node('h3', 'Confirm transmission service'),
      node('p', (info.type || 'Transmission unknown') + ' · ' +
        (info.miles === null ? 'Mileage unknown' : info.miles.toLocaleString('en-US') + ' miles')));
    if (info.selected < 0) d.append(node('p', 'Check the vehicle details and choose a service.'));
    let selected;
    const proceed = button('Continue', () => {
      d.close();
      if (!selected || operation || path !== location.pathname || !entry.span.isConnected ||
          JSON.stringify(info) !== JSON.stringify(transmissionInfo())) {
        alert('The vehicle or inspection changed. Review it and try again.');
        return;
      }
      if (mappings[selected.key]) add(entry, mappings[selected.key]);
      else if (canAssign) openJobSearch({...entry, ...selected, sourceKey:entry.key}, 'choose');
      else openJobSearch(entry, 'manual');
    });
    proceed.disabled = true;
    transmissionOptions.forEach((option, i) => {
      const row = node('label');
      const radio = node('input');
      radio.type = 'radio';
      radio.name = 'wqa-service';
      const job = mappings[option.key];
      const select = () => {
        selected = option;
        proceed.disabled = false;
        proceed.textContent = job ? 'Continue' : canAssign ? 'Assign job' : 'Search jobs';
      };
      radio.addEventListener('change', WT.guard(select));
      if (info.selected === i) { radio.checked = true; select(); }
      const detail = node('span');
      detail.append(node('strong', option.label), node('small', job?.title || (canAssign ? 'Unassigned · Choose a canned job' : 'Unassigned · Search Shop-Ware manually')));
      row.append(radio, detail);
      d.append(row);
    });
    d.append(button('Quick Add Settings', () => { d.close(); openSettings(); }),
      button('Cancel', () => d.close()), proceed);
    d.addEventListener('close', WT.guard(() => d.remove()));
    document.body.append(d);
    d.showModal();
  }

  async function add(entry, selectedJob) {
    if (operation) return;

    if (entry.key === transmissionKey && !selectedJob) return chooseTransmission(entry);
    const job = selectedJob || mappings[entry.key];

    if (!job) {
      openSettings();
      return;
    }

    if ((selectedJob ? transmissionAdded() : duplicate(job, entry.key)) || attempts()[entry.key]) {
      schedule();
      return;
    }

    const op = {
      mode: 'add',
      job, entry,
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
        (selectedJob ? transmissionAdded() : duplicate(job, entry.key))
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
    labels.delete(transmissionKey);
    if (mappings[transmissionKey]) labels.set(transmissionKey, 'Transmission Fluid Service (previous assignment, duplicate checks only)');
    for (const option of transmissionOptions) labels.set(option.key, option.label);

    const fallback = all.find(e => e.trigger?.isConnected) || all.find(e => e.trigger || e.source);
    const transmission = all.find(e => e.key === transmissionKey && (e.trigger || e.source));
    for (const [key, label] of labels) {
      const origin = (transmissionOptions.some(o => o.key === key) && transmission) || fallback;
      const entry = all.find(e => e.key === key) || {
        label, key,
        trigger: origin?.trigger || inspectionSections().map(section => $('.add-recommendation', section)).find(Boolean),
        source: origin?.source,
        sourceKey: origin?.key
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
      row.append(info);
      if (key !== transmissionKey) row.append(pick);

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
    const transmission = e.key === transmissionKey;
    const job = transmission ? {title:'Choose transmission service'} : mappings[e.key];
    const exists = transmission ? transmissionAdded() : job && duplicate(job, e.key);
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
      const version = JSON.stringify([e.label, e.detail, e.status, spec, oilFilters, action, !!operation, !!(e.trigger || e.source)]);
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
        if (e.trigger || e.source) {
          const remove = button('Delete', () => deleteReminder(card.entry));
          remove.classList.add('wqa-delete');
          remove.setAttribute('aria-label', 'Delete: ' + e.label);
          remove.title = 'Remove only this line from the inspection finding';
          remove.disabled = !!operation;
          controls.append(remove);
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
    .wqa-board th:first-child,.wqa-board td:first-child{width:54px;text-align:center}.wqa-board th:nth-child(2){width:24%}.wqa-board th:nth-child(3){width:16%}.wqa-board th:nth-child(4){width:17%}.wqa-board th:last-child{width:228px}.wqa-card:nth-child(even){background:#f7f9fc}.wqa-card:hover{background:#eef5fb}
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
    .wqa-board .wqa-card td:last-child{white-space:normal}
    .wqa-card td:last-child button{margin:0 3px 0 0}
    @container(max-width:900px){.wqa-board th:last-child{width:150px}.wqa-card td:last-child button:first-child:nth-last-child(3){display:block;margin-bottom:3px}}
    .wqa-card td:last-child .wqa-button{padding-inline:5px}
    .wqa-board .wqa-delete{color:#a32832;border-color:#d7a3a7}
    .wqa-dialog.wqa-transmission{width:min(480px,94vw);font:14px/1.4 system-ui}
    .wqa-transmission h3{margin:0 0 6px}
    .wqa-transmission label{display:flex;gap:10px;align-items:center;cursor:pointer;border:1px solid #cbd7e3;border-radius:6px;padding:10px;margin:8px 0}
    .wqa-transmission label:has(:checked){background:#eef6ff;border-color:#1769ad}
    .wqa-transmission small{display:block;color:#465972;overflow-wrap:anywhere}
    .wqa-transmission button{margin:8px 6px 0 0}
    .wqa-transmission button:last-child:enabled{background:#1468a9;color:white}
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
    .wqa-picking #canned-jobs .js-action-btn{display:none!important}
    .wqa-picking .wqa-assign-job{white-space:nowrap}
    .wqa-setting:has(.wqa-saved){background:#e5f7ef}
    .wqa-saved{color:#136340;font-weight:700;margin-right:6px}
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
      if(isTech())button(content,operatorName(),switchOperator);else{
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
    operatorUI.pin.value='';operatorUI.dialog.close();operatorUI.refresh();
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
  function action(p,text,fn){const b=node('button',p,text);b.type='button';b.onclick=fn;return b;}
  const bar=node('div',root,'','bar'),user=action(bar,'',switchOperator);
  const done=action(bar,'',()=>{endOperator();switchOperator();});
  const d=node('dialog',root);d.setAttribute('aria-label','Switch technician');
  const head=node('header',d),title=node('strong',head);
  action(head,'×',()=>d.close()).setAttribute('aria-label','Close switcher');
  const tip=node('p',d),grid=node('div',d,'','grid'),form=node('form',d);
  const pin=node('input',form);pin.type='password';pin.inputMode='none';
  pin.setAttribute('aria-label','PIN (4 or more digits)');pin.autocomplete='off';
  const pad=node('div',form,'','keys'),err=node('p',d,'','error');err.setAttribute('role','alert');
  const submit=node('button',form,'Unlock','active');submit.type='submit';
  const footer=node('footer',d);
  action(footer,'Other technician',()=>choose(''));
  action(footer,'Refresh names',async()=>{await report(true);if(d.open)choose('');});
  let selected='',pending=false,last=0,checkingSession=false;
  function refresh(){
    user.textContent=operatorName()+' ▾';done.hidden=!operator;
    done.textContent=ownerName()&&operator?.guest?'Return to '+ownerName():operator?.guest?'Done':'Lock';
    bar.className='bar '+(!operator?'locked':operator.guest?'borrow':'');
  }
  function updatePin(){
    submit.disabled=pending||!/^\d{4,}$/.test(pin.value);
    if(!pending)err.textContent=/\D/.test(pin.value)?'Use numbers only.':'';
  }
  function choose(id){
    selected=id;pin.value='';updatePin();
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
  async function unlock(){
    updatePin();
    if(!selected||submit.disabled)return;
    pending=true;const person=selected,epoch=++restoreEpoch;
    const enc=new TextEncoder(),value=enc.encode(pin.value);
    pin.value='';pin.readOnly=true;submit.disabled=true;err.textContent='Checking PIN…';
    for(const b of footer.children)b.disabled=true;
    try{
      const k=await crypto.subtle.importKey('raw',value,'PBKDF2',false,['deriveBits']);
      const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode('woody-pin-v1:'+person),iterations:600000,hash:'SHA-256'},k,256);
      if(!d.open||epoch!==restoreEpoch)return;
      const proof=Array.from(new Uint8Array(bits),x=>x.toString(16).padStart(2,'0')).join('');
      const res=await operatorRequest('login',{person,proof});
      if(!d.open||epoch!==restoreEpoch||!activeStation())return;
      if(!res.ok){err.textContent=res.retry?'Too many attempts. Wait before trying again.':'PIN not accepted. Try again.';return;}
      const generation=crypto.randomUUID();save('operatorInput',Date.now());
      GM_saveTab({woodyGeneration:generation,woodySession:res.session},()=>{
        if(epoch!==restoreEpoch||!d.open)return;
        save(opKey,generation);install(res,generation);
      });
    }catch{err.textContent='Could not sign in. Check your connection.';}
    finally{
      pending=false;pin.readOnly=false;pin.value='';submit.disabled=true;
      for(const b of [...footer.children,...grid.children])b.disabled=false;
      if(d.open&&!form.hidden)pin.focus();
    }
  }
  pin.oninput=updatePin;
  form.onsubmit=e=>{e.preventDefault();unlock();};
  for(const label of ['1','2','3','4','5','6','7','8','9','Clear','0','⌫'])action(pad,label,()=>{
    if(pending)return;
    pin.value=label==='Clear'?'':label==='⌫'?pin.value.slice(0,-1):pin.value+label;
    updatePin();pin.focus();
  });
  d.addEventListener('keydown',e=>e.stopPropagation());
  d.addEventListener('close',()=>{pin.value='';});
  operatorUI={host,dialog:d,pin,refresh,open(){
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

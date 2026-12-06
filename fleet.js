/* US new-delivery checklists. "If equipped" means compare against the order, not a universal spec. */
(() => {
  const primary = {
    y: "https://www.tesla.com/ownersmanual/modely/en_us/",
    m3: "https://www.tesla.com/ownersmanual/model3/en_us/",
    ct: "https://www.tesla.com/ownersmanual/cybertruck/en_us/"
  };
  const ownerGuide = "https://www.abstractocean.com/pages/tesla-delivery-checklist";
  const teslaCheck = "https://service.tesla.com/docs/ServiceBulletins/External/TN/TN-23-00-001_Quality_Checklist_for_Pre-Delivery_Tasks_Completed_by_Third-Party.pdf";
  const g = (title, items) => ({title,items});
  const s = (id, nav, title, zone, groups) => ({id,nav,title,zone,groups});
  const commonFront = [
    "Check the windshield and roof glass for chips, cracks or unusual distortion",
    "Test the wipers and washers while parked",
    "Check the front camera view is clear (if equipped)",
    "Check headlamps, high beams, daytime lights and hazards with a helper"
  ];
  const commonCabin = [
    "Confirm the center touchscreen responds without dead spots or ghost touches",
    "Check temperature and airflow at the front and rear vents",
    "Test seat adjustments, seatbelts, windows and door locks",
    "Check the horn, steering-wheel controls and fitted turn-signal controls",
    "Test USB-C ports and wireless charging (if equipped)",
    "Check front seat heat and ventilation (if equipped)",
    "Check the speakers for distortion or rattles"
  ];
  const commonCharge = [
    "Open and close the charge-port door and check the hinge and seals",
    "Confirm the plug seats and releases cleanly with a compatible charger",
    "Verify charging starts and the port and touchscreen report it correctly (if a compatible charger is available)",
    "Verify included cables and adapters against the order"
  ];
  const sedan = {
    "exterior-front": s("exterior-front","Exterior","EXTERIOR FRONT","front",[
      g("Paint and fit", ["Check front bumper and hood edges for paint damage or mismatched finish","Compare hood gaps on both sides and confirm the headlights sit evenly","Check the lower front valance and splash guard for transport scuffs",...commonFront]),
      g("Frunk",["Open the frunk from the touchscreen and confirm it latches using Tesla’s closing method","Check the frunk liner, seal and light","Confirm the emergency release and tow-eye locations with delivery staff"])
    ]),
    "exterior-sides": s("exterior-sides","Exterior","EXTERIOR SIDES","sides",[
      g("Doors, glass and wheels",["Compare panel gaps, paint finish and rocker trim along both sides","Check each frameless window drops slightly on opening and reseals on closing","Look for folded seals or rubbing where the A-pillars meet the windows","Check handles, mirrors and side-camera lenses","Match wheels and tires to the order; look for scuffs, cuts and missing valve caps","Check ordered trim and wheel covers (if equipped)"])
    ]),
    "exterior-rear": s("exterior-rear","Exterior","EXTERIOR REAR","rear",[
      g("Rear lamps and fit",["Check the Highland taillights in the trunk lid and their alignment to the surrounding body","With a helper, verify brake, turn and reverse lights","Check the rear camera is clear","Inspect the bumper, diffuser and trunk lid for damage and uneven gaps"])
    ]),
    "interior-doors-seats": s("interior-doors-seats","Interior","DOORS AND REAR SEATS","interior-rear",[
      g("Rear cabin",["Check upholstery and seams for scuffs, stains or loose stitching","Fold both rear seatbacks and confirm they latch upright","Check all rear seatbelt buckles and retractors","Check rear screen, rear airflow controls and rear seat heat (if equipped)","Check ambient light strips line up at the dash and door seams (if equipped)","Have delivery staff point out the emergency door releases"])
    ]),
    "interior-front": s("interior-front","Interior","DRIVER CONTROLS AND FRONT CABIN","interior-front",[
      g("Front cabin",[...commonCabin,"With the car parked and brake held, locate the touchscreen drive selector and overhead backup controls","Confirm the purchased driver-assistance package in Controls > Software (if ordered)"])
    ]),
    "trunk-frunk": s("trunk-frunk","Trunk & Frunk","TRUNK AND FRUNK","trunk",[
      g("Storage",["Cycle the powered trunk using both the exterior and inside buttons (if equipped)","Check the trunk lid clears surrounding panels and latches evenly","Inspect the trunk seal, carpet, underfloor bin and cargo lights","Confirm the frunk is empty, clean and securely latched"])
    ]),
    charging: s("charging","Charging","CHARGING","charging",[g("Charge test",commonCharge)])
  };
  const truck = {
    "exterior-front": s("exterior-front","Exterior","FRONT AND POWERED FRUNK","front",[
      g("Front structure",["Inspect the stainless hood in indirect light for dents, gouges and deep scratches","Check the hood, fenders and front fascia meet evenly; look for signs of contact","Check the front light bar (if equipped)",...commonFront]),
      g("Powered frunk",["With the area clear and the truck parked, cycle the powered frunk and confirm it latches","Check the liner, weather seal, light and any ordered accessories","Have delivery staff demonstrate the frunk’s emergency release location"])
    ]),
    "exterior-sides": s("exterior-sides","Exterior","STAINLESS PANELS, DOORS AND WHEELS","sides",[
      g("Stainless and fit",["Look at each stainless panel from several angles; document dents or scratches rather than normal finish variation","Check for uneven gaps, door-to-panel rubbing or loose wheel-arch trim","Check door release buttons, window drop and reseal, and mirror operation","Inspect rocker trim, tires and wheels for damage and confirm the ordered wheel covers (if equipped)"])
    ]),
    "exterior-rear": s("exterior-rear","Exterior","EXTERIOR REAR","rear",[
      g("Rear visibility and hardware",["Check the rear light bar and verify brake, turn and reverse lamps with a helper","Check clear rear-camera video with the tonneau closed (if equipped)","Look for scuffs or damage on rear trim, tailgate corners and bumper","Confirm tow receiver and trailer electrical connector are present (if equipped)"])
    ]),
    "interior-doors-seats": s("interior-doors-seats","Interior","DOORS AND REAR SEATS","interior-rear",[
      g("Cabin fit and seating",["Check all belts, seat upholstery, door trim and weather seals","Lift the rear bench to test the under-seat storage and confirm the bench secures again","Check rear touchscreen and climate controls (if equipped)","Ask delivery staff to show each emergency door release"])
    ]),
    "interior-front": s("interior-front","Interior","DRIVER CONTROLS AND FRONT CABIN","interior-front",[
      g("Front cabin",[...commonCabin,"Verify there are no steering or suspension warnings","Ask for a low-speed demonstration of steer-by-wire and rear-wheel steering in a clear area","Have staff demonstrate ride-height controls while parked in a clear area (if equipped)","Test the cabin AC outlet with a small approved device in dry conditions (if equipped)"])
    ]),
    "trunk-frunk": s("trunk-frunk","Bed & Tailgate","BED, TONNEAU AND TAILGATE","trunk",[
      g("Cargo bed",["Open the tailgate, check alignment and supports, then close it and confirm it latches without force","Cycle the powered tonneau end-to-end with the bed clear; check for binding or uneven travel (if equipped)","Check the tonneau seal is present and seated (if equipped)","Inspect the bed floor, L-tracks and tie-downs for damage","Open, close and inspect the sealed under-bed storage","Check bed lighting and outlet cover condition (if equipped)"]),
      g("Outlets and towing",["Ask for a dry-condition demonstration of a bed outlet with a small compatible load (if equipped)","Inspect any ordered towing hardware and ask staff to show the trailer settings (if equipped)"])
    ]),
    charging: s("charging","Charging","CHARGING AND POWERSHARE","charging",[
      g("Charge test",commonCharge),
      g("Powershare",["Verify Powershare hardware or credits against the order; confirm any home installation is separate (if ordered)"])
    ])
  };
  const yExtras = {
    "exterior-front": g("Juniper front and roof",["Check the front light bar illuminates evenly (if equipped)","Check the camera below the front bumper and its washer with delivery staff (if equipped)"]),
    "exterior-rear": g("Juniper tailgate",["Check that the full-width rear light bar lights evenly (if equipped)","Check the hatch and spoiler sit flush and do not rub adjacent trim"]),
    "interior-doors-seats": g("Juniper rear seats",["Test the rear touchscreen and its climate controls (if equipped)","Check the cargo-area seat-fold switches and confirm the seatbacks lock upright again (if equipped)"])
  };
  const spec = {
    y:{name:"Model Y",generation:"Juniper",caption:"2026 · Juniper",file:"modely-juniper",length:4.79,sources:[["Tesla Model Y manual",primary.y],["Tesla pre-delivery checklist",teslaCheck],["Owner-reported delivery checks",ownerGuide]]},
    m3:{name:"Model 3",generation:"Highland",caption:"Current refresh · Highland",file:"model3-highland",length:4.72,sources:[["Tesla Model 3 manual",primary.m3],["Tesla pre-delivery checklist",teslaCheck],["Highland owner checklist","https://github.com/mykeln/teslaprep/blob/master/model_3_highland_checklist.md"],["Owner-reported delivery checks",ownerGuide]]},
    ct:{name:"Cybertruck",generation:"",caption:"Current production",file:"cybertruck-studio-v3",length:5.683,sources:[["Tesla Cybertruck manual",primary.ct],["Tesla Cybertruck service inspection","https://service.tesla.com/docs/Cybertruck/ServiceManual/en-us/GUID-2110D28E-1027-41B9-9DFE-43F1C266685D.html"],["Owner-reported delivery checks",ownerGuide]]}
  };
  function buildSections(base,id){
    return base.map(section=>{
      if(id==="y"){
        // Only append new groups: positions of all 171 existing checks stay intact.
        const updates = {
          "Bumper Camera":"Bumper Camera (if equipped)","Drain Plug Present":"Drain Plug Present (if equipped)",
          "RGB Lighting":"RGB Lighting (if equipped)","Rear Screen":"Rear Screen (if equipped)",
          "Biodefense Mode":"Biodefense Mode (if equipped)","Ventilated Seats":"Ventilated Seats (if equipped)",
          "Oscillating Vent":"Oscillating Vent (if equipped)","Seat Fold Buttons":"Seat Fold Buttons (if equipped)",
          "Parcel Shelf":"Parcel Shelf (if equipped)","J1772 Adapter":"J1772 Adapter (if included)",
          "J1772 Adapter Present":"J1772 Adapter Present (if included)","Subwoofer Test":"Subwoofer Test (if equipped)",
          "Tesla Charger Test":"Tesla Charger Test (if a compatible charger is available)",
          "Supercharger Test Placeholder":"Verify fast charging (if a compatible charger is available)"
        };
        const groups=section.groups.map(group=>({...group,items:group.items.map(name=>updates[name]||name)}));
        if(yExtras[section.id]) groups.push(yExtras[section.id]);
        return {...section,groups};
      }
      return (id==="ct"?truck:sedan)[section.id]||section;
    });
  }
  window.deliveryFleet={spec,buildSections};
})();

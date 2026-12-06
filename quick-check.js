/* Quick Check is a view of existing items, not a second inspection record.
   Each reference resolves to exactly one original ID, even when titles repeat. */
(() => {
  const common = {
    bring: ["Proof of Insurance"],
    documents: [
      ["Verify VIN", "Match the VIN on the car, order and paperwork"],
      ["Verify Configuration", "Confirm the trim, color and ordered equipment"]
    ],
    connectivity: [["Phone Key Setup", "Pair your phone key and confirm it locks and unlocks the car"]]
  };

  const modelY = {
    ...common,
    "exterior-front": [
      ["Paint", "Look for paint damage or dents on the hood and bumper", "EXTERIOR FRONT"],
      ["Hood Alignment", "Confirm the hood sits flush and latches"],
      ["Cracks", "Look for chips or cracks in the windshield", "Windshield"],
      "Check the front light bar illuminates evenly (if equipped)"
    ],
    "exterior-sides": [
      ["Paint", "Walk both sides and look for scratches or dents", "EXTERIOR SIDES"],
      ["Doors", "Open and close all doors; check for rubbing or gaps"],
      ["Correct Wheels Installed", "Verify all four wheels match the order and have no visible damage"]
    ],
    "exterior-rear": [
      ["Rear Paint", "Check the rear bumper and hatch for damage"],
      ["Brake Lights", "Confirm the brake lights work with a helper"],
      "Check that the full-width rear light bar lights evenly (if equipped)"
    ],
    "interior-doors-seats": [
      ["Seat Belts", "Buckle and release the front seatbelts", "Front Seats"]
    ],
    "interior-front": [
      ["Errors", "Check the display for warning messages", "Display"],
      ["Cooling", "Confirm the air conditioning blows cold", "Climate"]
    ],
    "trunk-frunk": [
      ["Frunk Open Close", "Open the frunk and confirm it latches securely"],
      ["Trunk Open Close", "Cycle the powered hatch and confirm it latches"]
    ],
    charging: [["Tesla Charger Test (if a compatible charger is available)", "Connect and confirm the car starts charging (if a compatible charger is available)"]]
  };

  const model3 = {
    ...common,
    "exterior-front": [
      "Check front bumper and hood edges for paint damage or mismatched finish",
      "Compare hood gaps on both sides and confirm the headlights sit evenly",
      "Check the windshield and roof glass for chips, cracks or unusual distortion",
      "Check headlamps, high beams, daytime lights and hazards with a helper",
      "Open the frunk from the touchscreen and confirm it latches using Tesla’s closing method"
    ],
    "exterior-sides": [
      "Compare panel gaps, paint finish and rocker trim along both sides",
      "Check each frameless window drops slightly on opening and reseals on closing",
      "Match wheels and tires to the order; look for scuffs, cuts and missing valve caps"
    ],
    "exterior-rear": [
      "Check the Highland taillights in the trunk lid and their alignment to the surrounding body",
      "With a helper, verify brake, turn and reverse lights"
    ],
    "interior-doors-seats": ["Check all rear seatbelt buckles and retractors"],
    "interior-front": [
      "Confirm the center touchscreen responds without dead spots or ghost touches",
      "Test seat adjustments, seatbelts, windows and door locks",
      "Check temperature and airflow at the front and rear vents"
    ],
    "trunk-frunk": ["Check the trunk lid clears surrounding panels and latches evenly"],
    charging: ["Verify charging starts and the port and touchscreen report it correctly (if a compatible charger is available)"]
  };

  const cybertruck = {
    ...common,
    "exterior-front": [
      "Inspect the stainless hood in indirect light for dents, gouges and deep scratches",
      "Check the windshield and roof glass for chips, cracks or unusual distortion",
      "Check the front light bar (if equipped)",
      "With the area clear and the truck parked, cycle the powered frunk and confirm it latches"
    ],
    "exterior-sides": [
      "Look at each stainless panel from several angles; document dents or scratches rather than normal finish variation",
      "Check door release buttons, window drop and reseal, and mirror operation",
      "Inspect rocker trim, tires and wheels for damage and confirm the ordered wheel covers (if equipped)"
    ],
    "exterior-rear": ["Check the rear light bar and verify brake, turn and reverse lamps with a helper"],
    "interior-doors-seats": ["Check all belts, seat upholstery, door trim and weather seals"],
    "interior-front": [
      "Confirm the center touchscreen responds without dead spots or ghost touches",
      "Check temperature and airflow at the front and rear vents",
      "Verify there are no steering or suspension warnings"
    ],
    "trunk-frunk": [
      "Open the tailgate, check alignment and supports, then close it and confirm it latches without force",
      "Cycle the powered tonneau end-to-end with the bed clear; check for binding or uneven travel (if equipped)"
    ],
    charging: ["Verify charging starts and the port and touchscreen report it correctly (if a compatible charger is available)"]
  };

  window.deliveryQuickCheck = function resolveQuickCheck(vehicle,items){
    const result=new Map(), config={y:modelY,m3:model3,ct:cybertruck}[vehicle];
    for(const [sectionId,references] of Object.entries(config)){
      for(const ref of references){
        const [name,label,group]=Array.isArray(ref)?ref:[ref,ref,null];
        const matches=items.filter(item=>item.sectionId===sectionId&&item.name===name&&(!group||item.groupTitle===group));
        if(matches.length!==1 || result.has(matches[0].id)) throw new Error(`Invalid Quick Check reference for ${vehicle}: ${sectionId} / ${name}`);
        result.set(matches[0].id,label);
      }
    }
    return result;
  };
})();

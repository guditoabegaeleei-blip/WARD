// FULL 17 WARDS (sample structure)
const wards = [
  {id:11, wardName:"Orthopaedic", block:"E", ext:"7711", beds:28, occupied:24, patients:[]},
  {id:12, wardName:"Cardiology", block:"A", ext:"7712", beds:20, occupied:18, patients:[]},
  {id:13, wardName:"Geriatric", block:"B", ext:"7713", beds:32, occupied:30, patients:[]},
  {id:14, wardName:"Respiratory", block:"C", ext:"7714", beds:16, occupied:12, patients:[]},
  {id:15, wardName:"Neurology", block:"D", ext:"7715", beds:22, occupied:19, patients:[]},
  {id:16, wardName:"General Medical", block:"E", ext:"7716", beds:30, occupied:27, patients:[]},

  // extra wards to complete 17
  {id:17, wardName:"Oncology", block:"A", ext:"7717", beds:15, occupied:10, patients:[]},
  {id:18, wardName:"Pediatrics", block:"B", ext:"7718", beds:14, occupied:8, patients:[]},
  {id:19, wardName:"ICU", block:"C", ext:"7719", beds:10, occupied:9, patients:[]},
  {id:20, wardName:"Surgery", block:"D", ext:"7720", beds:18, occupied:14, patients:[]},
  {id:21, wardName:"Maternity", block:"E", ext:"7721", beds:12, occupied:7, patients:[]},
  {id:22, wardName:"Psychiatry", block:"A", ext:"7722", beds:16, occupied:11, patients:[]},
  {id:23, wardName:"Dialysis", block:"B", ext:"7723", beds:10, occupied:6, patients:[]},
  {id:24, wardName:"Trauma", block:"C", ext:"7724", beds:20, occupied:15, patients:[]},
  {id:25, wardName:"Rehab", block:"D", ext:"7725", beds:12, occupied:9, patients:[]},
  {id:26, wardName:"Isolation", block:"E", ext:"7726", beds:15, occupied:5, patients:[]},
  {id:27, wardName:"Emergency", block:"A", ext:"7727", beds:10, occupied:8, patients:[]}
];

const container = document.getElementById("wardsContainer");
const wardSelect = document.getElementById("wardSelect");

// populate dropdown
wards.forEach(w=>{
  let opt=document.createElement("option");
  opt.value=w.id;
  opt.text=`Ward ${w.id} - ${w.wardName}`;
  wardSelect.appendChild(opt);
});

function render(){
  container.innerHTML="";

  let totalBeds=0, occupied=0;

  wards.forEach(w=>{
    totalBeds+=w.beds;
    occupied+=w.occupied;

    let percent=(w.occupied/w.beds)*100;

    let div=document.createElement("div");
    div.className="ward";

    div.innerHTML=`
      <div class="ward-header">
        Ward ${w.id} - ${w.wardName}
      </div>

      <div class="ward-body">
        <p>Block: ${w.block}</p>
        <p>Extn: ${w.ext}</p>

        <p>Bed Occupancy: ${w.occupied}/${w.beds}</p>

        <div class="progress">
          <div class="progress-bar ${color(percent)}" style="width:${percent}%"></div>
        </div>

        <p>Vacant: ${w.beds-w.occupied}</p>

        <div class="patient-list">
          <b>Patients:</b><br>
          ${w.patients.join("<br>")}
        </div>
      </div>
    `;

    container.appendChild(div);
  });

  document.getElementById("totalWards").innerText = wards.length;
  document.getElementById("totalBeds").innerText = totalBeds;
  document.getElementById("occupiedBeds").innerText = occupied;
  document.getElementById("vacantBeds").innerText = totalBeds - occupied;
}

function color(p){
  if(p<50) return "low";
  if(p<80) return "medium";
  return "high";
}

// ASSIGN PATIENT
function assignPatient(){
  let name=document.getElementById("patientName").value;
  let wardId=parseInt(wardSelect.value);

  let ward=wards.find(w=>w.id===wardId);

  if(!name) return alert("Enter patient name");

  if(ward.occupied>=ward.beds){
    alert("No available beds!");
    return;
  }

  ward.patients.push(name);
  ward.occupied++;

  render();
}

// INIT
render();
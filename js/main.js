function getClients() {
    return JSON.parse(localStorage.getItem("clients")) || [];
}
function saveClients(c){ localStorage.setItem("clients", JSON.stringify(c)); }

// VALIDATED ADD CLIENT
if (document.getElementById("clientForm")) {
    document.getElementById("clientForm").addEventListener("submit", function (e) {
        e.preventDefault();

        let errors = [];

        const nameVal = document.getElementById("name").value.trim();
        const emailVal = document.getElementById("email").value.trim();
        const phoneVal = document.getElementById("phone").value.trim();
        const goalVal = document.getElementById("goal").value.trim();
        const startDateVal = document.getElementById("startDate").value;

        if (nameVal.length < 2) errors.push("Name must be at least 2 characters.");
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(emailVal)) errors.push("Invalid email format.");
        if (!/^[0-9]{8,15}$/.test(phoneVal)) errors.push("Phone must be 8–15 digits.");
        if (goalVal.length < 3) errors.push("Goal must be at least 3 characters.");
        if (!startDateVal) errors.push("Start date is required.");

        if (errors.length > 0) {
            alert("Please fix these errors:\n\n" + errors.join("\n"));
            return;
        }

        const clients = getClients();

        const newClient = {
            id: Date.now(),
            name: nameVal,
            email: emailVal,
            phone: phoneVal,
            goal: goalVal,
            startDate: startDateVal
        };

        clients.push(newClient);
        saveClients(clients);

        alert("Client added successfully!");
        window.location.href = "clients.html";
    });
}

function loadClientList(){
    const t=document.getElementById("clientList");
    if(!t)return;
    const c=getClients();
    t.innerHTML="";
    c.forEach(x=>{
        const r=document.createElement("tr");
        r.innerHTML=`<td>${x.name}</td>
                     <td>${x.email}</td>
                     <td>${x.goal}</td>
                     <td>
                        <button onclick="viewClient(${x.id})">View</button>
                        <button onclick="editClient(${x.id})">Edit</button>
                        <button onclick="deleteClient(${x.id})">Delete</button>
                     </td>`;
        t.appendChild(r);
    });
}
loadClientList();

if(document.getElementById("search")){
    search.addEventListener("input",()=>{
        const term=search.value.toLowerCase();
        const c=getClients().filter(x=>x.name.toLowerCase().includes(term));
        const t=document.getElementById("clientList");
        t.innerHTML="";
        c.forEach(x=>{
            const r=document.createElement("tr");
            r.innerHTML=`<td>${x.name}</td>
                         <td>${x.email}</td>
                         <td>${x.goal}</td>
                         <td>
                            <button onclick="viewClient(${x.id})">View</button>
                            <button onclick="editClient(${x.id})">Edit</button>
                            <button onclick="deleteClient(${x.id})">Delete</button>
                         </td>`;
            t.appendChild(r);
        });
    });
}

function viewClient(id){
    localStorage.setItem("currentClient",id);
    location.href="client-view.html";
}

function editClient(id){
    const c=getClients();
    const x=c.find(v=>v.id===id);
    const n=prompt("New name:",x.name); if(!n)return;
    const e=prompt("New email:",x.email);
    const g=prompt("New goal:",x.goal);
    x.name=n; x.email=e; x.goal=g;
    saveClients(c);
    loadClientList();
    alert("Updated!");
}

function deleteClient(id){
    if(!confirm("Delete this client?"))return;
    let c=getClients();
    c=c.filter(v=>v.id!==id);
    saveClients(c);
    loadClientList();
}

if(document.getElementById("clientInfo")){
    const id=Number(localStorage.getItem("currentClient"));
    const c=getClients().find(v=>v.id===id);
    if(c){
        clientInfo.innerHTML=`<p><strong>Name:</strong> ${c.name}</p>
                              <p><strong>Email:</strong> ${c.email}</p>
                              <p><strong>Phone:</strong> ${c.phone}</p>
                              <p><strong>Goal:</strong> ${c.goal}</p>
                              <p><strong>Start Date:</strong> ${c.startDate}</p>`;
    }
    loadExercises();
}

async function loadExercises(){
    const ul=document.getElementById("exerciseList");
    if(!ul)return;
    const r=await fetch("https://wger.de/api/v2/exercise/?language=2&limit=5");
    const d=await r.json();
    d.results.forEach(x=>{
        const li=document.createElement("li");
        li.textContent=x.name;
        ul.appendChild(li);
    });
}

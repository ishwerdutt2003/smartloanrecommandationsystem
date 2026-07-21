function loadApplications() {
  let table = document.getElementById("appTable");
  
  // Table ka Header (Jisme 'Admin Reply' add kiya gaya hai)
  table.innerHTML = `
    <tr>
      <th>Application ID</th>
      <th>Name</th>
      <th>Email</th>
      <th>Query</th>
      <th>Type</th>
      <th>Department</th>
      <th>Status</th>
      <th>Admin Reply</th> <!-- NEW COLUMN -->
      <th>Action</th>
    </tr>
  `;

  // LocalStorage se saara data nikalna
  for (let i = 0; i < localStorage.length; i++) {
    let id = localStorage.key(i);
    
    // Sirf application ID wale data ko read karenge (baaki data skip karenge)
    let data = localStorage.getItem(id);
    
    try {
      let app = JSON.parse(data);
      
      // Check agar ye valid application hai
      if (app.name && app.query) {
        let tr = document.createElement("tr");
        
        tr.innerHTML = `
          <td>${id}</td>
          <td>${app.name}</td>
          <td>${app.email}</td>
          <td>${app.query}</td>
          <td>${app.type}</td>
          <td>${app.department}</td>
          <td><b>${app.status || "Pending"}</b></td>
          
          <!-- 🔥 TEXTAREA FOR ADMIN REPLY -->
          <td>
            <textarea id="reply_${id}" placeholder="Enter bank details or reply..." rows="3" cols="25">${app.adminMessage || ""}</textarea>
          </td>
          
          <!-- 🔥 APPROVE & REJECT BUTTONS -->
          <td>
            <button style="background:green; color:white; padding:5px; cursor:pointer;" onclick="updateStatus('${id}', 'Approved')">Approve</button>
            <br><br>
            <button style="background:red; color:white; padding:5px; cursor:pointer;" onclick="updateStatus('${id}', 'Rejected')">Reject</button>
          </td>
        `;
        table.appendChild(tr);
      }
    } catch (e) {
      // JSON parse error ignore karein
    }
  }
}

// 🔥 UPDATE STATUS AND SAVE REPLY
function updateStatus(id, newStatus) {
  // Textbox se admin ka likha hua message uthana
  let adminReply = document.getElementById("reply_" + id).value;

  let data = localStorage.getItem(id);
  if (data) {
    let app = JSON.parse(data);
    
    app.status = newStatus; // Status update karein (Approved/Rejected)
    app.adminMessage = adminReply; // Admin ka message save karein
    
    // Wapas LocalStorage me update kar dein
    localStorage.setItem(id, JSON.stringify(app));
    
    alert("Application " + id + " has been " + newStatus + "!");
    
    // Table ko refresh karein
    loadApplications(); 
  }
}

// Page load hote hi table populate ho jaye
window.onload = loadApplications;

document.addEventListener("DOMContentLoaded", async function(){

  const token = localStorage.getItem("token");

  if(!token){
    window.location.href = "/login.html";
    return;
  }

  try{

    const res = await fetch("/api/bookings",{
      headers:{
        "Authorization": "Bearer " + token
      }
    });

    if(!res.ok){
      window.location.href = "/login.html";
      return;
    }

    const data = await res.json();

    const tableBody = document.getElementById("bookingTable");

    tableBody.innerHTML = "";

    data.forEach(booking => {

      const row = `
        <tr>
          <td>${booking.name}</td>
          <td>${booking.phone || "-"}</td>
          <td>${booking.email || "-"}</td>
          <td>${booking.car || "-"}</td>
          <td>${booking.service}</td>
          <td>${booking.date}</td>
          <td>${booking.time || "-"}</td>
          <td>${booking.message || "-"}</td>
          <td>${booking.status}</td>
          <td>
            <button onclick="updateStatus(${booking.id}, 'approved')">Approve</button>
            <button onclick="updateStatus(${booking.id}, 'rejected')">Reject</button>
          </td>
        </tr>
      `;

      tableBody.innerHTML += row;

    });

  }catch(err){
    console.log("Error:", err);
  }

});

async function updateStatus(id, status){

  const token = localStorage.getItem("token");

  await fetch("/api/bookings/" + id,{
    method:"PUT",
    headers:{
      "Content-Type":"application/json",
      "Authorization":"Bearer " + token
    },
    body: JSON.stringify({ status })
  });

  location.reload();

}
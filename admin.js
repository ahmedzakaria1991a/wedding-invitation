import{db as t}from"./firebase.js";import{collection as e,onSnapshot as n,deleteDoc as o,doc as s}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";let table=document.getElementById("guestsTable"),firstLoad=!0,notifySound=new Audio("https://assets.mixkit.co/active_storage/sfx/2354/2354-preview.mp3");function playSound(){notifySound.currentTime=0,notifySound.play().catch(()=>{console.log("Sound blocked by browser autoplay policy")})}n(e(t,"guests"),t=>{table.innerHTML="";let e=0,n=0,o=0;t.forEach(t=>{let s=t.data(),a=t.id;"attending"===s.status?(e++,o+=Number(s.guests)):n++,table.innerHTML+=`
      <tr>
        <td>${s.name}</td>
        <td>${s.phone}</td>
        <td>${s.guests}</td>
        <td class="${"attending"===s.status?"attending":"declined"}">
          ${"attending"===s.status?"حاضر":"معتذر"}
        </td>
        <td>
          ${s.createdAt?.seconds?new Date(1e3*s.createdAt.seconds).toLocaleDateString():"—"}
        </td>
        <td>
          <button class="delete-btn" onclick="deleteGuest('${a}')">
            حذف
          </button>
        </td>
      </tr>
    `}),document.getElementById("attendingCount").innerText=e,document.getElementById("declinedCount").innerText=n,document.getElementById("totalGuests").innerText=o,firstLoad||playSound(),firstLoad=!1}),window.deleteGuest=async function(e){await o(s(t,"guests",e))},"true"!==localStorage.getItem("admin")&&(window.location.href="login.html"),window.logout=function(){localStorage.removeItem("admin"),window.location.href="login.html"};
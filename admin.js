import { db } from './firebase.js';

import {
  collection,
  getDocs,
  deleteDoc,
  doc
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const table =
  document.getElementById('guestsTable');

async function renderGuests(){

  table.innerHTML = '';

  let attendingCount = 0;
  let declinedCount = 0;
  let totalGuests = 0;

  const querySnapshot =
    await getDocs(collection(db, "guests"));

  querySnapshot.forEach((documentData) => {

    const guest = documentData.data();

    const id = documentData.id;

    if(guest.status === 'attending'){

      attendingCount++;

      totalGuests += Number(guest.guests);

    }else{

      declinedCount++;
    }

    const row = `
      <tr>

        <td>${guest.name}</td>

        <td>${guest.phone}</td>

        <td>${guest.guests}</td>

        <td class="${
          guest.status === 'attending'
            ? 'attending'
            : 'declined'
        }">

          ${
            guest.status === 'attending'
              ? 'حاضر'
              : 'معتذر'
          }

        </td>

<td>
  ${
    guest.createdAt?.seconds
      ? new Date(guest.createdAt.seconds * 1000).toLocaleDateString()
      : "—"
  }
</td>
        <td>

          <button
            class="delete-btn"
            onclick="deleteGuest('${id}')"
          >
            حذف
          </button>

        </td>

      </tr>
    `;

    table.innerHTML += row;
  });

  document.getElementById('attendingCount')
    .innerText = attendingCount;

  document.getElementById('declinedCount')
    .innerText = declinedCount;

  document.getElementById('totalGuests')
    .innerText = totalGuests;
}

window.deleteGuest = async function(id){

  await deleteDoc(doc(db, "guests", id));

  renderGuests();
}

renderGuests();
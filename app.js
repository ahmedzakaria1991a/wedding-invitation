import { db } from './firebase.js';

import {
  collection,
  addDoc
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

window.submitResponse = async function(status){

  const name =
    document.getElementById('name').value;

  const phone =
    document.getElementById('phone').value;

  const guests =
    document.getElementById('guests').value;

  if(!name || !phone || !guests){

    alert('من فضلك أكمل البيانات');

    return;
  }

  try{

    await addDoc(
      collection(db, "guests"),
      {
        name,
        phone,
        guests,
        status,
        createdAt: new Date()
      }
    );

    document.getElementById('message').innerText =
      status === 'attending'
        ? 'تم تأكيد حضورك ❤️'
        : 'تم تسجيل اعتذارك';

    document.getElementById('rsvpForm').reset();

  }catch(error){

    console.error(error);

    alert('حدث خطأ');
  }
}
     import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
     import { getDatabase, ref, push, onValue, remove, set} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-database.js";
     const appseting ={
    databaseURL:"https://new-crud-6740e-default-rtdb.firebaseio.com/"
};


const app=initializeApp(appseting);
const database=getDatabase(app);
const userListInDB=ref(database, "user");


const idEl=document.querySelector("#id");
const nameEl=document.querySelector("#name");
const ageEl=document.querySelector("#age");
const cityEl=document.querySelector("#city");
const one=document.querySelector("#one");
const tblBodyEl=document.querySelector("#tblBody");

one.addEventListener("submit",function  (e) {
    e.preventDefault();
     if(!nameEl.value.trim() || !ageEl.value.trim() || !cityEl.value.trim() ){
    alert("please fill all the details");
    return;
    }


    if(idEl.value){
        // updata record
        set(ref(database, "user/"+ idEl.value),{
        name:nameEl.value.trim(),
        age:ageEl.value.trim(),
        city:cityEl.value.trim()
    });
    clearElements();
    return;
}
   
    // insert
    const newUser ={
       

    };
    push(userListInDB, newUser);
    clearElements();
});
function clearElements(){
    nameEl.value ="";
    ageEl.value ="";
    cityEl.value ="";
    idEl.value ="";

}

onValue(userListInDB, function (snapshot) {
    if (snapshot.exists()){
        let userArray= Object.entries(snapshot.val());
        // console.log(userArray);
        tblBodyEl.innerHTML =""
        for(let i=0; i<userArray.length;i++){
            let currentUser = userArray[i];
         // console.log(currentUser);
            let currentUserID =currentUser[0];
            let currentUserValue =currentUser[1];


            tblBodyEl.innerHTML +=`
            <tr>
            <td>${i +1}</td>
            <td>${currentUserValue.name}</td>
            <td>${currentUserValue.age}</td>
            <td>${currentUserValue.city}</td>
            <td>
                <button class="btn-edit" data-id=${currentUserID}>
                <ion-icon name="create-outline"></ion-icon>
                <button>
                </td>
            <td>
                <button class="btn-delete" data-id=${currentUserID}>
                <ion-icon name="trash-outline"></ion-icon>
                </button>
                </td>

            </tr>
       `;

        }

    }
    else{
        tblBodyEl.innerHTML="<tr><td colspan='6'>No Record found</td></tr>"
    }


    




});

document.addEventListener("click", function (e){


    if(e.target.classList.contains("btn-edit")) {
    const id = e.target.dataset.id;
    const tdElements = e.target.closest("tr").children;
    idEl.value =id;
    nameEl.value = tdElements[1].textContent;
    ageEl.value = tdElements[2].textContent;
    cityEl.value = tdElements[3].textContent;

    }
    else if(e.target.classList.contains("btn-delete")){
        if (confirm("Are You Sure to delete")){
            const id = e.target.dataset.id;
            let data=ref(database, `user/${id}`);
            remove(data);

        }

    }

});






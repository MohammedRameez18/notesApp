const modalBtn = document.querySelector('.modal-btn');
const modal = document.querySelector(".modal");
const close = document.querySelector('.close');
const addNote = document.querySelector('.addNote');
const noteTitle = document.querySelector('.note_title');
const noteDesc = document.querySelector('.note_desc');
const notesContent = document.querySelector('.notes-content');
const totalNotes = document.querySelector('.total-notes');

// local storage 
let notes = localStorage.getItem('mynotes');

if(notes == null){
    notes = []; //create empty array if notes is empty
}else{
    notes = JSON.parse(notes);
}

modalBtn.addEventListener("click", (e)=>{
    let el = e.target;

    let btn = el.closest('.modal-btn');
    console.log(btn);
    
    btn.classList.add('active');

    //add active class on modal
    modal.classList.add("active");
})

close.addEventListener("click", (e)=>{

    //get modal 
    let element = e.target.closest('.modal');
    element.classList.remove('active');

    // /remoce acive class from button
    if(modalBtn.classList.contains('active')){
        modalBtn.classList.remove('active');
    }

})

//add note
addNote.addEventListener("click", ()=>{

    //grab the input value
    let title = noteTitle.value.trim();
    let desc = noteDesc.value.trim();


    //if valid title and esc
    if(title && desc){
        addNoteToStorge(title, desc);

        // /clear input field 
        noteTitle.value = "";
        noteDesc.value = "";


        //close the modal
        if(modal.classList.contains('active')){
            modal.classList.remove('active');
        }

        //remove active class from button
        if(modalBtn.classList.contains('active')){
            modalBtn.classList.remove('active');
        }
    }
    
    loadNotes(); //reload notes
})

//add note to storage
function addNoteToStorge(title, desc){

    //create object
    let notesObj ={
        title: title,
        desc: desc,
    }

    //push the object to notes
    notes.push(notesObj);
    localStorage.setItem('mynotes', JSON.stringify(notes));
}


//load notes from storage
function loadNotes(){

    //clear exiting notes
    notesContent.innerHTML = "";

    let template = "";

    if(notes.length == 0){

        //set total notes to 0
        totalNotes.textContent = 0;

        //show a message when ther is no notes
        notesContent.innerHTML = "<p class='no-notes'>No Notes Availiable. Please add some notes</p>";
        return;
    }else{
        totalNotes.textContent = notes.length;
    }

    // /creating card  for each notes
    notes.forEach((note, index)=>{
        template += `
            <div class="card">
                <span class="delete" onclick="deleteNotesFromStorage(${index})"><i class="fa-solid fa-trash"></i></span>

                <div class="card-text">
                    <h3>${note.title}</h3>
                    <p>${note.desc}</p>
                </div>
            </div>
        `;
    })

    //add card  to notes content container
    notesContent.innerHTML = template;
}


//deleet notes
function deleteNotesFromStorage(index){

    //removet th note at the spefied at index
    notes.splice(index, 1);

    //update the notes
    localStorage.setItem("mynotes", JSON.stringify(notes));

    //reload notes
    loadNotes();
}

loadNotes();
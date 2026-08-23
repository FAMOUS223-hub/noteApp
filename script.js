const titleInput = document.querySelector('.titleInput');
const inputField = document.querySelector('.myInput');
const addNote = document.querySelector('.addNote');
const counter = document.querySelector('.numberOfNote');
const notes =document.querySelector('.notContainer');
const notification = document.querySelector('.warn');

function createNote(){
    
const inputData = inputField.value.trim();
    const titleData = titleInput.value.trim();

    if (inputData !== ''){
        const article = document.createElement('article');
        article.classList.add('note')

            const noteHeader = document.createElement('div')
            noteHeader.classList.add('noteHeader')

                const title = document.createElement('h1')
                title.classList.add('title')

                const button = document.createElement('button');
                    button.classList.add('deleteNote')
                    const bin = document.createElement('img')
                        bin.src = 'img/bin.svg'

                        button.addEventListener('click', () =>{
                            notes.removeChild(article)
                            counter.textContent = document.querySelectorAll('.note').length;
                        })
                        const message = document.createElement('p')
                            message.classList.add('notePAragraph')
                        message.textContent = inputData;

                         counter.textContent = document.querySelectorAll('.note').length+1;
                     button.appendChild(bin)
                 noteHeader.appendChild(title)
            noteHeader.appendChild(button)

        title.textContent = titleData || 'Untitled note';

        article.appendChild(noteHeader)
        article.appendChild(message)
    
        notes.appendChild(article)
    
        inputField.value = '';
        titleInput.value = '';

    } else{
        notification.style.display = 'block'
        setTimeout(()=>{
            notification.style.display = 'none'
        }, 3000)

    }
}

addNote.addEventListener('click', createNote);
inputField.addEventListener('keypress', (event)=>{
    if(event.key === 'Enter'){
        createNote()
    }
})
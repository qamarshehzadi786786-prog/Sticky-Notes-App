// // js element create or add element to html..........
// let box=document.getElementById("box")
// let fruits=document.getElementById("fruits")
// let books=document.getElementById("books")
// let cart=document.getElementById("cart")
// let msg=document.getElementById("msg")


let container=document.getElementById("container")
let input=document.getElementById("input")
let button=document.getElementById("button")
let notes=document.getElementById("notes")

// // createElement()

// let heading=document.createElement("h1");
// heading.innerText="Hello Qamar";
// document.body.appendChild(heading)

// // appendChild()
// let box1=document.createElement("h3");
// box1.innerText="Alia";
// box.appendChild(box1)

// // append()
// let apple=document.createElement("h6")
// apple.innerText="Apple";
// document.body.append(apple)

// // prepend()
// let python=document.createElement("p")
// python.innerText="pyhton";
// books.prepend(python)

// before
// let bread=document.createElement("h5");
// bread.innerText="bread";
// cart.before(bread)

// // After
// let bread=document.createElement("h5");
// bread.innerText="bread";
// cart.after(bread)

// // remove()
// msg.remove()




// Project

button.onclick = () => {


    if (input.value == "") {
        alert("Please write a note!");
        return;
    }

   
    let note = document.createElement("p");
    note.innerText = input.value;

    
    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.className = "delete";

    
    delBtn.onclick = () => {
        note.remove();
    };

    note.appendChild(delBtn);

   
    notes.appendChild(note);

  
    input.value = "";
};

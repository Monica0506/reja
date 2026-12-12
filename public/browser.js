



console.log("FrontEnd JS ishga tushdi")

function itemTemplate(item){return ` <li style="
        background:#d6edf0;
        padding:12px 15px;
        display:flex;
        justify-content:space-between;
        align-items:center;
        border-radius:2px;
    ">
        <span class="item-text" style="
            color:#333;
            font-size:16px;
        ">
        ${ item.reja}
        </span>

        <div style="
            display:flex;
            gap:5px;
        ">
            <button type="button" class="edit-me"  data-id="${item._id}" style="
                border:none;
                background:#777;
                color:white;
                padding:6px 10px;
                font-size:12px;
                border-radius:2px;
                cursor:pointer;
            ">
                O'zgartirish
            </button>

            <button  type="button" class="delete-me" data-id="${item._id}" style="
                border:none;
                background:#e74c3c;
                color:white;
                padding:6px 10px;
                font-size:12px;
                border-radius:2px;
                cursor:pointer;
            ">
                O'chirish
            </button>
        </div>
    </li>`;}

let  createfield=document.getElementById("create-field")

document.getElementById("create-form").addEventListener("submit", function (e){
    e.preventDefault();


    axios.post("/create-item", {reja: createfield.value}).then((response) =>{
        document.getElementById("item-list").insertAdjacentHTML("beforeend", itemTemplate(response.data))
        createfield.value=""
        createfield.focus()
     })
    .catch((err)=>{
        console.log(" try again")
    })
})
document.addEventListener("click", function(e){
    console.log(e.target)
    //delete
    if(e.target.classList.contains("delete-me")){
      if(confirm("Aniq ochirmoqchimisz?")){
        axios.post("/delete-item", {id:e.target.getAttribute("data-id")})
        .then((response)=>{
            console.log(response.data);
            e.target.parentElement.parentElement.remove()
        })
        .catch((err)=>{
            console.log("pls try again")
        })
      }
    }

    //edit
    if(e.target.classList.contains("edit-me")){
      const userInput=  prompt("ozgartirish kiriting", e.target.parentElement.parentElement.querySelector(".item-text").innerHTML)
      if(userInput){
        axios.post("/edit-item", {id:e.target.getAttribute("data-id"), new_input:userInput,})
        
        .then(response=>{
             console.log(response.data)
             e.target.parentElement.parentElement.querySelector(".item-text").innerHTML=userInput
        })
        .catch(err=>{
        console.log("pls try again")
        })
      }
    }
})

document.getElementById("delete-all-btn").addEventListener("click", function(){
     
    axios.post("/delete-all", {delete_all:true}).then(response=>{
        alert(response.data.state)
       document.location.reload()
    })
})
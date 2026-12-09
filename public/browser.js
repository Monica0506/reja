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
            <button data-id="${item._id}" style="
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

            <button  data-id="${item._id}" style="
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
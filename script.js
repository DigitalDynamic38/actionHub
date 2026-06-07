let currentUser="";
let currentCategory="";

const defaultCategories=[
"💼 Work",
"🎮 Recreation",
"👨‍👩‍👧 Family",
"🤝 Friends",
"🎉 Parties"
];

setTimeout(()=>{

    document.getElementById("splash").classList.add("hide");
    
    setTimeout(()=>{
    
    document.getElementById("splash").classList.add("hidden");
    
    const user=localStorage.getItem("currentUser");
    
    if(user){
        currentUser=user;
        showHome();
    }else{
        document.getElementById("login").classList.remove("hidden");
    }
    
    },600);
    
    },3500);
function login(){

const name=document.getElementById("username").value.trim();
if(!name) return;
localStorage.setItem(
"currentUser",
name
);
currentUser=name;
showHome();
}

function showHome(){
    document.getElementById("login").classList.add("hidden");
    document.getElementById("home").classList.remove("hidden");
    document.getElementById("welcome").innerText=`Hello, ${currentUser} 👋`;
    renderCategories();
}

function getCategories(){
    return JSON.parse(localStorage.getItem(`${currentUser}_categories`)) || defaultCategories;
}

function renderCategories(){
    const container=document.getElementById("categories");
    container.innerHTML="";
    getCategories().forEach(cat=>{
    const div=document.createElement("div");
    div.className="category";
    div.innerText=cat;
    div.onclick=()=>{
        currentCategory=cat;
        openCategory();
    };
    container.appendChild(div);
    });
}
function addCategory(){
    document
        .getElementById("categoryModal")
        .classList
        .remove("hidden");

    document
        .getElementById("categoryName")
        .focus();
}
function closeModal(){
    document
        .getElementById("categoryModal")
        .classList
        .add("hidden");

    document
        .getElementById("categoryName")
        .value="";
}

function saveCategory(){

    const name =
    document
        .getElementById("categoryName")
        .value
        .trim();

    if(!name) return;

    const cats = getCategories();

    cats.push(name);

    localStorage.setItem(
        `${currentUser}_categories`,
        JSON.stringify(cats)
    );

    renderCategories();

    closeModal();
}

function openCategory(){
    document.getElementById("home").classList.add("hidden");
    document.getElementById("categoryPage").classList.remove("hidden");
    document.getElementById("categoryTitle").innerText=currentCategory;
    renderTasks();
}

function goHome(){
    document.getElementById("categoryPage").classList.add("hidden");
    document.getElementById("home").classList.remove("hidden");
}
function resetApp(){

    if(!confirm("Delete all categories and tasks?")) return;

    localStorage.clear();
    location.reload();

}
function getTasks(){

return JSON.parse(
localStorage.getItem(
`${currentUser}_${currentCategory}`
)
) || [];

}

function addTask(){

const input=
document
.getElementById("taskInput");

const text=
input.value.trim();

if(!text) return;

const tasks=getTasks();

tasks.push(text);

localStorage.setItem(
`${currentUser}_${currentCategory}`,
JSON.stringify(tasks)
);

input.value="";

renderTasks();

}

function renderTasks(){

const list=
document
.getElementById("taskList");

list.innerHTML="";

const tasks=getTasks();

tasks.forEach((task,index)=>{

const div=
document.createElement("div");

div.className="task";

div.innerHTML=
`
<span>${task}</span>
<span
class="delete"
onclick="deleteTask(${index})">
🗑️
</span>
`;

list.appendChild(div);

});

}

function deleteTask(index){

const tasks=getTasks();

tasks.splice(index,1);

localStorage.setItem(
`${currentUser}_${currentCategory}`,
JSON.stringify(tasks)
);

renderTasks();

}

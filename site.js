const buttons=
document.querySelectorAll(".dropdown-btn");
buttons.forEach(btn => {
    btn.addEventListener("click",()=>{

        const dropdown=
        btn.nextElementSibling;
        const arrow=
        btn.querySelector(".arrow");
        document.querySelectorAll(".dropdown").forEach(menu =>{
            if(menu !==dropdown){
            menu.classList.remove("show");
        }
    });
    document.querySelectorAll(".arrow").forEach(arr =>{
        if(arr !==arrow){
            arr.classList.remove("rotate");}
    });
    dropdown.classList.toggle("show");
    arrow.classList.toggle("rotate");
});
});


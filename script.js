function showSection(sectionId){

    let sections=document.querySelectorAll("section");
    sections.forEach(section=>{
        section.style.display="none";
    });

    document.getElementById(sectionId).style.display="block";

    let links=document.querySelectorAll("nav a");
    links.forEach(link=>{
        link.classList.remove("active");
    });

    event.target.classList.add("active");
}
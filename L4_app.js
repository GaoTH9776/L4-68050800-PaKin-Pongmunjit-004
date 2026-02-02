const smallImgs = document.querySelectorAll(".gallery img");
const fullImg = document.querySelector(".full-image"); 
const modal = document.querySelector(".modal"); 

smallImgs.forEach(img => {
    img.addEventListener("click", () => {
        // ใช้ img.src แทนเพื่อให้รองรับชื่อไฟล์ทุกแบบ
        fullImg.src = img.src; 
        modal.classList.add("open");
    });
});
modal.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal")) {
        modal.classList.remove("open");
    }
});
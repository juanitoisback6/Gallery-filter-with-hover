const btnso = document.querySelectorAll(".btn");
  

const content = document.querySelectorAll(".image-card");


btnso.forEach((btns) =>{

btns.addEventListener("click", () =>{

          btnso.forEach((b) => b.classList.remove("active"));
 
        btns.classList.add("active");

          let buttons = btns.dataset.filter;

          if (buttons=== "all"){


                 content.forEach((cont)=>{

                    cont.classList.remove("hide");
                    
                 })

          }
          else if (buttons=== "nature") {

                    

                    content.forEach((cont)=>{

                    if(cont.dataset.category === "nature"){
                            
                            cont.classList.remove("hide");  
                                 
                    } else {  
                              cont.classList.add("hide");
                    }
               })   
          } else {
                    content.forEach((cont)=>{
                    if(cont.dataset.category === "city"){
                            cont.classList.remove("hide");
                              

                    } else {
                              cont.classList.add("hide");
                    }
               })  
          }
 console.log(btns.dataset.filter)
})

})























// console.log(btns);
 
// const card = document.querySelector(".image-card");
 
// btns[0].addEventListener("click", (e) => {

//           console.log(e.target.dataset.filter)

//           if (e.target.dataset.filter === "all"){
//                      card.classList.remove("hide");
//           }

//           console.log("1");
// })
// btns[1].addEventListener("click", (e) => {


//           if (e.target.dataset.filter === "nature"){
                     
                    

//           }

//           console.log(e.target.dataset.filter)
//           console.log("2");
// })
// btns[2].addEventListener("click", (e) => {

//           if (e.target.dataset.filter === "city"){
//                      card.classList.remove("hide");
//           }

// console.log(e.target.dataset.filter)
//           console.log("3");
// })


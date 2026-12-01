

const getAllProducts = async () =>{
    try{
        const response = await fetch("https://fakestoreapi.com/products/?limit=6");
        // console.log("Here is the response:>>>>", response);
        // console.log("Here is the response body:>>>>", response.body);
        
        
        if(!response.ok){
          throw new Error("Echec de recuperation des produits");
        }
        const result = await response.json();
        return result;
        
      }catch (error) {
        return error.message;
      }
}


const updateProduct = async( id, title, price, image )=>{
  try {
        const product = { title: title, price: price, image: image }
        
        const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(product)
        });

        if(!response.ok){
          throw new Error("Echec lors de la modification du produit");
          
        }

        const result = await response.json();
        return result;
  } catch (error) {
        return error.message;
  }
  
}
 



const deleteProduct = async(id)=>{
  try {
        
        const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
          method: 'DELETE'
        });

        if(!response.ok){
          throw new Error("Echec lors de la modification du produit");
          
        }

        const result = await response.json();
        return result;

       
  } catch (error) {
        return error.message;
  }
  
}
 



const addProduct = async( title, price, image )=>{

  console.log("Here is the retrieved values:>>>>>> title: ", title, "", "<<< Price: ", price, "", "<<< Image: ", image);
  try {

       const product = { title: title, price: price, image: image };

       console.log("Before Stringify: ", product)
       console.log("+++++Here is JSON Stringify:  ", JSON.stringify(product))
        const response = await fetch("https://fakestoreapi.com/products", {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(product)
        });

        if(!response.ok){
          throw new Error("Echec lors de l'ajout du produit");
          
        }

        const result = await response.json();
        return result;
  } catch (error) {
        return error.message;
  }
  
}
 



document.addEventListener('DOMContentLoaded', async () => {

  const allProducts = await getAllProducts();
  console.log("Here is the table of products: ===>", allProducts);
  const productsContainer = document.querySelector('#products-container');
  
  const addbtn = document.querySelector('.addProduct');

  allProducts.forEach( product => {
      productsContainer.innerHTML += `
        <div class="card ">
          <div class="card-header">  
            <img src="${product.image}" alt="" class="product-image" />
            </div>
            <div class="main-card">
            <h2>${product.title}</h2>
            <p class="price">${product.price}</p>
            <div class="productMutations">
              
               <button class="update-button" data-id="${product.id}">
            <img src="./icons/edit_square.png" alt="" class="product-image1" />
            </button>
            
            <button class="delete-button"  data-id="${product.id}">
            <img src="./icons/delete.png" alt="" class="product-image2" />
        
        </button>
            </div>
          </div>
        </div>
        
      ` 
   
  });


  // 1. ÉVÉNEMENT AJOUTER
  if (addbtn) {
    addbtn.addEventListener('click', async () => {
      const title = prompt("Titre du produit :");
      const price = prompt("Prix :");
      const userImage = prompt("URL de l'image :");
      let image;

      if(!userImage){
        image = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAY1BMVEX///8AAABNTU3Nzc3y8vJ3d3e0tLQsLCze3t729vatra38/PxeXl42NjadnZ09PT0cHBwmJibl5eXT09Nra2t/f3+IiIjHx8cQEBCTk5Ps7OwICAikpKQhISG/v79FRUVVVVUsvyw0AAADKklEQVR4nO2b6ZqqMAxAqSA7ooCoIMv7P+UMu1BZAunAvV/OXy0c2lLStJUkgiAIgiAIgiAIgiD+UTxfRsf3NimZgZswdBI3MNcrXfGFGq7rtIy7OKWCu7HCyRHrxJgLtrLOop0YO1tAqUv3QCdk3PbSF5iTURe7mZ6Cjmfe6svDGrCuKFuBPctSIru6/gtSyKgKOWKUCrTqoSFVpT/LMg9hTlJa3uCpA4r4ZZEsEuYkRVV39wFFHmWJAPrKArACcFuo1TgiTOmXahxUASVIaikktRSSWgpJLWVGKjLDe/jeFkEgS8l5HQ3lkC+XWCm1DRxZvH6mhCvVxckFwIBWkJTO+kACIlFSlj2Qsg8gpccDqevazo4o9WZD3vtLBZzUfX+pYZdaP+z/7zV14aTWjlSIUjInNTsfsQwlihRu1okoZeQDp9PMNEy+nE/J71w7D9X+OIs5oj8gFRWZzrP76zV/fNQX6revn98Lp67y5tKTuSxGqtfXp7Imesb1v6JE09zI8VTa3M2Zarv09s2pG0LQI085tHP77k/1cfW7EmuTiiJi9JmXbtyJJbowqWn473aHtpPURD3tJsV/i/aXMied9pF6TTvtIjXddgKldNXWWOycUz5TO796IkZKCdvBOhtG6HNtJ0qqHye4vYCED0xnpJCyw8NxMfmYY4ULnBqp8h1NIAu341J8P47T5rcl9dRKSS+NZaBJ46jUtz4TV0GStaieOinJ02ErGmNS3/txVVfL6ulDCsqI1NiqcvyO/KVOyFIWzko3rhTSqjKmFNpKN6bU4j7zd1IWmhOeFJfAO4CUgejUSimXEJZc7kspwwQChpRRbDcKIQvCPSnlhOnUSFUfJcjH71NK+Tr93iy1LZ7SR+bf+0ppJEVSJEVSJEVSwqQMd+oWcOqNsBsTHDOZOSh1ZLc166I6GhpOowGXOuRGwWpLpXusLZX15tN0/p9rWbH5tJ6+3IS1n1WFs6BtuqI3NCv1nA22AH3Ird+H3CR/zOMEf3DwwllzHOSAR1SkQx7mKbWCTBvumNpMrGUbjj0VRDr+ATFg/pwgCIIgCIIgCIIgiAPxAw7/Nx+4RboLAAAAAElFTkSuQmCC";
      }
      else{
        image = userImage;
      }
      
      if(!title && !price ){
        return;
      }
      const newProduct = await addProduct(title, price, image );
      
      if (newProduct) {
        productsContainer.innerHTML += `
          <div class ="card rounded-t-full	border-top-left-radius: 9999px; border-top-right-radius: 9999px;">
            <div class="card-header">  
              <img src="${newProduct.image}" alt="" class="product-image" />
            </div>
            <div class="main-card">
              <h2>${newProduct.title}</h2>
              <p class="price">${newProduct.price}</p>
              <div class="productMutations">
                <button class="update-button" data-id="${newProduct.id}">
                   <img src="./icons/edit_square.png" alt="" class="product-image1" />
                </button>
                <button class="delete-button" data-id="${newProduct.id}">
                <img src="./icons/delete.png" alt="" class="product-image2" />
                </button>
              </div>
            </div>
          </div>
        `;
      }
    });
  }
// l'ajout ne se fait pas correctement 
  // 2. ÉVÉNEMENTS MODIFIER ET SUPPRIMER
  productsContainer.addEventListener('click', async (event) => {
  const confirmation = confirm("Êtes-vous sûr de vouloir supprimer ?");    
  console.log("return Confirmation ====>", confirmation);
    
    // Bouton Supprimer
    const deleteBtn = event.target.closest('.delete-button');
    if (deleteBtn) {
      if(confirmation == true){
          const id = deleteBtn.dataset.id;
          const result = await deleteProduct(id);
          if (result) {
            deleteBtn.closest('.card').remove();
          }
      }else{
        return;
      }
    }

    

    // Bouton Modifier
    const editBtn = event.target.closest('.update-button');
    if (editBtn) {
      const id = editBtn.dataset.id;
      console.log("Here is the ID: >>>> ", id)
      const card = editBtn.closest('.card');
      
      const title = prompt("Nouveau titre :", card.querySelector('h2').textContent);
      const price = prompt("Nouveau prix :", card.querySelector('.price').textContent);
      const image = prompt("Nouvelle image :", card.querySelector('.product-image').src);

      const result = await updateProduct(id, title, price, image );
      if (result) {
        card.querySelector('h2').textContent = result.title;
        card.querySelector('.price').textContent = result.price;
        card.querySelector('.product-image').src = result.image;
      }
    }

  });



});





   


















// La délégation d'événements consiste à placer un seul écouteur d'événement (addEventListener) sur un élément parent ou ancêtre commun plutôt que sur chaque élément enfant individuel.



// deleteBtn.dataset.id permet de récupérer la valeur écrite dans data-id="...".
//  deleteBtn.closest('.card').remove() cherche la carte (<div class="card">) qui entoure ce bouton précis et la supprime de la page web.






   

  //TODO: construire l'UI ici
  console.log('App prete', app);


// Dans un site ecom on a des produits qui sont recuperes depuis une base de donnes mais la on se concentre dans un 
// qui stocke les produits en questions et le but c'est de faire une requette http recuperer ces produits grace au javascript et ensuite gerer leur affichage 
// La logique a suivre : 
// faire une requete http vers le serveurs 
// recuperer les produits
// verifier la reponse 
// convertir la reponse en json
// gerer les erreurs 
// Afficher les produits
// Ajouter des boutons d'evenements modifier et supprimer un produit
// 

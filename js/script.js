window.addEventListener("DOMContentLoaded", () => {
    const listeCocktail = document.getElementById("Cocktails");
    const searchInput = document.getElementById("search");
  
    function afficherCocktail(tableau) {
      listeCocktail.innerHTML = "";
      tableau.forEach(cock => {
        const card = document.createElement("div");
        card.className = "col-md-4 mb-4 cocktail";
        card.innerHTML = `
          <div class="card shadow h-100">
            <img src="${cock.image}" class="card-img-top" alt="${cock.nom}">
            <div class="card-body">
              <h5 class="card-title">${cock.nom}</h5>
              <p class="card-text"><strong>Ingrédients:</strong> ${cock.ingredients.join(", ")}</p>
              <span class="badge bg-info text-white">${cock.type}</span>
            </div>
          </div>
        `;
        listeCocktail.appendChild(card);
      });
    }
  
    // Initial display
    afficherCocktail(cocktails);
  
    // Filtrage par type
    window.filtrerParType = function(type) {
      const resultat = (type === "tous") ? cocktails : cocktails.filter(c => c.type === type);
      afficherCocktail(resultat);
    };
  
    // Recherche dynamique
    searchInput.addEventListener("input", function() {
      const valeur = this.value.toLowerCase();
      const filtre = cocktails.filter(c =>
        c.nom.toLowerCase().includes(valeur) ||
        c.ingredients.some(i => i.toLowerCase().includes(valeur))
      );
      afficherCocktail(filtre);
    });
  
    // Je suis chanceux 
    window.chance = function() {
      const random = cocktails[Math.floor(Math.random() * cocktails.length)];
      afficherCocktail([random]);
    };
  
    // Mode sombre
    const toggleBtn = document.querySelector('.darkmode-toggle');
    const icon = document.getElementById('darkModeIcon');
    const body = document.body;
  
    if (localStorage.getItem('darkMode') === 'true') {
      body.classList.add('dark-mode');
      icon.classList.remove('fa-beer');
      icon.classList.add('fa-glass-martini-alt');
    }
  
    toggleBtn.addEventListener('click', () => {
      body.classList.toggle('dark-mode');
      const isDark = body.classList.contains('dark-mode');
      icon.classList.toggle('fa-glass-martini-alt', isDark);
      icon.classList.toggle('fa-beer', !isDark);
      localStorage.setItem('darkMode', isDark);
    });
  });
  
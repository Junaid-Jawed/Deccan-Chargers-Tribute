let allPlayers=[];



function renderPlayers(playerData){
      const container = document.getElementById('dynamic-players-container');
      container.innerHTML = ''; // Clear the board

      if (playerData.length === 0) {
            container.innerHTML = `<div class="error-text">Nobody matched that. Try again</div>`;
            return;
      }
      playerData.forEach(player=>{
            const card=document.createElement('div');
            card.className='player-card';
            card.innerHTML=``
            const nameParts = player.name.split(' ');
            const firstName = nameParts[0]; // Grabs the first word
            const lastName = nameParts.slice(1).join(' '); // Joins everything else
        
            card.innerHTML = `
                  <div class="player-image-wrapper">
                  <img src="${player.image}" alt="${player.name}" class="player-image" onerror="this.src='./assets/images/placeholder.jpg'">
                  <div class="player-role-badge">${player.role}</div>
            </div>
            <div class="player-info">
                  <h3 class="player-name">
                        <span class="first-name" style="font-family: Melodrama, sans-serif">${firstName}</span>
                        <span class="last-name">${lastName}</span>
                  </h3>
                  <div class="player-details">
                        <span class="player-years" style="color: rgba(255,255,255,0.7); font-family: 'Work Sans', sans-serif;">Active: ${player.yearsPlayed}</span>
                  </div>
                  <div class="player-stats" style="color: rgba(255,255,255,0.4); font-family: 'Work Sans', sans-serif; font-size: 14px; margin-top: 8px;">
                        ${player.stats}
                  </div>
            </div>
                  `;
            container.appendChild(card)
      }
      )
}
function searchSortFilter(){
      const searchInput=document.getElementById('player-search')
      const roleFilter=document.getElementById('player-role-filter')
      
      let filteredList;
      function applyFilter(){
            let searchTerm=searchInput.value.toLowerCase().trim()
            let selectedRole=roleFilter.value;

            filteredList=allPlayers.filter(player=>{
                  const matchName=player.name.toLowerCase().includes(searchTerm);
                  const matchRole= selectedRole === 'all' || selectedRole===player.role;
                  return matchName && matchRole;
            })
            renderPlayers(filteredList);
      }
      
      searchInput.addEventListener('input',applyFilter);
      roleFilter.addEventListener('change',applyFilter);
}
async function fetchPlayers(){
      const container=document.getElementById('dynamic-players-container')
      const apiurl='./playerData.json';

      try{
            const response= await fetch(apiurl);
            if(!response.ok){
                  throw new Error(`HTTP error Status:${response.status} `);
            }
            allPlayers=await response.json();
            searchSortFilter()
            renderPlayers(allPlayers);
      }
      catch(error){
            console.error('we caught an error:', error);
            container.innerHTML = `<div class="error-text">The API is acting up. We will be back shortly. (${error.message})</div>`;
      }
}

document.addEventListener("DOMContentLoaded", () => {
      fetchPlayers();
});
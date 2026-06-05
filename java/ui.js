var allGames=[]
var links = document.querySelectorAll('.nav-link')
async function getGames() {
  const loader = document.getElementById("loader");
  loader.style.display = "flex"; //add display flex  عرض اللودر
  //catch api
  const url = 'https://free-to-play-games-database.p.rapidapi.com/api/games';
  const options = {
    method: 'GET',
    headers: {
      'X-RapidAPI-Key': '5ea166b07bmsh37dc3492eeaeda1p176d70jsnd02257f323e7',
      'X-RapidAPI-Host': 'free-to-play-games-database.p.rapidapi.com'
    }
  };
  try {
    const response = await fetch(url, options);
    const data = await response.json();
    allGames=data
    //console.log(allGames);
    //add display none on loader after 1.5 s
    setTimeout(() => {
      loader.style.display = "none";
      displyData(); // عرض الألعاب
    }, 1500);


  } catch (error) {
    console.error('if found error', error);
  }
}

getGames();
 function displyData(){
var cartona=''
for(var i=0 ; i<allGames.length; i++){
cartona +=`<div class="col-lg-3 py-2">
<div class="box" data-index="${i}">
    <img src="${allGames[i].thumbnail}" class="w-100 m-2">
    <div class="d-flex justify-content-between align-items-center pt-2">
        <h3 class="text-white fs-14">${allGames[i].title.split(' ').slice(0,2).join(' ')}</h3>
        <button class="btn bg-primary text-white fs-14 ">free</button>
    </div>
    <p class="text-center fs-14">${allGames[i].short_description}</p>
<div class="footer-button d-flex justify-content-between p-1">
    <button class="btn under-button text-white fs-14">${allGames[i].genre}</button>
    <button class="btn under-button text-white fs-14">${allGames[i].platform}</button>
</div>
</div>
</div>`
}
document.querySelector('.row').innerHTML=cartona;
const boxes = document.querySelectorAll('.box');
boxes.forEach(box => {
  box.addEventListener('click', function () {
    const index = this.getAttribute('data-index');
    getShowDetails(allGames[index]);
  });
});
}
function getShowDetails(game) {
  console.log( game);
  const box = `
    <div class="col-md-4 col-sm-6">
      <img src="${game.thumbnail}" class="gamepic w-100" alt="gamepic">
    </div>
    <div class="col-md-6 col-sm-6">
      <h2 class="text-white fs-28">${game.title}</h2>
      <p class="text-white fs-16">Category: <span class="text-white fs-16">${game.genre}</span></p>
      <p class="text-white fs-16">Platform: <span class="text-white fs-16">${game.platform}</span></p>
      <p class="text-white fs-16">Status: <span class="text-white fs-16">${game.status || 'N-A'}</span></p>
      <p class="text-white descripe">${game.short_description}</p>
      <a class="btn btn-outline-warning" target="_blank" href="${game.game_url}">Go to Game</a>
    </div>
  `;
 
  document.querySelector('.detailsgame').innerHTML = box;
  document.querySelector('.detailsgame-section').classList.remove('d-none');

}
document.getElementById('closeDetails').addEventListener('click', () => {
  document.querySelector('.detailsgame-section').classList.add('d-none');
});


 
for (var i = 0; i < links.length; i++) {
  links[i].addEventListener('click', function (e) {
    e.preventDefault();

    // نشيل التفعيل من باقي العناصر
    links.forEach(link => link.classList.remove('active'));
    // نفعّل العنصر اللي اتضغط عليه
    e.target.classList.add('active');

    const selectedCategory = e.target.innerHTML.toLowerCase();

    const filteredGames = allGames.filter(game =>
      game.genre.toLowerCase() === selectedCategory
    );

    displayFilteredData(filteredGames);
  });
}

  
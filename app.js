(() => {
  const search=document.getElementById("search");
  const cards=[...document.querySelectorAll(".tool-card")];
  const filters=[...document.querySelectorAll(".filter")];
  const empty=document.getElementById("empty-message");
  let category="all";
  function update(){
    const q=search.value.trim().toLocaleLowerCase("sv");
    let count=0;
    cards.forEach(card=>{
      const visible=card.textContent.toLocaleLowerCase("sv").includes(q)&&(category==="all"||card.dataset.category===category);
      card.hidden=!visible;if(visible)count++;
    });
    document.querySelectorAll(".section-heading").forEach(heading=>{
      const grid=heading.nextElementSibling;
      heading.hidden=!grid||![...grid.querySelectorAll(".tool-card")].some(card=>!card.hidden);
    });
    empty.hidden=count!==0;
  }
  search.addEventListener("input",update);
  filters.forEach(btn=>btn.addEventListener("click",()=>{
    category=btn.dataset.filter;filters.forEach(f=>f.classList.toggle("active",f===btn));update();
  }));
  document.addEventListener("keydown",e=>{
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search.focus();}
    if(e.key==="Escape"&&document.activeElement===search){search.value="";update();search.blur();}
  });
  update();
})();
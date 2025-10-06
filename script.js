const h2=document.querySelector(".h2");
const btn=document.querySelector("button");
const inputField=document.querySelector("input");
const main=document.querySelector("main");
const list=document.querySelector(".datas");
const gitlink=document.querySelector(".githublink");
const followers=document.querySelector(".followers");
const following=document.querySelector(".following");
inputField.addEventListener("keydown",(e)=>{
    value=e.target.value;
})
function getUserInfo(user){
    return fetch(`https://api.github.com/users/${user}`).then((raw)=>{
        if(!raw.ok) throw new Error("USER NOT FOUND"); 
        return raw.json()}
    );
}

function userData(dataInfo){
    let data= `
    <div class="datas">
                <img src="${dataInfo.avatar_url}" alt="">
                <h2>User Name : <span class="h2">${dataInfo.login}</span></h2>
                <ul>
                    <li>GitHub Link : <Span class="githublink">${dataInfo.url}</Span></li>
                     <li>
                        followers : <span class="followers">${dataInfo.followers}</span>
                    </li>
                     <li>
                        Following : <span class="following">${dataInfo.following}</span>
                    </li>
                </ul>
        </div>
    `;
    main.innerHTML+=data;
}
btn.addEventListener("click",(e)=>{
const username=inputField.value.trim();
   e.preventDefault();
   if(username.length>0){
    getUserInfo(username).then((data)=>{
        userData(data);
    });
   }
   else{
    alert("NO User Found");
   }
})

const randomUsers = () => {
    fetch("https://randomuser.me/api/?results=50")
    .then(res => res.json())
    .then(data => allUsers(data));
};


const allUsers = users =>{
    console.log(users.results);
};

randomUsers();
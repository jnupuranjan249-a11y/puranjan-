
// Javascript object notation ==> JSON
// stringfied

// const stringfied = JSON.stringify(obj);
// console.log(stringfied);
// const parsed = JSON.parse(stringfied);
// console.log(parsed.name);
// console.log(parsed.id);

// const obj2 = {...obj};
// console.log(obj2);







let users = [
 {
    id : 1,
    name : "Puranjan Kumar Biswas",
    profession : "Teacher",
    country : "Bangladesh",
    religion : "Hindu",
    position : "Assistant Teacher",
    movie : "Worng Turn",
    distrct : "jhenidah",
    thana : "Kaligonj",
    

},
 {
    id : 2,
    name : "Sathe",
    profession : "Student",
    country : "Bangladesh",
    religion : "Hindu",
    position : "S.S.C",
    movie : "Fury",
    distrct : "jhenidah",
    thana : "Jhenidah Sadar",
   
},
 {
    id : 3,
    name : "Hashi",
    profession : "Student",
    country : "Bangladesh",
    religion : "Islam",
    position : "S.S.C",
    movie : "Transformar",
    distrct : "jhenidah",
    thana : "Kaligonj",
   
},
 {
    id : 4,
    name : "Saad",
    profession : "Student",
    country : "Bangladesh",
    religion : "Islam",
    position : "Three",
    movie : "Avator",
    distrct : "jhenidah",
    thana : "Kaligonj",
   
},
 {
    id : 5,
    name : "Samon",
    profession : "Student",
    country : "Bangladesh",
    religion : "Hindu",
    position : "Three",
    movie : "Terminator",
    distrct : "jhenidah",
    thana : "Kaligonj",
   
},
 {
    id : 6,
    name : "Al-amin",
    profession : "Student",
    country : "Bangladesh",
    religion : "Islam",
    position : "Four",
    movie : "Chorabuli",
    distrct : "jhenidah",
    thana : "Kaligonj",
   
}


];

function userData() {
    let output = "";

    for (let user of users) {
        output += `
            <div>
                <h3>${user.name}</h3>
                <p>Profession: ${user.profession}</p>
                <p>Country: ${user.country}</p>
                <p>Movie: ${user.movie}</p>
                <p>Position: ${user.position}</p>
                <p>District: ${user.district}</p>
                <p>Thana: ${user.thana}</p>
                <p>Religion: ${user.religion}</p>
            </div>
            <hr>
        `;
    }

    document.getElementById("output").innerHTML = output;
}


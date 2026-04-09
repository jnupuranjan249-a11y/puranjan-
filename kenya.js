const quatation = () => {
    fetch("https://api.kanye.rest/")
    .then(res => res.json())
    .then(data => sathe(data.quote));
};

const sathe = quote => {
    
    let blockQuote = document.getElementById("blockQuote");
    blockQuote.innerText = quote;
    if((blockQuote.innerText = "")){
        blockQuote.classList.add();
    }else{
        blockQuote.classList.add(block_quote);
    }
   
};  

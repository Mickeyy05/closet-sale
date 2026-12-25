const items=[
    {
    name:"Cinch Baggy Jeans (Levis)",
    price:20,
    size: "Size 30, Length 33",
    description: "Worn twice,too long and too baggy for me (MSRP was $80)",
    photos:["GreenJeans1.jpg","GreenJeans3.JPG","GreenJeans4.JPG"],
    sold:false
    },
    {
    name:"Second item",
    price:15,
    size: "Size M",
    description:"Describe it here",
    photos:["GreenJeans1.jpg"],
    sold:false
    }
];
const main = document.querySelector("main");

for(const item of items){
    let photoTags="";

    for(const photo of item.photos){
        photoTags+=`<img src="Images/${photo}"
        alt="${item.name}">`;
    }
let priceText=`$${item.price}`;

if(item.sold){
    priceText="Sold";
}
const message=
encodeURIComponent(`Hi! Is the ${item.name} still available?`);

let button = `<a class="text-button" href="sms:? &body=${message}">Text me about this</a>`;

if (item.sold){
    button = "";
}
main.innerHTML+=`
<article class="card">
    <div class="photos">${photoTags}</div>
    <p class="hint">Photos:${item.photos.length}</p>
    <h2>${item.name}</h2>
    <p class="price">${priceText}</p>
    <p class="size">${item.size}</p>
    <p class="description">${item.description}</p>
    ${button}
    </article>
    `;
}
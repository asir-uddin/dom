
// 1. parent node
const mainContainer = document.getElementById('main-container');



// 2. create child node

const pleasSection = document.createElement('section');

// create h1
const h1 = document.createElement('h1');
h1.innerText = 'Our Some Products';
pleasSection.appendChild(h1);
const ul = document.createElement('ul');
pleasSection.appendChild(ul);

const li1 = document.createElement('li');
li1.innerText = 'bandarban';
ul.appendChild(li1);

const li2 = document.createElement('li');
li2.innerText = 'sundarban';
ul.appendChild(li2);

const li3 = document.createElement('li');
li3.innerText = 'himsori';
ul.appendChild(li3);




// 3. append the pleasSection to the mainContainer

mainContainer.appendChild(pleasSection);


// easier to appendChild



const bookShop = document.createElement('section');

bookShop.innerHTML =`
<h2>How you go there and some work</h2>
<ul>
    <li>bisanakandi</li>
    <li>dorikandi</li>
    <li>baliyadanggi</li>
</ul>
`




mainContainer.appendChild(bookShop);


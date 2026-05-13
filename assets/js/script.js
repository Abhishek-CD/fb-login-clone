const images = [
    "./assets/images/HpEiFYDux5j.jpeg",
    "./assets/images/U45qBJmWVHU.jpeg",
    "./assets/images/83zWJdc6PJI.jpeg",
];

const randomIndex = Math.floor(Math.random() * images.length);

document.getElementById("randomImage").src = images[randomIndex];
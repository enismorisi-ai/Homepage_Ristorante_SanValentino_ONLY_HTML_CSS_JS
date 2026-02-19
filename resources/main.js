const testimonial = [
    {
        'img': '../media/testimonial1.jpg',
        'quote': '"La cena perfetta per il nostro anniversario. Atmosfera intima e piatti incredibili"',
        'author': 'Valerio'
    },
    
    {
        'img': '../media/testimonial2.jpg',
        'quote': '"Una serata perfetta: luci soffuse, piatti che sembrano opere d’arte e un’atmosfera che ti fa dimenticare tutto il resto. Torneremo ogni San Valentino."',
        'author': 'Giovanna'
    },
    
    {
        'img': '../media/testimonial3.jpg',
        'quote': '"Non è solo una cena: è un’esperienza che ti fa sentire speciale dal primo all’ultimo minuto. Prenotare qui è stata la scelta migliore."',
        'author': 'Lucrezia'
    }
];

let testimonial_parent = document.querySelector('#testimonial_parent');


testimonial_parent.addEventListener('click', (e) => {
    // 1. Capisco se ho cliccato su un dot
    if (e.target.classList.contains('testimonial_control')) {
        // 2. Recupero l’indice dal data-attribute
        const index = e.target.dataset.index;
        
        // 3. Svuoto e ricreo il contenuto
        testimonial_parent.innerHTML = '';
        
        let div = document.createElement('div');
        div.classList.add('testimonial_parent_div', 'mt-5');
        
        div.innerHTML = `
            <img class="testimonial_img"
                src=${testimonial[index].img} alt="testimonial">
            <p id="quote" class="testimonial_p mt-4">${testimonial[index].quote}</p>
            <span id="author" class="t-light_bordeaux">${testimonial[index].author}</span>
            <div class="testimonial_controls mt-4">
                <span class="testimonial_control ${index==0 ? 'active': ''}" data-index="0"></span>
                <span class="testimonial_control ${index==1 ? 'active': ''} mx-3" data-index="1"></span>
                <span class="testimonial_control ${index==2 ? 'active': ''}" data-index="2"></span>
            </div>
        `;
        
        testimonial_parent.appendChild(div);
    }
});

// Catturo i pulsanti per passare da un testimonial all'altro
// let dot0 = document.querySelector('#dot0');
// let dot1 = document.querySelector('#dot1');
// let dot2 = document.querySelector('#dot2');
// let dots = document.querySelectorAll('.testimonial_control');

// dots.forEach((dot, i)=>{
    //     dot.addEventListener('click', ()=>{
        //         testimonial_parent.innerHTML = '';

//         // Creo l'elemento
//         let div = document.createElement('div');

//         //gli do le classi
//         div.classList.add('col-12', 'd-flex', 'flex-column', 'align-items-center');

//         //stilizzo
//         div.innerHTML = `
//             <img class="testimonial_img rounded-circle" src=${testimonial[i].img} alt="testimonial">
//         <p id="quote" class="testimonial_p text-center mt-4 fs-3">${testimonial[i].quote}</p>
//         <span id="author" class="t-light_bordeaux">${testimonial[i].author}</span>
//         <div class="testimonial_controls mt-4">
//           <span id="dot0" class="testimonial_control" data-index="0"></span>
//           <span id="dot1" class="testimonial_control mx-3" data-index="1"></span>
//           <span id="dot2" class="testimonial_control" data-index="2"></span>
//         </div>
//         `;

//         testimonial_parent.appendChild(div);
//     })
// })
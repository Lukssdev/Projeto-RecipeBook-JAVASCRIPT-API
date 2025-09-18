let url = 'https://api-receitas-pi.vercel.app/receitas/todas'

let receita = document.querySelector('.receita')


let receitas = document.querySelectorAll('.receita');
let receitaDescrição = document.querySelectorAll ('.descrição')
let imageReceita = document.querySelectorAll('.image')
let receitaNome = document.querySelectorAll ('.nome-Comida')


fetch (url)
.then((response)=>{
    return response.json()
}).then((data)=> {
    return data
}).then ((lary)=> {
    let id = lary.map(ids => ids.id)
    //loop de criação
    for (let i = receitas.length; i < id.length; i++) {
        let divisão = document.querySelector ('.livro-receita-area')
        let cloneReceita = receita.cloneNode(true)
        divisão.appendChild(cloneReceita)  
    }    
    //numeração:
    let novasReceitas= document.querySelectorAll('.receita');
    novasReceitas.forEach((e, index)=>{
        e.setAttribute ('data-number', index)
    }) 
    //adição de conteudo
    let NumberContentReceits = 0
    for (let i = 0; i < 9; i++) {
    
    let newDescrição = (novasReceitas[NumberContentReceits].querySelector('.descrição'))
    let newImage = (novasReceitas[NumberContentReceits].querySelector('.image'))
    let newName = (novasReceitas[NumberContentReceits].querySelector('.nome-Comida'))
    
    newImage.src = (lary[NumberContentReceits].link_imagem)
    newDescrição.innerHTML = (lary[NumberContentReceits].ingredientes)
    newName.innerHTML = (lary[NumberContentReceits].receita)
    
    if (newDescrição.innerHTML == (lary[NumberContentReceits].ingredientes)) {
        novasReceitas[NumberContentReceits].classList.add ('aproved')
    } 
    if (novasReceitas[NumberContentReceits].classList.contains('aproved')) {
        NumberContentReceits = NumberContentReceits + 1
    }
}
})
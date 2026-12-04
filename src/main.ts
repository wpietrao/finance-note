
interface ExpenseModel {
    id: String;
    title: String;
    value: number;
    category: string;
    date: String;
    hour: string;
}

let objectExpense: ExpenseModel[] = []

// console.log(typeof(objectExpense));

const buttonFormAdd = document.querySelector<HTMLButtonElement>("#submit_form")?.addEventListener('click', (event) => {
    event?.preventDefault();

    let inputs = document.querySelectorAll<HTMLInputElement>('.input_form');

    let valuesForm = [] = Array.from(inputs).map(input => input.value);
    // (5) ['title', 'value', 'category', 'day', 'hours']
    // console.log(valuesForm);

    
    if(valuesForm.length < 5){
        console.log("Array incompleto");
    }else if (valuesForm.includes("")){
        console.log("Preencha todos os campos do formulário.");
    }else{
        
        objectExpense.push(
            {
                id: "teste",
                title: String(valuesForm[0]),
                value: Number(valuesForm[1]),
                category: String(valuesForm[2]),
                date: String(valuesForm[3]),
                hour: String(valuesForm[4])
            });
        };

    addNewSpent();
    
});


function addNewSpent(){
    let contentSpents = document.querySelector("#contain_expense_registered");
    if (contentSpents) contentSpents.innerHTML = ""
    objectExpense.forEach((spent) => {
    
    

    const spentList = 
        `<li class="expense expense_grid alimento">
                <div class="expense_name">
                    <img src="public/icons/Categoria=${spent.category}.svg" alt="" class="expense_icon">
                    <h5 class="title_expenses_registered">${spent.title}</h5>
                </div>
                <p><span class="category_chip">${spent.category}</span></p>
                <p class="date_expenses_registered">${spent.date}</p>
                <p class="hour_expenses_registered">${spent.hour}</p>
                <h5 class="value_expenses_registered"><span class="exchange">R$</span>${spent.value}</h5>
          </li>`;
    
        
        if (contentSpents){
            
            contentSpents.innerHTML += spentList
        } 
    });

}

function colorCategory() {
    
    const colorCategorySpent = document.querySelector('.category_chip')
}



// console.log(typeof(objectExpense));
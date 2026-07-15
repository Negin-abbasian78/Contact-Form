const form = document.querySelector('form');
const inpt = document.querySelectorAll('input');
const checkBox = document.querySelectorAll('input[type="checkbox"]')

form.addEventListener('submit',function(e){
    const inputs = this.querySelectorAll('input')
    e.preventDefault();
    inputs.forEach(function(input){
        
        if(input.value.trim() == ""){
            input.classList.add("error")

        }else{input.classList.remove("error")}
        })
    })

    inpt.forEach(function(input){
    input.addEventListener('input',function(){
            if(input.value.trim() !== ""){
                input.classList.remove('error')
                input.classList.add('fine')
            }else{
                input.classList.add('error')
                input.classList.remove('fine')
        }
        })
    })

    checkBox.forEach(function(check){
        check.addEventListener('change',function(){
            console.log(this.checked);
        })

    })
const cl=console.log;

function loginToApp(){
    setTimeout(() =>{
        let error = Math.random()>.5? false:true;
        if(!error){
            cl('Login successfuly !!!');
            redirectToDashboard();
        }else{
            cl('invalid imail or password !!!');
        }
    },2500)
}
    function redirectToDashboard(){
        cl('redirected to dashboard !!!');   
    }
    loginToApp();
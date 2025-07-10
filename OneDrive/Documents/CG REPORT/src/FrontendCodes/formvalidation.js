function display()
{
    
    const username  = document.getElementById("username").value.trim();
    let pattern = /^[A-Z]/;
    if(username.length < 5 || username.length > 15)
        {
            alert("Username must have minimum 5 and maximum 15 characters.");
        }
        else if(!pattern.test(username)) 
        {
            alert("Username must start with uppercase letter");
        }
        else 
        {
            alert("Validation successfull.");
        }
    
}
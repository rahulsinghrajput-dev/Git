const fname = "Rahul"
const lname = "Singh"
const age = 23
const profession = "Developer"

function User () {
    return fname, lname, age, profession
}

function newUser (firstName, lastName) {
    if(firstName && lastName){
        return `New User - ${firstName, lastName}`;
    }else{
        throw new Error("please pass arguments")
    }
}

User()

newUser("Arjun", "Singh")

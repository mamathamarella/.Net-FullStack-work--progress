let stdDetails={
    name:"anusha",
    fees:55000,
    isActive:true,
    skills:["database integration" ,  "UI/UX designing" ,"API integration"],
    address:{
        city:"gudivada",
        zipCode:561207,
        state:"AP"
    },
    phoneNo:null,
    actions:function(){
        console.log("playing games");
    }
}


console.log(stdDetails);
// Object.freeze(stdDetails)
Object.seal(stdDetails)

console.log(Object.isFrozen(stdDetails));





console.log(stdDetails.name);
console.log(stdDetails.skills[1]);
console.log(stdDetails.address.city);
stdDetails.actions()



//update values
stdDetails.name="reddy"
stdDetails.skills.push("API Testing")

stdDetails.branch="CSE" 

console.log(stdDetails);
// delete fields 

delete stdDetails.phoneNo;
console.log(stdDetails);

console.table(Object.keys(stdDetails));
console.log(Object.values(stdDetails));
console.log(Object.entries(stdDetails));
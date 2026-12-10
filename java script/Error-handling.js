try{
    const a=10;
    a=20;
    console.log(a);

}catch(err){
    if(err instanceof ReferenceError){
        console.log("ReferenceError error handled");
    }
    if(err instanceof TypeError){
        console.log("TypeError error handled");
        
    }   
}


console.log("Hi HELLO");
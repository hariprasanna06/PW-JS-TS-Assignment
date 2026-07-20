let num_type = 7.7;
function intType(){
    if(num_type>0 && num_type!=0){
        console.log(`Provided number ${num_type} type: Postive`);
        
    }
    else if(num_type<0 && num_type!=0){
        console.log(`Provided number ${num_type} type: Negative`);
        
    }
    else{
        console.log(`Provided number ${num_type} type: Neutral`);
        
    }

}

intType();
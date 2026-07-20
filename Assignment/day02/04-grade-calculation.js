
function student_grade(){
    let stdMark = 75;
    switch (true) {
        case stdMark >= 75 && stdMark!==75:
            console.log("The Student Grade is A");
            break;
        case stdMark < 75 && stdMark!==75:
            console.log("The Student Grade is C");
            break;                  
        case stdMark == 75:
            console.log("The Student Grade is B");
            break;
        default:
            console.log("The Student is Absent");
            break;
    }
}

student_grade();
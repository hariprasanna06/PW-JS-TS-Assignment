let browserName = "Webkit";
function launchBrowser() {
    if (browserName === "Chrome") {
        console.log(`Launching ${browserName} browser`);
    }
    else if(browserName === "Firefox"){
        console.log(`Launching ${browserName} browser`);
    }
    else if(browserName === "Edge"){
        console.log(`Launching ${browserName} browser`);            
    }
    else{
        console.log(`${browserName} - Unsupported browser`); 
    }
}

let testType = "sanity";
function runTests() {
    switch (testType) {
        case "smoke":
            console.log("Executing the SMOKE test");
            break;
        case "sanity":
            console.log("Executing the SANITY test");
            break;
        case "regression":
            console.log("Executing the REGRESSION test");
            break;
        default:
            console.log("Curently executing the SMOKE test");
            break;
    }
}


console.log("Calling launchBrowser");
// Calling the runTests()
launchBrowser();
// Calling the runTests()
console.log("Calling runTests");
runTests();